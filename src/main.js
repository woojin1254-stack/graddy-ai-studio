import './style.css'

// 1. Reveal Animation Observer (Precise Editorial Feel)
const revealOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      // Trigger score progress if in view
      if (entry.target.classList.contains('score-row')) {
        const progress = entry.target.querySelector('.score-progress');
        if (progress) {
          // Progress width is already set in HTML inline style for simplicity,
          // but we can re-trigger it here if needed.
        }
      }
    }
  });
}, revealOptions);

document.querySelectorAll('.reveal, .score-row').forEach(el => {
  revealObserver.observe(el);
});

// 2. Smooth Studio Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// 3. Editorial Stagger for Hero
window.addEventListener('load', () => {
  const heroElements = document.querySelectorAll('.hero-editorial .reveal');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('active');
    }, 400 + (index * 300));
  });
});

// 4. Parallax Effect for Abstract Graphic (Subtle & Safe)
window.addEventListener('scroll', () => {
  const graphic = document.querySelector('.hero-graphic-wrap img');
  if (graphic) {
    const speed = 0.1; // Reduced from 0.15 for better stability
    const offset = window.pageYOffset * speed;
    // Limit the offset to prevent excessive bleed into next section
    if (offset < 120) {
      graphic.style.transform = `translateY(${offset}px)`;
    }
  }
}, { passive: true });

console.log('GLADDY STUDIO Editorial System: Sync Complete.');
