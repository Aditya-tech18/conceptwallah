/* ===== CONCEPT WALA — MAIN JS ===== */
'use strict';

/* Topbar offset fix – push navbar below topbar */
(function () {
  const topbar = document.querySelector('.topbar');
  const navbar = document.querySelector('.navbar');
  if (topbar && navbar) {
    const h = topbar.offsetHeight;
    navbar.style.top = h + 'px';
  }
})();

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 70);
});

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) navLinks.classList.remove('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===== LIGHTBOX ===== */
function openLB(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lbImg').src = src;
  document.getElementById('lbCap').textContent = caption;
  lb.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeLB() {
  document.getElementById('lightbox').style.display = 'none';
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });

/* Gallery keyboard access */
document.querySelectorAll('.g-item').forEach(el => {
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') el.click(); });
});

/* ===== BLOG ===== */
const ICONS = {
  physics: '⚡', chemistry: '⚗️', biology: '🧬', maths: '📐',
  math: '📐', strategy: '🎯', english: '📝', general: '📖', jee: '⚡', neet: '🧬'
};

const defaultBlogs = [
  {
    icon: '⚡',
    tag: 'IIT-JEE',
    date: 'March 20, 2024',
    title: 'How to Master Electrostatics for JEE Advanced',
    excerpt: 'Electrostatics is one of the highest-weight topics in JEE Advanced Physics. This article breaks down the must-know concepts, common traps, and problem-solving techniques used by AIR toppers.',
    author: 'Prof. Ramesh Kumar, Faculty – Physics'
  },
  {
    icon: '🧬',
    tag: 'NEET',
    date: 'March 5, 2024',
    title: '360° NCERT Biology Strategy to Score 340+ in NEET',
    excerpt: 'Over 80% of NEET Biology questions come directly from NCERT. Here is a chapter-wise strategy to ensure you never miss a single mark from the NCERT text, diagrams and intext questions.',
    author: 'Ms. Priya Singh, Faculty – Biology'
  },
  {
    icon: '🎯',
    tag: 'Strategy',
    date: 'February 18, 2024',
    title: 'The 90-Day Study Plan that Toppers Actually Follow',
    excerpt: 'With just 90 days left for JEE or NEET, your revision strategy can make or break your rank. Here is the battle-tested daily plan we recommend to our top-performing students at Concept Wala.',
    author: 'Mr. Anil Verma, Academic Director'
  },
  {
    icon: '⚗️',
    tag: 'Chemistry',
    date: 'January 30, 2024',
    title: 'Organic Chemistry Shortcuts: Named Reactions Decoded',
    excerpt: 'Named reactions in Organic Chemistry are always asked in JEE and NEET. This guide summarises the 25 most important named reactions with memory tricks so you never forget them in the exam.',
    author: 'Ms. Sunita Devi, Faculty – Chemistry'
  },
  {
    icon: '📐',
    tag: 'Maths',
    date: 'January 12, 2024',
    title: 'Calculus in 30 Days: The JEE Maths Turnaround Plan',
    excerpt: 'Calculus alone carries 35-40% weightage in JEE Maths. This 30-day structured plan with daily topic targets, practice questions and self-assessment has helped dozens of our students jump 40+ marks.',
    author: 'Mr. Deepak Mishra, Faculty – Maths'
  },
  {
    icon: '📖',
    tag: 'Bihar Board',
    date: 'December 20, 2023',
    title: 'How to Score 90%+ in BSEB Class 12 Science',
    excerpt: 'Bihar Board Class 12 Science is very predictable if you know the right sources. This guide covers VVI topics, paper pattern analysis, and exam hall time management to maximise your marks.',
    author: 'Mr. Suresh Yadav, Faculty – BSEB'
  }
];

let blogs = (() => {
  try {
    return JSON.parse(localStorage.getItem('cwBlogs') || 'null') || defaultBlogs;
  } catch { return defaultBlogs; }
})();

function renderBlogs() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  grid.innerHTML = blogs.map(b => `
    <article class="blog-card">
      <div class="bc-img">${b.icon || '📖'}</div>
      <div class="bc-body">
        <div class="bc-meta">
          <span class="bc-tag">${b.tag || b.subject || 'General'}</span>
          <span class="bc-date">${b.date}</span>
        </div>
        <h4>${b.title}</h4>
        <p>${b.excerpt || (b.content ? b.content.substring(0, 180) + '...' : '')}</p>
        <div class="bc-author">✍️ ${b.author}</div>
      </div>
    </article>
  `).join('');
}

renderBlogs();

function submitBlog() {
  const author = document.getElementById('bAuthor').value.trim();
  const subject = document.getElementById('bSubject').value.trim();
  const title = document.getElementById('bTitle').value.trim();
  const content = document.getElementById('bContent').value.trim();

  if (!author || !title || !content) {
    alert('Please fill in Author, Title and Content fields.');
    return;
  }

  const subjectKey = subject.toLowerCase();
  const iconKey = Object.keys(ICONS).find(k => subjectKey.includes(k)) || 'general';

  const newBlog = {
    icon: ICONS[iconKey],
    tag: subject || 'General',
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    title,
    excerpt: content.substring(0, 200) + (content.length > 200 ? '...' : ''),
    author
  };

  blogs.unshift(newBlog);
  try { localStorage.setItem('cwBlogs', JSON.stringify(blogs)); } catch {}
  renderBlogs();

  ['bAuthor', 'bSubject', 'bTitle', 'bContent'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('blogModal').style.display = 'none';
  alert('✅ Blog post published successfully!');
}

/* ===== ENQUIRY FORM ===== */
function submitEnquiry() {
  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const course = document.getElementById('cCourse').value;
  const msg = document.getElementById('cMsg').value.trim();

  if (!name || !phone) {
    alert('Please enter your name and phone number to proceed.');
    return;
  }

  const text = `Hello Concept Wala!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Course:* ${encodeURIComponent(course || 'Not selected')}%0A*Message:* ${encodeURIComponent(msg || '-')}`;
  window.open(`https://wa.me/919031732868?text=${text}`, '_blank');

  ['cName', 'cPhone', 'cMsg'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('cCourse').value = '';
}

/* ===== SCROLL REVEAL ===== */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const revealEls = document.querySelectorAll(
  '.course-card, .fee-card, .g-item, .blog-card, .ci-card, .why-card'
);

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity .6s ${i * 0.05}s ease, transform .6s ${i * 0.05}s ease`;
  revealObs.observe(el);
});
