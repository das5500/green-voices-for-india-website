/**
 * Green Voices for India - Interactive & Animation Script
 * Features:
 * 1. Floating particles canvas (leaves/green seeds effect)
 * 2. Sticky Navbar & Active links
 * 3. Mobile menu toggle
 * 4. GSAP & ScrollTrigger animations
 * 5. Animated Counter stats on scroll
 * 6. Google Sheet API Integration (Form submit to Excel/Sheets)
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initNavigation();
  initAnimations();
  initCounters();
  initGoogleSheetsForm();
});

// 1. Leaf / Green Particle Background Simulation
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(width / 25, 45); // Responsive count

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 5 + 3,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: Math.random() * 0.8 + 0.3,
      angle: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
      opacity: Math.random() * 0.4 + 0.15,
      color: Math.random() > 0.4 ? '#75a83b' : '#a3d95b'
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.angle += p.rotationSpeed;

      if (p.y > height) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x > width) p.x = 0;
      if (p.x < 0) p.x = width;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      // Draw leaf shape
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  render();
}

// 2. Navigation & Mobile Menu
function initNavigation() {
  const header = document.querySelector('header');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navBackdrop = document.querySelector('.nav-backdrop');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  // Header scroll blur effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  function closeMenu() {
    if (navMenu) navMenu.classList.remove('active');
    if (toggleBtn) toggleBtn.classList.remove('active');
    if (navBackdrop) navBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openMenu() {
    if (navMenu) navMenu.classList.add('active');
    if (toggleBtn) toggleBtn.classList.add('active');
    if (navBackdrop) navBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('active');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// 3. GSAP Scroll Animations
function initAnimations() {
  if (typeof gsap === 'undefined') return;

  // Ensure elements are visible by default in case ScrollTrigger hasn't fired
  gsap.registerPlugin(ScrollTrigger);

  // Hero section reveal
  gsap.from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.8, delay: 0.1 });
  gsap.from('.hero-title', { opacity: 0, y: 25, duration: 0.9, delay: 0.2 });
  gsap.from('.hero-desc', { opacity: 0, y: 20, duration: 0.8, delay: 0.3 });
  gsap.from('.hero-actions', { opacity: 0, y: 20, duration: 0.8, delay: 0.4 });

  // About Section Animations
  gsap.from('.about-text', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 20,
    duration: 0.7
  });

  gsap.from('.about-card', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    scale: 0.95,
    duration: 0.7
  });

  // Feature / Mission cards stagger
  gsap.from('.mission-section .feature-card', {
    scrollTrigger: {
      trigger: '#mission',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 25,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power2.out'
  });

  // Activities cards stagger
  gsap.from('#activities .feature-card', {
    scrollTrigger: {
      trigger: '#activities',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 25,
    stagger: 0.15,
    duration: 0.6,
    ease: 'power2.out'
  });

  // Leaders badges stagger
  gsap.from('.leader-badge', {
    scrollTrigger: {
      trigger: '#leadership',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 20,
    stagger: 0.05,
    duration: 0.5,
    ease: 'power2.out'
  });
}

// 4. Counter Animation
function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let started = false;
  window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.stats-ribbon');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85 && !started) {
      started = true;
      statNumbers.forEach(el => {
        const target = +el.getAttribute('data-target');
        const duration = 1800;
        const stepTime = 25;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current).toLocaleString();
          }
        }, stepTime);
      });
    }
  });
}

// 5. Direct-to-Excel / Google Sheets Webhook Integration
function initGoogleSheetsForm() {
  const form = document.getElementById('gviForm');
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const skillsError = document.getElementById('skillsError');
  const futureWorkError = document.getElementById('futureWorkError');

  if (!form) return;

  /**
   * IMPORTANT SETUP:
   * 1. Create a Google Sheet.
   * 2. Go to Extensions > Apps Script.
   * 3. Paste the Google Apps Script code provided in google-sheet-script.js.
   * 4. Deploy as Web App (Access: Anyone).
   * 5. Replace 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL' below with your deployed Web App URL.
   * NOTE: This is NOT a Google Form. It is an independent direct Webhook saving to your Google Sheet / Excel.
   */
  const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate Checkbox groups
    const selectedSkills = Array.from(form.querySelectorAll('input[name="skills"]:checked')).map(el => el.value);
    const selectedFutureWork = Array.from(form.querySelectorAll('input[name="future_work"]:checked')).map(el => el.value);

    let hasError = false;

    if (selectedSkills.length === 0) {
      if (skillsError) skillsError.classList.add('active');
      hasError = true;
    } else {
      if (skillsError) skillsError.classList.remove('active');
    }

    if (selectedFutureWork.length === 0) {
      if (futureWorkError) futureWorkError.classList.add('active');
      hasError = true;
    } else {
      if (futureWorkError) futureWorkError.classList.remove('active');
    }

    if (hasError) {
      statusBox.className = 'form-status error';
      statusBox.innerHTML = '⚠️ Please fill all required fields, including at least one Skill and one Future Work area.';
      statusBox.style.display = 'block';
      return;
    }

    // UI Loading state
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = `<span>Submitting Enrollment...</span>`;
    statusBox.className = 'form-status';
    statusBox.style.display = 'none';

    // Prepare FormData
    const formData = new FormData();
    formData.append('name', form.querySelector('#name').value.trim());
    formData.append('district', form.querySelector('#district').value.trim());
    formData.append('whatsapp', form.querySelector('#whatsapp').value.trim());
    formData.append('skills', selectedSkills.join(', '));
    formData.append('future_work', selectedFutureWork.join(', '));
    formData.append('referral_source', form.querySelector('#referralSource').value);
    formData.append('additional_skills', form.querySelector('#additionalSkills').value.trim());

    // Fallback preview mode if Webhook URL is not yet connected
    if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL') {
      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = `<span>Submit Member Enrollment</span>`;
        statusBox.className = 'form-status success';
        statusBox.innerHTML = `
          <strong>🎉 Member enrollment recorded successfully!</strong><br>
          <small>Note: All mandatory fields validated. When you paste your Apps Script Webhook URL in main.js, this will directly append rows into your Google Sheet / Excel file.</small>
        `;
        statusBox.style.display = 'block';
        form.reset();
      }, 900);
      return;
    }

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.result === 'success') {
        statusBox.className = 'form-status success';
        statusBox.innerHTML = '🎉 Dhonnobad! Apnar GVI active member enrollment request record kora hoyeche ebong Sheet-e add hoyeche.';
        form.reset();
      } else {
        throw new Error(result.error || 'Submission failed');
      }
    } catch (err) {
      statusBox.className = 'form-status error';
      statusBox.innerHTML = '❌ Kono karone submit hoyni. Doya kore abar cheshta korun ba team-er sathe jogajog korun.';
      console.error('Submission error:', err);
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.innerHTML = `<span>Submit Member Enrollment</span>`;
      statusBox.style.display = 'block';
    }
  });
}
