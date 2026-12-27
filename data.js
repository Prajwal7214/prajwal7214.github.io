// All portfolio content lives here. Edit this file to update the site.

const PROJECTS = [
  {
    id: 'summarix', name: 'Summarix', hand: 'start with this one', point: true, tone: 'red',
    line: 'Drop in up to ten documents, get one summary, then question them.',
    did: [
      'Answers come from the uploaded file and show their sources, using Qdrant vector search.',
      'If Gemini fails, requests fall back to Groq, then to a local Ollama model.',
      'Redis returns repeat summaries instantly. Terraform and GitHub Actions handle the AWS deploy.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'Redis', 'Qdrant', 'Docker', 'Terraform', 'AWS'],
    links: [['Code', 'https://github.com/Prajwal7214/Document_Summarizer']],
    alt: 'Animation: three files are scanned into one summary, then a question is answered with the source line highlighted.',
  },
  {
    id: 'melodai', name: 'MelodAI', hand: 'what\'s your mood?', tone: 'orange',
    line: 'Pick a mood and get a playlist to match.',
    did: [
      'Twelve moods, from calm to party, each search the iTunes catalogue for songs that fit.',
      'Song previews play in the browser. History and favourites are stored in MongoDB.',
      'Tuning the backend cut average response time by about 25%.',
    ],
    stack: ['React', 'Tailwind CSS', 'Django', 'Python', 'MongoDB', 'iTunes Search API'],
    links: [['Code', 'https://github.com/Prajwal7214/MelodAI']],
    alt: 'Animation: the Calm mood is picked, a matching playlist starts, and a song is saved to favourites.',
  },
  {
    id: 'votechain', name: 'VoteChain', hand: 'one person, one vote', tone: 'black',
    line: 'College elections where the smart contract enforces the rules.',
    did: [
      'Only approved voters can vote, once each, and only while voting is open.',
      'Every voter gets a receipt with the block number and transaction hash.',
      'Voters need no crypto wallet: the backend signs with an encrypted one made for each of them.',
    ],
    stack: ['Solidity', 'Hardhat', 'Node.js', 'Express', 'ethers.js', 'SQLite'],
    links: [['Code', 'https://github.com/Prajwal7214/VoteChain']],
    alt: 'Animation: a ballot becomes a new block with a receipt, and a second vote is refused.',
  },
  {
    id: 'expensly', name: 'Expensly', hand: 'watch the food bar', tone: 'green',
    line: 'A budget tracker that warns you before you overspend.',
    did: [
      'Tracks income, spending, budgets and savings goals on live charts.',
      'Forecasts next month\'s spending from your last six months.',
      'Logins are protected with JWT, hashed passwords and rate limiting.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Chart.js', 'JWT'],
    links: [['Code', 'https://github.com/Prajwal7214/Expensly-AI-Enhanced']],
    alt: 'Animation: a spending chart fills up and an alert appears when food reaches 92% of its budget.',
  },
];

// Months are counted from November 2023 (0) to May 2027 (42).
const START = [2023, 10], MONTHS = 43;
const TIMELINE = [
  { name: 'B.E. Computer Engineering', from: 0, to: 43, tone: 'white', hand: 'final year' },
  { name: 'Infosys Springboard', from: 23, to: 26, tone: 'green', hand: 'my first internship' },
  { name: 'Ateion', from: 26, to: 29, tone: 'orange', hand: 'led a team of three' },
  { name: 'Raveblue', from: 33, to: 'now', tone: 'red', hand: 'currently here' },
];

const JOBS = [
  { name: 'Raveblue', now: true, role: 'Full Stack Developer Intern', when: 'Aug 2026 to now', tone: 'red', art: 'window', big: 'CRM + HRMS', cap: 'what I am working on right now',
    did: ['<mark>Working on industry products like CRM and HRMS, and handling client projects.</mark>', 'Build customer-requested features, AI tools and automated workflows into the company products.', 'Track down bugs and run functional tests to keep releases reliable.'] },
  { name: 'Ateion', role: 'Full Stack Developer Intern', when: 'Jan to Mar 2026', tone: 'orange', art: 'watch', big: '~30%', cap: 'faster page loads',
    did: ['Led a team of three to build and launch the company website from scratch.', 'Shipped 3+ full-stack features and connected 10+ REST APIs.'] },
  { name: 'Infosys Springboard', role: 'AI Intern', when: 'Oct to Dec 2025', tone: 'green', art: 'robot', big: '~40%', cap: 'less manual text processing',
    did: ['Built language tools on pretrained models and 5+ REST APIs.', 'Made AI processing about 20 to 25% faster.'] },
  { name: 'Ajeenkya DY Patil School of Engineering', role: 'B.E. Computer Engineering, Pune University (SPPU)', when: 'Nov 2023 to May 2027', tone: 'white', art: 'cap', big: '9.64', cap: 'best semester SGPA out of 10',
    did: ['Average SGPA of 8.80 so far.', 'Practises data structures and algorithms in C++.'] },
];

// Skill -> places it was used. Names must match PROJECTS / JOBS names.
const SKILLS = {
  Interface: {
    React: ['Summarix', 'MelodAI', 'Ateion'],
    TypeScript: ['Summarix'],
    JavaScript: ['MelodAI', 'VoteChain', 'Expensly'],
    'Tailwind CSS': ['Summarix', 'MelodAI'],
  },
  Backend: {
    'Node.js': ['VoteChain', 'Expensly', 'Ateion'],
    Express: ['VoteChain', 'Expensly', 'Ateion'],
    Python: ['Summarix', 'MelodAI'],
    FastAPI: ['Summarix'],
    Django: ['MelodAI'],
    'Login and JWT': ['Expensly'],
  },
  Data: {
    MongoDB: ['MelodAI', 'Expensly', 'Ateion'],
    Redis: ['Summarix'],
  },
  AI: {
    'RAG and vector search': ['Summarix'],
    'Pretrained models': ['Infosys Springboard'],
    'LLM integration': ['Summarix'],
  },
  Shipping: {
    Docker: ['Summarix'],
    AWS: ['Summarix'],
    Terraform: ['Summarix'],
    'GitHub Actions': ['Summarix'],
  },
  Blockchain: { Solidity: ['VoteChain'] },
};

// Answers for the "Ask about me" box: keywords, answer, section to jump to.
const ANSWERS = [
  { k: ['yourself', 'about you', 'who are you', 'introduce', 'summary', 'background'], a: 'I am a final-year computer engineering student in Pune and a full-stack and AI developer. I am on my third internship, currently at Raveblue, and I have built four projects of my own.', to: 'work', s: 'Projects' },
  { k: ['raveblue', 'crm', 'hrms', 'current', 'currently', 'now', 'client', 'clients', 'job', 'working on', 'industry'], a: 'I am a full-stack intern at Raveblue, currently working on industry products like CRM and HRMS and handling client projects.', to: 'experience', s: 'Experience' },
  { k: ['cgpa', 'sgpa', 'gpa', 'marks', 'grade', 'college', 'degree', 'education', 'study', 'university', 'graduate'], a: 'B.E. in Computer Engineering at Ajeenkya DY Patil School of Engineering. My best semester was 9.64 out of 10 and my average is 8.80.', to: 'experience', s: 'Experience' },
  { k: ['lead', 'led', 'team', 'leadership', 'manage'], a: 'At Ateion I led a team of three. We built and launched the company website from scratch.', to: 'experience', s: 'Experience' },
  { k: ['email', 'contact', 'reach', 'phone', 'linkedin', 'talk'], a: 'Email prajwalshinde1320@gmail.com, or find me on LinkedIn.', to: 'contact', s: 'Contact' },
  { k: ['where do', 'where are', 'location', 'based', 'city', 'pune', 'remote'], a: 'I live in Pune, Maharashtra.', to: 'contact', s: 'Contact' },
  { k: ['best', 'where should i start', 'which project', 'proud', 'favourite', 'favorite', 'strongest'], a: 'Start with Summarix. It covers everything I do: a React interface, a FastAPI backend, AI answers with sources, and an automated AWS deploy.', to: 'summarix', s: 'Summarix' },
  { k: ['intern', 'experience', 'worked', 'company', 'companies', 'ateion', 'infosys'], a: 'Three internships: Raveblue (currently, on CRM, HRMS and client projects), Ateion and Infosys Springboard. Full stack at the first two, AI at the third.', to: 'experience', s: 'Experience' },
  { k: ['ai', 'ml', 'llm', 'machine learning', 'nlp', 'rag', 'model', 'gemini'], a: 'Summarix answers questions from your documents using vector search and three AI models. I also built language tools on pretrained models as an AI intern at Infosys Springboard.', to: 'summarix', s: 'Summarix' },
  { k: ['devops', 'deploy', 'cloud', 'ci/cd', 'cicd', 'infrastructure'], a: 'Summarix is packaged with Docker. Terraform sets up the AWS servers and GitHub Actions deploys each update.', to: 'summarix', s: 'Summarix' },
  { k: ['c++', 'cpp', 'sql', 'postgresql', 'postgres', 'c#', 'langchain', 'swagger', 'postman', 'vercel', 'render', 'agents', 'semantic search'], a: 'Yes, that is on my list. I am comfortable with C++, C#, SQL, PostgreSQL, LangChain, AI agents, semantic search, Swagger, Postman, Vercel and Render.', to: 'skills', s: 'What I do' },
];
const ASK_CHIPS = ['Any AWS experience?', 'Do you know MongoDB?', 'Tell me about VoteChain'];

// The big list in "What I do". `used` names must match PROJECTS / JOBS names.
const CAN = [
  { name: 'Interfaces', art: 'window', hand: 'what people see', tools: 'React, TypeScript, JavaScript, Tailwind CSS', used: ['Summarix', 'MelodAI', 'Expensly', 'Ateion'] },
  { name: 'APIs', art: 'plug', hand: 'how the parts talk', tools: 'Node.js, Express, FastAPI, Django', used: ['Summarix', 'MelodAI', 'Expensly', 'Ateion', 'Infosys Springboard'] },
  { name: 'Databases', art: 'data', hand: 'what it remembers', tools: 'MongoDB, SQL, Redis, Qdrant', used: ['Summarix', 'MelodAI', 'Expensly', 'Ateion'] },
  { name: 'AI features', art: 'spark', hand: 'the clever bit', tools: 'Vector search, LLMs, pretrained models', used: ['Summarix', 'Infosys Springboard'] },
  { name: 'Smart contracts', art: 'lock', hand: 'rules nobody can bend', tools: 'Solidity, Hardhat, ethers.js', used: ['VoteChain'] },
  { name: 'Deploys', art: 'cloud', hand: 'and it\'s live!', tools: 'Docker, Terraform, GitHub Actions, AWS', used: ['Summarix'] },
];

// "Before you ask"
const FAQ = [
  ['Have you led a team?', 'Yes. At Ateion I led a team of three. We built and launched the company website from scratch.'],
  ['Which project should I open first?', 'Summarix. It has the most in it: a React interface, a Python API, AI answers with sources and an automated deploy.'],
  ['How are your grades?', 'My best semester was 9.64 out of 10 and my average is 8.80.'],
  ['Where are you?', 'Pune, Maharashtra.'],
];
