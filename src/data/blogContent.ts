export type PageId = 'home' | 'biography';

export interface BiographySection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface ProfileFact {
  label: string;
  detail: string;
}

export const AUTHOR_PROFILE = {
  blogTitle: 'Sunlit Margins',
  tagline: 'Grade 12 HUMSS Personal Blog',
  name: 'John Cris Carlos',
  gradeStrand: 'Grade 12 — HUMSS (Humanities & Social Sciences)',
  schoolYear: 'Academic Year 2026–2027',
  shortIntro:
    'Welcome to my Grade 12 HUMSS student blog. This space is dedicated to sharing the inspiring biography of Teacher Michelle Morales Gatip—a story of faith, family, perseverance, and nearly two decades of meaningful teaching.',
  aboutMeParagraphs: [
    'Hello! I am John Cris Carlos, a Grade 12 student in the Humanities and Social Sciences (HUMSS) strand. Studying the humanities has taught me to pay close attention to real people’s lives, values, and the quiet dedication behind everyday service.',
    'On this blog, I chose to spotlight the life story of Michelle Morales Gatip—an educator whose nearly 19 years of teaching, deep faith, and love for her family and students reflect the very heart of what we learn in HUMSS.'
  ],
  aboutFacts: [
    { label: 'Strand & Track', value: 'Academic Track — Grade 12 HUMSS' },
    { label: 'Focus Subject', value: 'Creative Nonfiction — Biography' },
    { label: 'Featured Person', value: 'Michelle Morales Gatip' },
    { label: 'Future Goal', value: 'Secondary Education major in English' }
  ],
  contacts: {
    phone: '09617304383',
    facebookUrl: 'https://www.facebook.com/share/1HPSqxJivH/?mibextid=wwXIfr',
    facebookLabel: 'Facebook Profile'
  }
};

export const BIOGRAPHY = {
  id: 'biography' as const,
  category: 'Featured Biography',
  title: 'Michelle Morales Gatip: A Life of Faith, Family, and Purpose',
  subtitle:
    'Nearly 19 years of teaching, guided by faith, strengthened by family, and dedicated to molding young minds.',
  date: 'November 12, 2026',
  readTime: '5 min read',
  pullQuote: {
    text: 'Success is not measured only by professional achievements but also by the lives we touch, the lessons we share, and the love we give to the people around us.',
    attribution: 'Reflection on the life of Michelle Morales Gatip'
  },
  sections: [
    {
      id: 'roots-and-calling',
      heading: 'Roots and Early Calling',
      paragraphs: [
        'Michelle Morales Gatip, born on February 1, 1976, is the only child of Pedro Morales and Elisea Morales. Throughout her life, she has learned the importance of family, faith, perseverance, and helping others. These values have shaped her into the person and educator she is today.',
        'She pursued a Bachelor of Science in Industrial Education in college. Although her initial dream was to become a nurse, she eventually realized that nursing might not be the right career for her because she was afraid of blood. Her decision to pursue teaching was also influenced by her parents, especially during a time when their family was experiencing financial difficulties. Despite the changes in her plans, she found a meaningful path in the teaching profession.'
      ]
    },
    {
      id: 'teaching-journey',
      heading: 'Nearly Two Decades in the Classroom',
      paragraphs: [
        'With nearly 19 years of teaching experience, including nine years in the private sector and ten years in the Department of Education (DepEd), Michelle has dedicated a significant part of her life to educating and guiding students. For her, teaching is more than simply sharing knowledge; it is about molding young minds and helping students become better individuals.',
        'Among her most memorable experiences as a teacher was helping a student who was going through a difficult and painful situation involving harassment from her adoptive parents. When the student reached out for help, Michelle encouraged her to pray, kneel, and seek God\'s guidance. In time, the student was able to overcome her difficult circumstances. What made the experience even more meaningful was receiving a message from the student expressing gratitude for the support and encouragement she had given. This experience reminded Michelle that even a simple act of kindness and guidance can make a lasting difference in someone\'s life.'
      ]
    },
    {
      id: 'family-and-wisdom',
      heading: 'Family, Balance, and Lasting Wisdom',
      paragraphs: [
        'Behind her dedication and hard work is her greatest source of inspiration—her family, particularly her husband and children. They motivate her to keep going, work hard, and face life\'s responsibilities with determination. She considers motherhood one of her greatest achievements because she sees herself as an instrument through whom God has given blessings to her children.',
        'Like everyone else, Michelle has also learned valuable lessons through her experiences. She shared that she used to take her problems too seriously, sometimes to the point that they affected her health. Because of this, she realized the importance of maintaining balance and learning how to manage difficulties without allowing them to take control of one\'s life.',
        'As an educator, she hopes to be remembered by her students as someone who contributed something meaningful to their lives. She continuously reminds them to value their education, appreciate their parents\' sacrifices, and take advantage of the opportunities available to them while they still can. She believes that life is short, and young people should make the most of their chances to achieve their dreams.',
        'Michelle Morales Gatip\'s story reflects a life guided by faith, strengthened by family, and dedicated to making a difference in the lives of others. Her journey reminds us that success is not measured only by professional achievements but also by the lives we touch, the lessons we share, and the love we give to the people around us.'
      ]
    }
  ] as BiographySection[],
  summaryTitle: 'Biographical Profile',
  summaryItems: [
    { label: 'Full Name', detail: 'Michelle Morales Gatip' },
    { label: 'Date of Birth', detail: 'February 1, 1976' },
    { label: 'Parents', detail: 'Pedro Morales and Elisea Morales (only child)' },
    { label: 'College Degree', detail: 'Bachelor of Science in Industrial Education' },
    {
      label: 'Teaching Experience',
      detail: 'Nearly 19 years (9 years in the private sector · 10 years in DepEd)'
    },
    { label: 'Core Values', detail: 'Faith, family, perseverance, balance, and helping others' }
  ] as ProfileFact[],
  closingNote:
    'Student Reflection: Writing Teacher Michelle’s biography reminded me that true success is measured by kindness, patience, and the lives we uplift along the way.'
};

