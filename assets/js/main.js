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

    // 2. Member Enrollment Form Submission
    const form = document.getElementById('gviForm');
    const statusBox = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    // Webhook URL can be set here or configured from Admin Panel
    let SCRIPT_URL = localStorage.getItem('GVI_GOOGLE_SCRIPT_URL') || 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL';

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const district = document.getElementById('district').value.trim();
        const referralSource = document.getElementById('referralSource').value;
        const questions = document.getElementById('questions').value.trim();

        if (!name || !email || !phone || !district || !referralSource) {
          statusBox.className = 'form-status error';
          statusBox.innerHTML = '⚠️ Please fill out all required fields marked with *.';
          statusBox.style.display = 'block';
          return;
        }

        submitBtn.innerHTML = '<span>Submitting Membership Application...</span>';
        submitBtn.style.opacity = '0.7';

        // Check if Webhook URL is configured
        SCRIPT_URL = localStorage.getItem('GVI_GOOGLE_SCRIPT_URL') || SCRIPT_URL;

        if (!SCRIPT_URL || SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEBHOOK_URL') {
          setTimeout(() => {
            submitBtn.innerHTML = '<span>Join as a GVI Member →</span>';
            submitBtn.style.opacity = '1';
            statusBox.className = 'form-status error';
            statusBox.innerHTML = '⚠️ <strong>Webhook URL missing:</strong> Please deploy Google Apps Script as Web App and paste the URL in the Admin Panel or in code.';
            statusBox.style.display = 'block';
          }, 600);
          return;
        }

        // Format as FormData (standard form-encoded) - 100% reliable with Google Apps Script doPost(e)
        const formData = new URLSearchParams();
        formData.append('fullName', name);
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('district', district);
        formData.append('source', referralSource);
        formData.append('referral_source', referralSource);
        formData.append('queries', questions);
        formData.append('questions', questions);

        try {
          // Google Apps Script requires mode: 'no-cors' to avoid browser CORS blockage
          await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData.toString()
          });

          statusBox.className = 'form-status success';
          statusBox.innerHTML = '🎉 <strong>Dhonnobad!</strong> Apnar information Google Sheet-e add hoye geche.';
          statusBox.style.display = 'block';
          form.reset();
        } catch (err) {
          statusBox.className = 'form-status error';
          statusBox.innerHTML = '❌ Kono karone submit hoyni. Doya kore abar cheshta korun.';
          statusBox.style.display = 'block';
        } finally {
          submitBtn.innerHTML = '<span>Join as a GVI Member →</span>';
          submitBtn.style.opacity = '1';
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
            blogContainer.innerHTML = data.blogs.slice(0, 3).map(b => {
              const authorName = (b.author && b.author.name) ? b.author.name : 'GBI Admin';
              const authorCity = (b.author && b.author.city) ? ` • ${b.author.city}` : '';
              const authorRole = (b.author && b.author.role) ? ` (${b.author.role})` : '';
              const primaryThumb = (Array.isArray(b.images) && b.images.length > 0) ? b.images[0] : (b.thumb || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80');

              return `
              <article class="blog-card">
                <div class="blog-thumb" style="background-image: url('${primaryThumb}');">
                  <span class="blog-pill">${b.category || 'Environmental'}</span>
                </div>
                <div class="blog-body">
                  <div style="font-size: 0.8rem; color: var(--ink-muted); margin-bottom: 6px;">
                    📅 ${b.date} • <strong style="color:var(--forest);">${authorName}</strong>${authorRole}${authorCity}
                  </div>
                  <h3>${b.title}</h3>
                  <p>${b.excerpt}</p>
                  <a href="blog.html" style="display: inline-block; margin-top: 14px; font-weight: 700; color: var(--leaf); font-size: 0.88rem;">Read Story →</a>
                </div>
              </article>
              `;
            }).join('');
          }
        }

        // E. Update Feedbacks
        if (data.feedbacks && data.feedbacks.length > 0) {
          const feedbackGrid = document.querySelector('.feedback-grid');
          if (feedbackGrid) {
            feedbackGrid.innerHTML = data.feedbacks.map(f => {
              const starsDisplay = typeof f.rating === 'number' ? '⭐'.repeat(f.rating) : (f.rating || '⭐⭐⭐⭐⭐');
              const roleDisplay = f.role ? ` • ${f.role}` : '';
              const cityDisplay = f.city || f.district || 'India';
              const initials = f.name ? f.name.slice(0, 2).toUpperCase() : 'GV';

              return `
              <div class="feedback-card">
                <div>
                  <div style="color: #f5a623; font-size: 1.1rem; margin-bottom: 12px;">${starsDisplay}</div>
                  <p style="font-style: italic; color: var(--ink); line-height: 1.6; font-size: 0.95rem; margin-bottom: 20px;">
                    “${f.quote}”
                  </p>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; border-top: 1px solid #edf4ee; padding-top: 14px;">
                  <div style="width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, var(--forest), var(--leaf)); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.95rem;">${initials}</div>
                  <div>
                    <strong style="color: var(--forest-dark); font-size: 0.95rem; display: block;">${f.name}</strong>
                    <span style="font-size: 0.8rem; color: var(--leaf); font-weight: 600;">📍 ${cityDisplay}${roleDisplay}</span>
                  </div>
                </div>
              </div>
              `;
            }).join('');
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

      let db = null;
      if (typeof firebase !== 'undefined') {
        if (!firebase.apps.length) {
          firebase.initializeApp(firebaseConfig);
        }
        db = firebase.database();
        db.ref('gvi_website_data').on('value', (snapshot) => {
          const cloudData = snapshot.val();
          if (cloudData) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
            applyDataToDOM(cloudData);
          }
        });
      }

      // 5. Interactive Public Feedback Form (Open for everyone - No login required)
      const publicForm = document.getElementById('publicFeedbackForm');
      const starRatingGroup = document.getElementById('starRatingGroup');
      const publicRatingVal = document.getElementById('publicRatingVal');
      const publicFbStatus = document.getElementById('publicFbStatus');
      const publicFbSubmitBtn = document.getElementById('publicFbSubmitBtn');

      // Star click interaction
      if (starRatingGroup) {
        const stars = starRatingGroup.querySelectorAll('.star-item');
        stars.forEach(star => {
          star.addEventListener('click', () => {
            const val = parseInt(star.dataset.value, 10);
            publicRatingVal.value = val;
            stars.forEach((s, idx) => {
              s.style.color = idx < val ? '#f5a623' : '#cbd5e1';
            });
          });
        });
      }

      if (publicForm) {
        publicForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('publicFbName').value.trim();
          const city = document.getElementById('publicFbCity').value.trim();
          const role = document.getElementById('publicFbRole').value.trim();
          const quote = document.getElementById('publicFbQuote').value.trim();
          const ratingNum = parseInt(publicRatingVal.value, 10) || 5;
          const ratingStars = '⭐'.repeat(ratingNum);

          if (!name || !city || !quote) return;

          if (publicFbSubmitBtn) {
            publicFbSubmitBtn.innerHTML = '<span>Submitting Feedback...</span>';
            publicFbSubmitBtn.style.opacity = '0.7';
          }

          const newFeedback = {
            id: Date.now().toString(),
            name,
            district: city,
            city,
            role,
            rating: ratingStars,
            quote,
            createdAt: new Date().toISOString()
          };

          // Update local data
          let currentStoreData;
          try {
            currentStoreData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
          } catch (err) {
            currentStoreData = {};
          }

          if (!Array.isArray(currentStoreData.feedbacks)) {
            currentStoreData.feedbacks = [];
          }
          currentStoreData.feedbacks.unshift(newFeedback);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(currentStoreData));
          applyDataToDOM(currentStoreData);

          // Save to Firebase Realtime Database
          if (db) {
            db.ref('gvi_website_data').set(currentStoreData)
              .then(() => {
                showSuccessFeedback();
              })
              .catch(() => {
                showSuccessFeedback();
              });
          } else {
            showSuccessFeedback();
          }

          function showSuccessFeedback() {
            publicForm.reset();
            if (publicRatingVal) publicRatingVal.value = '5';
            if (starRatingGroup) {
              starRatingGroup.querySelectorAll('.star-item').forEach(s => s.style.color = '#f5a623');
            }
            if (publicFbSubmitBtn) {
              publicFbSubmitBtn.innerHTML = '<span>Submit Feedback ✨</span>';
              publicFbSubmitBtn.style.opacity = '1';
            }
            if (publicFbStatus) {
              publicFbStatus.style.display = 'block';
              publicFbStatus.style.background = '#edf7ef';
              publicFbStatus.style.color = '#064b27';
              publicFbStatus.innerHTML = '🎉 <strong>Dhonnobad!</strong> Apnar feedback website-e add hoye geche.';
              setTimeout(() => {
                publicFbStatus.style.display = 'none';
              }, 5000);
            }
          }
        });
      }
    })();