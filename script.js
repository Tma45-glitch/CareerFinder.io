/* ==========================================================
   DATA
   ========================================================== */

const $ = id => document.getElementById(id);

const INTEREST_LABELS = {
  tech: 'Tech', science: 'Science', creative: 'Creative', people: 'People',
  business: 'Business', health: 'Health', hands: 'Hands-on', nature: 'Nature'
};
const INTEREST_TAGS = Object.keys(INTEREST_LABELS);

const SKILLS = [
  { key: 'math', label: 'Math & Analysis' },
  { key: 'communication', label: 'Communication' },
  { key: 'creativity', label: 'Creativity & Design' },
  { key: 'leadership', label: 'Leadership & Teamwork' },
  { key: 'technical', label: 'Technical & Tools' },
  { key: 'practical', label: 'Hands-on / Practical Work' }
];

const SKILL_RESOURCES = {
  math: 'Khan Academy (free) for algebra, statistics, and probability practice.',
  communication: 'Join Toastmasters International or take a free public-speaking course. Write a short weekly summary of something you learned.',
  creativity: 'Practice with free tools like Canva or Figma, and try one small creative challenge each week.',
  leadership: 'Lead a club project or volunteer group. Free courses on LinkedIn Learning or Coursera can help too.',
  technical: "freeCodeCamp or Codecademy's free tier for hands-on practice, plus small projects in your field.",
  practical: 'Community college workshops, apprenticeships, or DIY projects at home to build real-world experience.'
};

