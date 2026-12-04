/* Site content. Edit this file to update the portfolio; app.js renders it.
   Text here is plain text (no HTML). Skill names must match SKILLS exactly
   so the skill explorer can link them to projects and roles. */
window.SITE = {
  person: {
    name: 'Dang Hoang',
    email: 'danghai.hoang.work@gmail.com',
    location: 'Athens, Georgia',
    github: 'https://github.com/danghoang2605-ds-ai',
    linkedin: 'https://www.linkedin.com/in/dang-hoang-048a6637a/',
    resume: 'DangHoang_Resume.pdf'
  },

  /* type: industry | research */
  experience: [
    {
      id: 'fpt', type: 'industry',
      role: 'AI Engineer Intern', org: 'FPT Software', place: 'Hanoi, Vietnam',
      start: '2026-05', end: '2026-08', dates: 'May 2026 – Aug 2026',
      context: "Healthcare AI team at Vietnam's largest IT services company (30,000+ employees in 30 countries).",
      points: [
        'Built chest X-ray diagnostic pipelines (YOLO, ResNet) that flag nodules, pneumonia, and pleural effusion, then moved inference to AWS. Per-image latency fell by about 35% at 93% detection accuracy.',
        'Replaced manual entry of scanned medical records with LangChain RAG extraction across 12,000+ documents at 94% accuracy, which sped up EHR digitization and ICD-10 insurance claims.'
      ],
      skills: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'LangChain', 'AWS'],
      project: 'clinical'
    },
    {
      id: 'perseus', type: 'research',
      role: 'Project Manager & ML Engineer', org: 'AI@UGA × PERSEUS', place: 'Athens, GA',
      url: 'https://perseus.uga.edu/',
      start: '2026-01', end: null, dates: 'Jan 2026 – Present',
      points: [
        'Lead a 5-person team building a drone pipeline (YOLOv8, Mask R-CNN) that turns a single flight into a per-hectare debris heatmap, so recovery crews see the damage without weeks of hazardous ground surveys.',
        'Inventoried 21,205 storm-felled objects (14,237 m³) across 478.7 ha after Hurricane Helene. The pipeline can rerun on future storms to prioritize timber salvage and flag downed fuel that raises wildfire risk. First author on a manuscript for Forests (MDPI).'
      ],
      skills: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'Roboflow', 'Google Colab', 'GeoPandas'],
      project: 'fallentree'
    },
    {
      id: 'dutta', type: 'research',
      role: 'ML Undergraduate Research Assistant', org: 'The Dutta Lab', place: 'Athens, GA',
      url: 'https://duttalab.franklinresearch.uga.edu/',
      start: '2026-06', end: null, dates: 'Jun 2026 – Present',
      points: [
        'Built a nationwide groundwater dataset of 196,525 USGS records across 1,637 sites, cleaned from more than 400,000, to flag where the 43M Americans on unregulated private wells may face elevated copper, nickel, cobalt, and zinc.',
        'Modeling metal levels from distance to mines, land cover, soil texture, and population with gradient boosting against linear regression and SHAP. Case studies cover Montana smelting and Pennsylvania acid mine drainage.'
      ],
      skills: ['Python', 'Pandas', 'GeoPandas', 'scikit-learn', 'SHAP', 'SQL', 'JupyterLab'],
      project: 'groundwater'
    },
    {
      id: 'afirm', type: 'research',
      role: 'Product Developer', org: 'Institute for AI, AFIRM Lab', place: 'Athens, GA',
      url: 'https://www.ai.uga.edu/',
      start: '2025-10', end: '2026-09', dates: 'Oct 2025 – Sep 2026',
      points: [
        'Built a RAG chatbot that queries live UGA Financial Aid pages and returns sourced student-loan answers in about 7 seconds.',
        'Developed BudgetMate, a Java Android app (MVVM) beta-tested by 500+ students. The chatbot sits inside the budget tracker, so students can find emergency aid while they manage their money.'
      ],
      skills: ['Java', 'LangChain', 'Python'],
      project: 'budgetmate'
    },
    {
      id: 'drive', type: 'research',
      role: 'Autonomous Vehicle Researcher', org: 'DRIVE, Vertically Integrated Projects', place: 'Athens, GA',
      start: '2026-05', end: null, dates: 'May 2026 – Present',
      points: [
        'Faculty-led team building LiDAR and camera perception pipelines for onboard and roadside sensing.'
      ],
      skills: ['Python', 'PyTorch', 'OpenCV']
    },
    {
      id: 'isofh', type: 'industry',
      role: 'AI Product Intern', org: 'iSOFH Technology JSC', place: 'Hanoi, Vietnam',
      start: '2025-04', end: '2025-08', dates: 'Apr 2025 – Aug 2025',
      context: 'Health-tech company whose hospital information system runs in 30+ facilities for 4M+ patients.',
      points: [
        'Built LLM tools that draft discharge summaries and daily progress notes from 16,000 encounter notes. Report time for physicians across Hanoi facilities dropped from 15 minutes to 3.',
        'Built a patient-facing chatbot that answers 500 questions a day on departments, schedules, and insurance, so the reception desk gets fewer repeat calls. I also shipped a 3D indoor map, piloted at 10+ hospitals.'
      ],
      skills: ['Python', 'Transformers']
    }
  ],

  /* cats: healthcare | vision | llm | geo | data | apps */
  projects: [
    {
      id: 'medparcours', featured: true,
      title: 'MedParcours AI', award: '1st Place',
      context: 'Vietnamese Students HackAIthon', dates: 'Mar – Sep 2026', img: 'medparcours',
      cats: ['healthcare', 'llm'],
      summary: "Clinical decision support that rebuilds a patient's treatment history from scattered records in 30 seconds, with dosing and contraindication checks run by fixed rules.",
      body: 'I wanted the LLM kept away from anything safety-critical. It reads and summarizes; plain rules decide doses.',
      points: [
        "Rebuilds a patient's treatment history from fragmented records in 30 seconds.",
        'A deterministic rule engine runs dosing and contraindication checks, so they never depend on generated text.',
        'Integrated 8+ APIs, including OCR and speech-to-text, so intake runs from an ID scan and voice notes instead of manual typing.',
        'Top proposal score in the competition: 86.5/100.'
      ],
      role: 'Built the decision support system and integrated the intake APIs (OCR, speech-to-text).',
      results: [['30 s', 'to rebuild a treatment history'], ['86.5/100', 'top proposal score'], ['8+', 'APIs integrated (OCR, speech-to-text)']],
      skills: ['Python', 'JavaScript', 'Transformers'],
      links: [['GitHub', 'https://github.com/danghoang2605-ds-ai/medparcours-ai']]
    },
    {
      id: 'fallentree', featured: true,
      title: 'Fallen tree inventory after Hurricane Helene', short: 'Fallen trees after Helene',
      context: 'AI@UGA × PERSEUS', dates: 'Jan 2026 – Present', img: 'fallentree',
      cats: ['vision', 'geo'],
      summary: 'Instance segmentation over 7,357 drone images that counts 21,205 storm-felled objects across 478.7 ha and estimates their volume. A quarter of the objects hold 56% of the timber.',
      body: 'One drone flight becomes a per-hectare debris map. Recovery crews get a damage picture without weeks of ground surveys, and the same pipeline can run again after the next storm.',
      points: [
        'YOLOv8 and Mask R-CNN segmentation pipelines over 7,357 post-hurricane drone images.',
        'Roboflow polygon annotation plus cross-photo matching on raw, ungeoreferenced imagery to avoid counting the same tree twice.',
        'Geometric post-processing (mask skeletons with orthogonal width profiles) estimates each stem as a frustum to get volume: 14,237 m³ in total.',
        'A geometric classifier separates merchantable stems from debris. 25% of objects hold 56% of the volume, which tells salvage crews where to start.',
        'Written up as a first-author manuscript for Forests (MDPI).'
      ],
      role: 'Project manager and ML engineer for a 5-person team; first author on the manuscript.',
      results: [['21,205', 'storm-felled objects counted'], ['14,237 m³', 'estimated timber volume'], ['478.7 ha', 'surveyed from drone imagery'], ['56%', 'of volume in 25% of objects']],
      demo: 'frustum',
      skills: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'Roboflow', 'Google Colab', 'GeoPandas'],
      links: [['PERSEUS', 'https://perseus.uga.edu/']]
    },
    {
      id: 'clinical',
      title: 'Chest X-ray & medical record AI', short: 'Clinical AI at FPT',
      context: 'FPT Software, AI Engineer Intern', dates: 'May – Aug 2026', img: 'clinical',
      cats: ['healthcare', 'vision', 'llm'],
      summary: 'Chest X-ray pipelines (YOLO, ResNet) at 93% detection accuracy, and RAG extraction across 12,000+ scanned medical records at 94% accuracy.',
      body: 'Internship work on a healthcare AI team. Client details stay private, so this is the high-level version.',
      points: [
        'Detection pipelines flag nodules, pneumonia, and pleural effusion on chest X-rays.',
        'Moved inference to AWS and cut per-image latency by about 35% while holding 93% detection accuracy.',
        'LangChain RAG extraction over 12,000+ scanned records at 94% accuracy replaced manual entry for EHR digitization and ICD-10 claims.'
      ],
      role: 'AI engineer intern on the healthcare AI team.',
      results: [['93%', 'detection accuracy'], ['~35%', 'lower per-image latency on AWS'], ['94%', 'extraction accuracy on 12,000+ records']],
      skills: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'LangChain', 'AWS'],
      links: []
    },
    {
      id: 'groundwater',
      title: 'Metals in private-well groundwater', short: 'Groundwater metals',
      context: 'The Dutta Lab', dates: 'Jun 2026 – Present', img: 'groundwater',
      credit: { text: 'Installing a USGS groundwater test well, 1930 · National Archives, public domain', url: 'https://commons.wikimedia.org/wiki/File:Completing_installation_of_ground_water_test_well_No._223_in_drainage_district_No._6._Pea_gravel_is_being_poured_into..._-_NARA_-_298516.jpg' },
      cats: ['geo', 'data'],
      summary: '196,525 USGS records across 1,637 sites, cleaned from 400,000+, to find where the 43M Americans on unregulated private wells may face elevated copper, nickel, cobalt, and zinc.',
      body: 'Private wells are not covered by federal drinking-water rules, so nobody tests most of them. This project asks where testing should start.',
      points: [
        'Assembled and cleaned a nationwide USGS dataset: 196,525 records at 1,637 sites.',
        'Features include distance to mines, land use and land cover, soil texture, and population.',
        'Comparing gradient boosting with linear regression, and using SHAP to explain which features drive each prediction.',
        'Case studies: Montana smelting and Pennsylvania acid mine drainage.'
      ],
      role: 'Undergraduate research assistant: built the dataset and the models.',
      results: [['196,525', 'USGS records after cleaning'], ['1,637', 'monitoring sites'], ['43M', 'Americans rely on private wells']],
      skills: ['Python', 'Pandas', 'GeoPandas', 'scikit-learn', 'SHAP', 'SQL'],
      links: [['Dutta Lab', 'https://duttalab.franklinresearch.uga.edu/']]
    },
    {
      id: 'orion',
      title: 'Orion: UGA semantic course map', short: 'Orion',
      award: 'Honorable Mention',
      context: 'UGA GenAI Competition v3.0', dates: 'Feb – Apr 2026', img: 'orion',
      cats: ['llm', 'data', 'apps'],
      summary: 'Maps all 14,092 UGA courses by topic with sentence-transformers and UMAP, so students can find related courses across departments. Shipped in a 7-day sprint at zero hosting cost.',
      body: 'The course catalog is searched one page at a time. Orion lays every course out by meaning instead of by department.',
      points: [
        'Reverse-engineered the UGA Bulletin API to pull all 14,092 courses.',
        'Embedded course descriptions with sentence-transformers and projected them with UMAP into a browsable graph (React, Cytoscape).',
        'A RAG assistant answers course-planning questions in plain English.',
        'Serverless build, shipped in 7 days, with zero hosting cost.'
      ],
      role: 'Reverse-engineered the Bulletin API and built the course map and the RAG assistant.',
      results: [['14,092', 'courses mapped'], ['7 days', 'from idea to launch'], ['$0', 'hosting cost']],
      skills: ['Python', 'Transformers', 'JavaScript'],
      links: [['GitHub', 'https://github.com/ugacogsci/semantic-course-map']]
    },
    {
      id: 'datafest',
      title: 'One hospital, two utilization systems', short: 'DataFest 2026',
      award: 'Best Visualization',
      context: 'ASA DataFest 2026, 24 teams', dates: 'Apr 2026', img: 'datafest',
      cats: ['healthcare', 'data'],
      summary: 'In 48 hours of work on 7.6M encounters, we found that the top 10% of 947,000 patients drive repeat chronic care: 96% of them repeat a diagnosis five or more times, against 25% of everyone else.',
      body: 'We proposed flagging patients at their third repeat visit so care coordination starts before the pattern sets in.',
      points: [
        'Analyzed 7.6M patient encounters for 947,000 patients in 48 hours.',
        'Found two populations: the top 10% repeat a diagnosis 5+ times 96% of the time, compared with 25% for everyone else.',
        'Recommended a flag at 3 repeat visits for early care coordination.',
        'Won Best Visualization out of 24 teams.'
      ],
      role: 'Ran the analysis of the 7.6M encounters and proposed the early flag.',
      results: [['7.6M', 'encounters analyzed'], ['48 h', 'competition window'], ['Best of 24', 'teams, for visualization']],
      demo: 'datafest',
      skills: ['R', 'RStudio', 'SQL'],
      links: [['Slides (PDF)', 'datafest.pdf']]
    },
    {
      id: 'budgetmate',
      title: 'BudgetMate + financial aid chatbot', short: 'BudgetMate',
      context: 'Institute for AI, AFIRM Lab', dates: 'Oct 2025 – Sep 2026', img: 'budgetmate',
      cats: ['llm', 'apps'],
      summary: 'A Java Android budgeting app beta-tested by 500+ students, with a RAG chatbot that answers student-loan questions from live UGA Financial Aid pages in about 7 seconds.',
      body: 'Students who are short on money usually need two things at once: a budget and a way to find emergency aid. BudgetMate puts both in one app.',
      points: [
        'RAG chatbot over live UGA Financial Aid pages, with sources, in about 7 seconds per answer.',
        'Android app in Java with an MVVM architecture and real-time daily net-flow tracking.',
        'Beta-tested by 500+ students.'
      ],
      role: 'Built the chatbot and the Android app.',
      results: [['500+', 'student beta testers'], ['~7 s', 'per sourced answer']],
      skills: ['Java', 'LangChain', 'Python'],
      links: [['Slides (PDF)', 'budgetmate.pdf'], ['GitHub', 'https://github.com/danghoang2605-ds-ai/BudgetMate']]
    },
    {
      id: 'smartsight',
      title: 'SmartSight vision testing', short: 'SmartSight',
      award: 'INOVA Gold 2024',
      context: 'Independent project', dates: 'Oct 2023 – May 2025', img: 'smartsight',
      cats: ['healthcare', 'vision', 'apps'],
      summary: 'A Flask clinical dashboard that runs YOLOv8 and OpenCV hand-gesture tracking so non-verbal patients can take a vision test. Testing turnaround dropped 45%.',
      body: 'A standard eye chart assumes the patient can read letters aloud. SmartSight lets them answer with a hand gesture instead.',
      points: [
        'Real-time hand-gesture tracking with YOLOv8 and OpenCV.',
        'Python/Flask clinical dashboard for running and recording tests.',
        'Cut testing turnaround by 45%.',
        'Gold Medal at INOVA 2024, the 48th International Invention Show.'
      ],
      role: 'Built the computer-vision pipeline and the dashboard.',
      results: [['45%', 'faster testing turnaround'], ['Gold', 'INOVA 2024']],
      skills: ['Python', 'YOLOv8', 'OpenCV', 'HTML/CSS'],
      links: [['Slides (PDF)', 'smartsight.pdf'], ['GitHub', 'https://github.com/danghoang2605-ds-ai/smart-sight-vision-testing']]
    }
  ],

  categories: {
    healthcare: 'Healthcare', vision: 'Computer vision', llm: 'LLMs & RAG',
    geo: 'Geospatial', data: 'Data analysis', apps: 'Apps & tools'
  },

  /* Numbers that link back to the work they came from */
  numbers: [
    { n: '21,205', label: 'storm-felled objects inventoried from drone imagery', ref: 'fallentree' },
    { n: '196,525', label: 'USGS groundwater records cleaned for metal modeling', ref: 'groundwater' },
    { n: '7.6M', label: 'patient encounters analyzed in 48 hours at DataFest', ref: 'datafest' },
    { n: '15 → 3 min', label: 'physician report time with LLM-drafted notes at iSOFH', ref: 'exp:isofh' },
    { n: '93%', label: 'chest X-ray detection accuracy after moving inference to AWS', ref: 'clinical' },
    { n: '14,092', label: 'UGA courses mapped by meaning in Orion', ref: 'orion' }
  ],

  skills: [
    { group: 'Languages & databases', items: ['Python', 'SQL', 'R', 'Java', 'C/C++', 'Rust', 'JavaScript', 'HTML/CSS', 'MySQL', 'LaTeX'] },
    { group: 'ML & data', items: ['PyTorch', 'TensorFlow', 'Transformers', 'LangChain', 'scikit-learn', 'OpenCV', 'YOLOv8', 'SHAP', 'Pandas', 'GeoPandas'] },
    { group: 'Tools & platforms', items: ['AWS', 'Docker', 'GitHub', 'Power BI', 'JupyterLab', 'Google Colab', 'RStudio', 'Roboflow', 'VS Code'] }
  ],

  gallery: [
    { src: 'datafest', w: 1100, h: 822, alt: 'Dang and two teammates presenting a bar chart to a room of judges at the Innovation District', cap: 'ASA DataFest 2026. Presenting the repeat-diagnosis finding that won Best Visualization.' },
    { src: 'helene', w: 1100, h: 677, alt: 'Dang standing beside a research poster about fallen wood after Hurricane Helene', cap: 'Fallen wood after Hurricane Helene, our PERSEUS poster at UGA GIS Day.' },
    { src: 'reals', w: 1100, h: 825, alt: 'Dang giving a thumbs up next to a math poster titled The Construction of the Real Numbers', cap: 'The Construction of the Real Numbers, my Directed Reading Program poster.' },
    { src: 'aiuga', w: 538, h: 380, fp: '50% 30%', alt: 'Six students in suits in front of a brick building', cap: 'AI at UGA executive board, 2026.' },
    { src: 'alps', w: 960, h: 1280, fp: '50% 72%', alt: 'A large student group holding a Connect Abroad banner in front of snowy mountains', cap: 'Connect Abroad Germany.' },
    { src: 'vtc', w: 1100, h: 733, alt: 'Dang being interviewed by a VTC reporter in front of a Năm Ngàn Dặm poster', cap: 'Talking to VTC at Năm Ngàn Dặm On Stage, September 2024.' },
    { src: 'ambassadors', w: 542, h: 297, alt: 'Franklin College student ambassadors posing behind giant red Welcome Dawgs letters', cap: 'Franklin College student ambassadors, first week of classes.' },
    { src: 'snow', w: 1100, h: 770, alt: 'Dang in a winter coat making peace signs on a snowy campus lawn', cap: 'Snow day on campus. Shot on film.' },
    { src: 'castle', w: 1100, h: 770, alt: 'Neuschwanstein Castle on a forested cliff', cap: 'Neuschwanstein. Shot on film.' }
  ],

  awards: [
    { t: 'First Place, Vietnamese Students HackAIthon', s: 'MedParcours AI, 2026', ref: 'medparcours' },
    { t: 'Best Visualization, ASA DataFest 2026', s: 'Out of 24 teams, UGA Department of Statistics', ref: 'datafest' },
    { t: 'Honorable Mention, UGA GenAI Competition v3.0', s: 'Orion semantic course map', ref: 'orion' },
    { t: 'Gold Medal, INOVA 2024', s: '48th International Invention Show, SmartSight', ref: 'smartsight' },
    { t: 'Classic City Scholarship', s: '$80,000, The University of Georgia' },
    { t: 'Spark Award in Computer Science', s: '1 of 3 recipients, UGA School of Computing' },
    { t: 'CURO Research Award', s: 'UGA Center for Undergraduate Research Opportunities' },
    { t: 'Presidential Scholar', s: '4.0 GPA, The University of Georgia' },
    { t: 'Kermit Hutcheson Award in Statistics', s: 'UGA Department of Statistics' },
    { t: 'Experiential Learning Scholarship', s: 'UGA Office of Global Engagement, Connect Abroad Germany' }
  ],

  leadership: [
    { role: 'Executive Board, Finance Chair', org: 'AI at UGA', dates: 'May 2026 – Present', note: "Run the club's budget and lead its PERSEUS drone-imagery research team." },
    { role: 'Data Analytics Member', org: 'Equifax E-LAG Program, Atlanta', dates: 'Jan 2026 – Present', note: "Data analytics track of Equifax's student leadership program." },
    { role: 'Peer Tutor in math, CS and statistics', org: 'UGA Office of Student Success and Achievement', dates: 'Apr 2026 – Present', note: 'Tutor students in calculus, statistics and programming courses.' },
    { role: 'Student Ambassador', org: 'Franklin College of Arts & Sciences', dates: 'Mar 2026 – Present', note: 'Show prospective students and families around the college at tours and recruiting events.' }
  ]
};
