import { objectives as originalObjectives } from './objectives.mjs';
import { expandedQuestions } from './bank.mjs';
import { addedQuestions, diagnostic } from './cases.mjs';

export const exam = {
  id: 'SY0-701',
  contentVersion: 1,
  durationMinutes: 90,
  objectivesUrl: 'https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/0f9b974d3b1837fe85ab8e6553f4d623/CompTIA-Security-Plus-SY0-701-Exam-Objectives.pdf',
  domains: [
    { id: '1', title: 'General security concepts', weight: 12, quota: 11 },
    { id: '2', title: 'Threats, vulnerabilities and mitigations', weight: 22, quota: 20 },
    { id: '3', title: 'Security architecture', weight: 18, quota: 16 },
    { id: '4', title: 'Security operations', weight: 28, quota: 25 },
    { id: '5', title: 'Security program management and oversight', weight: 20, quota: 18 },
  ],
};

const additions = [...expandedQuestions, ...addedQuestions];
export const objectives = originalObjectives.map(objective => ({
  ...objective,
  questions: [...objective.questions, ...additions.filter(q => q.objective === objective.id)],
}));
export const practice = objectives.flatMap(objective => objective.questions);
export const questionById = new Map([...practice, ...diagnostic].map(question => [question.id, question]));
export { diagnostic };