const CAREERS = [
  {
    id: 'software', icon: '💻', title: 'Software Developer', salary: 130000,
    description: 'Designs, builds, and maintains apps, websites, and software systems.',
    education: "Bachelor's in Computer Science, or a coding bootcamp with a strong portfolio",
    interests: { tech: 3, science: 1, creative: 1, business: 1 },
    skills: { math: 3, communication: 2, creativity: 2, leadership: 1, technical: 5, practical: 2 },
    roadmap: [
      'Learn programming fundamentals (HTML, CSS, JavaScript, then Python)',
      'Build 3 small projects and publish them on GitHub',
      'Earn a degree or complete a coding bootcamp',
      'Apply for internships or junior developer roles, then specialize'
    ]
  },
  {
    id: 'cyber', icon: '🔐', title: 'Information Security Analyst', salary: 120000,
    description: 'Protects computer networks and data by monitoring threats, testing defenses, and responding to incidents.',
    education: "Bachelor's in cybersecurity or computer science; entry certifications such as CompTIA Security+ help",
    interests: { tech: 3, science: 1, business: 1 },
    skills: { math: 3, communication: 2, creativity: 1, leadership: 2, technical: 5, practical: 2 },
    roadmap: [
      'Learn networking basics and how operating systems work',
      'Study for an entry certification such as CompTIA Security+',
      'Practice on legal capture-the-flag (CTF) challenges and home lab setups',
      'Apply for SOC analyst or IT security roles, then keep certifying'
    ]
  },
  {
    id: 'data', icon: '📊', title: 'Data Analyst', salary: 85000,
    description: 'Collects, cleans, and interprets data to help organizations make decisions.',
    education: "Bachelor's in statistics, math, economics, or information systems",
    interests: { tech: 2, science: 2, business: 2 },
    skills: { math: 4, communication: 3, creativity: 2, leadership: 1, technical: 4, practical: 2 },
    roadmap: [
      'Strengthen statistics and math fundamentals',
      'Learn Excel, SQL, and one visualization tool (Tableau or Power BI)',
      'Complete 2 or 3 real-world data projects for your portfolio',
      'Apply for entry-level analyst or reporting roles'
    ]
  },
  {
    id: 'design', icon: '🎨', title: 'Graphic Designer', salary: 58000,
    description: 'Creates visual content such as logos, layouts, branding, and digital graphics.',
    education: "Bachelor's in graphic design or visual arts, or a strong self-taught portfolio",
    interests: { creative: 3, business: 1, tech: 1 },
    skills: { math: 1, communication: 3, creativity: 5, leadership: 1, technical: 3, practical: 3 },
    roadmap: [
      'Learn design principles, typography, and color theory',
      'Master industry software such as Adobe Illustrator and Photoshop',
      'Build a portfolio of 10 or more polished projects',
      'Freelance or apply for junior design roles'
    ]
  },
  {
    id: 'ux', icon: '🧩', title: 'UX/UI Designer', salary: 93000,
    description: 'Researches user needs and designs easy-to-use digital products, from apps to websites.',
    education: "Bachelor's in design, human-computer interaction, or psychology, or a UX certificate with a strong portfolio",
    interests: { creative: 3, tech: 2, people: 2, business: 1 },
    skills: { math: 1, communication: 4, creativity: 5, leadership: 2, technical: 3, practical: 2 },
    roadmap: [
      'Learn user research and usability basics through free online courses',
      'Practice wireframing and prototyping in Figma (free plan)',
      'Redesign 3 real apps or websites as portfolio case studies',
      'Get feedback from peers, then apply for UX internships or junior roles'
    ]
  },
  {
    id: 'nurse', icon: '🩺', title: 'Registered Nurse', salary: 86000,
    description: 'Provides direct patient care, supports recovery, and educates patients and families.',
    education: "Associate (ADN) or Bachelor's (BSN) in Nursing, then pass the NCLEX-RN exam",
    interests: { health: 3, people: 3, science: 2, hands: 2 },
    skills: { math: 2, communication: 4, creativity: 1, leadership: 2, technical: 3, practical: 4 },
    roadmap: [
      'Complete prerequisite courses in biology, chemistry, and anatomy',
      'Enroll in an accredited nursing program (ADN or BSN)',
      'Pass the NCLEX-RN licensing exam',
      'Gain clinical experience and consider a specialty'
    ]
  },
  {
    id: 'electrician', icon: '⚡', title: 'Electrician', salary: 61000,
    description: 'Installs, maintains, and repairs electrical systems in homes and businesses.',
    education: 'Four-to-five-year paid apprenticeship, plus a state license',
    interests: { hands: 3, tech: 2, science: 1 },
    skills: { math: 3, communication: 2, creativity: 1, leadership: 1, technical: 4, practical: 5 },
    roadmap: [
      'Complete high school math and physics, or a basic electrical course',
      'Apply for a registered electrical apprenticeship',
      'Complete on-the-job training and classroom hours',
      'Pass the journeyman exam and obtain your license'
    ]
  },
  {
    id: 'environmental', icon: '🌱', title: 'Environmental Scientist', salary: 79000,
    description: 'Studies pollution, ecosystems, and natural resources to protect the environment and advise policy.',
    education: "Bachelor's in environmental science, ecology, or geology; a master's helps for advanced roles",
    interests: { nature: 3, science: 3, people: 1 },
    skills: { math: 3, communication: 3, creativity: 2, leadership: 2, technical: 3, practical: 4 },
    roadmap: [
      'Take courses in biology, chemistry, and earth science',
      'Volunteer with a local conservation group or park organization',
      "Earn a bachelor's in environmental science or a related field",
      'Gain field and lab experience through internships, then specialize'
    ]
  },
  {
    id: 'teacher', icon: '🍎', title: 'Secondary School Teacher', salary: 66000,
    description: 'Teaches students in middle or high school and plans engaging lessons.',
    education: "Bachelor's degree plus a teaching credential or certification",
    interests: { people: 3, creative: 1, science: 1 },
    skills: { math: 2, communication: 5, creativity: 3, leadership: 3, technical: 1, practical: 2 },
    roadmap: [
      'Choose a subject area you want to teach',
      "Earn a bachelor's degree with an education or subject focus",
      'Complete student teaching and your state credential',
      'Apply for teaching positions and keep building classroom skills'
    ]
  },
  {
    id: 'accountant', icon: '🧾', title: 'Accountant', salary: 80000,
    description: 'Prepares financial records, manages taxes, and advises on budgets and compliance.',
    education: "Bachelor's in accounting or finance; CPA license recommended",
    interests: { business: 3, science: 1 },
    skills: { math: 4, communication: 3, creativity: 1, leadership: 2, technical: 3, practical: 2 },
    roadmap: [
      "Earn a bachelor's degree in accounting or finance",
      'Get comfortable with accounting software and Excel',
      'Gain experience through an internship or entry-level role',
      'Study for and pass the CPA exam'
    ]
  },
  {
    id: 'civil', icon: '🏗️', title: 'Civil Engineer', salary: 96000,
    description: 'Plans and oversees construction of roads, bridges, buildings, and water systems.',
    education: "Bachelor's in Civil Engineering, then the FE exam and PE license",
    interests: { science: 2, hands: 2, tech: 2, business: 1 },
    skills: { math: 5, communication: 3, creativity: 2, leadership: 3, technical: 4, practical: 3 },
    roadmap: [
      'Build a strong foundation in calculus, physics, and design',
      "Earn an accredited Bachelor's in Civil Engineering",
      'Pass the Fundamentals of Engineering (FE) exam',
      'Gain supervised experience and pursue the PE license'
    ]
  },
  {
    id: 'marketing', icon: '📣', title: 'Digital Marketing Specialist', salary: 70000,
    description: 'Plans and runs online campaigns across social media, search, email, and content.',
    education: "Bachelor's in marketing or communications, plus certifications (e.g., Google, HubSpot)",
    interests: { creative: 2, business: 3, people: 2, tech: 1 },
    skills: { math: 2, communication: 5, creativity: 4, leadership: 2, technical: 3, practical: 2 },
    roadmap: [
      'Learn the basics of SEO, social media, and content strategy',
      'Earn free certifications from Google and HubSpot',
      'Run a small campaign for a local business or personal project',
      'Build a case-study portfolio and apply for marketing roles'
    ]
  },
  {
    id: 'psychologist', icon: '🧠', title: 'Clinical Psychologist', salary: 92000,
    description: 'Assesses and treats mental health conditions through therapy and evaluation.',
    education: 'Doctoral degree (PhD or PsyD) and state licensure',
    interests: { people: 3, science: 3, health: 2 },
    skills: { math: 3, communication: 5, creativity: 2, leadership: 2, technical: 1, practical: 2 },
    roadmap: [
      "Earn a bachelor's degree in psychology",
      'Gain research or counseling experience',
      'Complete a doctoral program with supervised clinical training',
      'Complete your internship and obtain state licensure'
    ]
  },
  {
    id: 'mechanical', icon: '⚙️', title: 'Mechanical Engineer', salary: 100000,
    description: 'Designs, tests, and improves machines, engines, and mechanical systems.',
    education: "Bachelor's in Mechanical Engineering; PE license optional but valuable",
    interests: { science: 3, tech: 2, hands: 2, business: 1 },
    skills: { math: 5, communication: 3, creativity: 3, leadership: 2, technical: 4, practical: 4 },
    roadmap: [
      'Strengthen math, physics, and engineering fundamentals',
      'Learn CAD software such as SolidWorks or AutoCAD',
      "Earn an accredited Bachelor's in Mechanical Engineering",
      'Complete an internship and consider the FE and PE exams'
    ]
  },
  {
    id: 'social', icon: '🤝', title: 'Social Worker', salary: 58000,
    description: 'Helps individuals and families access resources, support, and services.',
    education: "Bachelor's in Social Work (BSW) or Master's (MSW), plus state licensure",
    interests: { people: 3, health: 2 },
    skills: { math: 2, communication: 5, creativity: 2, leadership: 3, technical: 1, practical: 3 },
    roadmap: [
      'Volunteer with a community or nonprofit organization',
      'Enroll in an accredited BSW or MSW program',
      'Complete supervised field placements',
      'Obtain your state license and apply for case-management roles'
    ]
  }
];

