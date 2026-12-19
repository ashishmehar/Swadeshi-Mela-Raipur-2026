export interface BilaspurGallery {
  id: string;
  day: string;
  startDate: string;
  date: string;
  dayName: string;
  title: string;
  description: string;
  culturalProgram: string;
  driveUrl: string;
  featured?: boolean;
}

export interface BilaspurCompetition {
  name: string;
  date: string;
  time: string;
  ageGroup?: string;
  note?: string;
}

export interface BilaspurScheduleDay {
  date: string;
  dayName: string;
  program: string[];
}

export const BILASPUR_SITE_CONFIG = {
  name: 'स्वदेशी मेला 2026',
  nameEn: 'Swadeshi Mela 2026',
  tagline: 'स्वावलंबन की ओर बढ़ता भारत',
  taglineEn: 'India Moving Towards Self-Reliance',
  description:
    'Explore cherished moments from Swadeshi Mela 2026 — seven days of culture, craft, and celebration at Science College Ground, Bilaspur.',
  url: 'https://memories.developerbilaspur.in',

  developerBilaspur: {
    name: 'Developer Bilaspur',
    tagline: "Bilaspur's Digital Studio",
    url: 'https://developerbilaspur.in',
  },

  localNews: {
    name: 'Local News Bilaspur',
    tagline: 'बिलासपुर की ताज़ा खबरें',
    url: 'https://localnews.developerbilaspur.in',
  },

  event: {
    nameHindi: 'स्वदेशी मेला',
    nameEnglish: 'Swadeshi Mela',
    year: '2026',
    dateHindi: '20 से 26 नवंबर 2026',
    dateEnglish: '20 – 26 November 2026',
    venueHindi: 'साइंस कॉलेज ग्राउंड, बिलासपुर',
    venueEnglish: 'Science College Ground, Bilaspur',
    timingHindi: 'दोपहर 2:00 बजे से रात्रि 11:00 बजे तक',
    timingEnglish: '2:00 PM – 11:00 PM Daily',
    inauguralHindi: 'उद्घाटन: 20 नवंबर 2026, सायं 7:00 बजे',
    inauguralEnglish: 'Inauguration: 20 November 2026, 7:00 PM',
  },

  organizer: {
    primary: 'CBMD',
    primaryFull: 'भारतीय विपणन विकास केंद्र',
    secondary: 'स्वदेशी जागरण मंच',
    tertiary: 'स्वर्णिम भारतवर्ष फाउंडेशन',
  },

  sponsors: [
    { name: 'SECL', fullName: 'South Eastern Coalfields Limited', type: 'sponsor' as const },
    { name: 'Adwait', fullName: 'Adwait', type: 'sponsor' as const },
    { name: 'Ranniti', fullName: 'Ranniti', type: 'digital-media' as const },
    { name: 'Yuthika Naturals', fullName: 'Yuthika Naturals', type: 'supported-by' as const },
  ],

  keyOrganizers: [
    { role: 'स्वागत समिति अध्यक्ष', name: 'प्रवीण झा' },
    { role: 'स्वागत समिति सचिव', name: 'कमल सोनी' },
    { role: 'मेला संरक्षक', name: 'डॉ. सुशील श्रीवास्तव' },
    { role: 'मेला संयोजक', name: 'गुलशन ऋषि' },
    { role: 'मेला सह-संयोजक', name: 'भृगुअवस्थी' },
    { role: 'मेला सह-संयोजक', name: 'नारायण गोस्वामी' },
  ],
};

