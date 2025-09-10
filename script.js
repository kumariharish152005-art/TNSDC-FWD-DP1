// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('theme');

function applyTheme(mode) {
  if (mode === 'light') {
    root.classList.add('light');
    themeToggle.textContent = '🌙';
  } else {
    root.classList.remove('light');
    themeToggle.textContent = '☀️';
  }
}

applyTheme(storedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));

themeToggle.addEventListener('click', () => {
  const next = root.classList.contains('light') ? 'dark' : 'light';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Animated counters
function animateNumber(el) {
  const target = Number(el.getAttribute('data-target'));
  const duration = 1200;
  const start = 0;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + eased * (target - start));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.querySelectorAll('.stat-number').forEach(animateNumber);

// Modal content map
const topicDetails = {
  communication:
    'Computers enable instant messaging, email, and video conferencing. They bridge distances, support teamwork, and make global communities possible.',
  education:
    'With e-learning, interactive simulations, and research databases, computers personalize learning and expand access to quality education.',
  work:
    'From spreadsheets to cloud collaboration, computers streamline tasks, automate workflows, and enable remote and hybrid work models.',
  finance:
    'Secure banking, budgeting tools, and digital payments simplify money management, investments, and day-to-day transactions.',
  healthcare:
    'Telemedicine, electronic health records, and health wearables provide timely care, monitoring, and data-driven decisions.',
  creativity:
    'Design software, DAWs, and coding platforms let anyone create art, music, games, and apps, turning ideas into reality.',
  shopping:
    'E-commerce platforms and on-demand services deliver products and essentials quickly, often with transparent pricing and reviews.',
  navigation:
    'GPS, live traffic, and ride-sharing improve travel efficiency, safety, and access to reliable transportation.'
};

// Modal logic
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

document.querySelectorAll('.more-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-topic');
    const title = btn.closest('.card').querySelector('h2').textContent;
    modalTitle.textContent = title;
    modalBody.textContent = topicDetails[key] || 'More information coming soon.';
    modal.showModal();
  });
});

// Quiz
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');

quizForm.addEventListener('submit', e => {
  e.preventDefault();
  const choice = new FormData(quizForm).get('area');
  const responses = {
    'Communication': 'Connection fuels well-being—keep nurturing your circle.',
    'Education': 'Curiosity compounds—set one learning goal for this week.',
    'Work & Productivity': 'Small systems beat big plans—optimize one task today.',
    'Finance': 'Clarity creates calm—review one statement or budget line tonight.'
  };
  quizResult.textContent = responses[choice] || 'Great choice—make one small improvement today.';
});