// Each option is [text, interest tag]
const QUESTIONS = [
  { q: 'Which activity sounds most enjoyable on a free weekend?', o: [
    ['Building gadgets or tinkering with code', 'tech'],
    ['Sketching, photography, or making videos', 'creative'],
    ['Volunteering or helping a friend with a problem', 'people'],
    ['Working on a DIY or woodworking project', 'hands']
  ]},
  { q: 'Which school subject did you enjoy most?', o: [
    ['Biology, chemistry, or physics', 'science'],
    ['Economics or accounting', 'business'],
    ['Art, music, or literature', 'creative'],
    ['Health or human anatomy', 'health']
  ]},
  { q: 'What work environment appeals to you most?', o: [
    ['A tech office or home workspace with screens', 'tech'],
    ['A workshop, job site, or outdoor setting', 'hands'],
    ['A classroom or community setting', 'people'],
    ['A hospital or clinic', 'health']
  ]},
  { q: 'A messy spreadsheet of numbers lands on your desk. You...', o: [
    ['Organize it into clear categories and totals', 'business'],
    ['Look for patterns and test a hypothesis', 'science'],
    ['Write a quick script to automate it', 'tech'],
    ['Turn the numbers into a colorful chart', 'creative']
  ]},
  { q: 'Which news story would you most likely click on?', o: [
    ['A breakthrough in artificial intelligence', 'tech'],
    ['New research on treating disease', 'health'],
    ['A major art or film festival', 'creative'],
    ['Trends in the stock market', 'business']
  ]},
  { q: 'Friends would most likely describe you as...', o: [
    ['The imaginative one with original ideas', 'creative'],
    ['The problem solver who loves gadgets', 'tech'],
    ['The caring one who always listens', 'people'],
    ['The organized one who keeps things on track', 'business']
  ]},
  { q: 'Which dream project would excite you most?', o: [
    ['Restoring an old house', 'hands'],
    ['Designing a bridge or an engine', 'science'],
    ['Writing a book or designing a brand', 'creative'],
    ['Starting a youth mentoring program', 'people']
  ]},
  { q: 'Which tool would you rather use every day?', o: [
    ['A laptop with a code editor', 'tech'],
    ['A digital drawing tablet', 'creative'],
    ['A set of power tools', 'hands'],
    ['A microscope or lab equipment', 'science']
  ]},
  { q: 'When helping others, you prefer to...', o: [
    ['Care for them directly and support their health', 'health'],
    ['Teach or coach them so they can grow', 'people'],
    ['Help them manage money and plan finances', 'business'],
    ['Find evidence-based solutions to their problems', 'science']
  ]},
  { q: 'Your ideal daily schedule includes...', o: [
    ['Hands-on tasks and physical activity', 'hands'],
    ['Research, analysis, and experiments', 'science'],
    ['Conversations, meetings, and teamwork', 'people'],
    ['Designing, creating, and brainstorming', 'creative']
  ]},
  { q: 'How do you usually approach a big challenge?', o: [
    ['Break it into logical steps and test solutions', 'science'],
    ['Brainstorm unusual ideas and experiment', 'creative'],
    ['Ask others for input and work together', 'people'],
    ['Create a plan, set a budget, and track results', 'business']
  ]},
  { q: 'Which statement sounds most like you?', o: [
    ['I like understanding how things work under the hood', 'tech'],
    ['I feel fulfilled when I help people feel better', 'health'],
    ['I learn best by doing things with my hands', 'hands'],
    ['I enjoy making smart decisions with limited resources', 'business']
  ]},
  { q: 'What outdoor activity would you enjoy most?', o: [
    ['Hiking and identifying plants or wildlife', 'nature'],
    ['Collecting water or soil samples in the field', 'science'],
    ['Organizing a community clean-up day', 'people'],
    ['Building a trail, garden, or park bench', 'hands']
  ]},
  { q: 'Which online problem would you most like to solve?', o: [
    ['Protecting accounts and stopping online scams', 'tech'],
    ['Making a confusing app easy for real people to use', 'creative'],
    ['Tracking how pollution affects a river system', 'nature'],
    ['Managing budgets and spending for a growing business', 'business']
  ]}
];

