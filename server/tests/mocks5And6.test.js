import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HARD_MOCK_QUESTIONS } from '../src/seed/hardMockPaper.js';
import { MOCK_2027_QUESTIONS } from '../src/seed/mock2027Paper.js';
import { MOCK_3_QUESTIONS } from '../src/seed/mock3Paper.js';
import { MOCK_4_QUESTIONS } from '../src/seed/mock4Paper.js';
import { MOCK_5_QUESTIONS, MOCK_5_TEST_META } from '../src/seed/mock5Paper.js';
import { MOCK_6_QUESTIONS, MOCK_6_TEST_META } from '../src/seed/mock6Paper.js';
import { defaultNegativeMarks, validateQuestionRules } from '../src/modules/questions/questionRules.js';
import { evaluateQuestionQuality } from '../src/modules/content/questionQuality.js';
import { computeDistribution, validatePublishable, validateTestConfig } from '../src/modules/tests/testRules.js';

const seedSource = readFileSync(new URL('../src/seed/seed.js', import.meta.url), 'utf8');
const FORBIDDEN_LABEL = /\b(too hard|very hard|extra[- ]hard|hard|moderate|medium|easy)\b/i;

const PAPERS = [
  { name: 'Mock 5', meta: MOCK_5_TEST_META, questions: MOCK_5_QUESTIONS },
  { name: 'Mock 6', meta: MOCK_6_TEST_META, questions: MOCK_6_QUESTIONS },
];

for (const paper of PAPERS) {
  test(`${paper.name} has exact GATE CSE structure: 65 questions, 100 marks, 180 minutes`, () => {
    assert.equal(paper.questions.length, 65);
    assert.equal(paper.meta.durationMinutes, 180);
    assert.equal(paper.meta.kind, 'mock');
    assert.equal(paper.meta.mode, 'competitive');

    const ga = paper.questions.filter((q) => q.subject === 'General Aptitude');
    const cs = paper.questions.filter((q) => q.subject !== 'General Aptitude');

    assert.equal(ga.length, 10);
    assert.equal(ga.filter((q) => q.marks === 1).length, 5);
    assert.equal(ga.filter((q) => q.marks === 2).length, 5);
    assert.equal(ga.reduce((s, q) => s + q.marks, 0), 15);

    assert.equal(cs.length, 55);
    assert.equal(cs.filter((q) => q.marks === 1).length, 25);
    assert.equal(cs.filter((q) => q.marks === 2).length, 30);
    assert.equal(cs.reduce((s, q) => s + q.marks, 0), 85);

    assert.equal(paper.questions.reduce((s, q) => s + q.marks, 0), 100);
  });

  test(`${paper.name} metadata omits difficulty labels`, () => {
    assert.ok(!FORBIDDEN_LABEL.test(paper.meta.title), `${paper.name} title mentions difficulty: ${paper.meta.title}`);
    assert.ok(!FORBIDDEN_LABEL.test(paper.meta.description), `${paper.name} description mentions difficulty: ${paper.meta.description}`);
  });

  test(`${paper.name} covers all 12 subjects with valid seed.js names`, () => {
    const subjects = new Set(paper.questions.map((q) => q.subject));
    assert.equal(subjects.size, 12);
    for (const q of paper.questions) {
      assert.ok(seedSource.includes(`'${q.subject}'`), `subject missing in seed.js: ${q.subject}`);
      assert.ok(seedSource.includes(`'${q.topic}'`), `topic missing in seed.js: ${q.topic}`);
    }
  });

  test(`${paper.name} questions pass questionRules and quality checks`, () => {
    const statements = paper.questions.map((q) => q.statement.trim());
    assert.equal(new Set(statements).size, 65, `${paper.name} has duplicate statements`);

    for (const q of paper.questions) {
      const candidate = {
        type: q.type,
        statement: q.statement,
        code: q.code,
        options: q.options ?? [],
        correctOptions: q.correctOptions ?? [],
        natAnswer: q.natAnswer,
        marks: q.marks,
        negativeMarks: defaultNegativeMarks(q.type, q.marks),
        difficulty: q.difficulty,
        source: 'ADVANCED',
        status: 'published',
        verificationStatus: 'verified',
        explanation: q.explanation,
      };
      if (q.code !== undefined) assert.equal(typeof q.code, 'string', `code must be a string: ${q.statement}`);
      assert.deepEqual(validateQuestionRules(candidate), [], q.statement);
      const quality = evaluateQuestionQuality(candidate);
      assert.deepEqual(quality.errors, [], `${q.statement}: ${quality.errors.map((e) => e.message).join('; ')}`);
    }
  });

  test(`${paper.name} assembles into a valid publishable GATE full mock`, () => {
    const docs = paper.questions.map((q, i) => ({
      _id: `q-${paper.name}-${i}`,
      type: q.type,
      marks: q.marks,
      subjectId: q.subject,
      topicId: q.topic,
      status: 'published',
      visibility: 'public',
      source: 'ADVANCED',
    }));
    const ga = docs.filter((d) => d.subjectId === 'General Aptitude');
    const cs = docs.filter((d) => d.subjectId !== 'General Aptitude');
    const config = {
      kind: paper.meta.kind,
      mode: paper.meta.mode,
      durationMinutes: paper.meta.durationMinutes,
      sections: [
        { name: 'General Aptitude', questionIds: ga.map((q) => q._id) },
        { name: 'Computer Science and Information Technology', questionIds: cs.map((q) => q._id) },
      ],
    };
    assert.deepEqual(validateTestConfig(config), []);
    assert.deepEqual(validatePublishable(config, docs), []);
    const dist = computeDistribution(docs);
    assert.equal(dist.totalQuestions, 65);
    assert.equal(dist.totalMarks, 100);
  });
}

test('No duplicate statements across all 6 full-length mock papers', () => {
  const all = [
    ...HARD_MOCK_QUESTIONS,
    ...MOCK_2027_QUESTIONS,
    ...MOCK_3_QUESTIONS,
    ...MOCK_4_QUESTIONS,
    ...MOCK_5_QUESTIONS,
    ...MOCK_6_QUESTIONS,
  ];
  assert.equal(all.length, 390);
  const seen = new Set();
  for (const q of all) {
    const key = q.statement.trim();
    assert.ok(!seen.has(key), `Duplicate statement across mocks: ${key}`);
    seen.add(key);
  }
});
