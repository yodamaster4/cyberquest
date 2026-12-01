import { exam, diagnostic, objectives, practice, questionById } from './content/catalog.mjs';
import { mountLinuxAcademy } from './linux-academy.mjs';
import { labs, timeline, responses, grants, newLab, grantKey, firewallRules, moveRule, gradeLab } from './labs.mjs';
import { blankProgress, makeSession, recordAnswer, finishSession, examExpired, reviewIds, summarize, readProgress, storageKey } from './study.mjs';

const main = document.querySelector('#main');
const notice = document.querySelector('#notice');
const offlineStatus = document.querySelector('#offline-status');
const confirmation = document.querySelector('#confirmation');
const names = { dashboard: 'Dashboard', practice: 'Practice', labs: 'Labs', linux: 'Linux Academy', assess: 'Assess', progress: 'Progress' };
const modeNames = { practice: 'Practice', diagnostic: 'Diagnostic', exam: 'Mixed exam' };
const pageFromUrl = () => Object.hasOwn(names, location.hash.slice(1)) ? location.hash.slice(1) : 'dashboard';
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const pct = (part, total) => total ? Math.round(part / total * 100) : 0;

let progress = blankProgress();
let storedSnapshot = null;
let page = pageFromUrl();
let mode = null;
let objectiveId = null;
let labId = null;
let draft = null;
let checks = null;
let examGrid = false;
let cacheReady = false;
let cacheFailed = false;
let onConfirm = null;

function message(text) {
  notice.textContent = text;
  notice.hidden = !text;
}

try {
  storedSnapshot = localStorage.getItem(storageKey);
  if (storedSnapshot) progress = readProgress(JSON.parse(storedSnapshot));
} catch {
  message('Saved progress could not be read. You can still study and import a backup from Progress.');
}

function save() {
  try {
    const current = localStorage.getItem(storageKey);
    if (current !== storedSnapshot) {
      progress = current ? readProgress(JSON.parse(current)) : blankProgress();
      storedSnapshot = current;
      message('Progress changed in another tab. This tab now shows the latest saved copy.');
      return;
    }
    const next = JSON.stringify(progress);
    localStorage.setItem(storageKey, next);
    storedSnapshot = next;
  } catch {
    message('This browser could not save progress. Export a backup before closing the app.');
  }
}

addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  try {
    storedSnapshot = localStorage.getItem(storageKey);
    progress = storedSnapshot ? readProgress(JSON.parse(storedSnapshot)) : blankProgress();
    message('Progress updated from another tab.');
    render();
  } catch {
    message('The updated progress could not be read.');
  }
});

function confirmAction(title, details, label, action) {
  document.querySelector('#confirmation-title').textContent = title;
  document.querySelector('#confirmation-message').textContent = details;
  document.querySelector('#confirmation-action').textContent = label;
  confirmation.returnValue = '';
  onConfirm = action;
  confirmation.showModal();
}

confirmation.addEventListener('close', () => {
  const action = onConfirm;
  onConfirm = null;
  if (confirmation.returnValue === 'continue') action?.();
});

function heading(kicker, title, description = '') {
  return '<div class="heading"><p class="eyebrow">' + kicker + '</p><h1 tabindex="-1">' + title + '</h1>' +
    (description ? '<p class="intro">' + description + '</p>' : '') + '</div>';
}

function button(label, attributes, style = '') {
  return '<button type="button" class="btn ' + style + '" ' + attributes + '>' + label + '</button>';
}

function meter(value, label) {
  return '<progress value="' + value + '" max="100" aria-label="' + label + '">' + value + '%</progress>';
}

function domainActivity() {
  return exam.domains.map(domain => {
    const items = practice.filter(question => question.objective.startsWith(domain.id + '.'));
    const attempted = items.filter(question => progress.history[question.id]?.length).length;
    return '<div class="domain-row"><div><strong>' + domain.title + '</strong><span>' + attempted + ' / ' + items.length + '</span></div>' +
      meter(pct(attempted, items.length), domain.title + ' questions attempted') + '</div>';
  }).join('');
}