/* ==========================================================
   STATE & STORAGE
   ========================================================== */

const STORAGE_KEYS = {
  profile: 'careerPathfinder_profile',
  progress: 'careerPathfinder_progress',
  selected: 'careerPathfinder_selected',
  journal: 'careerPathfinder_journal'
};

// Safely read a JSON value; returns the fallback if missing or corrupted
function loadJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

let state = {
  profile: loadJSON(STORAGE_KEYS.profile, null),
  progress: loadJSON(STORAGE_KEYS.progress, {}),
  selected: loadJSON(STORAGE_KEYS.selected, null),
  journal: loadJSON(STORAGE_KEYS.journal, [])
};

let quiz = { index: 0, answers: [] };

function saveState() {
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(state.progress));
  localStorage.setItem(STORAGE_KEYS.journal, JSON.stringify(state.journal));
  localStorage.setItem(STORAGE_KEYS.selected, JSON.stringify(state.selected));
}

/* ==========================================================
   HELPERS
   ========================================================== */

function fmtMoney(n) {
  return '$' + n.toLocaleString('en-US');
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function findCareer(id) {
  return CAREERS.find(c => c.id === id);
}

function emptyState(message) {
  return `
    <div class="empty">
      <p>${message}</p>
      <p style="margin-top:1rem;"><button class="btn" onclick="startQuiz()">Take the Quiz</button></p>
    </div>`;
}

/* ==========================================================
   NAVIGATION
   ========================================================== */

function showSection(id) {
  document.querySelectorAll('main > section').forEach(s => s.classList.toggle('active', s.id === id));
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.section === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (id === 'results') renderResults();
  if (id === 'roadmap') renderRoadmap();
  if (id === 'dashboard') renderDashboard();
}

/* ==========================================================
   QUIZ
   ========================================================== */

function startQuiz() {
  quiz = { index: 0, answers: [] };
  showSection('quiz');
  renderQuestion();
}

function renderQuestion() {
  const total = QUESTIONS.length;
  const q = QUESTIONS[quiz.index];
  const sel = quiz.answers[quiz.index];

  $('quizCounter').textContent = `Question ${quiz.index + 1} of ${total}`;
  $('quizProgress').style.width = `${(quiz.index / total) * 100}%`;
  $('questionText').textContent = q.q;
  $('optionsBox').innerHTML = q.o.map((opt, i) =>
    `<div class="option${sel === i ? ' selected' : ''}" onclick="pickAnswer(${i})">${esc(opt[0])}</div>`
  ).join('');

  $('prevBtn').disabled = quiz.index === 0;
  $('nextBtn').disabled = sel === undefined;
  $('nextBtn').textContent = quiz.index === total - 1 ? 'Rate My Skills →' : 'Next →';
}

function pickAnswer(i) {
  quiz.answers[quiz.index] = i;
  renderQuestion();
}

/* ==========================================================
   SKILLS & PROFILE
   ========================================================== */

function renderSkillSliders() {
  const current = (state.profile && state.profile.skills) || {};

  $('skillSliders').innerHTML = SKILLS.map(s => {
    const val = current[s.key] ?? 3;
    return `
      <div class="skill-row">
        <label for="sk-${s.key}">
          <span>${s.label}</span>
          <span id="val-${s.key}">${val}/5</span>
        </label>
        <input type="range" id="sk-${s.key}" min="1" max="5" value="${val}"
          oninput="$('val-${s.key}').textContent = this.value + '/5'">
      </div>`;
  }).join('');
}

function computeInterests() {
  const counts = Object.fromEntries(INTEREST_TAGS.map(t => [t, 0]));
  quiz.answers.forEach((optionIndex, questionIndex) => {
    counts[QUESTIONS[questionIndex].o[optionIndex][1]]++;
  });
  const max = Math.max(...Object.values(counts), 1);
  return Object.fromEntries(INTEREST_TAGS.map(t => [t, counts[t] / max]));
}

function submitSkills() {
  const skills = {};
  SKILLS.forEach(s => { skills[s.key] = Number($('sk-' + s.key).value); });

  state.profile = {
    interests: computeInterests(),
    skills,
    createdAt: new Date().toISOString()
  };
  saveState();
  $('resumeBtn').hidden = false;
  showSection('results');
}

/* ==========================================================
   MATCHING ENGINE
   Match = 60% interest fit + 40% skill fit
   ========================================================== */

function scoreCareers(profile) {
  return CAREERS.map(career => {
    const totalWeight = Object.values(career.interests).reduce((a, b) => a + b, 0);
    const interestScore = Object.entries(career.interests).reduce(
      (sum, [tag, w]) => sum + w * (profile.interests[tag] || 0), 0
    ) / totalWeight;

    let have = 0, need = 0;
    SKILLS.forEach(s => {
      need += career.skills[s.key];
      have += Math.min(profile.skills[s.key], career.skills[s.key]);
    });
    const skillScore = need ? have / need : 0;

    return { career, match: Math.round((interestScore * 0.6 + skillScore * 0.4) * 100) };
  }).sort((a, b) => b.match - a.match);
}

function getSkillGaps(career, profile) {
  return SKILLS
    .map(s => ({
      ...s,
      have: profile.skills[s.key],
      need: career.skills[s.key],
      gap: career.skills[s.key] - profile.skills[s.key]
    }))
    .filter(g => g.gap > 0)
    .sort((a, b) => b.gap - a.gap);
}

/* ==========================================================
   INTEREST RADAR CHART (pure SVG)
   ========================================================== */

function renderProfileChart(profile) {
  const box = $('profileChart');
  if (!profile) { box.innerHTML = ''; return; }

  const n = INTEREST_TAGS.length;
  const cx = 200, cy = 200, r = 100;
  const angle = i => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i, scale) => [
    cx + Math.cos(angle(i)) * r * scale,
    cy + Math.sin(angle(i)) * r * scale
  ];

  const rings = [0.25, 0.5, 0.75, 1].map(s =>
    `<polygon points="${INTEREST_TAGS.map((_, i) => pt(i, s).join(',')).join(' ')}" fill="none" stroke="#d1d5db"/>`
  ).join('');

  const axes = INTEREST_TAGS.map((_, i) => {
    const [x, y] = pt(i, 1);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#d1d5db"/>`;
  }).join('');

  const value = t => profile.interests[t] || 0;
  const shape = INTEREST_TAGS.map((t, i) => pt(i, value(t)).join(',')).join(' ');

  const dots = INTEREST_TAGS.map((t, i) => {
    const [x, y] = pt(i, value(t));
    return `<circle cx="${x}" cy="${y}" r="4" fill="#0f766e"/>`;
  }).join('');

  const labels = INTEREST_TAGS.map((t, i) => {
    const a = angle(i);
    const x = cx + Math.cos(a) * (r + 24);
    const y = cy + Math.sin(a) * (r + 24);
    const anchor = Math.cos(a) > 0.3 ? 'start' : Math.cos(a) < -0.3 ? 'end' : 'middle';
    const dy = Math.sin(a) < -0.5 ? 0 : Math.sin(a) > 0.5 ? 14 : 5;
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" dy="${dy}" font-size="13" fill="#1f2937">${INTEREST_LABELS[t]}</text>`;
  }).join('');

  const top = INTEREST_TAGS
    .map(t => ({ tag: t, v: value(t) }))
    .filter(x => x.v > 0)
    .sort((a, b) => b.v - a.v)
    .slice(0, 3)
    .map(x => `<span class="chip">${INTEREST_LABELS[x.tag]}</span>`)
    .join('');

  box.innerHTML = `
    <div class="card">
      <div class="radar-wrap">
        <svg viewBox="0 0 400 400" role="img" aria-label="Interest profile radar chart">
          ${rings}${axes}
          <polygon points="${shape}" fill="rgba(15, 118, 110, 0.25)" stroke="#0f766e" stroke-width="2"/>
          ${dots}${labels}
        </svg>
        <div class="radar-summary">
          <h3>Your Interest Profile</h3>
          <p class="meta">Your strongest areas, based on your quiz answers:</p>
          <div style="margin-top:.5rem;">${top || '<span class="meta">No strong interests yet.</span>'}</div>
        </div>
      </div>
    </div>`;
}

