import type { Project } from '../types';

/**
 * Projects & Engineering Case Studies
 * -----------------------------------
 * Populated from verified public repositories on https://github.com/SuyashSrivastava1.
 * Unconfirmed / incomplete projects remain `visible: false` until verified.
 */
export const projects: Project[] = [
  {
    slug: 'karuna',
    title: 'Karuna',
    summary:
      'AI-powered disaster relief coordination platform organizing post-disaster logistics, volunteer routing, medical supply orders, and donations.',
    category: 'Web Development',
    techTags: ['React 18', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Gemini 2.0 Flash'],
    timeframe: 'March 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/Karuna',
    visible: true,
    featuredOnHome: true,
    homeOrder: 1,
    caseStudy: {
      overview:
        'Karuna is a full-stack disaster relief coordination platform built to organize post-disaster logistics across relief camps, medical personnel, pharmacies, drivers, and donors.',
      problemStatement:
        'During post-disaster relief operations, coordinating patient triage, medical supply fulfillment, volunteer track assignment, and in-kind donations across multiple camps is fragmented and error-prone.',
      motivation:
        'Provide a unified, role-based web platform that enforces clear operational handoffs while assisting responders and affected individuals with location-aware guidance.',
      solution:
        'A unified React + TypeScript frontend (`karuna-app`) paired with a Node.js/Express backend and Supabase (Auth + PostgreSQL with Row-Level Security), integrating Google Gemini 2.0 Flash for volunteer routing, donation categorization, and emergency chat.',
      architecture:
        'Separated into `backend/` (Express routers, JWT and role-based auth middleware, Supabase client, and SQL migration `schema_v2_migration.sql`) and `frontend/karuna-app/` (React Router unifying Doctor, Pharmacy, Nurse, Driver, Volunteer, and Emergency Chatbot views over `shared/api.ts`).',
      technologyStack: [
        'React 18',
        'TypeScript',
        'Vite',
        'React Router',
        'Node.js',
        'Express',
        'PostgreSQL (Supabase)',
        'Google Gemini 2.0 Flash',
      ],
      individualContribution:
        '[Editable note: Repository is public under SuyashSrivastava1/Karuna; add exact personal module ownership if built in a team.]',
      implementation:
        'Enforces status transitions across the Doctor → Pharmacy → Driver order pipeline, generates patient TAG IDs during nurse intake/triage, tracks relief camp GPS coordinates and urgency scores, and routes volunteers to NURSE, DRIVER, or HELPER tracks.',
      resultsAndLimitations:
        'Implemented as a working full-stack application in GitHub; no formal production deployment metrics are claimed.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/Karuna',
      },
    },
  },
  {
    slug: 'solvathon-26',
    title: 'Hostel Solvathon 2026',
    summary:
      'Official hackathon management and real-time evaluation platform for VIT Chennai, handling institutional registration, teams, submissions, and jury scoring.',
    category: 'Web Development',
    techTags: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Firebase Auth', 'Cloudflare Pages'],
    timeframe: 'October – December 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/SolvaThon',
    liveDemoUrl: 'https://solvathon26.co.in',
    visible: true,
    featuredOnHome: true,
    homeOrder: 2,
    caseStudy: {
      overview:
        'Hostel Solvathon 2026 is an end-to-end hackathon coordination and jury evaluation platform engineered for Vellore Institute of Technology (VIT), Chennai.',
      problemStatement:
        'Managing institutional student registration, dynamic team formation, multi-phase deliverable submissions, and multi-round anonymous jury scoring at scale requires strict access control and tamper-resistant workflows.',
      motivation:
        'Replace ad-hoc spreadsheets and forms with a single audited platform tailored to VIT Chennai hostel participants, reviewers, and organizers.',
      solution:
        'Built with Next.js App Router and Server Actions backed by Supabase PostgreSQL (Prisma ORM), Firebase Auth/Admin SDK token verification, and Cloudflare Pages deployment via OpenNext.',
      architecture:
        'Requests pass through Cloudflare Edge and Next.js Edge Middleware (`/admin/*`, `/profile/*` guards + CSP/HSTS/X-Frame-Options headers) into Server Actions with server-side `verifyIdToken`, sliding-window rate limiting, SSRF URL validation, and parameterized Prisma queries.',
      technologyStack: [
        'Next.js 16.4',
        'React 19',
        'TypeScript 5',
        'Tailwind CSS 3.4',
        'Prisma ORM 6.19',
        'Supabase PostgreSQL',
        'Firebase Auth & Admin SDK',
        'ExcelJS',
        'OpenNext / Cloudflare Pages',
      ],
      individualContribution:
        '[Editable note: Developed with the VIT Chennai Student Organizing Committee & Technical Leads; add your specific subsystem ownership here.]',
      implementation:
        'Enforces `@vitstudent.ac.in` / `@vit.ac.in` Google OAuth, generates CSPRNG 6-character team join codes, supports Phase 1 (ideation) and Phase 2 (final build) submissions, implements a 3-tier multi-round jury rubric with immutable score freezing, and streams `.xlsx` exports via `exceljs`.',
      resultsAndLimitations:
        'Deployed live at solvathon26.co.in and audited against OWASP Top 10 / ASVS Level 2 guidelines as documented in the repository.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/SolvaThon',
        liveDemo: 'https://solvathon26.co.in',
      },
    },
  },
  {
    slug: 'smart-necklace',
    title: 'Smart Necklace',
    summary:
      'Wearable IoT BLE notification filter bridging an Android app and an ESP32-C3 pendant so only VIP contact notifications trigger physical feedback.',
    category: 'Embedded Systems',
    techTags: ['ESP32-C3', 'C++', 'BLE', 'Kotlin', 'Jetpack Compose', 'Android'],
    timeframe: 'September 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/Smart-Necklace',
    visible: true,
    featuredOnHome: true,
    homeOrder: 3,
    caseStudy: {
      overview:
        'Smart Necklace is a discreet wearable IoT device that filters smartphone notifications in software and delivers tactile/visual alerts only for pre-designated VIP contacts.',
      problemStatement:
        'Constant smartphone vibrations from non-urgent notifications create distraction, while always-on wearable radios drain small batteries quickly.',
      motivation:
        'Build a minimal, low-power wearable pendant that pairs with a custom Android listener so only high-priority contacts trigger a physical alert.',
      solution:
        'An Android app (`NotificationListenerService` in Kotlin + Jetpack Compose) checks incoming notifications against a local VIP contact list and sends a `0x01` trigger byte over BLE to an ESP32-C3 Super Mini pendant.',
      architecture:
        'Hardware: ESP32-C3 Super Mini (RISC-V), 3.7V 110mAh LiPo battery, TP4056 charger (resistor-modified to ~100mA), passive piezoelectric transducer (GPIO 9, 2,000Hz), and onboard blue LED (GPIO 8). Software: Kotlin BLE client + ESP32 C++ BLE server.',
      technologyStack: [
        'ESP32-C3 Super Mini',
        'Embedded C++',
        'Bluetooth Low Energy (BLE)',
        'Kotlin',
        'Jetpack Compose',
        'Android NotificationListenerService',
      ],
      individualContribution:
        '[Editable note: Add specific hardware assembly, firmware, and Android app breakdown if needed.]',
      implementation:
        'Implements `esp_pm_config_t` Automatic Light Sleep on the ESP32-C3, scaling the CPU clock from 160MHz down to 10MHz during idle BLE intervals to reduce continuous draw from ~60mA to ~4mA.',
      resultsAndLimitations:
        'Achieves over 24 hours of continuous operation on a 110mAh LiPo battery as documented in the repository README.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/Smart-Necklace',
      },
    },
  },
  {
    slug: 'engql',
    title: 'EngQL',
    summary:
      'AI-powered natural-language PostgreSQL query assistant with human-in-the-loop confirmation, ambiguity detection, and read-only SQL validation.',
    category: 'Software Development',
    techTags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Gemini API'],
    timeframe: 'September 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/EngQL',
    visible: true,
    featuredOnHome: false,
    caseStudy: {
      overview:
        'EngQL lets users connect to a PostgreSQL database, ask questions in plain English, and safely execute AI-generated SQL queries after explicit human confirmation.',
      problemStatement:
        'Direct natural-language-to-SQL tools risk executing destructive statements or misinterpreting ambiguous user intent.',
      motivation:
        'Design a safer query workflow where the AI never accesses the database directly and every generated query is validated and confirmed before execution.',
      solution:
        'A state-machine workflow (Interpret → Confirm → SQL → Confirm → Execute) backed by an Express proxy that enforces read-only SQL validation (blocking `INSERT`, `UPDATE`, `DROP`, etc.) and explains results in plain English.',
      architecture:
        'Frontend (React, TypeScript, Vite, Tailwind CSS, React Router) handles schema exploration and confirmation steps; Backend (Node.js, Express, `pg`) proxies schema metadata to Gemini and executes validated read-only queries.',
      technologyStack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'PostgreSQL (pg)',
        'Google GenAI (Gemini)',
      ],
      individualContribution:
        'Designed and implemented the frontend workflow, backend Express proxy, and read-only SQL validation.',
      implementation:
        'Includes a dynamic schema explorer, ambiguity clarification prompts, and Docker Compose demo database setup (`engql_demo`).',
      resultsAndLimitations:
        'Currently targets PostgreSQL; MySQL, MongoDB, and SQLite support are noted as future improvements in the repository.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/EngQL',
      },
    },
  },
  {
    slug: 'dorm-climate-monitor',
    title: 'Dorm Climate Monitor (IDP)',
    summary:
      'Distributed ESP32 sensor network monitoring temperature, humidity, and air quality across shared dormitory rooms with a local React dashboard.',
    category: 'Academic Projects',
    techTags: ['ESP32', 'Arduino C++', 'DHT22', 'MQ-135', 'React', 'Vite'],
    timeframe: 'September – October 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/AI-Powered-Smart-Dorm-Climate-Monitor',
    visible: true,
    featuredOnHome: false,
    caseStudy: {
      overview:
        'An Innovative Design Project (IDP) that tracks temperature, humidity, and air quality across multiple bed zones in shared dormitory rooms.',
      problemStatement:
        'Shared dormitory rooms experience uneven thermal comfort and air quality across bed zones without localized visibility.',
      motivation:
        'Provide low-cost, local-network environmental monitoring without relying on cloud subscriptions or external servers.',
      solution:
        'Independent ESP32 sensor nodes (DHT22 + MQ-135) running generic Arduino C++ firmware serve HTTP endpoints over local WiFi to a React + Vite dashboard supporting 2-, 4-, and 6-sharing room layouts.',
      architecture:
        'Organized into `/firmware` (ESP32 Arduino C++), `/software` (React + Vite dashboard with subjective comfort logging), and `/docs` (architecture, hardware wiring, and API specs).',
      technologyStack: ['ESP32', 'Arduino C++', 'DHT22', 'MQ-135', 'React', 'Vite', 'Local HTTP API'],
      individualContribution:
        'Built collaboratively with Yahvi Tewari and Rida Farooqui as part of the Innovative Design Project.',
      implementation:
        'Users configure node IP addresses and bed labels in the dashboard to correlate objective sensor readings with subjective occupant comfort logs.',
      resultsAndLimitations:
        'Operates on a local WiFi network; requires manual IP configuration per ESP32 node.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/AI-Powered-Smart-Dorm-Climate-Monitor',
      },
    },
  },
  {
    slug: 'readable',
    title: 'ReadAble',
    summary:
      'Accessibility-focused AI web app that simplifies complex text, generates bullet summaries, estimates reading level, and supports text-to-speech.',
    category: 'Web Development',
    techTags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'OpenAI API'],
    timeframe: 'February – March 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/ReadAble',
    visible: true,
    featuredOnHome: false,
    caseStudy: {
      overview:
        'ReadAble is an accessibility-first web application designed to make dense or complex text easier to read, summarize, translate, and listen to.',
      problemStatement:
        'Dense technical or administrative text creates barriers for neurodivergent readers, non-native speakers, and users who benefit from assistive reading modes.',
      motivation:
        'Combine adaptive text simplification with practical browser accessibility controls in a single lightweight interface.',
      solution:
        'Supports 5 adaptive reading profiles (`child`, `standard`, `neurodivergent`, `elderly`, `academic`), 5-bullet summaries, reading-level estimation, translation (English, Spanish, Hindi, French), and Web Speech API controls.',
      architecture:
        'React + Vite + Tailwind CSS frontend paired with a Node.js + Express + MongoDB backend using JWT auth, `express-validator`, `sanitize-html`, `helmet`, and rate-limited AI endpoints with a mock fallback.',
      technologyStack: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'MongoDB',
        'OpenAI API',
        'Web Speech API',
      ],
      individualContribution:
        '[Editable note: Add specific personal contribution details if needed.]',
      implementation:
        'Includes high-contrast, large-text, dyslexia-friendly font, and low-stimulation modes alongside saved user history.',
      resultsAndLimitations:
        'MVP implementation with mock AI fallback when an OpenAI API key is not configured.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/ReadAble',
      },
    },
  },
  {
    slug: 'conceptcraft',
    title: 'ConceptCraft (CS Crisis Simulator)',
    summary:
      'Scenario-based learning platform teaching CS concepts through realistic production incidents graded by an AI Senior Engineer persona.',
    category: 'Software Development',
    techTags: ['React 19', 'Vite', 'Node.js', 'Express', 'Gemini 2.5 Flash'],
    timeframe: 'June 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/CS-Crisis-Simulator',
    liveDemoUrl: 'https://cs-crisis-simulator.vercel.app',
    visible: true,
    featuredOnHome: false,
    caseStudy: {
      overview:
        'ConceptCraft places learners in the role of an on-call engineer diagnosing realistic production outages across databases, networking, and distributed systems.',
      problemStatement:
        'Textbook CS questions rarely test how concepts behave during live system failures, log analysis, and incident triage.',
      motivation:
        'Make systems and CS fundamentals engaging by simulating on-call incident investigation with structured rubric feedback.',
      solution:
        'Uses Google Gemini 2.5 Flash to generate incident narratives, system logs, and hidden grading rubrics, then evaluates user diagnoses (prose or pseudo-code) with a "Senior Engineer" feedback persona.',
      architecture:
        'Monorepo with a React 19 + Vite client and a Node.js + Express backend integrating `@google/genai`.',
      technologyStack: ['React 19', 'Vite', 'Node.js', 'Express', 'Google Gen AI SDK (Gemini 2.5 Flash)'],
      individualContribution:
        '[Editable note: Add specific personal contribution details if needed.]',
      implementation:
        'Includes a "Get a Gist" hint system, prose/pseudo-code toggle, and streak/score tracking.',
      resultsAndLimitations:
        'Live demo hosted on Vercel; scenario quality depends on LLM prompt adherence.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/CS-Crisis-Simulator',
        liveDemo: 'https://cs-crisis-simulator.vercel.app',
      },
    },
  },
  {
    slug: 'vtag',
    title: 'VTag (VIT GeoTag)',
    summary:
      'React Native (Expo) mobile app for VIT Chennai students to capture verification photos stamped with live GPS coordinates and timestamps.',
    category: 'Software Development',
    techTags: ['React Native', 'Expo', 'AsyncStorage', 'expo-camera', 'expo-location'],
    timeframe: 'September – December 2026',
    githubUrl: 'https://github.com/SuyashSrivastava1/VTag',
    visible: true,
    featuredOnHome: false,
    caseStudy: {
      overview:
        'VTag is a mobile utility for VIT Chennai students to capture attendance and verification photos with an embedded geotag watermark.',
      problemStatement:
        'Students frequently need to submit photos stamped with their name, registration number, GPS coordinates, and timestamp for campus verification.',
      motivation:
        'Streamline one-time profile setup and automatic watermark compositing directly on-device.',
      solution:
        'An Expo React Native app that persists student details in `AsyncStorage`, captures photos via `expo-camera`, fetches high-accuracy coordinates via `expo-location`, and composites the watermark with `react-native-view-shot`.',
      architecture:
        'Three-screen stack navigator (`LoginScreen` → `CameraScreen` → `PreviewScreen`) with local location formatting utilities.',
      technologyStack: [
        'React Native',
        'Expo',
        'React Navigation',
        'expo-camera',
        'expo-location',
        'react-native-view-shot',
        'AsyncStorage',
      ],
      individualContribution:
        'Built and configured the Expo app, permissions, GPS watermark compositing, and EAS build profiles.',
      implementation:
        'Supports front/back camera switching, flash/torch modes, saving to the device gallery (`expo-media-library`), and native sharing (`expo-sharing`).',
      resultsAndLimitations:
        'Requires an Expo development build or EAS preview APK for `react-native-view-shot` native compositing.',
      links: {
        github: 'https://github.com/SuyashSrivastava1/VTag',
      },
    },
  },
  // Pre-scaffolded editable templates (not found on public GitHub — kept hidden until verified)
  {
    slug: 'exam-vault',
    title: 'Exam Vault',
    summary: '[Editable placeholder: Add verified summary once repository or documentation is ready.]',
    category: 'Web Development',
    techTags: ['[Tech 1]', '[Tech 2]'],
    timeframe: '[Month Year]',
    statusNote: 'Template — Hidden until verified',
    visible: false,
    featuredOnHome: false,
    caseStudy: {
      overview: '[Editable placeholder: Project overview.]',
      problemStatement: '[Editable placeholder: Problem statement.]',
      motivation: '[Editable placeholder: Motivation.]',
      solution: '[Editable placeholder: Solution.]',
      architecture: '[Editable placeholder: Architecture.]',
      technologyStack: ['[Tech 1]', '[Tech 2]'],
      individualContribution: '[Editable placeholder: Individual contribution.]',
      implementation: '[Editable placeholder: Implementation details.]',
      resultsAndLimitations: '[Editable placeholder: Results and limitations.]',
      links: {},
    },
  },
  {
    slug: 'smart-library-management-system',
    title: 'Smart Library Management System',
    summary: '[Editable placeholder: Add verified summary once repository or documentation is ready.]',
    category: 'Academic Projects',
    techTags: ['[Tech 1]', '[Tech 2]'],
    timeframe: '[Month Year]',
    statusNote: 'Template — Hidden until verified',
    visible: false,
    featuredOnHome: false,
    caseStudy: {
      overview: '[Editable placeholder: Project overview.]',
      problemStatement: '[Editable placeholder: Problem statement.]',
      motivation: '[Editable placeholder: Motivation.]',
      solution: '[Editable placeholder: Solution.]',
      architecture: '[Editable placeholder: Architecture.]',
      technologyStack: ['[Tech 1]', '[Tech 2]'],
      individualContribution: '[Editable placeholder: Individual contribution.]',
      implementation: '[Editable placeholder: Implementation details.]',
      resultsAndLimitations: '[Editable placeholder: Results and limitations.]',
      links: {},
    },
  },
];
