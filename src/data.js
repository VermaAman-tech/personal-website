export const profile = {
  name: 'Aman Verma',
  role: 'Machine Learning Researcher',
  tagline:
    'I build and evaluate models that act: vision–language models post-trained with reinforcement learning, tool-using agents, and benchmarks that check whether they really work.',
  affiliation: 'Dual Degree (B.Tech + M.Tech), Electrical Engineering, IIT Bombay',
  email: 'av215958@gmail.com',
  github: 'https://github.com/VermaAman-tech',
  linkedin: 'https://www.linkedin.com/in/aman-verma-71932324b/',
  cv: 'Aman_Verma_CV.pdf',
  resume: 'Aman_Verma_Resume_1page.pdf',
  interests: [
    'Vision–Language Models',
    'RL Post-Training',
    'Agentic Systems',
    'Earth Observation',
    'Video Understanding',
    'Evaluation & Benchmarks',
  ],
};

export const stats = [
  { value: '4', label: 'papers and preprints' },
  { value: '9.34', label: 'CPI at IIT Bombay' },
  { value: '3', label: 'research and industry internships' },
];

export const about = [
  "I'm a final-year Dual Degree (B.Tech + M.Tech) student in Electrical Engineering at IIT Bombay, with a minor in Computer Science. Since May 2026 I have been a Summer Research Fellow at INSAIT in Sofia, working with Prof. Luc Van Gool and Prof. Danda Pani Paudel.",
  "My research is on models that act and on measuring whether they work: vision–language models post-trained with reinforcement learning, multi-agent systems that use tools, and benchmarks for Earth observation and video understanding. Before research, I built developer tooling at Texas Instruments and retrieval systems at PhnyX Lab.",
];

export const honors = [
  { date: '2026', title: 'Honourable Mention, Lloyds Banking Group Award for Sustainability Research', where: 'BMVC 2026, for GeoDisaster' },
  { date: '2026', title: 'Summer Research Fellowship', where: 'INSAIT, Sofia' },
  { date: '2025', title: 'Letter of Recommendation for the pull-request reviewer bot', where: 'Texas Instruments' },
  { date: '2022', title: '99.78 percentile, JEE Main', where: 'national engineering entrance examination' },
  { date: '2022', title: '98.3 percentile, JEE Advanced', where: 'IIT entrance examination' },
];

export const news = [
  {
    date: 'Dec 2026',
    text: 'GeoDisaster received an Honourable Mention for the Lloyds Banking Group Award for Sustainability Research at BMVC 2026',
    highlight: true,
  },
  {
    date: 'Dec 2026',
    text: 'GeoSeek, a benchmark for planetary-scale search over satellite archives, is on arXiv and under review at CVPR 2027',
  },
  {
    date: '2026',
    text: 'Seeing but Not Speaking, my first-author paper on visual-token budgets in video QA, was accepted at WACV 2027',
  },
  { date: 'Jul 2026', text: 'Teaching Assistant for EE 353, Introduction to Data Science and Machine Learning' },
  { date: 'May 2026', text: 'Joined INSAIT, Sofia as a Summer Research Fellow with Prof. Luc Van Gool' },
];

export const publications = [
  {
    title: 'GeoSeek: Are We Ready for Planetary-Scale Earth Observation?',
    authors: ['M. Markov', 'S. M. Ailuro', 'A. Verma', 'L. Van Gool', 'D. P. Paudel'],
    venue: 'CVPR 2027',
    status: 'Under review',
    summary:
      'Defines planetary search: answering questions about Earth events by searching satellite archives. 57 sources linked into 10,239 cause–effect pairs, with VLM agents searching live archives of five satellite sensors.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.03873' },
      { label: 'Code', href: 'https://github.com/insait-institute/GeoSeek-interface' },
    ],
    bibtex: `@article{markov2026geoseek,
  title   = {GeoSeek: Are We Ready for Planetary-Scale Earth Observation?},
  author  = {Markov, M. and Ailuro, S. M. and Verma, A. and Van Gool, L. and Paudel, D. P.},
  journal = {arXiv preprint arXiv:2612.03873},
  year    = {2026}
}`,
  },
  {
    title: 'Seeing but Not Speaking: Most Token-Mass Interference in Budget-Bounded Video QA Is a Decoding Artifact',
    authors: ['A. Verma', 'A. Rawat'],
    venue: 'WACV 2027',
    status: 'First author',
    summary:
      'Methods compared at equal frame count can differ by 4.2× in visual tokens. Re-benchmarking at a matched token budget changes the ranking, and most apparent visual interference turns out to come from how the answer is decoded.',
    links: [],
  },
  {
    title: 'GeoDisaster: Benchmarking Orchestrated Agents for Operational Disaster Geo-Intelligence',
    authors: ['M. Hasan', 'A. Verma', 'S. Roy', 'H. Gunduboina', 'D. Jain', 'M. H. Khan', 'S. Chaudhuri', 'B. Banerjee'],
    venue: 'BMVC 2026',
    award: 'Honourable Mention, Lloyds Banking Group Award for Sustainability Research',
    summary:
      '2,921 verified disaster-response tasks and a multi-agent framework over 18 geospatial tools. SFT followed by GRPO reaches 90.11 answer accuracy against 61.99 for the best single model.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.17246' },
      { label: 'Code', href: 'https://github.com/VIMAGE-IITB/GeoDisaster' },
    ],
    bibtex: `@inproceedings{hasan2026geodisaster,
  title     = {GeoDisaster: Benchmarking Orchestrated Agents for Operational Disaster Geo-Intelligence},
  author    = {Hasan, M. and Verma, A. and Roy, S. and Gunduboina, H. and Jain, D. and Khan, M. H. and Chaudhuri, S. and Banerjee, B.},
  booktitle = {British Machine Vision Conference (BMVC)},
  year      = {2026}
}`,
  },
  {
    title: 'Multimodal Real-Time Anomaly Detection and Industrial Applications',
    authors: ['A. Verma', 'K. Samdani', 'M. S. Shafi'],
    venue: 'Preprint',
    summary:
      'Real-time monitoring that fuses YOLOv8 and DETR detection, ByteTrack tracking and an audio ensemble through bidirectional cross-modal attention.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2511.18698' },
      { label: 'Code', href: 'https://github.com/VermaAman-tech/EE-782_Room_and_Industrial-Anomaly-Detection' },
    ],
    bibtex: `@article{verma2025multimodal,
  title   = {Multimodal Real-Time Anomaly Detection and Industrial Applications},
  author  = {Verma, A. and Samdani, K. and Shafi, M. S.},
  journal = {arXiv preprint arXiv:2511.18698},
  year    = {2025}
}`,
  },
];