/* ==========================================================
   RESULTS
   ========================================================== */

function renderResults() {
  const grid = $('matchGrid');

  if (!state.profile) {
    renderProfileChart(null);
    grid.innerHTML = emptyState('Complete the quiz to see your personalized career matches.');
    return;
  }

  renderProfileChart(state.profile);

  grid.innerHTML = scoreCareers(state.profile).slice(0, 6).map(({ career: c, match }) => {
    const gaps = getSkillGaps(c, state.profile);
    const hasProgress = state.progress[c.id];

    return `
      <div class="card">
        <div class="card-head">
          <h3>${c.icon} ${c.title}</h3>
          <span class="match-badge">${match}% match</span>
        </div>
        <p>${c.description}</p>
        <p class="meta"><strong>Median salary:</strong> ${fmtMoney(c.salary)}/yr (approx.)</p>
        <p class="meta"><strong>Education:</strong> ${c.education}</p>
        ${gaps.length
          ? `<p class="meta"><strong>Top skill to build:</strong> ${gaps[0].label}</p>`
          : '<p class="meta">✅ Your skills already meet the core requirements.</p>'}
        ${hasProgress ? `<p class="meta"><strong>Your progress:</strong> ${progressPercent(c.id)}%</p>` : ''}
        <button class="btn small" onclick="selectCareer('${c.id}')">View Roadmap</button>
      </div>`;
  }).join('');
}

