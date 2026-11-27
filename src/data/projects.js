/*
 * Projects — fully data-driven. To add a project, append an object to `projects`.
 * Filter counts, card order and layout update automatically.
 *
 * Every project
 *   id          unique, kebab-case
 *   name        card title
 *   tagline     one-sentence description on the card
 *   kind        small label above the title, e.g. 'Learning app · Mobile'
 *   categories  filter ids from `projectFilters` below
 *   tags        technical tags shown on the card
 *   cover       { ...coverImg('<file-prefix>'), alt } — see scripts/process-headers.py
 *   links       how the card's button behaves:
 *                 { behance: url }                     → opens one external case study
 *                 { caseStudies: [{ label, url }, …] } → one button per case study
 *                 { live: url | null, repos: [{ label, url }] } → opens the in-site details dialog
 *
 * In-site details dialog only (projects without behance/caseStudies)
 *   context     optional line next to the label, e.g. program or client
 *   summary     short paragraph
 *   roles       list of your roles
 *   gallery     [{ src, alt, caption }]
 *   stack       [{ area, items: [] }]
 *   caseStudy   [{ heading, body } | { heading, list: [] }]
 */

export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'development', label: 'Development' },
  { id: 'uiux', label: 'UI/UX Design' },
];

const img = (file) => `/images/projects/${file}`;

// Card cover in two sizes: <name>-cover-800.webp and <name>-cover-1600.webp
const coverImg = (name) => ({
  src: img(`${name}-cover-1600.webp`),
  srcSet: `${img(`${name}-cover-800.webp`)} 800w, ${img(`${name}-cover-1600.webp`)} 1600w`,
});

