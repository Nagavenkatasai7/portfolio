import { test } from 'node:test';
import assert from 'node:assert/strict';
import { experience, projects, person, stats, certifications, publications } from '../content/profile.js';
import { CHUNKS } from '../lib/knowledge.js';

const sentences = [...experience, ...projects].flatMap((x) => x.bullets.map((b) => b.text));

test('every bullet is a complete sentence', () => {
  for (const s of sentences) assert.match(s, /[.)]$/, s);
});

test('copy uses no gendered pronouns for Naga', () => {
  for (const s of [...sentences, person.summary]) assert.doesNotMatch(s, /\b(he|him|his|she|her|hers)\b/i, s);
});

test('experience bullets have unique ids', () => {
  const ids = [...experience, ...projects].flatMap((x) => x.bullets.map((b) => b.id));
  assert.equal(new Set(ids).size, ids.length);
});

// Everything the page and the AI Lab can say comes from these passages.
const corpus = CHUNKS.map((c) => c.text).join('\n');

test('nothing mentions work authorization (the resume has none)', () => {
  assert.doesNotMatch(corpus, /\b(OPT|STEM|visa|sponsor\w*|work authori[sz]ation|H-?1B|green card)\b/i);
});

test('removed resume claims stay removed', () => {
  for (const gone of [/co-?founder/i, /sole engineer/i, /mail agent/i, /citations/i, /claude code in action/i]) {
    assert.doesNotMatch(corpus, gone);
  }
});

test('KL University entry stays one general line with no specifics', () => {
  const klu = experience.find((j) => j.id === 'klu');
  assert.equal(klu.bullets.length, 1);
  assert.equal(klu.tags.length, 0);
  assert.equal(klu.intro, undefined);
  assert.doesNotMatch(corpus, /hair|decision tree|random forest|\bSVM\b|logistic regression|93%|89%/i);
});

test('hero stats match the resume: 5 papers, 2 first-author, 2 certifications', () => {
  assert.deepEqual(
    stats.map((s) => s.value),
    [5, 2, 2],
  );
  assert.equal(certifications.length, 2);
  assert.equal(publications.count, 5);
});
