import type { ProfileData } from '../types';

export const profile: ProfileData = {
  name: 'Suyash Srivastava',
  introLabel: 'Computer Science Undergraduate · VIT Chennai',
  affiliation: 'Vellore Institute of Technology, Chennai',
  degree: 'B.Tech in Computer Science and Engineering',
  location: 'Chennai, India',
  // Rendered ONLY on /about when siteConfig.features.showCgpa is true
  cgpa: '8.71',
  tagline: 'Exploring Computer Science through Research and Engineering.',
  supportingSentence:
    'Computer Science undergraduate at VIT Chennai, interested in algorithms, theoretical computer science, computer systems, and building practical software solutions.',
  heroDescription:
    'I am a Computer Science undergraduate at VIT Chennai interested in algorithms, theoretical computer science, computer systems, and software development. I enjoy exploring computational problems, learning how complex systems work, and building practical technical solutions.',
  introductionTitle: 'A little about my work',
  introductionParagraphs: [
    'My work sits at the intersection of foundational computer science and practical systems engineering. On the theoretical side, I am drawn to how algorithms, data structures, and formal models explain efficiency and correctness.',
    'On the engineering side, I enjoy translating ideas into working software and embedded hardware—from full-stack web platforms and developer tools to microcontroller firmware—while mentoring peers along the way.',
  ],
  email: 'suyash1527@gmail.com',
  github: 'https://github.com/SuyashSrivastava1',
  linkedin: 'https://www.linkedin.com/in/suyash-srivastava-00398b2b9',
  googleScholar: undefined,
  orcid: undefined,
  // Place actual PDF at public/documents/resume.pdf and flip resumeAvailable to true
  resumePath: '/documents/resume.pdf',
  resumeAvailable: true,
  // Place actual portrait at public/profile/<filename> and set photoUrl
  photoUrl: undefined,
  currentlyExploring: [
    {
      topic: 'Algorithms & Data Structures',
      note: 'Studying algorithmic problem solving, graph techniques, and complexity trade-offs.',
    },
    {
      topic: 'Computer Systems',
      note: 'Learning how operating systems, memory, networking, and runtime environments behave under load.',
    },
    {
      topic: 'Embedded Systems',
      note: 'Exploring microcontroller firmware, low-power BLE/wireless communication, and hardware-software integration.',
    },
    {
      topic: 'Software Engineering',
      note: 'Practising clean architecture, type-safe interfaces, security hardening, and maintainable codebases.',
    },
    {
      topic: 'Research Methodologies',
      note: 'Developing habits in literature review, reproducible experimentation, and technical writing.',
    },
  ],
  skillGroups: [
    {
      category: 'Programming Languages',
      items: ['C', 'C++', 'Python', 'Java'],
    },
    {
      category: 'Web Development',
      items: ['React', 'Tailwind CSS', 'Node.js'],
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Data and Computing Libraries',
      items: ['NumPy', 'pandas', 'PyTorch'],
    },
    {
      category: 'Embedded Systems',
      items: ['ESP32', 'Sensors', 'PCB design', 'nRF24L01'],
    },
  ],
};
