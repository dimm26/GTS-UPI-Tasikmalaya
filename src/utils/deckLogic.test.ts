import test from 'node:test';
import assert from 'node:assert/strict';
import { DECK_SLIDES, SCHOLARSHIPS } from '../data/slides';
import {
  countProgramsByJenjang,
  filterPrograms,
  filterScholarships,
  getAvailableJenjang,
  getTotalProgramCount,
  stepSlideIndex,
} from './deckLogic';

test('deck contains all 23 unique slides with non-empty voice scripts', () => {
  assert.equal(DECK_SLIDES.length, 23);
  const ids = new Set(DECK_SLIDES.map((s) => s.id));
  assert.equal(ids.size, 23);
  for (const slide of DECK_SLIDES) {
    assert.ok(slide.voiceLine.trim().length > 20, `Slide ${slide.id} missing voice script`);
    assert.ok(slide.title.trim().length > 0, `Slide ${slide.id} missing title`);
  }
});

test('program filter matches query and jenjang accurately', () => {
  const fip = DECK_SLIDES.find((s) => s.id === 'fip');
  assert.ok(fip && fip.programs);

  const s1Only = filterPrograms(fip.programs, '', 'S1');
  assert.equal(s1Only.length, 9);

  const bkSearch = filterPrograms(fip.programs, 'bimbingan', 'Semua');
  assert.equal(bkSearch.length, 3);

  const levels = getAvailableJenjang(fip.programs);
  assert.deepEqual(levels, ['S1', 'S2', 'S3']);

  const counts = countProgramsByJenjang(fip.programs);
  assert.equal(counts.S1, 9);
  assert.equal(counts.S2, 7);
  assert.equal(counts.S3, 5);
});

test('total study programs across faculties and Kamda is complete', () => {
  const total = getTotalProgramCount(DECK_SLIDES);
  // 9 faculties: 21+17+12+25+19+8+20+6+2 = 130
  // 5 Kamda: Tasik(6) + Cibiru(6) + Serang(5) + Purwakarta(5) + Sumedang(6) = 28
  assert.equal(total, 158);
});

test('scholarship filter narrows by category and search text', () => {
  assert.equal(SCHOLARSHIPS.length, 13);
  const bankItems = filterScholarships(SCHOLARSHIPS, '', 'Perbankan');
  assert.equal(bankItems.length, 3);
  const kipSearch = filterScholarships(SCHOLARSHIPS, 'kip', 'Semua');
  assert.equal(kipSearch.length, 1);
  assert.equal(kipSearch[0].name, 'KIP Kuliah');
});

test('slide navigation wraps cleanly in both directions', () => {
  assert.equal(stepSlideIndex(0, -1, 23), 22);
  assert.equal(stepSlideIndex(22, 1, 23), 0);
  assert.equal(stepSlideIndex(4, 1, 23), 5);
});
