// ========== SIDEBAR TOGGLE ==========
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const menuToggle = document.getElementById('menu-toggle');

let sidebarVisible = window.innerWidth > 900;

function updateSidebar() {
  if (window.innerWidth <= 900) {
    sidebar.classList.remove('visible');
    sidebar.classList.add('hidden');
    mainContent.classList.add('full-width');
  } else {
    sidebar.classList.remove('hidden');
    sidebar.classList.remove('visible');
    mainContent.classList.remove('full-width');
    sidebarVisible = true;
  }
}

menuToggle.addEventListener('click', () => {
  if (window.innerWidth <= 900) {
    sidebar.classList.toggle('visible');
    sidebar.classList.toggle('hidden');
  } else {
    sidebarVisible = !sidebarVisible;
    if (sidebarVisible) {
      sidebar.classList.remove('hidden');
      mainContent.classList.remove('full-width');
    } else {
      sidebar.classList.add('hidden');
      mainContent.classList.add('full-width');
    }
  }
});

window.addEventListener('resize', updateSidebar);
updateSidebar();

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('[id^="section-"]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: '-20% 0px -70% 0px',
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
          link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// ========== SMOOTH NAV CLICK (mobile: close sidebar) ==========
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      sidebar.classList.remove('visible');
      sidebar.classList.add('hidden');
    }
  });
});

// ========== ANIMATE SECTIONS ON SCROLL ==========
const animatedSections = document.querySelectorAll('.doc-section, .hero');
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.05 });

animatedSections.forEach(sec => {
  sec.style.animationPlayState = 'paused';
  animObserver.observe(sec);
});

// ========== HIGHLIGHT CODE BLOCKS ==========
// Wrap tiêu đề cột field tags khi hover
document.querySelectorAll('.erd-field').forEach(field => {
  field.addEventListener('mouseenter', () => {
    field.style.transition = 'background 0.15s';
  });
});

// ========== PROGRESS TRACKER ==========
// Tự động đánh dấu progress khi cuộn qua các section
const progressSections = [
  'section-p1', 'section-p2', 'section-p3', 'section-p4',
  'section-p5', 'section-p6', 'section-p7', 'section-p8',
  'section-p9', 'section-p10', 'section-p11', 'section-p12'
];

const visitedSections = new Set();

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      visitedSections.add(entry.target.id);
      // Highlight nav link as visited
      const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (link && !link.classList.contains('active')) {
        link.style.opacity = '1';
      }
    }
  });
}, { threshold: 0.3 });

progressSections.forEach(id => {
  const el = document.getElementById(id);
  if (el) progressObserver.observe(el);
});
