// Timeline entries, newest first.
// `projects`: project ids shown as a gallery inside the entry.
// `certificate`: null (hidden) or { image: '/images/certificates/<id>.webp', url: 'https://…' | null }
//   — image opens a viewer; url alone opens the credential page. Run scripts/process-certificates.py
//   after placing originals in assets-src/certificates/. `period`: optional date text; null hides it.
// `status`: 'in-progress' | 'completed' | 'ongoing'
export const experience = [
  {
    id: 'mrdt',
    role: 'Market Ready Developer Trainee',
    org: 'Gaza Sky Geeks',
    program: 'Market Ready Developer Training (MRDT)',
    period: null,
    status: 'completed',
    type: 'Software engineering',
    summary: 'Software engineering program covering fundamentals, best practices and interview readiness.',
    points: [
      'Data structures & algorithms, OOP, SOLID, design patterns, testing and Git — plus 60+ LeetCode problems.',
      'Worked on ModelJudge, a final industry project with Simera, addressing a real company challenge through full-stack development and LLM API integration.',
    ],
    projects: ['modeljudge'],
    certificate: null, // program completed — add the certificate once it is issued
  },
  {
    id: 'gsg-uiux',
    role: 'UI/UX Design Trainee & Team Leader',
    org: 'Gaza Sky Geeks',
    program: 'Code2Career UI/UX Path Training',
    period: null,
    status: 'completed',
    type: 'Design',
    summary: '100-hour UI/UX program delivering six web and mobile design projects.',
    points: [
      'Full UX process in Figma: user research, personas, competitor analysis, user flows and interactive prototypes.',
      'Led a group project praised by the instructor for its solutions and design execution.',
    ],
    // Projects built during this training — shown as a gallery inside this entry.
    projects: ['skillswap', 'learnscope', 'worknest', 'pathlearn'],
    certificate: { image: '/images/certificates/gsg-uiux.webp', url: null },
  },
  {
    id: 'udacity',
    role: 'Front-End Web Development Trainee',
    org: 'Udacity',
    program: 'Front End Web Developer Nanodegree',
    period: null,
    status: 'completed',
    type: 'Development',
    summary: 'Nanodegree program in modern front-end web development.',
    points: [
      'Built responsive, interactive interfaces with HTML, CSS and JavaScript through hands-on projects.',
    ],
    certificate: {
      image: '/images/certificates/udacity.webp',
      url: 'https://www.udacity.com/certificate/e/723333ec-0060-11f1-98ab-83dfde2e5457',
    },
  },
];
