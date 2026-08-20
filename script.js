/* ============================================
   ARKHAM MUN — JavaScript Engine v2
   Immersive Animations · 3D Tilt · Smooth
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Loading Screen ---
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1800);
  });

  // --- Custom Cursor ---
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX - 4 + 'px';
    cursorDot.style.top = mouseY - 4 + 'px';
  });

  // Smooth ring follow
  function animateCursorRing() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    cursorRing.style.left = ringX - 20 + 'px';
    cursorRing.style.top = ringY - 20 + 'px';
    requestAnimationFrame(animateCursorRing);
  }
  animateCursorRing();

  // Cursor hover effects
  function setupCursorHovers() {
    const hoverTargets = document.querySelectorAll('a, button, .committee-card, .stat-card, .pricing-card, .contact-info-card, input, select, textarea');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }
  setupCursorHovers();

  // Cursor click effect
  document.addEventListener('mousedown', () => cursorDot.classList.add('click'));
  document.addEventListener('mouseup', () => cursorDot.classList.remove('click'));

  // Hide cursor on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
    document.body.style.cursor = 'auto';
  }

  // --- Floating Particles ---
  const particlesContainer = document.getElementById('particles');
  function createParticles() {
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 6 + 5) + 's';
      const size = Math.random() * 4 + 1;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      // Mix crimson and gold particles
      if (Math.random() > 0.65) {
        particle.style.background = '#d4af37';
      }
      particlesContainer.appendChild(particle);
    }
  }
  createParticles();

  // --- Mobile Nav Toggle ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // --- Navbar scroll effects ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      navbar.style.background = 'rgba(10, 10, 10, 0.88)';
      navbar.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(196, 30, 58, 0.1)';
    } else {
      navbar.style.background = 'rgba(10, 10, 10, 0.65)';
      navbar.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.5), 0 0 60px rgba(196, 30, 58, 0.08)';
    }
  });

  // --- Active nav link highlighting ---
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      if (scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // --- Immersive Scroll Reveal ---
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .committee-card-wrapper');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 80;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run on load

  // --- Counter Animation ---
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    
    counters.forEach(counter => {
      const rect = counter.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        countersAnimated = true;
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.ceil(current) + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + suffix;
          }
        };
        updateCounter();
      }
    });
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  // --- Registration Form (Formspree) ---
  const regForm = document.getElementById('regForm');
  const formFields = document.getElementById('formFields');
  const formSuccess = document.getElementById('formSuccess');

  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('regSubmit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Submitting...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(regForm);
      const response = await fetch(regForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        formFields.style.display = 'none';
        formSuccess.classList.add('show');
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      submitBtn.innerHTML = 'Error — Try Again';
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2000);
    }
  });

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        submitBtn.innerHTML = '✦ Message Sent! ✦';
        contactForm.reset();
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 3000);
      } else {
        throw new Error('Failed');
      }
    } catch (error) {
      submitBtn.innerHTML = 'Error — Try Again';
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2000);
    }
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // --- Parallax effect on hero elements ---
  const heroLogo = document.querySelector('.hero-logo-wrapper') || document.querySelector('.hero-logo');
  const heroTitle = document.querySelector('.hero-title');
  const bgText = document.querySelector('.bg-text');
  const cityscape = document.querySelector('.hero-cityscape');
  
  if (heroLogo) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroLogo.style.transform = `translateY(${scrolled * 0.25}px) scale(${1 - scrolled * 0.0005})`;
        heroLogo.style.opacity = Math.max(0, 1 - scrolled * 0.002);
        
        if (heroTitle) {
          heroTitle.style.transform = `translateY(${scrolled * 0.15}px)`;
          heroTitle.style.opacity = Math.max(0, 1 - scrolled * 0.0015);
        }
        
        if (bgText) {
          bgText.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.4}px))`;
        }
        
        if (cityscape) {
          cityscape.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
      }
    });
  }

  // --- 3D Tilt effect on committee cards ---
  const cards = document.querySelectorAll('.committee-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;
      
      card.style.transform = `translateY(-12px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      
      // Move inner glow to follow cursor
      const glowX = (x / rect.width) * 100;
      const glowY = (y / rect.height) * 100;
      card.style.setProperty('--glow-x', glowX + '%');
      card.style.setProperty('--glow-y', glowY + '%');
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) perspective(800px) rotateX(0) rotateY(0)';
    });
  });

  // --- 3D Tilt on pricing card ---
  const pricingCard = document.querySelector('.pricing-card');
  if (pricingCard) {
    pricingCard.addEventListener('mousemove', (e) => {
      const rect = pricingCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      pricingCard.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    pricingCard.addEventListener('mouseleave', () => {
      pricingCard.style.transform = 'translateY(0) perspective(800px) rotateX(0) rotateY(0)';
    });
  }

  // --- Magnetic button effect ---
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // --- Text scramble effect on hero title ---
  const heroTitleEl = document.querySelector('.hero-title');
  if (heroTitleEl) {
    const originalText = heroTitleEl.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let iteration = 0;

    function scrambleText() {
      heroTitleEl.textContent = originalText
        .split('')
        .map((letter, index) => {
          if (index < iteration) return originalText[index];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      if (iteration >= originalText.length) return;
      iteration += 1 / 2;
      requestAnimationFrame(scrambleText);
    }

    // Start scramble after loader fades
    setTimeout(scrambleText, 2000);
  }

  // --- Countdown Timer ---
  const countdownEl = document.getElementById('countdown');
  if (countdownEl) {
    // Set date to Nov 15, 2026 as placeholder
    const targetDate = new Date('November 15, 2026 09:00:00').getTime();
    
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        if(daysEl) daysEl.innerText = "00";
        if(hoursEl) hoursEl.innerText = "00";
        if(minsEl) minsEl.innerText = "00";
        if(secsEl) secsEl.innerText = "00";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if(daysEl) daysEl.innerText = days.toString().padStart(2, '0');
      if(hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
      if(minsEl) minsEl.innerText = minutes.toString().padStart(2, '0');
      if(secsEl) secsEl.innerText = seconds.toString().padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();
  }

});
