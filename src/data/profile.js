// Core identity and profile text shown across the site.
export const profile = {
  name: 'Kinda Jallad',
  title: 'Software Engineer',
  role: 'Software Engineer & UI/UX Designer',
  location: 'Tulkarm, Palestine',

  // Set to '/images/profile.jpg' after adding the photo to public/images/.
  // While null, the hero renders a designed monogram frame instead.
  photo: '/images/profile.jpg',
  photoAlt: 'Kinda Jallad looking up at a glass dome inside a stone building',

  // Set to a PDF path (e.g. '/kinda-jallad-cv.pdf' in public/) to show a Resume button.
  resumeUrl: null,

  // Public contact email, used by the About and Contact sections.
  publicEmail: 'kndasadh@gmail.com',

  heroIntro:
    'I turn ideas and complex problems into thoughtful digital products, combining engineering principles, problem-solving, and user-centered design to build and design meaningful digital experiences across software engineering and web development.',

  // Optional "Now" line under the hero portrait — set a short sentence to show it.
  focus: null,

  about: {
    // Rendered as: "I’m <strong>Kinda Jallad</strong>, " + lead
    lead:
      'a Computer Systems Engineering student with an interest in software development and product design. I enjoy approaching problems from both a technical and user perspective, understanding how things work while considering how people interact with them.',
    paragraphs: [
      'My experience spans software development and UI/UX design, allowing me to contribute to different stages of the product development process — from understanding user needs and shaping ideas to designing and building functional applications. I also explore AI technologies and how they can be used to enhance real-world solutions.',
      'I’m motivated by curiosity and continuous learning, and I enjoy turning ideas into practical, user-centered products while sharing knowledge and experiences with the student community.',
    ],
  },

  // "What I bring" — read left to right as a process: think → design → build.
  strengths: [
    { step: 'Think', title: 'Engineering Thinking', text: 'Breaking problems into structures, data and trade-offs before writing a single line.' },
    { step: 'Design', title: 'User-Centered Design', text: 'Research, personas and flows that keep real people at the center of every decision.' },
    { step: 'Build', title: 'Web Development', text: 'Bringing the design to life as a complete, responsive website — built, tested and ready to launch.' },
  ],

  education: {
    institution: 'Palestine Technical University – Kadoorie',
    degree: 'B.Sc. Computer Systems Engineering',
  },
};
