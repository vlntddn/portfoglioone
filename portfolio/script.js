// Projects data
const projects = [
  {
    id: 1, title: "MTS Bank: Main Page Redesign", subtitle: "Online Banking UX Overhaul",
    description: "Redesigned the main website of MTS Bank to serve as a reliable backup for users if the mobile app gets blocked from app stores. Led the full cycle: user research on banking website behavior, benchmark analysis, framework development, Figma prototyping, clickable prototype for usability testing, bug fixing based on feedback, and successful launch. Delivered a new widget system with recommendations and quick-access modules.",
    tags: ["UX Design", "Research", "Prototyping", "Web"], image: "projects/mts-main.png", year: "2022–2023", role: "UX Designer"
  },
  {
    id: 2, title: "MTS Bank: Payments & Transfers", subtitle: "Migration to New React Stack",
    description: "Redesigned the Payments & Transfers section of MTS Bank's online banking as part of a migration to a new React stack. Implemented modern design principles, optimized performance, and streamlined navigation. Worked closely with developers to ensure pixel-perfect implementation. The redesign improved customer satisfaction and engagement with core banking operations.",
    tags: ["UX Design", "React", "Web", "Case Study"], image: "projects/mts-pay.png", year: "2022–2023", role: "UX Designer"
  },
  {
    id: 3, title: "SocialBooth: Brand Identity", subtitle: "Event Marketing Visual System",
    description: "Built a complete brand identity from scratch for a Milan-based event marketing startup. Developed the logo, color system, typography, and comprehensive brand guidelines. Designed all branded touchpoints — from digital assets and social media templates to physical event materials. The visual system was applied across 300+ events with clients including Generali, Colmar, Tumi, and Carrefour.",
    tags: ["Branding", "Visual Identity", "Art Direction"], image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80", year: "2023–2024", role: "Design Lead"
  },
  {
    id: 4, title: "SocialBooth: SACE Case", subtitle: "Corporate Event Visual Design",
    description: "Created graphic design for a corporate photo booth event for SACE S.p.A. — a major Italian insurance and financial group under the Ministry of Economy and Finance, serving 50,000+ companies with a portfolio of €260 billion. Designed photo booth visuals, graphic templates for printed photos, adapted brand identity to physical media, and prepared print-ready layouts.",
    tags: ["Visual Design", "CX", "Print", "Events"], image: "projects/socialbooth-sace.png", year: "2023–2024", role: "Graphic Designer"
  },
  {
    id: 5, title: "Customer Journey Map: MTS Bank", subtitle: "UX Research & CJM Methodology",
    description: "Developed a comprehensive Customer Journey Map for banking service interactions as part of the hiring process — and got the job. Mapped out every touchpoint of the client's experience with online banking: from account opening to daily transactions. Identified critical pain points, emotional highs and lows, and formulated actionable UX recommendations.",
    tags: ["UX Research", "CJM", "Service Design"], image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80", year: "2022", role: "UX Researcher"
  },
  {
    id: 6, title: "BLANC: Design & Identity Research", subtitle: "Kronenbourg 1664 Visual Identity Study",
    description: "Conducted a marketing research project to understand the visual identity perception of Kronenbourg 1664 BLANC beer. Surveyed 50 people who drew a beer bottle from memory to generate hypotheses. Key findings: the number '1664' is strongly associated with the brand, and the white-blue color palette with a hint of red resonated well with consumers.",
    tags: ["Marketing Research", "Brand Identity", "Analysis"], image: "projects/blanc.jpg", year: "2022", role: "Researcher"
  },
  {
    id: 7, title: "Patente Pro", subtitle: "Italian Driving Theory Exam App",
    description: "Designed and developed a full-stack web and mobile application for preparing for the Italian driving license exam. The app features 7,100+ official quiz questions, 25 theory topics, timed exam simulation, mistake tracking, and detailed statistics. Supports multiple languages. Built with React + TypeScript + Tailwind and React Native (Expo) for iOS and Android.",
    tags: ["Product Design", "React", "React Native", "Full-Stack"], image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80", year: "2024–2025", role: "Designer & Developer"
  },
  {
    id: 8, title: "Freelance Web Projects", subtitle: "Responsive Websites for Small Business",
    description: "Designed and developed adaptive websites for small businesses and independent professionals across Milan. Managed the full project lifecycle — from requirements gathering and wireframing in Figma to responsive implementation in WordPress. Focused on clean, conversion-oriented layouts with mobile-first approach.",
    tags: ["Web Design", "WordPress", "Figma", "HTML/CSS"], image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80", year: "2024–2025", role: "Web Designer"
  }
];

// Render projects
const grid = document.getElementById('projectsGrid');
let expandedId = null;

function renderProjects() {
  grid.innerHTML = projects.map(p => {
    const isExpanded = expandedId === p.id;
    return `
      <article class="project-card${isExpanded ? ' expanded' : ''}" data-id="${p.id}">
        <div class="project-img">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <span class="project-year">${p.year}</span>
          <span class="project-role">${p.role}</span>
        </div>
        <div class="project-body">
          <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-subtitle">${p.subtitle}</p>
          <p class="project-desc${isExpanded ? '' : ' clamped'}">${p.description}</p>
          <div class="project-toggle">
            ${isExpanded ? 'Close' : 'Read more'}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </div>
        </div>
      </article>`;
  }).join('');

  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      expandedId = expandedId === id ? null : id;
      renderProjects();
    });
  });
}
renderProjects();

// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Footer year
document.getElementById('footerYear').textContent = `© ${new Date().getFullYear()} Valentin Dudin`;

// Hero text scramble animation
const CHARS = '_!X$0-+*#';
const heroEl = document.getElementById('heroName');
const target = 'Valentin Dudin';

function scramble() {
  const len = target.length;
  let step = 0;
  const totalSteps = len * 4;

  const interval = setInterval(() => {
    let result = '';
    const revealed = Math.floor(step / 2.5);
    for (let i = 0; i < len; i++) {
      if (i < revealed) {
        result += target[i];
      } else if (i < revealed + 3 && step > len) {
        result += CHARS[Math.floor(Math.random() * CHARS.length)];
      } else if (step > i * 0.5) {
        result += CHARS[Math.floor(Math.random() * CHARS.length)];
      } else {
        result += '\u00A0';
      }
    }
    heroEl.textContent = result;
    step++;
    if (step >= totalSteps) {
      heroEl.textContent = target;
      clearInterval(interval);
    }
  }, 25);
}

setTimeout(scramble, 300);
