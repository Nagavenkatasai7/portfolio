// Single source of truth for every fact on the site.
//
// The page, the "Ask about my work" assistant and the Job-fit matcher all read
// from this file, so the site, the AI features and the resume cannot drift
// apart. The resume PDF (public/Naga_Venkata_Sai_Chennu_Resume.pdf) is the
// source for every sentence here; nothing goes beyond it, except the Llama
// chart's per-benchmark scores, which come from the public Hugging Face model
// card that the resume links (and agree with every number on the resume).

export const SITE_URL = 'https://chennunagavenkatasai.com';
export const RESUME_PATH = '/Naga_Venkata_Sai_Chennu_Resume.pdf';

export const person = {
  name: 'Naga Venkata Sai Chennu',
  shortName: 'Naga',
  title: 'AI/ML Engineer',
  headline:
    'AI/ML Engineer — Large Language Models (LLMs), AI Agents & Tool Calling, Machine Learning (ML) | M.S. Computer Science, George Mason University (May 2026)',
  location: 'Fairfax, VA',
  relocation: 'Open to relocation',
  phone: '(571) 546-6207',
  email: 'nagavenkatasaichennu@gmail.com',
  summary:
    'AI/ML Engineer with production-style LLM experience building AI agents and tool-calling systems in Python and TypeScript. Shipped an LLM system that selects among 29 tools for a WhatsApp chatbot, with payment reliability verified by 250+ replay tests. M.S. in Computer Science (George Mason University, May 2026) with multimodal LLM research: 2,500 images classified at ~90% accuracy, cutting manual review by ~60%.',
  links: {
    linkedin: 'https://www.linkedin.com/in/naga-venkata-sai-chennu/',
    github: 'https://github.com/Nagavenkatasai7',
    orcid: 'https://orcid.org/0009-0000-8252-8682',
  },
};

