import test from 'node:test';
import assert from 'node:assert/strict';
import { jobTermCoverage } from './job-term-coverage.mjs';

test('matches two of three supplied job terms deterministically', () => {
  const input = 'A fictional researcher used SQL and Python.';
  const terms = ['SQL', 'Python', 'Kubernetes'];
  const expected = { matched: ['sql', 'python'], missing: ['kubernetes'], coveragePercent: 67 };
  assert.deepEqual(jobTermCoverage(input, terms), expected);
  assert.deepEqual(jobTermCoverage(input, terms), expected);
});

test('deduplicates case and normalizes whitespace', () => {
  assert.deepEqual(jobTermCoverage('Used POWER\nBI.', ['Power BI', ' power bi ', 'Excel']), {
    matched: ['power bi'], missing: ['excel'], coveragePercent: 50,
  });
});

test('uses boundaries and escapes punctuation', () => {
  assert.deepEqual(jobTermCoverage('NoSQL and C++', ['SQL', 'C++']), {
    matched: ['c++'], missing: ['sql'], coveragePercent: 50,
  });
});

test('no required terms does not invent a perfect score', () => {
  assert.equal(jobTermCoverage('Some content', []).coveragePercent, null);
  assert.throws(() => jobTermCoverage('Some content', 'SQL'), TypeError);
});
