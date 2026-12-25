export interface DailyAlbumLink {
  labelHi: string;
  labelEn: string;
  url: string;
}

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
  /** Optional multiple Google Drive links when a single day is split across folders */
  driveLinks?: DailyAlbumLink[];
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
  {
    id: 'day-3',
    dayNumber: 3,
    titleHi: 'दिन 3 — रंग सरोवर लोकमंच',
    titleEn: 'Day 3 — Rang Sarovar Lokmanch',
    dateLabel: '20/12/2026',
    dayNameHi: 'रविवार',
    dayNameEn: 'Sunday',
    highlightHi: 'रंग सरोवर - लोकमंच (श्री भूपेन्द्र साहू) · पंजाबी समाज · रंग भरो, चित्रकला एवं शिशु वेशभूषा प्रतियोगिता',
    highlightEn: 'Rang Sarovar Lokmanch (Bhupendra Sahu) · Punjabi Samaj · Coloring, Drawing & Kids Fancy Dress',
    driveUrl: 'https://drive.google.com/drive/folders/1KX7bJsKONMt1YfOgWseGsPRu4PU8b-Rl?usp=sharing',
  },
  {
    id: 'day-4',
    dayNumber: 4,
    titleHi: 'दिन 4 — एकल नृत्य एवं भरथरी गायन',
    titleEn: 'Day 4 — Solo Dance & Bharthari Singing',
    dateLabel: '21/12/2026',
    dayNameHi: 'सोमवार',
    dayNameEn: 'Monday',
    highlightHi: 'भरथरी गायन (श्रीमती अरुणिमा शर्मा) · एकल नृत्य · बंगाली समाज · मेहंदी एवं कलश सजाओ · परिसीमन विधेयक चर्चा',
    highlightEn: 'Bharthari Singing (Arunima Sharma) · Solo Dance · Bengali Samaj · Mehndi & Kalash Decoration · Delimitation Seminar',
    driveUrl: 'https://drive.google.com/drive/folders/1iBtbBvOCY0cApPhjuvjuF3d-aG6Mqrrw?usp=sharing',
    driveLinks: [
      {
        labelHi: 'फ़ोल्डर 1 (भाग 1)',
        labelEn: 'Folder 1 (Part 1)',
        url: 'https://drive.google.com/drive/folders/1iBtbBvOCY0cApPhjuvjuF3d-aG6Mqrrw?usp=sharing',
      },
      {
        labelHi: 'फ़ोल्डर 2 (भाग 2)',
        labelEn: 'Folder 2 (Part 2)',
        url: 'https://drive.google.com/drive/folders/10F6WLkVOtNCclEZrxv5vPQpSdA7whieV?usp=sharing',
      },
    ],
  },
  {
    id: 'day-5',
    dayNumber: 5,
    titleHi: 'दिन 5 — समूह नृत्य एवं रंगोली प्रतियोगिता',
    titleEn: 'Day 5 — Group Dance & Rangoli Contest',
    dateLabel: '22/12/2026',
    dayNameHi: 'मंगलवार',
    dayNameEn: 'Tuesday',
    highlightHi: 'समूह नृत्य प्रतियोगिता · महाराष्ट्रीयन समाज · रंगोली एवं स्वदेशी पारंपरिक वेशभूषा · उद्यमिता चुनौती एवं समाधान संगोष्ठी',
    highlightEn: 'Group Dance Competition · Maharashtrian Samaj · Rangoli & Traditional Attire · Entrepreneurship Seminar',
    driveUrl: 'https://drive.google.com/drive/folders/1Z8D5Q8rrDKI8ujCtwMguitw_wFhXFnp2?usp=sharing',
  },
  {
    id: 'day-6',
    dayNumber: 6,
    titleHi: 'दिन 6 — वाईस ऑफ रायपुर एवं कला प्रतियोगिताएँ',
    titleEn: 'Day 6 — Voice of Raipur & Art Contests',
    dateLabel: '23/12/2026',
    dayNameHi: 'बुधवार',
    dayNameEn: 'Wednesday',
    highlightHi: 'वाईस ऑफ रायपुर · शुभम शिक्षण एवं कला संस्थान · राजस्थानी समाज · Best out Waste क्राफ्ट एवं आरती थाली सजाओ',
    highlightEn: 'Voice of Raipur · Shubham Shikshan & Kala Sansthan · Rajasthani Samaj · Best out Waste Craft & Aarti Thali Decoration',
    driveUrl: 'https://drive.google.com/drive/folders/1_GMhZGwPS4nfB01RBhkKy8A2vFx3X4A-?usp=sharing',
  },
  {
    id: 'day-7',
    dayNumber: 7,
    titleHi: 'दिन 7 — तरंग बैंड एवं जसगीत प्रतियोगिता',
    titleEn: 'Day 7 — Tarang Band & Jasgeet Contest',
    dateLabel: '24/12/2026',
    dayNameHi: 'गुरुवार',
    dayNameEn: 'Thursday',
    highlightHi: 'रूद्र नृत्य संगीत कला निकेतन · तरंग बैंड (GGU बिलासपुर) · केरला समाज · निबंध, गुलदस्ता एवं जसगीत प्रतियोगिता · कुटुंब प्रबोधन',
    highlightEn: 'Rudra Nritya Sangeet Kala Niketan · Tarang Band (GGU Bilaspur) · Kerala Samaj · Essay, Bouquet & Jasgeet Contests · Kutumb Prabodhan',
    driveUrl: 'https://drive.google.com/drive/folders/1A1I8pkU68TVvcnSgpsws6_3iKikiW-nk?usp=sharing',
  },
  {
    id: 'day-8',
    dayNumber: 8,
    titleHi: 'दिन 8 — समापन संध्या: सूफी गायन एवं भजन जैमिंग',
    titleEn: 'Day 8 — Finale: Sufi Singing & Bhajan Jamming',
    dateLabel: '25/12/2026',
    dayNameHi: 'शुक्रवार',
    dayNameEn: 'Friday',
    highlightHi: 'सूफी गायन (श्री अंकित निर्मलकर) · भजन जैमिंग (श्री प्रशांत नीरज ठाकर) · आंध्रा समाज · समापन संध्या',
    highlightEn: 'Sufi Singing (Ankit Nirmalkar) · Bhajan Jamming (Prashant Neeraj Thakar) · Andhra Samaj · Closing Evening',
    driveUrl: 'https://drive.google.com/drive/folders/16M1qrSb3F9b2M1Qedc94HYpw4d-CDUhi?usp=sharing',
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

/** Returns all validated Google Drive links for a daily album */
export function getValidAlbumLinks(album: DailyAlbum): DailyAlbumLink[] {
  if (Array.isArray(album.driveLinks) && album.driveLinks.length > 0) {
    return album.driveLinks.filter((item) => isValidExternalUrl(item.url));
  }
  if (isValidExternalUrl(album.driveUrl)) {
    return [
      {
        labelHi: `दिन ${album.dayNumber} फ़ोटो फ़ोल्डर`,
        labelEn: `Day ${album.dayNumber} Photo Folder`,
        url: album.driveUrl,
      },
    ];
  }
  return [];
}