export const BILASPUR_GALLERIES: BilaspurGallery[] = [
  {
    id: 'day-01',
    day: '01',
    startDate: '2026-11-20',
    date: '20 November 2026',
    dayName: 'शुक्रवार | Friday',
    title: 'Day 1',
    description: 'Photos from Day 1 of Swadeshi Mela 2026.',
    culturalProgram: 'नित्या खत्री प्रस्तुति',
    driveUrl:
      'https://drive.google.com/drive/folders/1zOWJrwFU16ZY0i5Rx72IAkAcn2yYaj1k?usp=sharing',
  },
  {
    id: 'day-02',
    day: '02',
    startDate: '2026-11-21',
    date: '21 November 2026',
    dayName: 'शनिवार | Saturday',
    title: 'Day 2',
    description: 'Photos from Day 2 of Swadeshi Mela 2026.',
    culturalProgram: 'अंकित निर्मलकर (गजल गायक) • तरंग बैंड GGDU',
    driveUrl:
      'https://drive.google.com/drive/folders/18iLQ11UgZtaIoTUwNbJCht2YnUItV5Jg?usp=sharing',
  },
  {
    id: 'day-03',
    day: '03',
    startDate: '2026-11-22',
    date: '22 November 2026',
    dayName: 'रविवार | Sunday',
    title: 'Day 3',
    description: 'Photos from Day 3 of Swadeshi Mela 2026.',
    culturalProgram: 'समूह नृत्य प्रतियोगिता',
    driveUrl:
      'https://drive.google.com/drive/folders/1KYcR7slg_7uq7Ms3kVfgrEnV3gs6g4uf?usp=drive_link',
  },
  {
    id: 'day-04',
    day: '04',
    startDate: '2026-11-23',
    date: '23 November 2026',
    dayName: 'सोमवार | Monday',
    title: 'Day 4',
    description: 'Photos from Day 4 of Swadeshi Mela 2026.',
    culturalProgram: 'वॉइस ऑफ बिलासपुर',
    driveUrl:
      'https://drive.google.com/drive/folders/1cfzlh80FycJz4PmXlXso3NGJYJMZvlwX?usp=sharing',
  },
  {
    id: 'day-05',
    day: '05',
    startDate: '2026-11-24',
    date: '24 November 2026',
    dayName: 'मंगलवार | Tuesday',
    title: 'Day 5',
    description: 'Photos from Day 5 of Swadeshi Mela 2026.',
    culturalProgram: 'राधिका पाखी (कथक) • रामायण नेताम (रंग झरना)',
    driveUrl:
      'https://drive.google.com/drive/folders/1wVVH3iiEq3uQtoVjJMRnPyA3IIGXjEOQ?usp=sharing',
  },
  {
    id: 'day-06',
    day: '06',
    startDate: '2026-11-25',
    date: '25 November 2026',
    dayName: 'बुधवार | Wednesday',
    title: 'Day 6',
    description: 'Photos from Day 6 of Swadeshi Mela 2026.',
    culturalProgram: 'प्रांतीय सांस्कृतिक समागम • चिन्हारी ग्रुप • रजनी रजक (लोकगायिका)',
    driveUrl:
      'https://drive.google.com/drive/folders/13aD8BmQTPYbasa6ftNnkjUrsY1LgOcyw?usp=sharing',
  },
  {
    id: 'day-07',
    day: '07',
    startDate: '2026-11-26',
    date: '26 November 2026',
    dayName: 'गुरुवार | Thursday',
    title: 'Day 7',
    description: 'Photos from Day 7 of Swadeshi Mela 2026.',
    culturalProgram: 'भगवत कश्यप (लोक संगम)',
    driveUrl:
      'https://drive.google.com/drive/folders/1wI__xBkvivXgTxCA4WnqQTi4XgfDbAHB?usp=sharing',
  },
  {
    id: 'day-08',
    day: '08',
    startDate: '2026-11-28',
    date: '28 November 2026',
    dayName: 'शुक्रवार | Friday',
    title: 'Day 8',
    description: 'Bonus photo collection from Swadeshi Mela 2026.',
    culturalProgram: 'विशेष संग्रह',
    driveUrl:
      'https://drive.google.com/drive/folders/1Xt9G2xE23Q9G-jkTCg1fiPgVQF_HfbxY?usp=sharing',
  },
  {
    id: 'all-photos',
    day: 'ALL',
    startDate: '2026-11-27',
    date: '20–26 November 2026',
    dayName: 'सम्पूर्ण संग्रह',
    title: 'All Photos',
    description: 'Complete photo collection from all 7 days of Swadeshi Mela 2026.',
    culturalProgram: 'सभी 7 दिनों की यादें',
    driveUrl:
      'https://drive.google.com/drive/folders/1Xt9G2xE23Q9G-jkTCg1fiPgVQF_HfbxY?usp=sharing',
    featured: true,
  },
];