function sessionButton(id, startLabel) {
  const session = progress.sessions[id];
  if (session && session.finished === null) return button('Resume ' + modeNames[id].toLowerCase(), 'data-resume="' + id + '"', 'primary');
  return button(startLabel, 'data-start="' + id + '"', 'primary');
}

function dashboard() {
  const seen = practice.filter(q => progress.history[q.id]?.length).length;
  const passed = labs.filter(lab => {
    const best = progress.labBest[lab.id];
    return best && best.passed === best.total;
  }).length;
  const due = reviewIds(progress).length;
  const recent = progress.sessions.diagnostic;
  const topAction = recent?.finished
    ? button('Practice questions <span aria-hidden="true">→</span>', 'data-page="practice"', 'primary')
    : sessionButton('diagnostic', 'Start diagnostic <span aria-hidden="true">→</span>');
  const cards = [
    ['▤', 'Practice', 'Drill an objective or revisit missed questions.', 'practice'],
    ['⌘', 'Browser labs', 'Test firewall rules, audit sign-ins and verify access.', 'labs'],
    ['◷', 'Mixed exam', 'Answer 90 questions under a 90-minute timer.', 'assess'],
  ];
  return '<section class="hero"><div class="hero-copy"><p class="eyebrow">COMPTIA SECURITY+ <span aria-hidden="true">/</span> SY0-701</p>' +
    '<h1 tabindex="-1">CyberQuest</h1><p>Practice for Security+ with real decisions, simulated systems, and feedback you can act on.</p>' +
    '<div class="actions">' + topAction + button('Explore labs', 'data-page="labs"') + '</div></div>' +
    '<div class="radar" aria-hidden="true"><i></i><i></i><i></i><b></b><span class="radar-mark mark-a"></span><span class="radar-mark mark-b"></span><span class="radar-mark mark-c"></span><span class="radar-mark mark-d"></span></div></section>' +
    '<section class="stats" aria-label="Your progress">' +
    stat(seen + ' <small>/ ' + practice.length + '</small>', 'Practice questions attempted') +
    stat(passed + ' <small>/ ' + labs.length + '</small>', 'Labs cleared') +
    stat(due, 'Questions due for review') + '</section>' +
    '<section aria-labelledby="train-title"><div class="section-title"><h2 id="train-title">Study modes</h2></div><div class="cards">' +
    cards.map(([icon, title, desc, route]) => '<button class="launch" data-page="' + route + '"><span class="symbol" aria-hidden="true">' + icon +
      '</span><span class="launch-arrow" aria-hidden="true">↗</span><strong>' + title + '</strong><span>' + desc + '</span></button>').join('') +
    '</div></section><section class="panel domains"><div class="section-title"><h2>Domain activity</h2><span>Questions attempted</span></div>' + domainActivity() + '</section>';
}

function stat(value, label) {
  return '<div class="stat"><strong>' + value + '</strong><span>' + label + '</span></div>';
}

function practiceView() {
  const session = progress.sessions.practice;
  const due = reviewIds(progress).length;
  const resume = session && session.finished === null
    ? button('Resume practice', 'data-resume="practice"', 'primary')
    : '';
  return heading('PRACTICE', 'Objective drills', 'Read a short briefing, answer scenarios and get immediate explanations.') +
    '<div class="panel inline-panel"><div><h2>Quick practice</h2><p>Ten mixed questions. ' + due + ' due for spaced review.</p></div><div class="actions">' +
    resume + button('Start mixed drill', 'data-start="practice"', resume ? '' : 'primary') +
    button('Review due (' + due + ')', 'data-start="practice" data-objective="review"' + (due ? '' : ' disabled')) + '</div></div>' +
    '<div class="objective-list">' + exam.domains.map(domain => '<details><summary><span class="code">' + domain.id +
      '.0</span><strong>' + domain.title + '</strong><span class="weight">' + domain.weight + '% exam weight</span></summary><div class="objective-rows">' +
      objectives.filter(o => o.domain === domain.id).map(o => '<button class="objective" data-lesson="' + o.id + '"><span class="code">' + o.id +
        '</span><span>' + escape(o.title) + '</span><span class="objective-count">' + o.questions.filter(q => progress.history[q.id]?.length).length +
        '/' + o.questions.length + ' <span aria-hidden="true">→</span></span></button>').join('') + '</div></details>').join('') + '</div>';
}