export const experience = [
  {
    role: 'Summer Research Fellow',
    org: 'INSAIT, Sofia',
    date: 'May 2026 – Present',
    note: 'With Prof. Luc Van Gool and Prof. Danda Pani Paudel',
    points: [
      'Co-developed GeoSeek and built its agentic data pipelines: source ingestion, causal-link confirmation, satellite scene discovery and imagery retrieval',
      'Built multi-turn reasoning segmentation with a VLM planner and SAM 3, post-trained with GRPO-style RL over verifiable rewards',
      'Extended VLM object counting to dense overhead imagery',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'Texas Instruments, Bengaluru',
    date: 'May 2025 – Jul 2025',
    note: 'Awarded a Letter of Recommendation',
    points: [
      'Owned developer tooling for the MCU-SDK: Docker toolchain, Jenkins CI/CD and cross-platform installer pipelines',
      'Shipped a pull-request reviewer bot with AI-assisted code review over Klocwork static analysis',
    ],
  },
  {
    role: 'AI Intern',
    org: 'PhnyX Lab (backed by SK Networks), Palo Alto',
    date: 'Jun 2024 – Jul 2024',
    points: [
      'Benchmarked 30 embedding models on 18 MTEB tasks and shipped the Korean tab of the public MTEB leaderboard',
      'Fine-tuned Korean retrieval and reranking models for enterprise RAG',
    ],
  },
];

export const research = [
  {
    title: 'Camera–LiDAR 3D Perception for Autonomous Drones',
    org: 'UMIC, IIT Bombay',
    date: 'Sep 2023 – Present',
    text: 'Senior ML Engineer, Perception. Reproduced BEV-Fusion on Waymo with Lift-Splat-Shoot and cross-attention fusion; tiger detection and pose estimation at 91.11% accuracy; MAML and few-shot learning for aerial data.',
    tags: ['BEV-Fusion', '3D perception', 'Few-shot'],
  },
  {
    title: 'Domain Generalization, Calibration and Explainable AI',
    org: 'IIT Bombay, Prof. Amit Sethi',
    date: 'Jul 2025 – Present',
    text: 'Calibration and uncertainty stack with conformal prediction, semantic probes and human-review routing; zero-shot accuracy from 0.86 to 0.90 on PACS, VLCS and OfficeHome.',
    tags: ['Calibration', 'Conformal prediction', 'XAI'],
  },
  {
    title: 'Non-Invasive Hemoglobin Estimation',
    org: 'IIT Bombay, Prof. Nirmal Punjabi',
    date: 'Jan 2025 – May 2025',
    text: 'Hemoglobin estimated from conjunctiva, tongue, finger and palm images against CBC ground truth, for low-cost anemia screening.',
    tags: ['Medical AI', 'Regression'],
  },
  {
    title: 'Deepfake Fingerprint Detection',
    org: 'IIT Bombay, Prof. V. M. Gadre',
    date: 'Dec 2023 – Jul 2024',
    text: 'Deepfake-fingerprint detector for contactless Aadhaar biometrics, trained with diffusion, ATME and StyleSwin data; showed ViT attention aligns with shearlet responses.',
    tags: ['Generative models', 'ViT', 'Biometrics'],
  },
  {
    title: 'Adaptive Auto-Subtitling for Movies',
    org: 'EE 679 Speech Processing',
    date: 'Nov 2025',
    text: 'Six-stage pipeline with adaptive voice-activity detection and faster-Whisper; WER 0.144 at a real-time factor of 0.175, with confidence predicting errors at AUROC 0.929.',
    tags: ['ASR', 'Whisper'],
    href: 'https://github.com/VermaAman-tech/autosubtitling',
  },
];

export const teaching = [
  { role: 'Teaching Assistant', what: 'EE 353 Introduction to Data Science and Machine Learning', date: 'Jul – Dec 2026' },
  { role: 'Mentor', what: 'Institute Student Mentorship Programme', date: 'Jul 2026 – Present' },
  { role: 'Student Mentor', what: 'Summer of Science, 10+ students', date: 'May – Jul 2024' },
  { role: 'Teaching Assistant', what: 'Makerspace, 15+ students', date: 'Sep – Dec 2023' },
];

export const education = {
  school: 'Indian Institute of Technology Bombay',
  degree: 'Dual Degree (B.Tech + M.Tech), Electrical Engineering, Minor in Computer Science',
  date: '2022 – 2027',
  facts: ['CPI 9.34 / 10', 'JEE Advanced 2022: 98.3 percentile', 'JEE Main 2022: 99.78 percentile'],
};
