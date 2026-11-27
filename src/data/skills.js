// Grouped skills. No percentages by design — add or remove items freely.
// `span: 'wide'` gives a group a larger tile in the skills grid.
export const skillGroups = [
  {
    id: 'cs',
    title: 'Computer Science & Engineering',
    summary: 'The foundation everything else is built on.',
    span: 'wide',
    items: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'Problem Solving', 'SOLID Principles', 'Design Patterns', 'Software Testing'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'The languages I work with.',
    items: ['Python', 'Java', 'JavaScript', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Responsive, accessible interfaces in plain CSS and React.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design'],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    summary: 'End-to-end process, from user interviews to interactive prototypes.',
    span: 'wide',
    items: [
      'User Research', 'User Interviews', 'Personas', 'Empathy Mapping', 'User Flows', 'Information Architecture',
      'Wireframing', 'High-Fidelity UI', 'Interactive Prototyping', 'Usability', 'Design Thinking',
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    summary: 'Applied through ModelJudge’s LLM integration.',
    items: ['AI Fundamentals', 'Machine Learning Fundamentals', 'Large Language Models', 'LLM API Integration'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    summary: 'Day-to-day environment for building, versioning and designing.',
    span: 'wide',
    items: ['Git', 'GitHub', 'Linux', 'Figma', 'VS Code'],
  },
];