function lessonView() {
  const objective = objectives.find(item => item.id === objectiveId);
  return button('← Objective drills', 'data-page="practice"', 'plain') +
    heading('OBJECTIVE ' + objective.id, escape(objective.title)) +
    '<section class="panel reading"><p>' + escape(objective.lesson) + '</p>' +
    button('Start ' + objective.questions.length + '-question drill', 'data-start="practice" data-objective="' + objective.id + '"', 'primary') + '</section>';
}

function assessmentView() {
  return heading('ASSESS', 'Measure your progress', 'Use the diagnostic to find a starting point. Use the mixed exam to practice pacing and question review.') +
    '<div class="cards two">' + [
      ['diagnostic', 'Diagnostic', diagnostic.length + ' questions · Untimed', 'A separate set across all five domains. Your results link to drills for the objectives you missed.'],
      ['exam', 'Mixed exam', '90 questions · 90 minutes', 'A timed, domain-weighted multiple-choice exam. Mark questions for review and see explanations after submission.'],
    ].map(([id, title, meta, desc]) => {
      const past = progress.sessions[id];
      return '<article class="panel mode-card"><span class="code">' + meta + '</span><h2>' + title + '</h2><p>' + desc + '</p><div class="actions">' +
        sessionButton(id, 'Start ' + title.toLowerCase()) + (past?.finished ? button('Review last result', 'data-resume="' + id + '"') : '') + '</div></article>';
    }).join('') + '</div><p class="fineprint">The mixed exam draws from the practice bank. Labs are separate simulations. Scores are raw study scores.</p>';
}

function sessionView(session) {
  if (session.finished !== null) return resultView(session);
  const card = session.cards[session.index];
  const q = questionById.get(card.id);
  const testing = session.mode === 'exam';
  const showFeedback = card.checked && !testing;
  const answered = session.cards.filter(item => item.choice !== null).length;
  const choices = card.order.map((index, visualIndex) => {
    const state = showFeedback && index === q.answer ? ' good' : showFeedback && index === card.choice ? ' bad' : '';
    return '<label class="option' + state + '"><input type="radio" name="choice" value="' + index + '"' +
      (index === card.choice ? ' checked' : '') + (showFeedback ? ' disabled' : '') + '><span class="letter">' +
      String.fromCharCode(65 + visualIndex) + '</span><span>' + escape(q.options[index]) + '</span></label>';
  }).join('');
  const right = card.choice === q.answer;
  return '<div class="activity">' + button('← ' + (session.mode === 'practice' ? 'Practice' : 'Assess'), 'data-page="' +
    (session.mode === 'practice' ? 'practice' : 'assess') + '"', 'plain') +
    heading(modeNames[session.mode].toUpperCase(), 'Question ' + (session.index + 1) + ' of ' + session.cards.length) +
    '<section class="panel question-card"><div class="question-meta"><span>' + (testing ? answered + ' answered' : 'Objective ' + q.objective) + '</span>' +
    (testing ? '<span id="clock" class="code" role="timer">' + remaining(session) + ' remaining</span>' : '') + '</div>' +
    meter(pct(testing ? answered : session.index + Number(card.checked), session.cards.length), 'Session progress') +
    '<fieldset><legend>' + escape(q.scenario) + '</legend><div class="options">' + choices + '</div></fieldset>' +
    (showFeedback ? '<div class="feedback ' + (right ? 'success' : 'retry') + '" tabindex="-1" id="feedback"><strong>' +
      (right ? 'Correct' : 'Correct answer: ' + escape(q.options[q.answer])) + '</strong><p>' + escape(q.why) + '</p></div>' : '') +
    '<div class="actions question-actions">' +
    (testing
      ? button('Previous', 'data-step="-1"' + (session.index ? '' : ' disabled')) +
        button(card.marked ? 'Marked for review' : 'Mark for review', 'data-mark aria-pressed="' + card.marked + '"') +
        (session.index < session.cards.length - 1 ? button('Next question →', 'data-step="1"', 'primary') : '') +
        button(examGrid ? 'Hide question map' : 'Question map', 'data-grid aria-expanded="' + examGrid + '" aria-controls="question-map"') +
        button('Submit exam', 'data-finish', session.index === session.cards.length - 1 ? 'primary' : '')
      : showFeedback
        ? button(session.index === session.cards.length - 1 ? 'See results →' : 'Next question →', 'data-next', 'primary')
        : button('Check answer', 'data-check' + (card.choice === null ? ' disabled' : ''), 'primary')) +
    '</div>' + (testing ? '<div id="question-map"' + (examGrid ? '' : ' hidden') + '>' + (examGrid ? questionMap(session) : '') + '</div>' : '') + '</section></div>';
}