/* ==========================================================
   ROADMAP & PROGRESS
   ========================================================== */

function selectCareer(id) {
  state.selected = id;
  saveState();
  showSection('roadmap');
}

function getDone(id) {
  const career = findCareer(id);
  const saved = (state.progress[id] && state.progress[id].done) || [];
  return career.roadmap.map((_, i) => !!saved[i]);
}

function progressPercent(id) {
  const done = getDone(id);
  return Math.round(done.filter(Boolean).length / done.length * 100);
}

function toggleStep(id, index) {
  const done = getDone(id);
  done[index] = !done[index];
  state.progress[id] = { done, updated: new Date().toISOString() };
  saveState();
  renderRoadmap();
}

function resetProgress(id) {
  if (!confirm('Reset your progress for this career?')) return;
  delete state.progress[id];
  saveState();
  renderRoadmap();
}

function renderRoadmap() {
  const box = $('roadmapContent');
  const career = findCareer(state.selected);

  if (!career) {
    box.innerHTML = `<div class="card">${emptyState('Choose a career from your matches to see its roadmap.')}</div>`;
    return;
  }

  const done = getDone(career.id);
  const pct = progressPercent(career.id);
  const gaps = state.profile ? getSkillGaps(career, state.profile) : [];

  const gapHTML = gaps.length
    ? gaps.slice(0, 3).map(g => `
        <div class="gap">
          <strong>${g.label}</strong>: you're at ${g.have}/5, target is ${g.need}/5.<br>
          👉 ${SKILL_RESOURCES[g.key]}
        </div>`).join('')
    : '<p class="meta">No major skill gaps detected. Keep practicing to stay sharp!</p>';

  box.innerHTML = `
    <div class="card">
      <div class="card-head">
        <h2>${career.icon} ${career.title}</h2>
        <button class="btn small no-print" onclick="window.print()">🖨️ Print / Save as PDF</button>
      </div>
      <p style="margin-top:.5rem;">${career.description}</p>
      <p class="meta"><strong>Median salary:</strong> ${fmtMoney(career.salary)}/yr (approx.)</p>
      <p class="meta"><strong>Education path:</strong> ${career.education}</p>
    </div>

    <div class="card">
      <h3>Skill Recommendations</h3>
      ${gapHTML}
    </div>

    <div class="card">
      <h3>Your Step-by-Step Roadmap</h3>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      <p class="meta">${pct}% complete</p>
      <ul class="checklist">
        ${career.roadmap.map((step, i) => `
          <li class="${done[i] ? 'done' : ''}">
            <input type="checkbox" ${done[i] ? 'checked' : ''} onchange="toggleStep('${career.id}', ${i})">
            <span>Step ${i + 1}: ${step}</span>
          </li>`).join('')}
      </ul>
      ${pct === 100 ? '<div class="complete-msg">🎉 Roadmap complete! Great work.</div>' : ''}
      <div class="actions no-print">
        <button class="btn secondary small" onclick="resetProgress('${career.id}')">Reset Progress</button>
      </div>
    </div>`;
}

