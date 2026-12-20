import type { DeckSlide, Jenjang, ProgramItem, ScholarshipItem } from '../data/slides';

export function filterPrograms(
  programs: ProgramItem[],
  query: string,
  jenjangFilter: Jenjang | 'Semua'
): ProgramItem[] {
  const q = query.trim().toLowerCase();
  return programs.filter((program) => {
    const matchesLevel = jenjangFilter === 'Semua' || program.jenjang === jenjangFilter;
    const matchesQuery =
      !q ||
      program.name.toLowerCase().includes(q) ||
      program.jenjang.toLowerCase().includes(q);
    return matchesLevel && matchesQuery;
  });
}

export function getAvailableJenjang(programs: ProgramItem[]): Jenjang[] {
  const order: Jenjang[] = ['D4', 'S1', 'S2', 'S3', 'Profesi'];
  const present = new Set(programs.map((p) => p.jenjang));
  return order.filter((level) => present.has(level));
}

export function countProgramsByJenjang(programs: ProgramItem[]): Record<Jenjang, number> {
  const counts: Record<Jenjang, number> = {
    D4: 0,
    S1: 0,
    S2: 0,
    S3: 0,
    Profesi: 0,
  };
  for (const item of programs) {
    counts[item.jenjang] += 1;
  }
  return counts;
}

export function filterScholarships(
  items: ScholarshipItem[],
  query: string,
  category: ScholarshipItem['category'] | 'Semua'
): ScholarshipItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCat = category === 'Semua' || item.category === category;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.provider.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

export function stepSlideIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

export function getTotalProgramCount(slides: DeckSlide[]): number {
  let total = 0;
  for (const slide of slides) {
    if (slide.programs) {
      total += slide.programs.length;
    }
    if (slide.campuses) {
      for (const campus of slide.campuses) {
        total += campus.programs.length;
      }
    }
  }
  return total;
}