function remaining(session) {
  const seconds = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function questionMap(session) {
  return '<p class="fineprint">Filled = answered. Dot = marked for review.</p><div class="question-map" aria-label="Jump to a question">' +
    session.cards.map((card, index) => '<button type="button" class="' + (card.choice !== null ? 'answered ' : '') +
      (card.marked ? 'marked' : '') + '" data-jump="' + index + '" aria-label="Question ' + (index + 1) +
      (card.choice !== null ? ', answered' : ', unanswered') + (card.marked ? ', marked' : '') + '"' +
      (index === session.index ? ' aria-current="step"' : '') + '>' + (index + 1) + '</button>').join('') + '</div>';
}

function resultView(session) {
  const result = summarize(session);
  const total = session.cards.length;
  const missed = result.rows.filter(row => !row.correct);
  const targets = [...new Set(missed.map(row => row.question.objective))];
  const topicLinks = targets.slice(0, 8).map(id => {
    const objective = objectives.find(item => item.id === id);
    return button(id + ' ' + escape(objective.title), 'data-lesson="' + id + '"');
  }).join('');
  return '<div class="activity">' + heading(modeNames[session.mode].toUpperCase(), session.timedOut ? 'Time is up' : 'Session results') +
    '<section class="panel score"><div><span class="big">' + pct(result.correct, total) + '%</span><p>' + result.correct + ' / ' + total +
    ' correct · ' + (total - result.answered) + ' unanswered</p></div><div class="score-domains">' +
    result.domains.map(domain => '<div class="domain-row"><div><strong>' + domain.title + '</strong><span>' + domain.correct + '/' + domain.total +
      '</span></div>' + meter(pct(domain.correct, domain.total), domain.title + ' score') + '</div>').join('') + '</div></section>' +
    (topicLinks ? '<section class="panel"><h2>Objectives to revisit</h2><div class="actions">' + topicLinks + '</div></section>' : '') +
    '<section class="panel"><h2>Answer review</h2><div class="review-rows">' +
    result.rows.map(({ card, question, correct }, index) => '<details><summary><span class="result-mark ' + (correct ? 'success-text' : 'retry-text') + '">' +
      (correct ? 'Correct' : card.choice === null ? 'Skipped' : 'Missed') + '</span><span>' + (index + 1) + '. ' + escape(question.scenario) +
      '</span></summary><p>Your answer: ' + (card.choice === null ? 'Unanswered' : escape(question.options[card.choice])) +
      '</p><p><strong>Correct answer:</strong> ' + escape(question.options[question.answer]) + '</p><p>' +
      escape(question.why) + '</p></details>').join('') + '</div></section></div>';
}

function labList() {
  return heading('LABS', 'Browser lab bench', 'Change the configuration, run checks, and read the results. Each lab uses a simulated environment.') +
    '<div class="cards">' + labs.map(lab => {
      const best = progress.labBest[lab.id];
      return '<article class="panel mode-card"><span class="symbol" aria-hidden="true">' + lab.symbol + '</span><p class="code">OBJECTIVES ' + lab.objectives +
        '</p><h2>' + lab.title + '</h2><p>' + lab.subtitle + '</p><p class="fineprint">' + (best ? 'Best run: ' + best.passed + '/' + best.total : 'Ready to start') +
        '</p>' + button('Open lab →', 'data-lab="' + lab.id + '"', 'primary') + '</article>';
    }).join('') + '</div>';
}

function switchField(label, kind, id, selected) {
  return '<label class="check-field"><input type="checkbox" data-field="' + kind + '" value="' + escape(id) + '"' + (selected ? ' checked' : '') +
    '><span>' + label + '</span></label>';
}

function firewallEditor() {
  return '<div class="topology" aria-label="Traffic moves from network zones through firewall rules to services"><div><span>SOURCES</span><strong>Internet · IT · Guest</strong></div>' +
    '<b aria-hidden="true">→</b><div><span>CONTROL</span><strong>Firewall policy</strong></div><b aria-hidden="true">→</b>' +
    '<div><span>DESTINATIONS</span><strong>Storefront · Admin · Database</strong></div></div>' +
    '<h2>Rule order</h2><ol class="rules">' + firewallRules(draft.order).map((rule, index) => '<li><div class="rule-text"><strong>' +
      rule.name + '</strong><span>' + rule.description + '</span></div>' +
      switchField('Enabled', 'enabled', rule.id, draft.enabled.includes(rule.id)).replace('<input', '<input aria-label="Enable ' + rule.name + '"') +
      '<div class="reorder"><button data-move="-1" data-index="' + index + '" data-rule="' + rule.id + '" aria-label="Move ' + rule.name + ' up"' +
      (index === 0 ? ' disabled' : '') + '>↑</button><button data-move="1" data-index="' + index + '" data-rule="' + rule.id + '" aria-label="Move ' +
      rule.name + ' down"' + (index === draft.order.length - 1 ? ' disabled' : '') + '>↓</button></div></li>').join('') + '</ol>';
}

function logsEditor() {
  return '<h2>Audit timeline</h2><div class="timeline">' + timeline.map(entry =>
    switchField('<span class="event-meta"><time>' + entry.time + '</time><span>' + entry.source + '</span></span><span class="event">' + entry.event +
      '</span>', 'evidence', entry.id, draft.evidence.includes(entry.id))).join('') +
    '</div><label class="select-label">Response<select id="response"><option value="">Choose a containment action</option>' +
    responses.map(action => '<option value="' + action.id + '"' + (draft.response === action.id ? ' selected' : '') + '>' +
      action.name + '</option>').join('') + '</select></label>';
}

function accessEditor() {
  return '<h2>Current grants</h2><div class="grants">' + grants.map(person => '<fieldset><legend>' + person.name + '</legend><p>' + person.context +
    '</p>' + person.capabilities.map(capability => {
      const key = grantKey(person.id, capability);
      return switchField(capability, 'access', key, draft.access.includes(key)).replace('<input', '<input aria-label="' + person.name + ' ' + capability + '"');
    }).join('') + '</fieldset>').join('') + '</div>';
}

function labView() {
  const lab = labs.find(item => item.id === labId);
  const editors = { firewall: firewallEditor, logs: logsEditor, iam: accessEditor };
  return '<div class="activity">' + button('← Lab bench', 'data-page="labs"', 'plain') +
    heading('LAB · OBJECTIVES ' + lab.objectives, lab.title, lab.intro) +
    '<section class="panel">' + editors[labId]() + '<div class="actions">' +
    button('Run checks →', 'data-grade', 'primary') + button('Reset lab', 'data-reset-lab') +
    '</div>' + (checks ? '<div class="lab-results" id="lab-results" tabindex="-1"><h2>' +
      checks.filter(item => item.ok).length + ' / ' + checks.length + ' checks passed</h2><ul>' +
      checks.map(item => '<li><strong class="' + (item.ok ? 'success-text' : 'retry-text') + '">' +
        (item.ok ? 'Pass' : 'Review') + ' · ' + escape(item.label) + '</strong><p>' + escape(item.detail) + '</p></li>').join('') +
      '</ul></div>' : '') + '</section></div>';
}

function progressView() {
  return heading('PROGRESS', 'Your study record', 'Progress is stored in this browser or Home Screen app. Export a backup to move it to another device.') +
    '<section class="panel domains"><div class="section-title"><h2>Domain activity</h2><span>Questions attempted</span></div>' + domainActivity() + '</section>' +
    '<section class="panel"><h2>Back up or transfer</h2><p>Import replaces progress on this device. CyberQuest v0.3 Academy backups import question history for matching IDs.</p>' +
    '<div class="actions">' + button('Export progress', 'data-export', 'primary') +
    '<label class="btn file-button">Import progress<input id="import" type="file" accept=".json,application/json"></label></div></section>' +
    '<section class="panel"><h2>Study offline</h2><p>Open CyberQuest online and wait for <strong>Offline ready</strong>. On iPhone, use Safari’s Share menu to add CyberQuest to the Home Screen. Open it from the icon while online and confirm its offline status there.</p>' +
    '<p>Clearing browser or site data can remove the cached app and saved progress.</p></section>' +
    '<section class="panel"><h2>Exam coverage</h2><p>' + practice.length + ' practice questions map to all ' + objectives.length +
    ' numbered SY0-701 objectives. Subtopic depth varies across objectives. The separate diagnostic samples all five domains.</p>' +
    '<p>Future releases can add subtopic drills and lab scenarios under the same exam ID. A new exam version gets its own objective map and diagnostic. Existing results stay associated with the exam version studied.</p>' +
    '<a class="text-link" href="' + exam.objectivesUrl + '" target="_blank" rel="noopener noreferrer">CompTIA SY0-701 exam objectives ↗</a></section>';
}

function render(focus = '') {
  document.querySelector('#location').textContent = names[page].toUpperCase();
  document.querySelectorAll('#nav button, .rail-foot button').forEach(control => {
    if (control.dataset.page === page) control.setAttribute('aria-current', 'page');
    else control.removeAttribute('aria-current');
  });
  const session = mode && progress.sessions[mode];
  const views = { dashboard, practice: practiceView, labs: labList, linux: () => '<div id="linux-academy-root"></div>', assess: assessmentView, progress: progressView };
  main.innerHTML = session ? sessionView(session) : objectiveId ? lessonView() : labId ? labView() : views[page]();
  if (page === 'linux' && !session && !objectiveId && !labId) mountLinuxAcademy(main.querySelector('#linux-academy-root'));
  if (focus) {
    main.querySelector(focus)?.focus({ preventScroll: true });
    if (focus === 'h1') scrollTo(0, 0);
    if (focus === '#feedback' || focus === '#lab-results') main.querySelector(focus)?.scrollIntoView({ block: 'nearest' });
  }
}

function openPage(next, updateUrl = true) {
  page = next;
  mode = null;
  objectiveId = null;
  labId = null;
  if (updateUrl && location.hash !== '#' + next) history.replaceState(null, '', '#' + next);
  render('h1');
}

addEventListener('hashchange', () => {
  if (Object.hasOwn(names, location.hash.slice(1))) openPage(pageFromUrl(), false);
});

function start(modeId, objective = 'mixed') {
  const previous = progress.sessions[modeId];
  if (previous && previous.finished === null) {
    confirmAction('Replace unfinished session?', 'Starting a new drill will replace this session. Recorded answers stay in your study record.',
      'Start new drill', () => createSession(modeId, objective));
    return;
  }
  createSession(modeId, objective);
}

function createSession(modeId, objective) {
  const review = objective === 'review' ? reviewIds(progress) : [];
  if (objective === 'review' && !review.length) return;
  progress.sessions[modeId] = makeSession(modeId, objective, review);
  save();
  resume(modeId);
}

function resume(modeId) {
  if (!progress.sessions[modeId]) return;
  mode = modeId;
  page = modeId === 'practice' ? 'practice' : 'assess';
  history.replaceState(null, '', '#' + page);
  objectiveId = null;
  labId = null;
  examGrid = false;
  tick();
  render('h1');
}

function tick() {
  const session = progress.sessions.exam;
  if (examExpired(session)) {
    if (mode === 'exam' && confirmation.open) confirmation.close();
    finishSession(progress, session);
    save();
    if (mode === 'exam' || page === 'assess') render('h1');
  }
  const clock = document.querySelector('#clock');
  if (clock && progress.sessions.exam?.finished === null) clock.textContent = remaining(progress.sessions.exam) + ' remaining';
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'cyberquest-' + exam.id + '-progress.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

async function importProgress(input) {
  const file = input.files[0];
  if (!file) return;
  try {
    if (file.size > 1_000_000) throw new Error('Choose a backup smaller than 1 MB.');
    const restored = readProgress(JSON.parse(await file.text()));
    confirmAction('Import this backup?', 'This replaces the study record on this device.', 'Replace progress', () => {
      progress = restored;
      message('Progress imported.');
      save();
      tick();
      render('h1');
    });
  } catch (error) {
    message(error instanceof SyntaxError ? 'The selected file is not valid JSON.' : error.message);
  }
  input.value = '';
}

function handleSession(control) {
  const session = mode && progress.sessions[mode];
  if (!session || session.finished !== null) return;
  if (examExpired(session)) return tick();
  const card = session.cards[session.index];
  if (control.hasAttribute('data-check') && card.choice !== null && !card.checked) {
    card.checked = true;
    recordAnswer(progress, card);
    save();
    render('#feedback');
  } else if (control.hasAttribute('data-next') && card.checked) {
    if (session.index === session.cards.length - 1) finishSession(progress, session);
    else session.index++;
    save();
    render('h1');
  } else if (session.mode === 'exam') {
    if (control.hasAttribute('data-grid')) {
      examGrid = !examGrid;
      render('[data-grid]');
      return;
    }
    if (control.hasAttribute('data-finish')) {
      const unanswered = session.cards.filter(item => item.choice === null).length;
      if (unanswered) {
        confirmAction('Submit mixed exam?', unanswered + ' unanswered questions will be scored as incorrect.', 'Submit and score', () => {
          const active = progress.sessions.exam;
          if (active?.started !== session.started || active.finished !== null) return;
          finishSession(progress, active);
          save();
          render('h1');
        });
        return;
      }
      finishSession(progress, session);
    } else if (control.hasAttribute('data-mark')) {
      card.marked = !card.marked;
    } else if (control.hasAttribute('data-jump')) {
      session.index = Number(control.dataset.jump);
    } else if (control.hasAttribute('data-step')) {
      session.index += Number(control.dataset.step);
    } else return;
    save();
    render(control.hasAttribute('data-mark') ? '[data-mark]' : 'h1');
  }
}

document.addEventListener('click', event => {
  const control = event.target.closest('button, a[data-page]');
  if (!control) return;
  const data = control.dataset;
  if (data.page) {
    event.preventDefault();
    openPage(data.page);
  } else if (data.lesson) {
    page = 'practice';
    mode = null;
    labId = null;
    objectiveId = data.lesson;
    history.replaceState(null, '', '#practice');
    render('h1');
  } else if (data.start) start(data.start, data.objective);
  else if (data.resume) resume(data.resume);
  else if (data.lab) {
    labId = data.lab;
    draft = newLab(labId);
    checks = null;
    render('h1');
  } else if (data.move) {
    draft.order = moveRule(draft.order, Number(data.index), Number(data.move));
    checks = null;
    render('[data-rule="' + data.rule + '"]:not([disabled])');
  } else if (control.hasAttribute('data-grade')) {
    checks = gradeLab(labId, draft);
    const passed = checks.filter(item => item.ok).length;
    const best = progress.labBest[labId];
    if (!best || passed > best.passed) {
      progress.labBest[labId] = { passed, total: checks.length };
      save();
    }
    render('#lab-results');
  } else if (control.hasAttribute('data-reset-lab')) {
    draft = newLab(labId);
    checks = null;
    render('h1');
  } else if (control.hasAttribute('data-export')) exportProgress();
  else handleSession(control);
});

main.addEventListener('change', event => {
  const input = event.target;
  if (input.id === 'import') return importProgress(input);
  if (input.name === 'choice') {
    const session = progress.sessions[mode];
    if (examExpired(session)) return tick();
    const card = session.cards[session.index];
    if (card.checked) return;
    card.choice = Number(input.value);
    save();
    if (progress.sessions[mode]?.cards[session.index]?.choice !== card.choice) {
      render('h1');
      return;
    }
    const check = main.querySelector('[data-check]');
    if (check) check.disabled = false;
    const meta = main.querySelector('.question-meta > span');
    if (session.mode === 'exam') {
      const answered = session.cards.filter(item => item.choice !== null).length;
      meta.textContent = answered + ' answered';
      main.querySelector('progress').value = pct(answered, session.cards.length);
      main.querySelector('[data-jump="' + session.index + '"]')?.classList.add('answered');
      main.querySelector('[data-jump="' + session.index + '"]')?.setAttribute('aria-label',
        'Question ' + (session.index + 1) + ', answered' + (card.marked ? ', marked' : ''));
    }
  }
  if (input.id === 'response' || input.dataset.field) {
    if (input.id === 'response') draft.response = input.value;
    else {
      const field = input.dataset.field;
      draft[field] = input.checked ? [...draft[field], input.value] : draft[field].filter(value => value !== input.value);
    }
    checks = null;
    main.querySelector('#lab-results')?.remove();
  }
});

function showOfflineStatus() {
  offlineStatus.textContent = cacheReady
    ? (navigator.onLine ? 'Offline ready' : 'Offline · working locally')
    : (cacheFailed ? 'Offline setup unavailable' : 'Preparing offline access…');
  offlineStatus.classList.toggle('ready', cacheReady);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data?.type !== 'offline-status') return;
    cacheReady = event.data.ready === true;
    cacheFailed = !cacheReady;
    showOfflineStatus();
  });
  function checkOffline() {
    navigator.serviceWorker.controller?.postMessage({ type: 'check-offline' });
  }
  navigator.serviceWorker.addEventListener('controllerchange', checkOffline);
  navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(registration => {
    function watch(worker) {
      worker?.addEventListener('statechange', () => {
        if (worker.state === 'redundant' && !navigator.serviceWorker.controller) {
          cacheFailed = true;
          showOfflineStatus();
        }
      });
    }
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    checkOffline();
  }).catch(() => {
    cacheFailed = true;
    showOfflineStatus();
  });
  addEventListener('online', () => { checkOffline(); showOfflineStatus(); });
  addEventListener('offline', () => { checkOffline(); showOfflineStatus(); });
} else {
  cacheFailed = true;
  showOfflineStatus();
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) tick();
});
setInterval(tick, 1000);
tick();
render();
