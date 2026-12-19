export interface CulturalProgram {
  id: string;
  dateKey: string;
  dateLabel: string;
  day: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProvincialGathering {
  id: string;
  dateLabel: string;
  day: string;
  community: string;
}

export interface SeminarSession {
  id: string;
  dayNumber: string;
  monthYear: string;
  topic: string;
}

export interface CompetitionItem {
  id: string;
  title: string;
  dateKey: string;
  dateLabel: string;
  day: string;
  time: string;
  category: string;
  group: 'कला एवं सृजन' | 'नृत्य एवं संगीत' | 'वेशभूषा एवं शैली' | 'पाककला एवं लेखन';
}

export interface GuestItem {
  name: string;
  designation: string;
  subRole?: string;
}

export interface GuestGroup {
  id: string;
  titleHi: string;
  titleEn: string;
  members: GuestItem[];
  columns: 2 | 3 | 4;
}

export interface HostItem {
  name: string;
  role: string;
  org?: string;
}

export interface CommitteeGroup {
  id: string;
  titleHi: string;
  titleEn: string;
  members: string[];
  featured?: boolean;
}

export interface OfficeBearer {
  role: string;
  name: string;
}

export interface BrochureSheet {
  id: 'guests' | 'programs' | 'committee';
  sheetNumber: string;
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
}

export const RAIPUR_META = {
  cityHi: 'रायपुर',
  cityEn: 'Raipur',
  year: '2026',
  titleHi: 'स्वदेशी मेला — रायपुर 2026',
  titleEn: 'Swadeshi Mela — Raipur 2026',
  dateRangeHi: '18 दिसंबर – 25 दिसंबर 2026',
  dateRangeEn: 'December 18 – 25, 2026',
  venueHi: 'साइंस कॉलेज मैदान, जी.ई. रोड, रायपुर (छ.ग.)',
  venueEn: 'Science College Ground, G.E. Road, Raipur (C.G.)',
  timingHi: 'दोपहर 2:00 से रात 10:00 बजे तक',
  timingEn: '2:00 PM – 10:00 PM Daily',
  entryHi: 'निःशुल्क प्रवेश',
  entryEn: 'Free Entry',
  themeHi: 'स्वावलंबन की ओर बढ़ता भारत',
  themeEn: 'India Moving Towards Self-Reliance',
  organizerHi: 'भारतीय विपणन विकास केन्द्र',
  organizerEn: 'Bharatiya Vipanan Vikas Kendra',
  invitationHi: 'आप सादर आमंत्रित है',
  invitationEn: 'You are cordially invited',
};

export const RAIPUR_BROCHURES: BrochureSheet[] = [
  {
    id: 'guests',
    sheetNumber: 'पत्रक 01',
    titleHi: 'आमंत्रित अतिथिगण एवं विनीत',
    titleEn: 'Invited Dignitaries & Hosts',
    captionHi: 'मुख्य अतिथि, मंत्रीगण, सांसद, विधायक एवं मंडल अध्यक्ष',
    captionEn: 'Chief Guests, Ministers, MPs, MLAs & Board Chairpersons',
  },
  {
    id: 'programs',
    sheetNumber: 'पत्रक 02',
    titleHi: 'प्रतियोगिताएँ, सांस्कृतिक संध्या एवं संगोष्ठी',
    titleEn: 'Competitions, Cultural Evenings & Seminars',
    captionHi: 'आधिकारिक कार्यक्रम पत्रक · 18–25 दिसंबर 2026',
    captionEn: 'Official schedule card · Dec 18–25, 2026',
  },
  {
    id: 'committee',
    sheetNumber: 'पत्रक 03',
    titleHi: 'स्वदेशी मेला आयोजन समिति',
    titleEn: 'Swadeshi Mela Organizing Committee',
    captionHi: 'संरक्षक मंडल, पदाधिकारी, महिला समिति, सीबीएमडी एवं संगवारी टीम',
    captionEn: 'Patrons, Office Bearers, Mahila Samiti, CBMD & Sangwari Teams',
  },
];

export const RAIPUR_HOSTS: HostItem[] = [
  { name: 'केदारनाथ गुप्ता', role: 'अध्यक्ष - स्वागत समिति' },
  { name: 'डॉ ईला गुप्ता', role: 'सचिव - स्वागत समिति' },
  { name: 'जसप्रीत सिंह सलूजा', role: 'मेला संयोजक' },
  { name: 'मनीष प्रजापति', role: 'मेला सहसंयोजक' },
  { name: 'सुब्रत चाकी', role: 'प्रबंधक', org: 'भारतीय विपणन विकास केन्द्र' },
];

export const RAIPUR_CULTURAL_EVENINGS: CulturalProgram[] = [
  {
    id: 'eve-18',
    dateKey: '2026-12-18',
    dateLabel: '18/12/2026',
    day: 'शुक्रवार',
    highlights: [
      'संगीतात्मक रूपक दत्तोपंत ठेंगड़ी',
      'जय दुर्गा पंडवानी समिति (श्री दुर्गा साहू)',
    ],
    featured: true,
  },
  {
    id: 'eve-19',
    dateKey: '2026-12-19',
    dateLabel: '19/12/2026',
    day: 'शनिवार',
    highlights: ['स्टार नाईट (श्री अनुराग शर्मा)'],
    featured: true,
  },
  {
    id: 'eve-20',
    dateKey: '2026-12-20',
    dateLabel: '20/12/2026',
    day: 'रविवार',
    highlights: ['रंग सरोवर - लोकमंच (श्री भूपेन्द्र साहू)'],
  },
  {
    id: 'eve-21',
    dateKey: '2026-12-21',
    dateLabel: '21/12/2026',
    day: 'सोमवार',
    highlights: [
      'एकल नृत्य प्रतियोगिता',
      'भरथरी गायन (श्रीमती अरुणिमा शर्मा)',
    ],
  },
  {
    id: 'eve-22',
    dateKey: '2026-12-22',
    dateLabel: '22/12/2026',
    day: 'मंगलवार',
    highlights: ['समूह नृत्य प्रतियोगिता'],
  },
  {
    id: 'eve-23',
    dateKey: '2026-12-23',
    dateLabel: '23/12/2026',
    day: 'बुधवार',
    highlights: [
      'वाइस आफ रायपुर प्रतियोगिता',
      'शुभम शिक्षण एवं कला संस्थान',
    ],
  },
  {
    id: 'eve-24',
    dateKey: '2026-12-24',
    dateLabel: '24/12/2026',
    day: 'गुरुवार',
    highlights: [
      'रूद्र नृत्य संगीत कला निकेतन',
      'तरंग बैंड गुरू घासीदास वि.वि बिलासपुर',
    ],
  },
  {
    id: 'eve-25',
    dateKey: '2026-12-25',
    dateLabel: '25/12/2026',
    day: 'शुक्रवार',
    highlights: [
      'सूफी गायन (श्री अंकित निर्मलकर)',
      'भजन जेंमिंग (श्री प्रशांत नीरज ठाकर)',
    ],
    featured: true,
  },
];

export const RAIPUR_PROVINCIAL_GATHERINGS: ProvincialGathering[] = [
  { id: 'prov-19', dateLabel: '19/12/2026', day: 'शनिवार', community: 'उड़िया समाज' },
  { id: 'prov-20', dateLabel: '20/12/2026', day: 'रविवार', community: 'पंजाबी समाज' },
  { id: 'prov-21', dateLabel: '21/12/2026', day: 'सोमवार', community: 'बंगाली समाज' },
  { id: 'prov-22', dateLabel: '22/12/2026', day: 'मंगलवार', community: 'महाराष्ट्रीयन समाज' },
  { id: 'prov-23', dateLabel: '23/12/2026', day: 'बुधवार', community: 'राजस्थानी समाज' },
  { id: 'prov-24', dateLabel: '24/12/2026', day: 'गुरुवार', community: 'केरला समाज' },
  { id: 'prov-25', dateLabel: '25/12/2026', day: 'शुक्रवार', community: 'आंध्रा समाज' },
];

export const RAIPUR_SEMINARS: SeminarSession[] = [
  { id: 'sem-21', dayNumber: '21', monthYear: 'दिसंबर 2026', topic: 'परिसीमन विधेयक चर्चा' },
  { id: 'sem-22', dayNumber: '22', monthYear: 'दिसंबर 2026', topic: 'उद्यमिता चुनौती एवं समाधान' },
  { id: 'sem-23', dayNumber: '23', monthYear: 'दिसंबर 2026', topic: 'विकसित भारत का आधार नशा मुक्त युवा' },
  { id: 'sem-24', dayNumber: '24', monthYear: 'दिसंबर 2026', topic: 'कुटुंब प्रबोधन' },
];

export const COMPETITION_DAYS = [
  { key: 'all', labelHi: 'सभी दिन', labelEn: 'All Days' },
  { key: '2026-12-19', labelHi: '19 दिसंबर', labelEn: 'Dec 19' },
  { key: '2026-12-20', labelHi: '20 दिसंबर', labelEn: 'Dec 20' },
  { key: '2026-12-21', labelHi: '21 दिसंबर', labelEn: 'Dec 21' },
  { key: '2026-12-22', labelHi: '22 दिसंबर', labelEn: 'Dec 22' },
  { key: '2026-12-23', labelHi: '23 दिसंबर', labelEn: 'Dec 23' },
  { key: '2026-12-24', labelHi: '24 दिसंबर', labelEn: 'Dec 24' },
];

export const RAIPUR_COMPETITIONS: CompetitionItem[] = [
  {
    id: 'comp-1',
    title: 'व्यंजन प्रतियोगिता',
    dateKey: '2026-12-19',
    dateLabel: '19 दिसंबर 2026',
    day: 'शनिवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'मीठा, नमकीन',
    group: 'पाककला एवं लेखन',
  },
  {
    id: 'comp-2',
    title: 'युगल जोड़ी प्रतियोगिता',
    dateKey: '2026-12-19',
    dateLabel: '19 दिसंबर 2026',
    day: 'शनिवार',
    time: 'दोपहर 3:30 बजे से',
    category: '20 से 40 वर्ष, 40 वर्ष से अधिक',
    group: 'वेशभूषा एवं शैली',
  },
  {
    id: 'comp-3',
    title: 'रंग भरो प्रतियोगिता',
    dateKey: '2026-12-20',
    dateLabel: '20 दिसंबर 2026',
    day: 'रविवार',
    time: 'दोपहर 12:00 बजे से',
    category: 'नर्सरी से कक्षा 1, कक्षा 2 से 4',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-4',
    title: 'चित्रकला प्रतियोगिता',
    dateKey: '2026-12-20',
    dateLabel: '20 दिसंबर 2026',
    day: 'रविवार',
    time: 'दोपहर 12:00 बजे से',
    category: 'कक्षा 5 से 8, कक्षा 9 से 12',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-5',
    title: 'शिशु वेशभूषा प्रतियोगिता',
    dateKey: '2026-12-20',
    dateLabel: '20 दिसंबर 2026',
    day: 'रविवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'आयु 1 से 4 वर्ष, 4 से 8 वर्ष',
    group: 'वेशभूषा एवं शैली',
  },
  {
    id: 'comp-6',
    title: 'मेहंदी प्रतियोगिता',
    dateKey: '2026-12-21',
    dateLabel: '21 दिसंबर 2026',
    day: 'सोमवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'आयु 10 से 17 वर्ष, 17 वर्ष से अधिक',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-7',
    title: 'कलश सजाओ प्रतियोगिता',
    dateKey: '2026-12-21',
    dateLabel: '21 दिसंबर 2026',
    day: 'सोमवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'खुला वर्ग',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-8',
    title: 'एकल नृत्य प्रतियोगिता',
    dateKey: '2026-12-21',
    dateLabel: '21 दिसंबर 2026',
    day: 'सोमवार',
    time: 'सायं 7:00 बजे से',
    category: 'विद्यालय, महाविद्यालय',
    group: 'नृत्य एवं संगीत',
  },
  {
    id: 'comp-9',
    title: 'रंगोली प्रतियोगिता',
    dateKey: '2026-12-22',
    dateLabel: '22 दिसंबर 2026',
    day: 'मंगलवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'आयु 12 वर्ष तक, 12 वर्ष से अधिक',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-10',
    title: 'स्वदेशी पारंपरिक वेशभूषा',
    dateKey: '2026-12-22',
    dateLabel: '22 दिसंबर 2026',
    day: 'मंगलवार',
    time: 'दोपहर 4:00 बजे से',
    category: 'आयु 25 वर्ष से अधिक',
    group: 'वेशभूषा एवं शैली',
  },
  {
    id: 'comp-11',
    title: 'समूह नृत्य प्रतियोगिता',
    dateKey: '2026-12-22',
    dateLabel: '22 दिसंबर 2026',
    day: 'मंगलवार',
    time: 'सायं 7:00 बजे से',
    category: 'विद्यालय, महाविद्यालय',
    group: 'नृत्य एवं संगीत',
  },
  {
    id: 'comp-12',
    title: 'Best out Waste क्राफ्ट प्रतियोगिता',
    dateKey: '2026-12-23',
    dateLabel: '23 दिसंबर 2026',
    day: 'बुधवार',
    time: 'दोपहर 1:00 बजे से',
    category: 'आयु 6 से 12 वर्ष तक, 12 वर्ष से अधिक',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-13',
    title: 'आरती थाली सजाओ',
    dateKey: '2026-12-23',
    dateLabel: '23 दिसंबर 2026',
    day: 'बुधवार',
    time: 'दोपहर 3:30 बजे से',
    category: 'खुला वर्ग',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-14',
    title: 'वाईस ऑफ रायपुर',
    dateKey: '2026-12-23',
    dateLabel: '23 दिसंबर 2026',
    day: 'बुधवार',
    time: 'सायं 7:00 बजे से',
    category: 'आयु 12 से 25 वर्ष',
    group: 'नृत्य एवं संगीत',
  },
  {
    id: 'comp-15',
    title: 'निबंध प्रतियोगिता',
    dateKey: '2026-12-24',
    dateLabel: '24 दिसंबर 2026',
    day: 'गुरुवार',
    time: 'दोपहर 1:00 बजे से',
    category: 'विद्यालय, महाविद्यालय',
    group: 'पाककला एवं लेखन',
  },
  {
    id: 'comp-16',
    title: 'गुलदस्ता बनाओ प्रतियोगिता',
    dateKey: '2026-12-24',
    dateLabel: '24 दिसंबर 2026',
    day: 'गुरुवार',
    time: 'दोपहर 2:00 बजे से',
    category: 'वास्तविक फूल, प्लास्टिक',
    group: 'कला एवं सृजन',
  },
  {
    id: 'comp-17',
    title: 'जसगीत प्रतियोगिता',
    dateKey: '2026-12-24',
    dateLabel: '24 दिसंबर 2026',
    day: 'गुरुवार',
    time: 'दोपहर 3:30 बजे से',
    category: 'खुला वर्ग',
    group: 'नृत्य एवं संगीत',
  },
];

export const RAIPUR_GUEST_GROUPS: GuestGroup[] = [
  {
    id: 'lead',
    titleHi: 'प्रमुख अतिथिगण',
    titleEn: 'Chief Dignitaries',
    columns: 2,
    members: [
      {
        name: 'माननीय विष्णुदेव साय',
        designation: 'मुख्यमंत्री - छ.ग. शासन',
      },
      {
        name: 'माननीय तोखन साहू',
        designation: 'केन्द्रीय राज्य मंत्री - आवास और शहरी कार्य मंत्रालय',
        subRole: 'भारत सरकार',
      },
      {
        name: 'माननीय अरुण साव',
        designation: 'उप-मुख्यमंत्री',
        subRole: 'मंत्री - लोक निर्माण, लोक स्वास्थ्य यांत्रिकी, नगरीय प्रशासन, छ.ग. शासन',
      },
      {
        name: 'माननीय विजय शर्मा',
        designation: 'उप-मुख्यमंत्री',
        subRole: 'मंत्री - गृह, जेल, पंचायत, ग्रामीण विकास, छ.ग. शासन',
      },
    ],
  },
  {
    id: 'ministers-mps',
    titleHi: 'कैबिनेट मंत्री एवं सांसदगण',
    titleEn: 'Cabinet Ministers & Members of Parliament',
    columns: 2,
    members: [
      {
        name: 'माननीय रामविचार नेताम',
        designation: 'मंत्री - आदिम जाति विकास, अनुसूचित जाति विकास, कृषि विकास एवं कृषक कल्याण',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'माननीय बृजमोहन अग्रवाल',
        designation: 'सांसद - लोकसभा, रायपुर',
      },
      {
        name: 'माननीय केदार कश्यप',
        designation: 'मंत्री - वन, परिवहन एवं जलवायु परिवर्तन',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'माननीय टंकराम वर्मा',
        designation: 'मंत्री - राजस्व एवं आपदा प्रबंधन विभाग',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'माननीय ओ.पी. चौधरी',
        designation: 'वित्त मंत्री - वाणिज्यिक कर',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'माननीय राजेश अग्रवाल',
        designation: 'मंत्री - पर्यटन, संस्कृति, धार्मिक न्यास एवं धर्मस्व',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'माननीय गुरु खुशवंत साहेब',
        designation: 'मंत्री - कौशल विकास, तकनीकी शिक्षा एवं रोजगार तथा अनुसूचित जाति विकास',
        subRole: 'छ.ग. शासन',
      },
      {
        name: 'श्रीमती लक्ष्मी वर्मा',
        designation: 'माननीय सांसद - राज्य सभा छ.ग.',
      },
    ],
  },
  {
    id: 'mlas-civic',
    titleHi: 'विधायक एवं नगर पालिक निगम प्रतिनिधि',
    titleEn: 'MLAs & Municipal Corporation Leaders',
    columns: 2,
    members: [
      {
        name: 'माननीय सुनील सोनी',
        designation: 'विधायक - रायपुर दक्षिण',
      },
      {
        name: 'माननीय राजेश मूणत',
        designation: 'विधायक - रायपुर पश्चिम',
      },
      {
        name: 'माननीय पुरन्दर मिश्रा',
        designation: 'विधायक - रायपुर उत्तर',
      },
      {
        name: 'माननीय मोतीलाल साहू',
        designation: 'विधायक - रायपुर ग्रामीण',
      },
      {
        name: 'माननीय सूर्यकांत राठौर',
        designation: 'सभापति - नगर पालिक निगम, रायपुर छ.ग.',
      },
      {
        name: 'श्रीमती मीनल चौबे',
        designation: 'माननीय महापौर - नगर पालिक निगम, रायपुर छ.ग.',
      },
    ],
  },
  {
    id: 'boards',
    titleHi: 'आयोग, मंडल एवं निगम अध्यक्षगण',
    titleEn: 'Commission, Board & Corporation Chairpersons',
    columns: 3,
    members: [
      {
        name: 'माननीय संजय श्रीवास्तव',
        designation: 'अध्यक्ष - नागरिक आपूर्ति निगम छ.ग.',
      },
      {
        name: 'माननीय अमरजीत सिंह छाबड़ा',
        designation: 'अध्यक्ष - राज्य अल्पसंख्यक आयोग छ.ग.',
      },
      {
        name: 'माननीय अनुराग सिंह देव',
        designation: 'अध्यक्ष - छ.ग. गृह निर्माण एवं अधोसंरचना मंडल',
      },
      {
        name: 'माननीय केदारनाथ गुप्ता',
        designation: 'अध्यक्ष - छ.ग. राज्य सहकारी बैंक मर्यादित',
      },
      {
        name: 'माननीय राम प्रताप सिंह',
        designation: 'अध्यक्ष - छ.ग. सन्निर्माण कर्मकार कल्याण मंडल',
      },
      {
        name: 'श्रीमती वर्णिका शर्मा',
        designation: 'अध्यक्ष - छ.ग. राज्य बाल संरक्षण आयोग',
      },
      {
        name: 'श्रीमती ममता साहू',
        designation: 'अध्यक्ष - छ.ग. राज्य महिला आयोग',
      },
      {
        name: 'माननीय प्रफुल्ल विश्वकर्मा',
        designation: 'अध्यक्ष - लौह शिल्पकार विकास बोर्ड',
      },
      {
        name: 'माननीय लोकेश कावड़िया',
        designation: 'अध्यक्ष - छ.ग. राज्य दिव्यांगजन वित्त एवं विकास निगम',
      },
      {
        name: 'माननीय राजीव अग्रवाल',
        designation: 'अध्यक्ष - छ.ग. राज्य औद्योगिक विकास निगम',
      },
    ],
  },
];

export const RAIPUR_OFFICE_BEARERS: OfficeBearer[] = [
  { role: 'स्वागत समिति अध्यक्ष', name: 'श्री केदारनाथ गुप्ता' },
  { role: 'स्वागत समिति सचिव', name: 'डॉ ईला गुप्ता' },
  { role: 'मेला संयोजक', name: 'श्री जसप्रीत सिंह सलूजा' },
  { role: 'मेला सह-संयोजक', name: 'श्री मनीष प्रजापति' },
  { role: 'महिला प्रतियोगिता प्रमुख', name: 'श्रीमती मनीषा सिंह' },
];

export const RAIPUR_COMMITTEE_GROUPS: CommitteeGroup[] = [
  {
    id: 'patrons',
    titleHi: 'संरक्षक मंडल',
    titleEn: 'Board of Patrons',
    featured: true,
    members: [
      'श्री डॉ. राजेन्द्र दुबे',
      'श्री मोहन पवार',
      'श्री गोपाल कृष्ण अग्रवाल',
      'श्री उमेश अग्रवाल',
      'श्री सुशील मलानी',
      'श्री जगदीश पटेल',
      'श्री प्रवीण मेशरी',
      'श्रीमती शीला शर्मा',
      'श्रीमती सुलोचना बंका',
      'श्री अमर बंसल',
      'श्री युगबोध अग्रवाल',
      'श्री अमरजीत सिंह छाबड़ा',
    ],
  },
  {
    id: 'mahila-samiti',
    titleHi: 'महिला समिति',
    titleEn: 'Women’s Committee',
    members: [
      'श्रीमती शताब्दी पांडे',
      'श्रीमती इन्दिरा जैन',
      'श्रीमती सुचित्रा चिंतावार',
      'श्रीमती अर्चना भाकरे',
      'श्रीमती शोभा पंडित',
      'श्रीमती निधि झा',
      'श्रीमती सुनिता चंसोरिया',
      'श्रीमती सुचित्रा वर्धन',
      'श्रीमती सुमन मुथा',
      'श्रीमती भारती बागल',
      'श्रीमती नीलम सिंह',
      'श्रीमती शकुन्तला श्रीवास',
      'श्रीमती लक्ष्मी जिलहरे',
      'श्रीमती नेहा ठाकुर',
      'डॉ. तृष्णा साहू',
      'श्रीमती रेखा शर्मा',
      'कु. पूजा मोहिते',
    ],
  },
  {
    id: 'mahila-members',
    titleHi: 'सदस्याएँ (महिला आयोजन सहभागिता)',
    titleEn: 'Women Organizing Members',
    members: [
      'श्रीमती वंदना ठाकुर',
      'श्रीमती कमल रंधावा',
      'श्रीमती अर्चना बोरा',
      'श्रीमती संध्या बोडले',
      'श्रीमती गौरी राव',
      'श्रीमती मालती माहुले',
      'श्रीमती सुषमा झा',
      'श्रीमती हेमलता देवांगन',
      'श्रीमती उमा शुक्ला',
      'श्रीमती ज्योति देवांगन',
      'श्रीमती कामाख्या मिसार',
      'श्रीमती चंद्रकला क्षत्री',
      'श्रीमती आरती दुबे',
      'श्रीमती बिंदु छोकरा',
      'श्रीमती सुमन सिंह',
      'श्रीमती अमृता श्रीवास्तव',
      'श्रीमती लक्ष्मी यादव',
      'श्रीमती नूतन पाटोडे',
      'श्रीमती लता चौधरी',
      'श्रीमती सरिता पटेल',
      'कु. आकृति देवांगन',
      'श्रीमती साधना चक्रवर्ती',
      'श्रीमती शिल्पी सोनवानी प्रधान',
      'श्रीमती खुशबू शर्मा',
      'श्रीमती धनेश्वरी बघोर',
      'श्रीमती हर्षिता लांजेवार',
      'श्रीमती मेरी फ्रांसिस',
      'श्रीमती सुनीता पाठक',
      'श्रीमती दुलारी शांडिल्य',
      'श्रीमती शशि यादव',
      'श्रीमती सुनीता जैन',
      'श्रीमती हर्षिला रुपाली शर्मा',
      'श्रीमती अंजलि देशपांडे',
      'श्रीमती रत्ना ठाकुर',
      'श्रीमती निशा समुद्रकर',
      'श्रीमती शीला प्रजापति',
      'श्रीमती सविता मौर्य',
      'श्रीमती सीमा शर्मा',
      'श्रीमती नंदिनी ठाकुर',
      'श्रीमती अन्नपूर्णा शर्मा',
      'श्रीमती सीमा भगत',
      'श्रीमती सीमा कंटककार',
      'श्रीमती कल्पना चाकी',
      'श्रीमती गौरी अवधिया',
      'श्रीमती अरुणा यादव',
      'श्रीमती तुलिका पांडे',
      'श्रीमती प्रीतिदास मिश्रा',
      'श्रीमती प्रिया सिंह',
      'श्रीमती सुनंदा बघेल',
      'श्रीमती गायत्री पटवा',
      'श्रीमती मंजूषा संत',
      'श्रीमती श्रद्धा श्रीवास्तव',
      'श्रीमती ज्योति सरकार',
      'श्रीमती स्वाति शर्मा',
      'श्रीमती आराधना झा',
      'श्रीमती ललिता वर्मा',
      'श्रीमती भारती राठौर',
      'श्रीमती रितु साहू',
      'श्रीमती बिन्नी तिवारी',
      'श्रीमती हेमलता महाजन',
      'श्रीमती ज्योति सिंह ठाकर',
      'श्रीमती जयश्री सोनी',
      'श्रीमती लता लांजेवार',
      'श्रीमती पद्मा साहू',
      'श्रीमती कीर्ति ताम्रकार',
      'श्रीमती रेखा सोलंकी',
      'श्रीमती मीना अग्रवाल',
      'श्रीमती नीतू भोई',
      'श्रीमती मंजरी बक्षि',
      'श्रीमती अनामिका महानंद',
      'श्रीमती चांदनी देवांगन',
      'श्रीमती प्रभा साहू',
      'श्रीमती अरुणा दुबे',
      'श्रीमती सुषमा पटनायक',
      'श्रीमती स्नेहा साहू',
      'श्रीमती सुमन अग्रवाल',
      'श्रीमती उमा शर्मा',
      'श्रीमती प्रियंका अग्रवाल',
      'श्रीमती अनीता वर्मा',
      'श्रीमती नीतू अग्रवाल',
      'श्रीमती शिल्पा शर्मा',
      'श्रीमती सत्य सरोज',
      'श्रीमती उमा स्वामी',
    ],
  },
  {
    id: 'general-members',
    titleHi: 'सदस्य (आयोजन समिति)',
    titleEn: 'Organizing Committee Members',
    members: [
      'श्री ललित जैन',
      'श्री वर्धमान सुराना',
      'श्री प्रवीण देवड़ा',
      'डॉ. सलीम राज',
      'श्री नवीन शर्मा',
      'श्री आशु चंद्रवंशी',
      'श्री अशोक पांडे',
      'श्री अनिल सोनकर',
      'श्री रविकांत जायसवाल',
      'श्री डॉ. पी.एल. चौधरी',
      'श्री महेंद्र खोडियार',
      'श्री विवेक वर्धन',
      'श्री सुधीर फौजदार',
      'श्री कन्हैया महतो',
      'श्री संतोष साहू',
      'डॉ. राकेश मिश्रा',
      'श्री विनय शर्मा',
      'श्री बिहारी होतवानी',
      'श्री अवतार सिंह बागल',
      'श्री राजेन्द्र पारेख',
      'श्री मावजी भाई पटेल',
      'श्री शंकर त्रिपाठी',
      'श्री बिंदु शर्मा',
      'श्री चितरंजन ठाकुर',
      'श्री सतीश जिलहरे',
      'श्री देवेंद्र गुप्ता',
      'श्री अश्विन प्रभाकर',
      'श्री देवदत्त आर्य',
      'श्री ए.पी. झा',
      'श्री गुंजन प्रजापति',
      'श्री अजय पाठक',
      'श्री राम प्रजापति',
      'श्री पुलकित बाघ',
      'श्री अजीत द्विवेदी',
      'श्री राहुल हरितवाल',
      'श्री मनमीत सिंह पुन्नू',
      'श्री योगेश साहू',
      'श्री शिवकुमार देवांगन',
      'श्री रविश गुप्ता',
      'श्री शिशिर भोसले',
      'श्री जगजीवन दास जी',
      'श्री एस. के. शर्मा',
      'श्री सुधीर टांक',
      'श्री रणजीत सिंह गौतम',
      'श्री दिलीप धनगर',
      'श्री शरद राठौर',
      'श्री संजय ठाकुर',
      'श्री अनुराग पाह',
      'श्री राजेश फरिकार',
      'श्री प्रतीक साहू',
      'श्री निशांत वर्धन',
      'श्री आलोक शर्मा',
      'श्री ओजराज धनगर',
      'श्री अरविंद गद',
      'श्री सर्वेश कुमार भगत',
      'श्री गगनदीप सिंह',
      'श्री सुकृत गोदनेवाले',
      'श्री श्रवण यदु',
      'श्री नितिन अग्रवाल',
      'श्री कृष्ण राव',
    ],
  },
  {
    id: 'cbmd-team',
    titleHi: 'सीबीएमडी टीम',
    titleEn: 'CBMD Team',
    members: [
      'जी आर जगत',
      'जयेश पंचाल',
      'तृप्ति चौहान',
      'भावेश सेन',
      'राजकुमार कुर्मी',
      'महेश प्रसाद शुक्ला',
    ],
  },
  {
    id: 'sangwari-team',
    titleHi: 'संगवारी टीम',
    titleEn: 'Sangwari Team',
    members: [
      'दिग्विजय भाकरे',
      'राजमोहन बाग',
      'राहुल देव पंत',
      'बलदेव देवांगन',
      'नमित साहू',
    ],
  },
];
