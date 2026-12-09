import type { CredentialItem } from '../types';

/**
 * Credentials & Learning Archive
 * ------------------------------
 * Verified credentials have `visible: true` and `isTemplate: false`.
 * Remaining templates stay `visible: false` until verified and archived.
 */
export const credentials: CredentialItem[] = [
  {
    id: 'kaggle-python-2026',
    title: 'Python',
    issuer: 'Kaggle',
    category: 'Programming',
    type: 'Online Course',
    completionDate: 'December 2026',
    sortDate: '2026-12',
    imageUrl: '/certificates/kaggle-python.png',
    description:
      'Completed the Kaggle Learn Python course (7 December 2026), covering core Python syntax, functions, control flow, lists, dictionaries, and working with external libraries.',
    isTemplate: false,
    visible: true,
    featuredOnHome: false,
  },
  {
    id: 'nptel-understanding-incubation-entrepreneurship-2026',
    title: 'Understanding Incubation and Entrepreneurship',
    issuer: 'NPTEL · IIT Bombay',
    category: 'Entrepreneurship and Business',
    type: 'University Course',
    completionDate: 'October 2026',
    sortDate: '2026-10',
    credentialId: 'NPTEL26DE26S585112056',
    imageUrl: '/certificates/nptel-understanding-incubation-and-entrepreneurship.png',
    pdfUrl: '/certificates/nptel-understanding-incubation-and-entrepreneurship.pdf',
    description:
      '12-week NPTEL course offered by IIT Bombay (Jul–Oct 2026, 4 credits recommended). Consolidated score: 100% (25/25 online assignments, 75/75 proctored exam) — Elite + Gold, Top 1% Topper among 14,010 registered candidates.',
    isTemplate: false,
    visible: true,
    featuredOnHome: false,
  },
  {
    id: 'nptel-research-methodology-2026',
    title: 'Research Methodology',
    issuer: 'NPTEL · IIT Madras',
    category: 'Research',
    type: 'University Course',
    completionDate: 'October 2026',
    sortDate: '2026-10',
    credentialId: 'NPTEL26GE79S385117032',
    imageUrl: '/certificates/nptel-research-methodology.png',
    pdfUrl: '/certificates/nptel-research-methodology.pdf',
    description:
      '12-week NPTEL course offered by IIT Madras (Jul–Oct 2026, 4 credits recommended). Consolidated score: 85% (23.5/25 online assignments, 61.5/75 proctored exam) — Elite + Silver, Top 5% Topper among 15,311 registered candidates.',
    isTemplate: false,
    visible: true,
    featuredOnHome: false,
  },
  {
    id: 'geminathon-2026',
    title: 'Geminathon (24-Hour Hackathon)',
    issuer: 'Code-Y-Gen Club · VIT Chennai',
    category: 'Workshops and Training',
    type: 'Participation Certificate',
    completionDate: 'March 2026',
    sortDate: '2026-03',
    imageUrl: '/certificates/geminathon-2026.png',
    pdfUrl: '/certificates/geminathon-2026.pdf',
    description:
      'Participated in Geminathon, a 24-hour hackathon organized by Code-Y-Gen Club at VIT Chennai on 2–3 March 2026 (partnered with MLH, Gemini, and ElevenLabs).',
    isTemplate: false,
    visible: true,
    featuredOnHome: false,
  },
  // Remaining pre-structured templates (keep visible: false until verified)
  {
    id: 'nptel-cs-template',
    title: '[NPTEL Computer Science Course]',
    issuer: 'NPTEL / IIT',
    category: 'Computer Science',
    type: 'University Course',
    completionDate: '[Month Year — Pending Verification]',
    sortDate: '2026-07',
    description:
      '[Editable template: Update with verified NPTEL course title, score/elite status, and certificate PDF.]',
    isTemplate: true,
    visible: false,
    featuredOnHome: false,
  },
  {
    id: 'embedded-systems-training-template',
    title: '[Embedded Systems & Microcontroller Training]',
    issuer: '[Training Provider / Lab]',
    category: 'Embedded Systems',
    type: 'Training Programme',
    completionDate: '[Month Year — Pending Verification]',
    sortDate: '2026-04',
    description:
      '[Editable template: Microcontroller interfacing, sensor protocols, and hardware debugging.]',
    isTemplate: true,
    visible: false,
    featuredOnHome: false,
  },
  {
    id: 'ai-agent-dev-template',
    title: '[AI Agent Development Training]',
    issuer: '[Platform / Organizer]',
    category: 'AI and Data Science',
    type: 'Online Course',
    completionDate: '[Month Year — Pending Verification]',
    sortDate: '2026-03',
    description:
      '[Editable template: Tool-using LLM workflows, prompt structuring, and evaluation.]',
    isTemplate: true,
    visible: false,
    featuredOnHome: false,
  },
  {
    id: 'technical-workshop-template',
    title: '[Technical Workshop Participation]',
    issuer: '[VIT Chennai / Organizer]',
    category: 'Workshops and Training',
    type: 'Workshop',
    completionDate: '[Month Year — Pending Verification]',
    sortDate: '2026-02',
    description:
      '[Editable template: Hands-on technical workshop.]',
    isTemplate: true,
    visible: false,
    featuredOnHome: false,
  },
];
