import type {
  Publication,
  ResearchExperience,
  ResearchInterest,
} from '../types';

export const researchInterests: ResearchInterest[] = [
  {
    id: 'algorithms-design',
    title: 'Algorithms and Algorithm Design',
    description:
      'Studying how structured problem decomposition, graph algorithms, and data structures determine correctness and runtime efficiency.',
    tags: ['Data Structures', 'Graph Algorithms', 'Complexity'],
    visible: true,
    featuredOnHome: true,
    homeOrder: 1,
  },
  {
    id: 'theoretical-cs',
    title: 'Theoretical Computer Science',
    description:
      'Exploring formal models of computation, discrete structures, and the mathematical foundations behind tractable problem solving.',
    tags: ['Computability', 'Discrete Mathematics', 'Formal Models'],
    visible: true,
    featuredOnHome: true,
    homeOrder: 2,
  },
  {
    id: 'computer-systems',
    title: 'Computer Systems',
    description:
      'Understanding how operating systems, memory management, networking protocols, and hardware-software boundaries interact in practice.',
    tags: ['Operating Systems', 'Networking', 'Embedded Firmware'],
    visible: true,
    featuredOnHome: true,
    homeOrder: 3,
  },
  {
    id: 'software-engineering-research',
    title: 'Software Engineering Research',
    description:
      'Investigating developer tooling, automated issue triage, and systematic practices that improve software reliability and maintainability.',
    tags: ['Developer Tooling', 'Software Maintenance', 'Empirical SE'],
    visible: true,
    featuredOnHome: true,
    homeOrder: 4,
  },
  {
    id: 'computational-problem-solving',
    title: 'Computational Problem Solving',
    description:
      'Practising rigorous formulation of real-world constraints into clean computational models and verifiable implementations.',
    tags: ['Problem Formulation', 'Optimization', 'Python / C++'],
    visible: true,
    featuredOnHome: false,
  },
  {
    id: 'ir-bug-assignment',
    title: 'Information Retrieval and Automated Bug Assignment',
    description:
      'Exploring text representation, semantic similarity, and ranking methods for matching incoming software bug reports to appropriate developers.',
    tags: ['Information Retrieval', 'Learning-to-Rank', 'Bug Triage'],
    visible: true,
    featuredOnHome: false,
  },
];

/**
 * STRICT INTEGRITY RULE:
 * Do NOT set `visible: true` on any manuscript until its submission status
 * is verified and supervisor approval is secured.
 */
export const publications: Publication[] = [
  {
    id: 'bug-assignment-template',
    title:
      'Hybrid Semantic Prototype Weighting and Learning-to-Rank for Automated Bug Assignment',
    authors: ['Suyash Srivastava', '[Supervisor / Co-authors — To Be Confirmed]'],
    venue: '[Target Venue — Pending Verification & Supervisor Approval]',
    year: 2026,
    status: 'In Preparation',
    abstract:
      '[Editable placeholder: Add verified abstract only after manuscript status is confirmed and supervisor approval is granted.]',
    visible: false,
    featuredOnHome: false,
  },
];

/**
 * Research Experience entries (gated by `visible: true`).
 * Keep `visible: false` until details are verified and approved for public display.
 */
export const researchExperiences: ResearchExperience[] = [
  {
    id: 'research-exp-template',
    topic: '[Editable Research Topic]',
    problemInvestigated:
      '[Editable: Describe the specific computational or systems problem investigated.]',
    motivation: '[Editable: Why this problem matters.]',
    methodology: '[Editable: Experimental or theoretical methodology used.]',
    tools: ['Python', 'PyTorch'],
    individualContribution:
      '[Editable: Clearly state your individual contribution.]',
    currentStatus: 'In Progress (Unverified)',
    supervisorOrCollaborators: '[Optional: Supervisor / Collaborators]',
    visible: false,
    featuredOnHome: false,
  },
];

export const futureResearchDirection =
  'As an undergraduate, my focus is on building a strong foundation across algorithms, computer systems, and empirical software engineering. I aim to deepen my understanding of how theoretical models inform practical systems—particularly in developer tooling, information retrieval for software engineering, and resource-constrained embedded computing—before pursuing formal research publications under faculty mentorship.';
