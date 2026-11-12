import { exam, diagnostic, objectives, practice, questionById } from './content/catalog.mjs';
import { labs } from './labs.mjs';

export const storageKey = 'cyberquest-progress-v3';
export const modes = ['practice', 'diagnostic', 'exam'];
const hour = 3_600_000;
const historyLimit = 40;
const practiceIds = new Set(practice.map(question => question.id));
const diagnosticIds = new Set(diagnostic.map(question => question.id));

export function blankProgress() {
  return { version: 3, examId: exam.id, contentVersion: exam.contentVersion, history: {}, labBest: {}, sessions: {} };
}

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function makeSession(mode, objective = 'mixed', ids = [], now = Date.now(), random = Math.random) {
  let pool = practice;
  if (mode === 'diagnostic') pool = diagnostic;
  if (mode === 'exam') {
    pool = exam.domains.flatMap(domain => shuffle(practice.filter(q => q.objective.startsWith(domain.id + '.')), random).slice(0, domain.quota));
  }
  if (mode === 'practice' && objective !== 'mixed') {
    pool = objective === 'review' ? ids.map(id => questionById.get(id)) : objectives.find(item => item.id === objective).questions;
  }
  const questions = shuffle(pool, random).slice(0, mode === 'practice' ? 10 : pool.length);
  return {
    mode, objective, index: 0, started: now,
    deadline: mode === 'exam' ? now + exam.durationMinutes * 60_000 : null,
    finished: null, timedOut: false,
    cards: questions.map(q => ({ id: q.id, order: shuffle(q.options.map((_, index) => index), random), choice: null, checked: false, marked: false })),
  };
}

export function recordAnswer(progress, card, now = Date.now()) {
  const history = progress.history[card.id] ?? [];
  progress.history[card.id] = [...history, { ok: card.choice === questionById.get(card.id).answer, time: now }].slice(-historyLimit);
}

export function finishSession(progress, session, now = Date.now()) {
  if (session.finished !== null) return;
  session.finished = now;
  session.timedOut = session.deadline !== null && now >= session.deadline;
  if (session.mode !== 'exam') return;
  for (const card of session.cards) {
    if (card.choice !== null) recordAnswer(progress, card, now);
  }
}

export function examExpired(session, now = Date.now()) {
  return session?.mode === 'exam' && session.finished === null && now >= session.deadline;
}

export function reviewIds(progress, now = Date.now()) {
  return practice.filter(q => {
    const attempts = progress.history[q.id] ?? [];
    const last = attempts.at(-1);
    if (!last) return false;
    const streak = attempts.slice(-3);
    if (streak.length === 3 && streak.every(item => item.ok) && last.time - streak[0].time >= 24 * hour) return false;
    return !last.ok || now - last.time >= 24 * hour;
  }).map(q => q.id);
}

export function summarize(session) {
  const rows = session.cards.map(card => {
    const question = questionById.get(card.id);
    return { card, question, correct: card.choice === question.answer };
  });
  return {
    rows,
    correct: rows.filter(row => row.correct).length,
    answered: rows.filter(row => row.card.choice !== null).length,
    domains: exam.domains.map(domain => {
      const subset = rows.filter(row => row.question.objective.startsWith(domain.id + '.'));
      return { ...domain, total: subset.length, correct: subset.filter(row => row.correct).length };
    }).filter(domain => domain.total),
  };
}

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isTime = value => Number.isSafeInteger(value) && value >= 0;
const isIndex = (value, length) => Number.isInteger(value) && value >= 0 && value < length;
const unique = values => new Set(values).size === values.length;

function readHistory(source) {
  if (!isObject(source)) throw new Error('The backup has an invalid answer history.');
  const history = {};
  for (const [id, attempts] of Object.entries(source)) {
    if (!questionById.has(id)) continue;
    if (!Array.isArray(attempts) || attempts.some(item => !isObject(item) || typeof item.ok !== 'boolean' || !isTime(item.time))) {
      throw new Error('The backup has an invalid answer record.');
    }
    history[id] = attempts.slice(-historyLimit).map(({ ok, time }) => ({ ok, time }));
  }
  return history;
}

function readSession(session, mode) {
  if (!isObject(session) || session.mode !== mode || !isTime(session.started) ||
      (session.finished !== null && (!isTime(session.finished) || session.finished < session.started)) ||
      typeof session.timedOut !== 'boolean' ||
      !Array.isArray(session.cards) || !session.cards.length || !isIndex(session.index, session.cards.length)) {
    throw new Error('The backup has an invalid study session.');
  }
  const expected = mode === 'exam' ? exam.domains.reduce((total, domain) => total + domain.quota, 0) : diagnostic.length;
  const validLength = mode === 'practice' ? session.cards.length <= 10 : session.cards.length === expected;
  const validDeadline = mode === 'exam' ? session.deadline === session.started + exam.durationMinutes * 60_000 : session.deadline === null;
  const validObjective = mode === 'practice'
    ? ['mixed', 'review'].includes(session.objective) || objectives.some(item => item.id === session.objective)
    : session.objective === 'mixed';
  if (!validLength || !validDeadline || !validObjective) throw new Error('The backup session is incompatible.');
  const allowedIds = mode === 'diagnostic' ? diagnosticIds : practiceIds;
  for (const card of session.cards) {
    if (!isObject(card) || !allowedIds.has(card.id)) throw new Error('The backup has an unknown question.');
    const count = questionById.get(card.id).options.length;
    if (!Array.isArray(card.order) || card.order.length !== count || !unique(card.order) ||
        card.order.some(index => !isIndex(index, count)) ||
        (card.choice !== null && !isIndex(card.choice, count)) ||
        typeof card.checked !== 'boolean' || typeof card.marked !== 'boolean' ||
        (card.checked && card.choice === null)) throw new Error('The backup has an invalid answer selection.');
  }
  if (!unique(session.cards.map(card => card.id))) throw new Error('The backup has duplicate questions.');
  return session;
}

export function readProgress(data) {
  if (!isObject(data)) throw new Error('Choose a valid CyberQuest JSON backup.');
  const progress = blankProgress();
  if (data.version === 2) {
    progress.history = readHistory(data.history);
    return progress;
  }
  if (data.version !== progress.version || data.examId !== exam.id || data.contentVersion !== exam.contentVersion ||
      !isObject(data.labBest) || !isObject(data.sessions)) {
    throw new Error('This backup is for a different CyberQuest release or exam.');
  }
  progress.history = readHistory(data.history);
  for (const lab of labs) {
    const result = data.labBest[lab.id];
    if (result === undefined) continue;
    if (!isObject(result) || !Number.isInteger(result.total) || result.total < 1 || result.total > 50 ||
        !Number.isInteger(result.passed) || result.passed < 0 || result.passed > result.total) {
      throw new Error('The backup has an invalid lab result.');
    }
    progress.labBest[lab.id] = { passed: result.passed, total: result.total };
  }
  for (const mode of modes) {
    if (data.sessions[mode] !== undefined) progress.sessions[mode] = readSession(data.sessions[mode], mode);
  }
  return progress;
}
