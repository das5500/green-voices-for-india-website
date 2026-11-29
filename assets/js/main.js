// 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    function closeNav() {
      if (navMenu) navMenu.classList.remove('active');
      if (navBackdrop) navBackdrop.classList.remove('active');
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navBackdrop.classList.toggle('active');
      });
    }

    if (navBackdrop) navBackdrop.addEventListener('click', closeNav);
    navLinks.forEach(link => link.addEventListener('click', closeNav));

    // 2. Form Submission with Validation
    const form = document.getElementById('gviForm');
    const statusBox = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    const skillsError = document.getElementById('skillsError');
    const futureWorkError = document.getElementById('futureWorkError');

    // IMPORTANT: Paste your Google Apps Script Webhook URL below:
    const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL';

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const selectedSkills = Array.from(form.querySelectorAll('input[name="skills"]:checked')).map(el => el.value);
        const selectedFutureWork = Array.from(form.querySelectorAll('input[name="future_work"]:checked')).map(el => el.value);

        let hasError = false;

        if (selectedSkills.length === 0) {
          skillsError.classList.add('active');
          hasError = true;
        } else {
          skillsError.classList.remove('active');
        }

        if (selectedFutureWork.length === 0) {
          futureWorkError.classList.add('active');
          hasError = true;
        } else {
          futureWorkError.classList.remove('active');
        }

        if (hasError) {
          statusBox.className = 'form-status error';
          statusBox.innerHTML = '⚠️ Please select at least one skill and one future work option.';
          statusBox.style.display = 'block';
          return;
        }

        submitBtn.innerHTML = '<span>Submitting Enrollment...</span>';
        submitBtn.style.opacity = '0.7';

        const formData = new FormData();
        formData.append('name', document.getElementById('name').value.trim());
        formData.append('district', document.getElementById('district').value.trim());
        formData.append('whatsapp', document.getElementById('whatsapp').value.trim());
        formData.append('skills', selectedSkills.join(', '));
        formData.append('future_work', selectedFutureWork.join(', '));
        formData.append('referral_source', document.getElementById('referralSource').value);
        formData.append('additional_skills', document.getElementById('additionalSkills').value.trim());

        if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL') {
          setTimeout(() => {
            submitBtn.innerHTML = '<span>Submit Member Enrollment</span>';
            submitBtn.style.opacity = '1';
            statusBox.className = 'form-status success';
            statusBox.innerHTML = '🎉 <strong>Request validated & recorded!</strong><br><small>Ready to connect to Google Sheet / Excel Webhook.</small>';
            statusBox.style.display = 'block';
            form.reset();
          }, 800);
          return;
        }

        try {
          const res = await fetch(SCRIPT_URL, { method: 'POST', body: formData });
          const json = await res.json();
          if (json.result === 'success') {
            statusBox.className = 'form-status success';
            statusBox.innerHTML = '🎉 Dhonnobad! Apnar request Google Sheet-e add hoyeche.';
            form.reset();
          } else {
            throw new Error();
          }
        } catch (err) {
          statusBox.className = 'form-status error';
          statusBox.innerHTML = '❌ Kono karone submit hoyni. Doya kore abar cheshta korun.';
        } finally {
          submitBtn.innerHTML = '<span>Submit Member Enrollment</span>';
          submitBtn.style.opacity = '1';
          statusBox.style.display = 'block';
        }
      });
    }

    // 3. Secret Admin Access Shortcut (Ctrl + Shift + G or 5 rapid clicks on logo)
    // Desktop: Ctrl + Shift + G
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'G' || e.key === 'g' || e.code === 'KeyG')) {
        e.preventDefault();
        window.location.href = 'admin.html';
      }
    });

    // Logo click counter (Desktop & Mobile)
    let tapCount = 0;
    let tapTimer = null;

    document.addEventListener('click', (e) => {
      const clickedLogo = e.target.closest('.brand-logo, .brand');
      if (clickedLogo) {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => {
          tapCount = 0;
        }, 1500);

        if (tapCount >= 5) {
          tapCount = 0;
          e.preventDefault();
          window.location.href = 'admin.html';
        }
      }
    });

    // 4. Live Dynamic Content Synchronizer (Reads edits from LocalStorage & Firebase Realtime Database)
    (function syncAdminData() {
      const STORAGE_KEY = 'GVI_LIVE_DATA_V1';

      function applyDataToDOM(data) {
        if (!data) return;

        // A. Update Impact Stats
        if (data.stats) {
          const statItems = document.querySelectorAll('.stat-item h3');
          if (statItems.length >= 4) {
            if (data.stats.trees) statItems[0].textContent = data.stats.trees;
            if (data.stats.volunteers) statItems[1].textContent = data.stats.volunteers;
            if (data.stats.drives) statItems[2].textContent = data.stats.drives;
            if (data.stats.cities) statItems[3].textContent = data.stats.cities;
          }
        }

        // B. Update Hero Details
        if (data.hero) {
          const eyebrow = document.querySelector('.hero-eyebrow');
          const title = document.querySelector('.hero-title');
          const desc = document.querySelector('.hero-desc');
          if (eyebrow && data.hero.tagline) eyebrow.textContent = data.hero.tagline;
          if (desc && data.hero.desc) desc.textContent = data.hero.desc;
        }

        // C. Update Leaders List
        if (data.leaders && data.leaders.length > 0) {
          const leadersGrid = document.querySelector('.leaders-grid');
          if (leadersGrid) {
            leadersGrid.innerHTML = data.leaders.map(l => `
              <div class="leader-badge">
                <div class="leader-avatar">${l.initials || l.name.slice(0, 2).toUpperCase()}</div>
                <div class="leader-info">
                  <span class="leader-name">${l.name}</span>
                  <small class="leader-role">${l.role}</small>
                </div>
              </div>
            `).join('');
          }
        }

        // D. Update Blog Preview
        if (data.blogs && data.blogs.length > 0) {
          const blogContainer = document.querySelector('#blog-preview .cards-grid-3');
          if (blogContainer) {
            blogContainer.innerHTML = data.blogs.slice(0, 3).map(b => `
              <article class="blog-card">
                <div class="blog-thumb" style="background-image: url('${b.thumb}');">
                  <span class="blog-pill">${b.category}</span>
                </div>
                <div class="blog-body">
                  <div style="font-size: 0.8rem; color: var(--ink-muted); margin-bottom: 6px;">📅 ${b.date}</div>
                  <h3>${b.title}</h3>
                  <p>${b.excerpt}</p>
                  <a href="blog.html" style="display: inline-block; margin-top: 14px; font-weight: 700; color: var(--leaf); font-size: 0.88rem;">Read Story →</a>
                </div>
              </article>
            `).join('');
          }
        }

        // E. Update Feedbacks
        if (data.feedbacks && data.feedbacks.length > 0) {
          const feedbackGrid = document.querySelector('.feedback-grid');
          if (feedbackGrid) {
            feedbackGrid.innerHTML = data.feedbacks.map(f => `
              <div class="feedback-card">
                <div>
                  <div style="color: #f5a623; font-size: 1.1rem; margin-bottom: 12px;">${f.rating || '⭐⭐⭐⭐⭐'}</div>
                  <p style="font-style: italic; color: var(--ink); line-height: 1.6; font-size: 0.95rem; margin-bottom: 20px;">
                    ${f.quote}
                  </p>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; border-top: 1px solid #edf4ee; padding-top: 14px;">
                  <div style="width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, var(--forest), var(--leaf)); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem;">${f.name.slice(0, 2).toUpperCase()}</div>
                  <div>
                    <strong style="color: var(--forest-dark); font-size: 0.95rem; display: block;">${f.name}</strong>
                    <span style="font-size: 0.8rem; color: var(--leaf); font-weight: 600;">📍 ${f.district}</span>
                  </div>
                </div>
              </div>
            `).join('');
          }
        }
      }

      // Step 1: Render instantly from LocalStorage cache
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try { applyDataToDOM(JSON.parse(raw)); } catch (e) {}
      }

      // Step 2: Real-time Live Listener from Firebase Cloud
      const firebaseConfig = {
        apiKey: "AIzaSyBzyzpRhJav5wuz_3YM7Aqu4kRJOlQx9iM",
        authDomain: "greenvoiceforindia.firebaseapp.com",
        databaseURL: "https://greenvoiceforindia-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "greenvoiceforindia",
        storageBucket: "greenvoiceforindia.firebasestorage.app",
        messagingSenderId: "247085809003",
        appId: "1:247085809003:web:085a120667b581e1a0a02e",
        measurementId: "G-9S580Z7YER"
      };

      if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length) {
          firebase.initializeApp(firebaseConfig);
        }
        const db = firebase.database();
        db.ref('gvi_website_data').on('value', (snapshot) => {
          const cloudData = snapshot.val();
          if (cloudData) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
            applyDataToDOM(cloudData);
          }
        });
      }
    })();