function renderDashboard() {
  const box = $('dashContent');
  const ids = Object.keys(state.progress).filter(findCareer);

  if (!ids.length) {
    box.innerHTML = `<div class="card">${emptyState('No progress yet. Pick a career and start checking off roadmap steps.')}</div>`;
  } else {
    const cards = ids.map(id => {
      const c = findCareer(id);
      const done = getDone(id);
      const doneCount = done.filter(Boolean).length;
      const pct = progressPercent(id);
      const updated = new Date(state.progress[id].updated).toLocaleDateString();

      return `
        <div class="card">
          <h3>${c.icon} ${c.title}</h3>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
          <p class="meta">${doneCount} of ${done.length} steps complete (${pct}%)</p>
          <p class="meta">Last updated: ${updated}</p>
          <button class="btn small" onclick="selectCareer('${id}')">Continue</button>
        </div>`;
    }).join('');

    const totalDone = ids.reduce((sum, id) => sum + getDone(id).filter(Boolean).length, 0);
    const totalSteps = ids.reduce((sum, id) => sum + getDone(id).length, 0);

    box.innerHTML = `
      <div class="card">
        <p><strong>Overall:</strong> ${totalDone} of ${totalSteps} roadmap steps completed across ${ids.length} career path(s).</p>
      </div>
      <div class="grid">${cards}</div>`;
  }

  populateJournalCareers();
  renderJournal();
}

/* ==========================================================
   REFLECTION JOURNAL
   ========================================================== */

function populateJournalCareers() {
  const select = $('jCareer');
  const current = select.value || state.selected || 'general';

  select.innerHTML =
    '<option value="general">General reflection</option>' +
    CAREERS.map(c => `<option value="${c.id}">${c.icon} ${c.title}</option>`).join('');

  select.value = [...select.options].some(o => o.value === current) ? current : 'general';
}

function clearJournalForm() {
  ['jWork', 'jLearned', 'jChallenge', 'jNext'].forEach(id => { $(id).value = ''; });
  $('jConfidence').value = 3;
  $('jConfidenceVal').textContent = '3/5';
}