export interface SearchResult {
  pageId: PageId;
  sectionId?: string;
  title: string;
  category: string;
  snippet: string;
}

export function searchBlogContent(rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: SearchResult[] = [];

  // Search Biography sections
  for (const section of BIOGRAPHY.sections) {
    const combined = `${section.heading} ${section.paragraphs.join(' ')}`;
    const idx = combined.toLowerCase().indexOf(query);
    if (idx !== -1 || BIOGRAPHY.title.toLowerCase().includes(query)) {
      const bodyText = section.paragraphs.join(' ');
      const bodyIdx = bodyText.toLowerCase().indexOf(query);
      const start = Math.max(0, (bodyIdx === -1 ? 0 : bodyIdx) - 35);
      const snippet =
        (start > 0 ? '…' : '') +
        bodyText.slice(start, start + 130).trim() +
        (start + 130 < bodyText.length ? '…' : '');
      results.push({
        pageId: 'biography',
        sectionId: section.id,
        title: section.heading,
        category: 'Biography · Michelle Morales Gatip',
        snippet
      });
    }
  }

  // Search Biographical Profile facts
  const factsText = BIOGRAPHY.summaryItems.map((i) => `${i.label}: ${i.detail}`).join(' · ');
  if (factsText.toLowerCase().includes(query)) {
    results.push({
      pageId: 'biography',
      sectionId: 'biographical-profile',
      title: BIOGRAPHY.summaryTitle,
      category: 'Biography Summary',
      snippet: factsText.slice(0, 140) + (factsText.length > 140 ? '…' : '')
    });
  }

  // Search About Me
  const aboutText = [AUTHOR_PROFILE.shortIntro, ...AUTHOR_PROFILE.aboutMeParagraphs].join(' ');
  const aboutIdx = aboutText.toLowerCase().indexOf(query);
  if (
    aboutIdx !== -1 ||
    'about me'.includes(query) ||
    AUTHOR_PROFILE.name.toLowerCase().includes(query) ||
    'humss'.includes(query)
  ) {
    const start = Math.max(0, (aboutIdx === -1 ? 0 : aboutIdx) - 35);
    const snippet =
      (start > 0 ? '…' : '') +
      aboutText.slice(start, start + 130).trim() +
      (start + 130 < aboutText.length ? '…' : '');
    results.push({
      pageId: 'home',
      sectionId: 'about-me',
      title: 'About Me — ' + AUTHOR_PROFILE.name,
      category: 'Homepage & Student Profile',
      snippet
    });
  }

  return results;
}
