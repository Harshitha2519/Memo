
// Back-to-top button
// Smooth navigation for navbar links
document.querySelectorAll('.navbar nav a').forEach(link => {
  link.addEventListener('click', e => {
    if (link.hash) {
      e.preventDefault();
      document.querySelector(link.hash).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back-to-top button
const backToTop = document.createElement('button');
backToTop.innerText = '↑';
backToTop.className = 'back-to-top';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Reveal on scroll animation
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
    }
  });
}, { threshold: 0.2 });

revealElements.forEach(el => observer.observe(el));

// Counter animation for stats
const counters = document.querySelectorAll('.counter');
let hasAnimated = false;

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !hasAnimated) {
      hasAnimated = true;
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = '+' + Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            // Format final number
            if (target === 5000000) {
              counter.textContent = '+5M';
            } else if (target === 60000) {
              counter.textContent = '+60,000';
            } else {
              counter.textContent = '+' + target;
            }
          }
        };
        updateCounter();
      });
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) counterObserver.observe(statsSection);

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    
    // Close other open items
    faqQuestions.forEach(q => {
      if (q !== question) {
        q.parentElement.classList.remove('active');
      }
    });
    
    // Toggle current item
    faqItem.classList.toggle('active');
  });
});

// -----------------------------
// Hero-card interactions (parallax & reveal)
// -----------------------------
const heroCards = document.querySelectorAll('.hero-card');

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
    else entry.target.classList.remove('in-view');
  });
}, { threshold: 0.2 });

heroCards.forEach(h => heroObserver.observe(h));

// Parallax: update CSS variable based on bounding rect when card is in view
function updateHeroParallax(){
  heroCards.forEach(h => {
    if (!h.classList.contains('in-view')) {
      h.style.setProperty('--hero-parallax','0px');
      return;
    }
    const rect = h.getBoundingClientRect();
    // center offset: negative when above center
    const offset = rect.top - (window.innerHeight / 2);
    const move = Math.max(Math.min(-offset * 0.03, 22), -22); // clamp
    h.style.setProperty('--hero-parallax', move + 'px');
  });
}

window.addEventListener('scroll', updateHeroParallax, { passive: true });
window.addEventListener('resize', updateHeroParallax);
updateHeroParallax();

// -----------------------------
// Calendar (month) interactions
// -----------------------------
const calendarCards = document.querySelectorAll('.calendar-card');
calendarCards.forEach(card => {
  const monthToggle = card.querySelector('.month-toggle');
  const eyeToggle = card.querySelector('.eye-toggle');
  const months = card.querySelectorAll('.month-item');

  if (monthToggle) {
    monthToggle.addEventListener('click', () => {
      const open = card.classList.toggle('month-open');
      const panel = card.querySelector('.month-panel');
      if (panel) panel.setAttribute('aria-hidden', !open);
      const caret = card.querySelector('.caret');
      if (caret) caret.textContent = open ? '▴' : '▾';
    });
  }

  months.forEach(m => m.addEventListener('click', () => {
    months.forEach(x => x.classList.remove('month-active'));
    m.classList.add('month-active');
    if (monthToggle) monthToggle.innerHTML = m.textContent + ' <span class="caret">▾</span>';
    card.classList.remove('month-open');
    const panel = card.querySelector('.month-panel');
    if (panel) panel.setAttribute('aria-hidden', true);
  }));

  if (eyeToggle) {
    eyeToggle.addEventListener('click', () => {
      const pressed = eyeToggle.getAttribute('aria-pressed') === 'true';
      eyeToggle.setAttribute('aria-pressed', String(!pressed));
      card.classList.toggle('hide-events');
    });
  }
});

            