function saveJournalEntry() {
  const status = $('jStatus');

  const entry = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    careerId: $('jCareer').value,
    confidence: Number($('jConfidence').value),
    work: $('jWork').value.trim(),
    learned: $('jLearned').value.trim(),
    challenge: $('jChallenge').value.trim(),
    next: $('jNext').value.trim()
  };

  if (![entry.work, entry.learned, entry.challenge, entry.next].some(Boolean)) {
    status.textContent = 'Write at least one reflection before saving.';
    return;
  }

  state.journal.unshift(entry);
  saveState();
  clearJournalForm();
  status.textContent = 'Entry saved ✔';
  setTimeout(() => { if (status.textContent === 'Entry saved ✔') status.textContent = ''; }, 3000);
  renderJournal();
}

function deleteJournalEntry(id) {
  if (!confirm('Delete this journal entry?')) return;
  state.journal = state.journal.filter(e => e.id !== id);
  saveState();
  renderJournal();
}

function renderJournal() {
  const list = $('journalList');
  const entries = state.journal;

  if (!entries.length) {
    list.innerHTML = '<div class="card empty"><p>No reflections yet. Write your first check-in above.</p></div>';
    return;
  }

  const avg = entries.reduce((sum, e) => sum + e.confidence, 0) / entries.length;

  let trend = '';
  if (entries.length >= 2) {
    const diff = entries[0].confidence - entries[1].confidence;
    if (diff > 0) trend = '<span class="trend-up">📈 Confidence is up since your last entry.</span>';
    else if (diff < 0) trend = '<span class="trend-down">📉 Confidence is down since your last entry. That is normal, so look at what challenged you.</span>';
    else trend = '<span class="trend-steady">➖ Confidence is steady since your last entry.</span>';
  }

  const summary = `
    <div class="card">
      <p><strong>${entries.length}</strong> reflection(s) saved. Average confidence: <strong>${avg.toFixed(1)}/5</strong></p>
      ${trend ? `<p style="margin-top:.4rem;">${trend}</p>` : ''}
    </div>`;

  const cards = entries.map(e => {
    const career = findCareer(e.careerId);
    const label = career ? `${career.icon} ${career.title}` : '📝 General reflection';
    const date = new Date(e.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

    const fields = [
      ['Worked on', e.work],
      ['Learned', e.learned],
      ['Challenge', e.challenge],
      ['Next step', e.next]
    ].filter(([, v]) => v)
      .map(([name, v]) => `<p class="entry-field"><strong>${name}:</strong> ${esc(v)}</p>`)
      .join('');

    return `
      <div class="card">
        <div class="entry-head">
          <div>
            <h3>${label}</h3>
            <p class="meta">${date}</p>
          </div>
          <span class="conf-chip">Confidence ${e.confidence}/5</span>
        </div>
        ${fields}
        <div class="actions no-print">
          <button class="btn secondary small" onclick="deleteJournalEntry('${e.id}')">Delete</button>
        </div>
      </div>`;
  }).join('');

  list.innerHTML = summary + cards;
}

/* ==========================================================
   DATA RESET
   ========================================================== */

function clearAllData() {
  if (!confirm('This will delete your profile, skill ratings, progress, and journal entries. Continue?')) return;
  Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  state = { profile: null, progress: {}, selected: null, journal: [] };
  quiz = { index: 0, answers: [] };
  clearJournalForm();
  $('resumeBtn').hidden = true;
  showSection('home');
}

/* ==========================================================
   EVENT LISTENERS
   ========================================================== */

document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.section === 'quiz') startQuiz();
    else showSection(btn.dataset.section);
  });
});

$('startBtn').addEventListener('click', startQuiz);
$('resumeBtn').addEventListener('click', () => showSection('results'));
$('resumeBtn').hidden = !state.profile;

$('prevBtn').addEventListener('click', () => {
  if (quiz.index > 0) {
    quiz.index--;
    renderQuestion();
  }
});

$('nextBtn').addEventListener('click', () => {
  if (quiz.index < QUESTIONS.length - 1) {
    quiz.index++;
    renderQuestion();
  } else {
    renderSkillSliders();
    showSection('skillsSection');
  }
});

$('skillBackBtn').addEventListener('click', () => {
  showSection('quiz');
  renderQuestion();
});

$('skillSubmitBtn').addEventListener('click', submitSkills);

$('jConfidence').addEventListener('input', e => {
  $('jConfidenceVal').textContent = e.target.value + '/5';
});

$('jSaveBtn').addEventListener('click', saveJournalEntry);