export const experience = [
  {
    id: 'smartremit',
    org: 'SmartRemit.ai',
    short: 'SmartRemit.ai',
    role: 'AI Engineering Intern',
    place: 'Remote',
    dates: 'Jul 2026 – Present',
    intro: 'Pre-launch startup building a WhatsApp app for sending money abroad.',
    tags: ['LLMs', 'Tool calling', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Webhooks'],
    bullets: [
      {
        id: 'smartremit-chatbot',
        text:
          'Implemented tool calling with large language models (LLMs) for the team’s WhatsApp chatbot: the model chooses among 29 tools to quote exchange rates, start identity (KYC) checks, and send payment links.',
      },
      {
        id: 'smartremit-payments',
        text:
          'Prevented duplicate charges on retried payment webhooks with idempotency keys and a PostgreSQL transactional outbox that retries failed actions; verified with 250+ replay tests.',
      },
      {
        id: 'smartremit-partners',
        text: 'Built REST API endpoints and signed webhooks for partner integrations in TypeScript.',
      },
    ],
  },
  {
    id: 'gmu',
    org: 'George Mason University, Costello College of Business',
    short: 'GMU Graduate Research',
    role: 'Graduate Research Assistant',
    place: 'Fairfax, VA',
    dates: 'Aug 2025 – May 2026',
    tags: ['Python', 'Claude API', 'Multimodal LLMs', 'Web Scraping'],
    bullets: [
      {
        id: 'gmu-vision',
        text:
          'Classified 2,500 trademark images with a multimodal LLM (Claude API) at ~90% accuracy, reducing manual review by ~60%.',
      },
      {
        id: 'gmu-scraper',
        text:
          'Built a Python scraper (caching, retries) that turned ~200 USPTO trademark opposition filings from TTABVue and TSDR into structured records.',
      },
    ],
  },
  {
    // The owner asked for one general line here: no classifier names, project
    // specifics, or accuracy figures, even though the resume lists some.
    id: 'klu',
    org: 'KL University, Department of Computer Science & Engineering',
    short: 'KL University Research',
    role: 'Undergraduate Researcher, Applied ML',
    place: 'Vaddeswaram, India',
    dates: 'Jan 2022 – May 2024',
    tags: [],
    bullets: [{ id: 'klu-research', text: 'Conducted undergraduate applied machine-learning research.' }],
  },
];

export const projects = [
  {
    id: 'vlm',
    name: 'Chart Understanding in Vision-Language Models',
    kicker: 'CS 692 course project (Prof. Bo Han)',
    date: 'Mar 2026',
    tags: ['GPT-5.4', 'ChartX benchmark', 'Vision-language models', 'Matplotlib'],
    bullets: [
      {
        id: 'vlm-eval',
        text:
          'Evaluated GPT-5.4 with a co-author on the 6,000-image ChartX benchmark (18 chart types): 87.7% accuracy on 2D bar charts vs. 59.3% on 3D bar charts.',
      },
      {
        id: 'vlm-flaw',
        text:
          'Found a benchmark flaw: many treemap questions ask for numbers the chart does not show. Re-rendering those treemaps in Matplotlib as labeled 3D charts raised accuracy from 52.7% to 97.7% on 220 paired questions.',
      },
    ],
    chart: 'vlm',
  },
  {
    id: 'llama',
    name: 'Finance-Tuned Llama 3.2 1B Instruct',
    kicker: 'Personal project',
    tags: ['LoRA', 'PEFT', 'TRL', 'MMLU · GSM8K · IFEval'],
    link: { label: 'huggingface.co/Venkat9990/finance-specialist-v7', href: 'https://huggingface.co/Venkat9990/finance-specialist-v7' },
    bullets: [
      {
        id: 'llama-train',
        text:
          'Fine-tuned Llama 3.2 1B Instruct with LoRA (PEFT, TRL) on 5,675 finance instruction examples filtered from 20,000.',
      },
      {
        id: 'llama-result',
        text:
          'Kept general skills close to the base model (MMLU 45.9% vs. 46.1%; GSM8K and IFEval down 1.6 and 2.0 points), where an earlier run had lost 7.4 MMLU points.',
      },
    ],
    chart: 'llama',
  },
  {
    id: 'survey',
    name: 'Student Survey Web Application (Java, Spring Boot, MySQL)',
    kicker: 'SWE 642 course project',
    date: 'Mar 2025',
    tags: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Amazon RDS', 'REST APIs'],
    bullets: [
      {
        id: 'survey-build',
        text:
          'Built a student survey web application with two classmates for a course project using Java 17, Spring Boot, Spring Data JPA, and MySQL on Amazon RDS; implemented GET, POST, PUT, and DELETE REST endpoints.',
      },
    ],
  },
];

// Numbers behind the interactive charts. VLM figures come from the resume.
// Llama figures come from the public model card (finance-specialist-v7) that
// the resume links; they match the resume's MMLU 45.9% vs. 46.1%, GSM8K -1.6,
// IFEval -2.0, and the earlier run's -7.4 MMLU points.
export const vlmResults = {
  dimension: {
    button: '2D vs 3D',
    title: 'GPT-5.4 accuracy on ChartX bar charts',
    caption: 'Same model, same benchmark: 87.7% accuracy on 2D bar charts vs. 59.3% on 3D bar charts.',
    rows: [
      { label: '2D bar charts', value: 87.7 },
      { label: '3D bar charts', value: 59.3 },
    ],
  },
  treemaps: {
    button: 'Treemap fix',
    title: 'Treemap questions asking for numbers the chart does not show',
    caption:
      'Re-rendering those treemaps in Matplotlib as labeled 3D charts raised accuracy from 52.7% to 97.7% on 220 paired questions.',
    rows: [
      { label: 'Original treemaps', value: 52.7 },
      { label: 'Re-rendered as labeled 3D charts', value: 97.7 },
    ],
  },
};

export const llamaResults = {
  series: [
    { key: 'base', label: 'Base Llama 3.2 1B' },
    { key: 'v6', label: 'Earlier run' },
    { key: 'v7', label: 'Final model' },
  ],
  benchmarks: [
    { name: 'MMLU', detail: 'general knowledge, 57 subjects', base: 46.05, v6: 38.67, v7: 45.86 },
    { name: 'GSM8K', detail: 'grade-school math reasoning', base: 33.59, v6: 6.07, v7: 31.99 },
    { name: 'IFEval', detail: 'instruction following', base: 43.07, v6: 25.32, v7: 41.04 },
  ],
  caption:
    'Kept general skills close to the base model (MMLU 45.9% vs. 46.1%; GSM8K and IFEval down 1.6 and 2.0 points), where an earlier run had lost 7.4 MMLU points.',
};

export const publications = {
  count: 5,
  firstAuthor: 2,
  venues: ['IJRITCC', 'IJISAE', 'IEEE ICICT'],
  summary: '5 peer-reviewed papers, 2 as first author (IJRITCC, IJISAE, IEEE ICICT).',
};

export const education = [
  {
    id: 'edu-gmu',
    degree: 'M.S., Computer Science',
    school: 'George Mason University',
    place: 'Fairfax, VA',
    gpa: 'GPA 3.57/4.00',
    date: 'Aug 2024 – May 2026',
  },
  {
    id: 'edu-klu',
    degree: 'B.Tech, Computer Science & Engineering (AI specialization)',
    school: 'KL University',
    place: 'Vaddeswaram, India',
    gpa: 'CGPA 8.7/10',
    honors: 'First Class with Distinction',
    date: 'May 2020 – May 2024',
  },
];

export const skills = [
  { id: 'skills-languages', group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash'] },
  {
    id: 'skills-llm',
    group: 'LLMs',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Vector Databases',
      'Claude API',
      'OpenAI API',
      'Ollama',
      'tool calling',
      'prompt engineering',
      'LLM evaluation',
      'Multimodal LLMs',
      'AI Agents',
    ],
  },
  {
    id: 'skills-ml',
    group: 'Machine learning',
    items: ['PyTorch', 'Hugging Face Transformers', 'PEFT', 'LoRA', 'TRL', 'scikit-learn', 'Model Evaluation', 'Data Analysis', 'Statistics'],
  },
  {
    id: 'skills-backend',
    group: 'Backend and tools',
    items: [
      'PostgreSQL',
      'MySQL',
      'REST APIs',
      'webhooks',
      'Vitest',
      'Git',
      'Docker',
      'AWS (EC2, S3, RDS)',
      'Matplotlib',
      'Relational Databases',
      'Web Scraping',
      'ETL',
    ],
  },
  {
    id: 'skills-swe',
    group: 'Software Engineering',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Software Testing',
      'Distributed Systems',
      'System Design',
      'Data Pipelines',
      'REST API Development',
      'API Integration',
    ],
  },
];

export const certifications = [
  { id: 'cert-aws', name: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', href: 'https://www.credly.com/badges/b83ddb08-8a1f-42be-a0f1-8cf63652d43c' },
  { id: 'cert-nvidia', name: 'NVIDIA-Certified Associate: Generative AI LLMs', issuer: 'NVIDIA', href: 'https://www.credly.com/badges/872528da-8ea5-4efe-9e46-8bf599831274' },
];

// Hero stats, derived from the facts above so they cannot disagree with them.
export const stats = [
  { value: publications.count, suffix: '', label: 'peer-reviewed papers' },
  { value: publications.firstAuthor, suffix: '', label: 'as first author' },
  { value: certifications.length, suffix: '', label: 'certifications' },
];
