import test from 'node:test';
import assert from 'node:assert/strict';
import { exam, diagnostic, objectives, practice, questionById } from '../dist/content/catalog.mjs';
import { blankProgress, makeSession, recordAnswer, finishSession, examExpired, reviewIds, summarize, readProgress } from '../dist/study.mjs';
import { newLab, gradeLab, moveRule } from '../dist/labs.mjs';

test('catalog maps every question and keeps the diagnostic independent', () => {
  assert.equal(objectives.length, 28);
  assert.equal(practice.length, 120);
  assert.equal(diagnostic.length, 10);
  assert.equal(questionById.size, 130);
  for (const item of questionById.values()) {
    assert.ok(objectives.some(o => o.id === item.objective), item.id);
    assert.equal(new Set(item.options).size, 4, item.id);
    assert.ok(item.options[item.answer] && item.scenario && item.why, item.id);
  }
  assert.equal(new Set(diagnostic.map(q => q.objective.split('.')[0])).size, 5);
});

test('mixed exam meets each quota and scores blanks against all 90 questions', () => {
  const started = 5000;
  const session = makeSession('exam', 'mixed', [], started);
  const progress = blankProgress();
  progress.sessions.exam = session;
  const first = session.cards[0];
  first.choice = questionById.get(first.id).answer;
  first.marked = true;
  session.index = 15;
  assert.equal(new Set(session.cards.map(q => q.id)).size, 90);
  assert.deepEqual(summarize(session).domains.map(domain => domain.total), [11, 20, 16, 25, 18]);
  assert.equal(session.deadline, started + exam.durationMinutes * 60_000);
  assert.equal(examExpired(session, session.deadline - 1), false);
  assert.equal(examExpired(session, session.deadline), true);
  assert.deepEqual(readProgress(JSON.parse(JSON.stringify(progress))), progress);
  finishSession(progress, session, session.deadline);
  finishSession(progress, session, session.deadline + 1);
  assert.equal(session.timedOut, true);
  assert.equal(progress.history[first.id].length, 1);
  assert.equal(summarize(session).correct, 1);
  assert.equal(summarize(session).answered, 1);
  assert.equal(summarize(session).rows.length, 90);
});

test('practice scheduling and previous Academy backup migration preserve matching history', () => {
  const progress = blankProgress();
  const session = makeSession('practice', '1.1');
  const card = session.cards[0];
  const q = questionById.get(card.id);
  card.choice = (q.answer + 1) % 4;
  recordAnswer(progress, card, 100);
  assert.deepEqual(reviewIds(progress, 100), [card.id]);
  card.choice = q.answer;
  recordAnswer(progress, card, 200);
  assert.deepEqual(reviewIds(progress, 200), []);
  assert.deepEqual(reviewIds(progress, 86_400_200), [card.id]);
  assert.deepEqual(readProgress({ version: 2, history: progress.history }).history, progress.history);
  assert.throws(() => readProgress({ ...progress, examId: 'other' }), /different/);
  assert.throws(() => readProgress({ ...progress, history: { [card.id]: null } }), /invalid/);
  session.cards[0].order = [0, 0, 0, 0];
  assert.throws(() => readProgress({ ...progress, sessions: { practice: session } }), /invalid answer/);
});

test('firewall follows rule order and denies unintended packet paths', () => {
  const draft = newLab('firewall');
  assert.equal(gradeLab('firewall', draft).filter(check => check.ok).length, 4);
  draft.order = moveRule(draft.order, 0, 1);
  draft.order = moveRule(draft.order, 1, 1);
  draft.order = moveRule(draft.order, 2, 1);
  assert.ok(gradeLab('firewall', draft).some(check => !check.ok));
  draft.enabled = draft.enabled.filter(rule => rule !== 'legacy');
  assert.ok(gradeLab('firewall', draft).every(check => check.ok));
});

test('log and access simulations distinguish successful and partial configurations', () => {
  const investigation = { evidence: ['deny', 'allow', 'export'], response: 'contain' };
  assert.ok(gradeLab('logs', investigation).every(check => check.ok));
  investigation.evidence.push('backup');
  assert.equal(gradeLab('logs', investigation).filter(check => check.ok).length, 2);
  assert.ok(gradeLab('iam', { access: ['finance:Campaigns', 'analyst:Help desk'] }).every(check => check.ok));
  assert.ok(gradeLab('iam', newLab('iam')).some(check => !check.ok));
});