export const BILASPUR_SCHEDULE: BilaspurScheduleDay[] = [
  { date: '20/11', dayName: 'शुक्रवार', program: ['नित्या खत्री प्रस्तुति'] },
  {
    date: '21/11',
    dayName: 'शनिवार',
    program: ['अंकित निर्मलकर (गजल गायक)', 'तरंग बैंड GGDU बिलासपुर'],
  },
  {
    date: '22/11',
    dayName: 'रविवार',
    program: ['समूह नृत्य प्रतियोगिता (विद्यालय एवं महाविद्यालय स्तर)'],
  },
  { date: '23/11', dayName: 'सोमवार', program: ['वॉइस ऑफ बिलासपुर'] },
  {
    date: '24/11',
    dayName: 'मंगलवार',
    program: [
      'राधिका पाखी (कथक नित्यांगना)',
      'शिव शक्ति कला संस्थान',
      'रामायण नेताम (रंग झरना)',
    ],
  },
  {
    date: '25/11',
    dayName: 'बुधवार',
    program: [
      'प्रांतीय सांस्कृतिक समागम',
      'चिन्हारी ग्रुप की प्रस्तुति',
      'रजनी रजक (लोकगायिका)',
    ],
  },
  { date: '26/11', dayName: 'गुरुवार', program: ['भगवत कश्यप (लोक संगम)'] },
];

export const BILASPUR_COMPETITIONS: BilaspurCompetition[] = [
  { name: 'शिशु वेशभूषा', date: '21 Nov', time: 'दोपहर 1 बजे', ageGroup: '1–4 वर्ष, 4–8 वर्ष' },
  { name: 'महिला पारंपरिक वेशभूषा', date: '21 Nov', time: 'दोपहर 3 बजे', ageGroup: '35 वर्ष से अधिक' },
  { name: 'रंग भरो प्रतियोगिता', date: '22 Nov', time: 'दोपहर 12 बजे', ageGroup: '2.5–5, 5–8 वर्ष' },
  { name: 'चित्रकला प्रतियोगिता', date: '22 Nov', time: 'दोपहर 12 बजे', ageGroup: '9–12 वर्ष' },
  { name: 'समूह नृत्य प्रतियोगिता', date: '22 Nov', time: 'शाम 6 बजे', ageGroup: 'विद्यालय एवं महाविद्यालय स्तर' },
  { name: 'व्यंजन प्रतियोगिता (मीठा)', date: '23 Nov', time: 'दोपहर 2–3 बजे', note: 'केवल महिलाओं के लिए' },
  { name: 'व्यंजन प्रतियोगिता (नमकीन)', date: '23 Nov', time: 'दोपहर 3–4 बजे', note: 'केवल महिलाओं के लिए' },
  { name: 'वॉइस ऑफ बिलासपुर', date: '23 Nov', time: 'शाम 6 बजे', ageGroup: '16–30 वर्ष' },
  { name: 'मेहंदी प्रतियोगिता', date: '24 Nov', time: 'दोपहर 1–3 बजे', ageGroup: '10–17 वर्ष, 17+ वर्ष' },
  { name: 'केश सज्जा प्रतियोगिता', date: '25 Nov', time: 'दोपहर 2–4 बजे' },
  { name: 'रंगोली प्रतियोगिता', date: '25 Nov', time: 'दोपहर 2–4 बजे', ageGroup: '10–17 वर्ष, 17+ वर्ष' },
];
