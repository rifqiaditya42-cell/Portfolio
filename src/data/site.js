// Home page content. Copy comes from the approved wireframe and the previous live site.

export const email = 'rifqiaditya42@gmail.com';

export const logos = [
  { src: '/img/logos/germs.svg', alt: 'GERMS', h: 52 },
  { src: '/img/logos/tada.png', alt: 'Tada', h: 56 },
  { src: '/img/logos/paninti.png', alt: 'Paninti', h: 48 },
  { src: '/img/logos/uob.png', alt: 'UOB', h: 32 },
  { src: '/img/logos/2k.webp', alt: '2K', h: 52 },
  { src: '/img/logos/enabling-lives-festival.webp', alt: 'Enabling Lives Festival by SG Enable', h: 56 },
  { src: '/img/logos/imable.png', alt: "i'mable by SG Enable", h: 48 },
  { src: '/img/logos/binar.webp', alt: 'Binar Academy', h: 36 },
  { src: '/img/logos/skilvul.svg', alt: 'Skilvul', h: 36 },
];

export const projects = [
  {
    id: 'germs',
    title: 'GERMS.SG',
    image: '/img/work/1.webp',
    desc: 'A creative team & UX collaboration to reimagine the Germs agency website as a Wes Anderson film set in orbit',
    meta: [
      { label: 'Role & Responsibility', lines: ['UI & UX Designer', 'Prototype / Interaction delivery'] },
      { label: 'Date', lines: ['May 2026'] },
    ],
    hasDetail: true,
  },
  {
    id: 'civilization',
    title: 'Civilization : Eras & Allies',
    image: '/img/work/2.webp',
    desc: 'A localized landing page with a gamified pre-registration experience, designed for the Japanese market.',
    meta: [
      { label: 'Role & Responsibility', lines: ['UI & UX Designer', 'Assets Handling & maintenance', 'Assets Localisation'] },
      { label: 'Client', lines: ['2k Games'] },
      { label: 'Date', lines: ['July 2025'] },
    ],
    hasDetail: true,
  },
  {
    id: '3aces',
    title: '3Aces Company Website',
    image: '/img/work/3.webp',
    desc: '3Aces is a sister company under the same parent group as GERMS.SG. Beginning in printed and conventional advertising long before the digital era. As a long-established company, 3Aces had never had a website of its own.',
    meta: [
      { label: 'Role & Responsibility', lines: ['UI & UX Designer', 'UX Lead (leading 2 interns)'] },
      { label: 'Client', lines: ['3Aces Singapore'] },
      { label: 'Date', lines: ['July 2024'] },
    ],
    hasDetail: true,
  },
  {
    id: 'uob',
    title: 'UOB Design System',
    image: '/img/work/4.webp',
    desc: "Building and maintaining components for UOB's United Design System across new and revamped product pages.",
    meta: [
      { label: 'Role & Responsibility', lines: ['UI & UX Designer', 'Leading UX Decision'] },
      { label: 'Client', lines: ['UOB Singapore'] },
      { label: 'Date', lines: ['Jan 2024 - Sep 2026'] },
    ],
    hasDetail: true,
  },
  {
    id: 'tada',
    title: 'Insights by Tada',
    image: '/img/work/5.webp',
    desc: "Insight by Tada helps clients manage member CRM and run campaigns, the most complex dashboard I've built, balancing strong UX with practical development.",
    note: 'This one strictly confidential, lets talk to know more!',
    hasDetail: false,
  },
];

export const cases = [
  { image: '/img/cases/1.webp', alt: 'Vidio UX Challenge: Audio & Live Event Streaming Features', href: 'https://docs.google.com/presentation/d/1_XR4f-BixU1JQB6AmfcDplfTtmUfjXMQzoVmiIrQt9k/preview?slide=id.g276d9a2c156_1_2' },
  { image: '/img/cases/2.webp', alt: 'Campaign: Action Page Redesign Case Study', href: 'https://drive.google.com/file/d/1Gu0BVOzFa5BymqkKvxTc2ffQtOu5gFFL/view' },
  { image: '/img/cases/3.webp', alt: 'bobobox UI/UX Challenge: Mobile Application Improvement', href: 'https://drive.google.com/file/d/1DroMUDJM23Cok_tl33QXd8BG2q6VbzbS/view' },
  { image: '/img/cases/4.webp', alt: 'Dicoding UI/UX Exercise: Homepage Redesign', href: 'https://drive.google.com/file/d/1IlMSqmj-hBeiwPdtWOMziIeTMh8maswT/view' },
];

export const chester = {
  name: 'Chester T',
  role: 'Project Manager, Digital, Tech and Operations',
  relation: 'Worked with Rifqi on the same team',
  linkedin: 'https://www.linkedin.com/in/chester-t-423205218',
  avatar: '/img/people/chester.jpg',
  quote: [
    "Rifqi is a curious fella who's got a genuinely sharp eye for design. Briefs that started out vague or messy would come back from him clean, considered, and able to hold up under real client scrutiny.",
    "On top of all that, he's just easy to work with. Professional, reliable, and someone I never had to worry about when he was representing the team in front of a client.",
    'Good designer, better colleague. Would work with him again in a heartbeat.',
  ],
};

export const hafizh = {
  name: 'Hafizh Y H',
  role: 'MSc in UX Design at UTC',
  relation: 'Rifqi was senior to Hafizh, but didn’t manage directly',
  linkedin: 'https://www.linkedin.com/in/hafizh-yh',
  avatar: '/img/people/hafizh.jpg',
  excerpt:
    'I had the opportunity to learn from Rifqi as my mentor. His real strength is taking something complicated and making it usable. […] Design systems are a good example: I learned them from him, and the way he framed the idea back then is still how I approach it today.',
  quote: [
    'I had the opportunity to learn from Rifqi as my mentor. His real strength is taking something complicated and making it usable. He could walk me through an entire workflow or the logic behind a system and make it just as easy to understand as a hands-on technical step, and he adjusted the level depending on whether he was talking to a complete beginner or someone further along.',
    'Design systems are a good example: I learned them from him, and the way he framed the idea back then is still how I approach it today.',
    "He is equally comfortable with theory and practice. He would explain the reasoning behind a method and then show me how it actually plays out in the file. His knowledge covers a lot of ground, but he never uses it to shut down a discussion. He is genuinely open to other people's input.",
    'His experience across different clients and industries, and his current role as a UX Lead, also shaped the way he talks about design. He frames it in terms of communication, business value, and the reasoning a client will actually buy into, which gave me a clear picture of how UX works in a professional setting long before I got there myself. Anyone looking for a UX lead who can genuinely develop the people around him would be lucky to work with Rifqi.',
  ],
};