export const projects = [
  {
    id: 'modeljudge',
    name: 'ModelJudge',
    tagline: 'One prompt. Two models. A clear verdict.',
    kind: 'Full-stack LLM application',
    categories: ['development'],
    tags: ['React', 'JavaScript', 'Vite', 'LLMs', 'Full-Stack'],
    cover: { ...coverImg('modeljudge'), alt: 'ModelJudge landing page and results screen shown on a laptop and a tablet' },
    links: {
      live: null,
      repos: [
        { label: 'Frontend repository', url: 'https://github.com/GSG-Project/frontend' },
        { label: 'Backend repository', url: 'https://github.com/GSG-Project/backend' },
      ],
    },
    context: 'Gaza Sky Geeks MRDT × Simera',
    summary:
      'A web platform that compares two AI language models on the same prompt — answers side by side, latency, tokens and estimated cost, and an independent AI judge that scores and explains the winner.',
    roles: ['Overall Project Team Leader', 'Frontend Developer', 'LLM API Integration Contributor'],
    gallery: [
      { src: img('modeljudge-landing.webp'), alt: 'ModelJudge landing page hero', caption: 'Landing page' },
      { src: img('modeljudge-compare.webp'), alt: 'Compare page with model selection and prompt input', caption: 'Choosing two models and a prompt' },
      { src: img('modeljudge-results.webp'), alt: 'Comparison results showing both answers side by side', caption: 'Side-by-side results' },
      { src: img('modeljudge-evaluation.webp'), alt: 'AI judge evaluation with criteria scores', caption: 'AI judge evaluation' },
      { src: img('modeljudge-history.webp'), alt: 'Experiment history list', caption: 'Saved experiments' },
    ],
    stack: [
      { area: 'Frontend', items: ['React 19', 'React Router 7', 'Vite 8', 'JavaScript (JSX)', 'Plain CSS · custom properties · container queries', 'Fetch API service layer'] },
      { area: 'Backend', items: ['Django 5.2', 'Django REST Framework', 'PostgreSQL', 'JWT auth', 'Render'] },
      { area: 'Model providers', items: ['Gemini', 'Groq', 'OpenRouter', 'NVIDIA', 'OVHcloud', 'Together AI'] },
    ],
    caseStudy: [
      {
        heading: 'The problem',
        body: 'Choosing an AI model usually comes down to reputation. ModelJudge lets people compare models on evidence: the same prompt, measured side by side.',
      },
      {
        heading: 'What it does',
        list: [
          'Sends one prompt to two selected models and shows both answers side by side.',
          'Reports latency, input/output tokens and estimated cost for each answer.',
          'An independent judge model scores accuracy, relevance, clarity and completeness, picks a winner and explains why.',
          'Signed-in users save every comparison as an experiment and can rerun it; each run is kept.',
          'Guest comparisons, two-step verification, password reset and responsive layouts for desktop, tablet and mobile.',
        ],
      },
      {
        heading: 'My contribution',
        list: [
          'Led the overall project team through the industry collaboration with Simera.',
          'Built frontend features of the React client that collects input, calls the API and presents every value the backend returns.',
          'Contributed to the LLM API integration work connecting the product to multiple model providers.',
        ],
      },
    ],
  },
  {
    id: 'skillswap',
    name: 'SkillSwap',
    tagline: 'Swap & share your skills — two case studies: the web & mobile experience and the admin dashboard.',
    kind: 'Skill-sharing app · Web, mobile & admin dashboard',
    categories: ['uiux'],
    tags: ['UX Research', 'Web & Mobile', 'Figma', 'Miro', 'Google Forms'],
    cover: { ...coverImg('skillswap-user'), alt: 'SkillSwap UI/UX case study header with two app screens' },
    links: {
      caseStudies: [
        { label: 'User case study', url: 'https://www.behance.net/gallery/243769949/Skill-Swap-web-mobile-user-case-study' },
        { label: 'Admin dashboard', url: 'https://www.behance.net/gallery/243770587/Skill-swap-Admin-dashboard-case-study' },
      ],
    },
  },
  {
    id: 'learnscope',
    name: 'LearnScope',
    tagline: 'A centralized teacher dashboard that simplifies class management, grading and attendance tracking.',
    kind: 'Teacher dashboard app · Web & mobile',
    categories: ['uiux'],
    tags: ['User Research', 'Personas', 'Web & Mobile', 'Figma'],
    cover: { ...coverImg('teacher-dashboard'), alt: 'LearnScope case study header: teacher dashboard on desktop and mobile' },
    links: { behance: 'https://www.behance.net/gallery/236130479/Teacher-Dashboard' },
  },
  {
    id: 'worknest',
    name: 'WorkNest',
    tagline: 'Studying and solving the onboarding problem in HR management applications.',
    kind: 'HR onboarding app · Web & mobile',
    categories: ['uiux'],
    tags: ['User Research', 'Competitor Analysis', 'Web & Mobile', 'Figma'],
    cover: { ...coverImg('hr-onboarding'), alt: 'WorkNest case study header: company setup on mobile and login on a laptop' },
    links: { behance: 'https://www.behance.net/gallery/233434169/Hr-management-Onbording' },
  },
  {
    id: 'pathlearn',
    name: 'PathLearn',
    tagline: 'A smart educational app offering structured tech courses and direct access to real instructors.',
    kind: 'Learning app · Mobile',
    categories: ['uiux'],
    tags: ['UX Research', 'User Flows', 'Mobile', 'Figma'],
    cover: { ...coverImg('pathlearn'), alt: 'PathLearn case study header: the app on a phone with the project summary' },
    links: { behance: 'https://www.behance.net/gallery/230512074/PathLearn' },
  },
  {
    id: 'healing',
    name: 'Healing',
    tagline: 'An easy and organized way to book medical appointments.',
    kind: 'Medical booking app · Mobile',
    categories: ['uiux'],
    tags: ['UI Design', 'Booking Flow', 'Mobile', 'Figma'],
    cover: { ...coverImg('healing'), alt: 'Healing case study header: doctor list and booking calendar screens' },
    links: { behance: 'https://www.behance.net/gallery/233979637/Healing' },
  },
];
