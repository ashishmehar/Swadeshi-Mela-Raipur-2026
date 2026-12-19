export interface DailyAlbum {
  id: string;
  dayNumber: number;
  titleHi: string;
  titleEn: string;
  dateLabel: string;
  dayNameHi: string;
  dayNameEn: string;
  highlightHi: string;
  highlightEn: string;
  /** Paste the public Google Drive folder/file link here once uploaded */
  driveUrl: string;
  /** Optional photo count note, e.g. "120+ फ़ोटो" */
  noteHi?: string;
  noteEn?: string;
}

/**
 * Optional master Google Drive folder containing all days of Swadeshi Mela Raipur 2026.
 * Leave empty ("") if linking each day individually.
 */
export const DRIVE_MASTER_FOLDER_URL = '';

/**
 * Published daily photo albums.
 * Currently showing Day 1 only — uncomment or add upcoming days below as they are uploaded.
 */
export const INITIAL_DAILY_ALBUMS: DailyAlbum[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    titleHi: 'दिन 1 — उद्घाटन संध्या',
    titleEn: 'Day 1 — Opening Evening',
    dateLabel: '18/12/2026',
    dayNameHi: 'शुक्रवार',
    dayNameEn: 'Friday',
    highlightHi: 'संगीतात्मक रूपक दत्तोपंत ठेंगड़ी · जय दुर्गा पंडवानी समिति (श्री दुर्गा साहू)',
    highlightEn: 'Musical Feature on Dattopant Thengadi · Jai Durga Pandwani Samiti',
    driveUrl: 'https://drive.google.com/drive/folders/17JRtV5ocpCDC404EvItOYKd8ad8EfExC?usp=sharing',
  },
  {
    id: 'day-2',
    dayNumber: 2,
    titleHi: 'दिन 2 — स्टार नाईट एवं प्रतियोगिताएँ',
    titleEn: 'Day 2 — Star Night & Contests',
    dateLabel: '19/12/2026',
    dayNameHi: 'शनिवार',
    dayNameEn: 'Saturday',
    highlightHi: 'स्टार नाईट (श्री अनुराग शर्मा) · उड़िया समाज · व्यंजन एवं युगल जोड़ी प्रतियोगिता',
    highlightEn: 'Star Night (Anurag Sharma) · Odia Samaj · Culinary & Couple Contest',
    driveUrl: 'https://drive.google.com/drive/folders/1XLYrCg2-GIj2zI9Rckoi90zJEiVAvuxg?usp=sharing',
  },
];

/*
 * Upcoming days template — add to INITIAL_DAILY_ALBUMS above when ready:
 *
 * {
 *   id: 'day-2',
 *   dayNumber: 2,
 *   titleHi: 'दिन 2 — स्टार नाईट एवं प्रतियोगिताएँ',
 *   titleEn: 'Day 2 — Star Night & Contests',
 *   dateLabel: '19/12/2026',
 *   dayNameHi: 'शनिवार',
 *   dayNameEn: 'Saturday',
 *   highlightHi: 'स्टार नाईट (श्री अनुराग शर्मा) · उड़िया समाज · व्यंजन एवं युगल जोड़ी प्रतियोगिता',
 *   highlightEn: 'Star Night (Anurag Sharma) · Odia Samaj · Culinary & Couple Contest',
 *   driveUrl: '',
 * },
 */

/** Strict URL validation to block javascript: or malformed URLs */
export function isValidExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
