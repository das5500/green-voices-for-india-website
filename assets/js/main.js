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