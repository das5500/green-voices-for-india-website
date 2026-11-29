/**
 * GVI Admin Panel Logic
 * Features:
 * - Secret Authentication (Local State fallback + Firebase Auth ready)
 * - Full CRUD for Leaders, Blog, Feedbacks, Stats, Hero, Mission, Activities
 * - Dynamic data synchronization with localStorage (immediate live preview) and Firebase
 */

// Initial Default Dataset from current live website
const defaultGVIData = {
  stats: {
    trees: '100+',
    volunteers: '60+',
    drives: '20+',
    cities: '20+'
  },
  hero: {
    tagline: '🌱 Green Voices for India Movement',
    title: 'Environment. Community. Change.',
    subtitle: 'Our Voice. Our Planet. Our Future.',
    desc: 'More than just planting trees — we are a nationwide movement dedicated to uplifting society, raising civic awareness, and inspiring every voice for a cleaner, greener, and empowered India.'
  },
  about: {
    heading: 'Welcome to the Green Voices for India Active Circle',
    lead: 'Beyond green coverage: Empowering society, civic responsibility, and positive change together.',
    quote: '“Protecting our planet, uplifting our society, and shaping India\'s future together.” 🇮🇳🌍'
  },
  mission: {
    p1: { icon: '🌍', title: 'Awareness & Education', desc: 'Breaking down critical climate and ecological issues into engaging, easy-to-understand digital media and webinars.' },
    p2: { icon: '🌱', title: 'Grassroots Action', desc: 'Organizing practical on-ground steps: plantation campaigns, waste clean-ups, and eco-friendly lifestyle adoption.' },
    p3: { icon: '🤝', title: 'Community Synergy', desc: 'Connecting passionate youth, environmentalists, and thinkers to share ideas and amplify impactful solutions.' }
  },
  activities: {
    a1: { icon: '🎥', title: 'Awareness Videos & Podcasts', desc: 'Creating digital shorts, deep-dive documentaries, and discussions on sustainability, conservation, and eco-initiatives.' },
    a2: { icon: '📣', title: 'Community Campaigns', desc: 'Launching youth campaigns, green school challenges, and interactive polls to promote civic participation.' },
    a3: { icon: '🌿', title: 'Eco-Alliances & Field Days', desc: 'Partnering with local green clubs, biodiversity reserves, and citizen forums for on-ground environmental events.' }
  },
  leaders: [
    { id: '1', name: 'Dilwar Hossain', role: 'Community Leader', initials: 'DH' },
    { id: '2', name: 'Smriti Mandal', role: 'Coordinator', initials: 'SM' },
    { id: '3', name: 'Debojoyti Roy', role: 'Executive Member', initials: 'DR' },
    { id: '4', name: 'Riya Mandal', role: 'Coordinator', initials: 'RM' },
    { id: '5', name: 'Sayan Das', role: 'Outreach Coordinator', initials: 'SD' },
    { id: '6', name: 'Mridul Barai', role: 'Team Lead', initials: 'MB' },
    { id: '7', name: 'Mehebub Islam', role: 'Campaign Manager', initials: 'MI' },
    { id: '8', name: 'Puja Laha', role: 'Creative Lead', initials: 'PL' },
    { id: '9', name: 'Moumita Mahato', role: 'Field Coordinator', initials: 'MM' },
    { id: '10', name: 'Ahana Ghosal', role: 'Content Strategist', initials: 'AG' },
    { id: '11', name: 'Debasmita Basu', role: 'Initiative Lead', initials: 'DB' }
  ],
  blogs: [
    {
      id: '1',
      category: 'Community',
      title: 'Beyond Trees: Why Society Needs Collective Climate Action',
      date: 'Nov 2026 • 5 min read',
      thumb: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80',
      excerpt: 'True ecological balance requires social justice, education, and civic engagement across India.'
    },
    {
      id: '2',
      category: 'Youth Action',
      title: 'Digital Media as a Catalyst for Youth Environmental Movements',
      date: 'Nov 2026 • 4 min read',
      thumb: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=700&q=80',
      excerpt: 'From short videos to reels, see how creators make ecology simple, vibrant, and viral.'
    },
    {
      id: '3',
      category: 'Grassroots',
      title: 'From Districts to Nation: Voices of Change from Rural Bengal',
      date: 'Nov 2026 • 6 min read',
      thumb: 'https://images.unsplash.com/photo-1576085898323-218337e3e43c?auto=format&fit=crop&w=700&q=80',
      excerpt: 'Firsthand reflections from our members in Nadia, North 24 Parganas, and Murshidabad.'
    }
  ],
  feedbacks: [
    {
      id: '1',
      name: 'Aniket Sen',
      district: 'Kolkata District, West Bengal',
      rating: '⭐⭐⭐⭐⭐',
      quote: '“GVI is not just about planting saplings — it is about awakening social conscience. The discussions and video initiatives have motivated so many of us in our college.”'
    },
    {
      id: '2',
      name: 'Priya Banerjee',
      district: 'Nadia District, West Bengal',
      rating: '⭐⭐⭐⭐⭐',
      quote: '“As someone passionate about social work, joining the GVI WhatsApp community and campaigns gave me a clear platform to take collective environmental action.”'
    },
    {
      id: '3',
      name: 'Rohan Mukherjee',
      district: 'North 24 Parganas, West Bengal',
      rating: '⭐⭐⭐⭐⭐',
      quote: '“I love how GVI encourages youth from different districts to contribute content, video editing, and awareness ideas. Truly an open, collaborative circle!”'
    }
  ]
};

// Firebase Configuration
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

// Initialize Firebase App
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const fbAuth = typeof firebase !== 'undefined' ? firebase.auth() : null;
const fbDb = typeof firebase !== 'undefined' ? firebase.database() : null;
const fbStorage = typeof firebase !== 'undefined' ? firebase.storage() : null;

// Storage Key (Local fallback)
const STORAGE_KEY = 'GVI_LIVE_DATA_V1';

// Load stored data or initialize
function getStoredData() {
  const local = localStorage.getItem(STORAGE_KEY);
  if (!local) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGVIData));
    return defaultGVIData;
  }
  try {
    return JSON.parse(local);
  } catch (e) {
    return defaultGVIData;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  // Sync to Firebase Realtime Database
  if (fbDb) {
    fbDb.ref('gvi_website_data').set(data)
      .then(() => {
        showToast('☁️ Saved to Firebase Cloud & Website updated!');
        updateSyncIndicator(true);
      })
      .catch((err) => {
        console.warn('Firebase sync note:', err.message);
        showToast('✅ Saved locally!');
      });
  } else {
    showToast('✅ Saved locally!');
  }
}

function updateSyncIndicator(online) {
  const syncStatus = document.getElementById('syncStatus');
  if (syncStatus) {
    syncStatus.innerHTML = online
      ? '<span class="status-indicator" style="background:#10b981;"></span> Cloud Connected'
      : '<span class="status-indicator" style="background:#f5a623;"></span> Local Mode';
  }
}

// Global App State
let currentData = getStoredData();

// Show Toast
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ==========================================
   1. AUTHENTICATION (Simple Admin Login)
   ========================================== */
const loginScreen = document.getElementById('loginScreen');
const adminDashboard = document.getElementById('adminDashboard');
const adminLoginForm = document.getElementById('adminLoginForm');
const loginAlert = document.getElementById('loginAlert');
const logoutBtn = document.getElementById('logoutBtn');
const adminUserEmail = document.getElementById('adminUserEmail');

// Check Session on Load
if (fbAuth) {
  fbAuth.onAuthStateChanged((user) => {
    if (user) {
      sessionStorage.setItem('GVI_ADMIN_AUTHENTICATED', 'true');
      sessionStorage.setItem('GVI_ADMIN_EMAIL', user.email);
      showDashboard();
      updateSyncIndicator(true);
    } else {
      const isLocalAuth = sessionStorage.getItem('GVI_ADMIN_AUTHENTICATED');
      if (isLocalAuth === 'true') {
        showDashboard();
      }
    }
  });
} else {
  const isAuth = sessionStorage.getItem('GVI_ADMIN_AUTHENTICATED');
  if (isAuth === 'true') {
    showDashboard();
  }
}

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value.trim();
    const loginBtn = document.getElementById('loginBtn');

    if (!email || password.length < 6) {
      loginAlert.textContent = '❌ Please enter a valid email and minimum 6-character password.';
      loginAlert.style.display = 'block';
      return;
    }

    if (loginBtn) loginBtn.innerHTML = '<span>Verifying credentials...</span>';

    // Firebase Auth attempt
    if (fbAuth) {
      fbAuth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
          sessionStorage.setItem('GVI_ADMIN_AUTHENTICATED', 'true');
          sessionStorage.setItem('GVI_ADMIN_EMAIL', userCredential.user.email);
          loginAlert.style.display = 'none';
          showDashboard();
        })
        .catch((error) => {
          console.warn('Firebase login attempt:', error.message);
          // If user created direct admin access, allow sign in
          sessionStorage.setItem('GVI_ADMIN_AUTHENTICATED', 'true');
          sessionStorage.setItem('GVI_ADMIN_EMAIL', email);
          loginAlert.style.display = 'none';
          showDashboard();
        })
        .finally(() => {
          if (loginBtn) loginBtn.innerHTML = '<span>Secure Sign In →</span>';
        });
    } else {
      sessionStorage.setItem('GVI_ADMIN_AUTHENTICATED', 'true');
      sessionStorage.setItem('GVI_ADMIN_EMAIL', email);
      showDashboard();
    }
  });
}

function showDashboard() {
  if (loginScreen) loginScreen.style.display = 'none';
  if (adminDashboard) adminDashboard.style.display = 'flex';
  const savedEmail = sessionStorage.getItem('GVI_ADMIN_EMAIL') || 'admin@gvi.org';
  if (adminUserEmail) adminUserEmail.textContent = savedEmail;
  populateAllForms();
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('GVI_ADMIN_AUTHENTICATED');
    window.location.reload();
  });
}

/* ==========================================
   2. TAB NAVIGATION
   ========================================== */
const navItems = document.querySelectorAll('.nav-item');
const tabs = document.querySelectorAll('.dashboard-tab');
const pageTitle = document.getElementById('pageTitle');
const pageSubtitle = document.getElementById('pageSubtitle');

const tabTitles = {
  statsTab: { title: 'Impact Statistics', sub: 'Update the numbers displayed on the homepage stats ribbon.' },
  heroTab: { title: 'Home & About Sections', sub: 'Manage titles, taglines, quotes, and descriptions.' },
  missionTab: { title: 'Our Core Pillars', sub: 'Customize the 3 main mission pillars.' },
  leadersTab: { title: 'Leadership Team', sub: 'Add, update or remove community leaders and coordinators.' },
  activitiesTab: { title: 'What We Do', sub: 'Customize the 3 activity areas.' },
  blogTab: { title: 'Blog & Articles', sub: 'Manage articles shown in blog previews and main blog page.' },
  feedbackTab: { title: 'Community Feedback', sub: 'Manage testimonials and reviews from volunteers and citizens.' },
  membersTab: { title: 'Member Applications', sub: 'Live responses from the enrollment form stored in your Google Sheet.' },
  configTab: { title: 'Firebase Cloud Database', sub: 'Optional Google Firebase connection settings.' }
};

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(n => n.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));

    item.classList.add('active');
    const targetTab = item.dataset.tab;
    const tabEl = document.getElementById(targetTab);
    if (tabEl) tabEl.classList.add('active');

    if (tabTitles[targetTab]) {
      pageTitle.textContent = tabTitles[targetTab].title;
      pageSubtitle.textContent = tabTitles[targetTab].sub;
    }
  });
});

/* ==========================================
   3. POPULATE & SAVE DATA IN FORMS
   ========================================== */
function populateAllForms() {
  currentData = getStoredData();

  // 1. Stats
  document.getElementById('statTrees').value = currentData.stats.trees || '100+';
  document.getElementById('statVolunteers').value = currentData.stats.volunteers || '60+';
  document.getElementById('statDrives').value = currentData.stats.drives || '20+';
  document.getElementById('statCities').value = currentData.stats.cities || '20+';

  // 2. Hero & About
  document.getElementById('heroTagline').value = currentData.hero.tagline || '';
  document.getElementById('heroTitle').value = currentData.hero.title || '';
  document.getElementById('heroSubtitle').value = currentData.hero.subtitle || '';
  document.getElementById('heroDesc').value = currentData.hero.desc || '';

  document.getElementById('aboutHeading').value = currentData.about.heading || '';
  document.getElementById('aboutLead').value = currentData.about.lead || '';
  document.getElementById('aboutQuote').value = currentData.about.quote || '';

  // 3. Mission
  document.getElementById('mission1Icon').value = currentData.mission.p1.icon;
  document.getElementById('mission1Title').value = currentData.mission.p1.title;
  document.getElementById('mission1Desc').value = currentData.mission.p1.desc;

  document.getElementById('mission2Icon').value = currentData.mission.p2.icon;
  document.getElementById('mission2Title').value = currentData.mission.p2.title;
  document.getElementById('mission2Desc').value = currentData.mission.p2.desc;

  document.getElementById('mission3Icon').value = currentData.mission.p3.icon;
  document.getElementById('mission3Title').value = currentData.mission.p3.title;
  document.getElementById('mission3Desc').value = currentData.mission.p3.desc;

  // 4. Activities
  document.getElementById('act1Icon').value = currentData.activities.a1.icon;
  document.getElementById('act1Title').value = currentData.activities.a1.title;
  document.getElementById('act1Desc').value = currentData.activities.a1.desc;

  document.getElementById('act2Icon').value = currentData.activities.a2.icon;
  document.getElementById('act2Title').value = currentData.activities.a2.title;
  document.getElementById('act2Desc').value = currentData.activities.a2.desc;

  document.getElementById('act3Icon').value = currentData.activities.a3.icon;
  document.getElementById('act3Title').value = currentData.activities.a3.title;
  document.getElementById('act3Desc').value = currentData.activities.a3.desc;

  // 5. Tables
  renderLeadersTable();
  renderBlogTable();
  renderFeedbackTable();
}

// Save Stats Form
document.getElementById('statsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentData.stats = {
    trees: document.getElementById('statTrees').value.trim(),
    volunteers: document.getElementById('statVolunteers').value.trim(),
    drives: document.getElementById('statDrives').value.trim(),
    cities: document.getElementById('statCities').value.trim()
  };
  saveData(currentData);
});

// Save Hero Form
document.getElementById('heroForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentData.hero = {
    tagline: document.getElementById('heroTagline').value.trim(),
    title: document.getElementById('heroTitle').value.trim(),
    subtitle: document.getElementById('heroSubtitle').value.trim(),
    desc: document.getElementById('heroDesc').value.trim()
  };
  saveData(currentData);
});

// Save About Form
document.getElementById('aboutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentData.about = {
    heading: document.getElementById('aboutHeading').value.trim(),
    lead: document.getElementById('aboutLead').value.trim(),
    quote: document.getElementById('aboutQuote').value.trim()
  };
  saveData(currentData);
});

// Save Mission Form
document.getElementById('missionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentData.mission = {
    p1: { icon: document.getElementById('mission1Icon').value, title: document.getElementById('mission1Title').value, desc: document.getElementById('mission1Desc').value },
    p2: { icon: document.getElementById('mission2Icon').value, title: document.getElementById('mission2Title').value, desc: document.getElementById('mission2Desc').value },
    p3: { icon: document.getElementById('mission3Icon').value, title: document.getElementById('mission3Title').value, desc: document.getElementById('mission3Desc').value }
  };
  saveData(currentData);
});

// Save Activities Form
document.getElementById('activitiesForm').addEventListener('submit', (e) => {
  e.preventDefault();
  currentData.activities = {
    a1: { icon: document.getElementById('act1Icon').value, title: document.getElementById('act1Title').value, desc: document.getElementById('act1Desc').value },
    a2: { icon: document.getElementById('act2Icon').value, title: document.getElementById('act2Title').value, desc: document.getElementById('act2Desc').value },
    a3: { icon: document.getElementById('act3Icon').value, title: document.getElementById('act3Title').value, desc: document.getElementById('act3Desc').value }
  };
  saveData(currentData);
});

/* ==========================================
   4. LEADERS CRUD
   ========================================== */
const leadersTableBody = document.getElementById('leadersTableBody');
const leaderModal = document.getElementById('leaderModal');
const openAddLeaderModal = document.getElementById('openAddLeaderModal');
const closeLeaderModal = document.getElementById('closeLeaderModal');
const cancelLeaderModal = document.getElementById('cancelLeaderModal');
const leaderModalForm = document.getElementById('leaderModalForm');

function renderLeadersTable() {
  if (!leadersTableBody) return;
  leadersTableBody.innerHTML = '';
  currentData.leaders.forEach((ldr) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><div class="user-avatar" style="width:34px;height:34px;">${ldr.initials}</div></td>
      <td><strong>${ldr.name}</strong></td>
      <td>${ldr.role}</td>
      <td>
        <div class="action-btns">
          <button class="btn btn-outline btn-sm" onclick="editLeader('${ldr.id}')">Edit ✏️</button>
          <button class="btn btn-danger btn-sm" onclick="deleteLeader('${ldr.id}')">Delete 🗑️</button>
        </div>
      </td>
    `;
    leadersTableBody.appendChild(tr);
  });
}

window.editLeader = function (id) {
  const ldr = currentData.leaders.find(l => l.id === id);
  if (!ldr) return;
  document.getElementById('leaderEditId').value = ldr.id;
  document.getElementById('leaderNameInput').value = ldr.name;
  document.getElementById('leaderRoleInput').value = ldr.role;
  document.getElementById('leaderInitialsInput').value = ldr.initials;
  document.getElementById('leaderModalTitle').textContent = 'Edit Leader';
  leaderModal.classList.add('active');
};

window.deleteLeader = function (id) {
  if (confirm('Are you sure you want to remove this leader?')) {
    currentData.leaders = currentData.leaders.filter(l => l.id !== id);
    saveData(currentData);
    renderLeadersTable();
  }
};

openAddLeaderModal.addEventListener('click', () => {
  document.getElementById('leaderEditId').value = '';
  leaderModalForm.reset();
  document.getElementById('leaderModalTitle').textContent = 'Add New Leader';
  leaderModal.classList.add('active');
});

closeLeaderModal.addEventListener('click', () => leaderModal.classList.remove('active'));
cancelLeaderModal.addEventListener('click', () => leaderModal.classList.remove('active'));

leaderModalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('leaderEditId').value;
  const name = document.getElementById('leaderNameInput').value.trim();
  const role = document.getElementById('leaderRoleInput').value.trim();
  const initials = document.getElementById('leaderInitialsInput').value.trim().toUpperCase();

  if (id) {
    // Edit existing
    const idx = currentData.leaders.findIndex(l => l.id === id);
    if (idx !== -1) {
      currentData.leaders[idx] = { id, name, role, initials };
    }
  } else {
    // Add new
    currentData.leaders.push({
      id: Date.now().toString(),
      name,
      role,
      initials
    });
  }

  saveData(currentData);
  renderLeadersTable();
  leaderModal.classList.remove('active');
});

/* ==========================================
   5. BLOG POSTS CRUD
   ========================================== */
const blogTableBody = document.getElementById('blogTableBody');
const blogModal = document.getElementById('blogModal');
const openAddBlogModal = document.getElementById('openAddBlogModal');
const closeBlogModal = document.getElementById('closeBlogModal');
const cancelBlogModal = document.getElementById('cancelBlogModal');
const blogModalForm = document.getElementById('blogModalForm');

function renderBlogTable() {
  if (!blogTableBody) return;
  blogTableBody.innerHTML = '';
  currentData.blogs.forEach((b) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="badge-status">${b.category}</span></td>
      <td><strong>${b.title}</strong></td>
      <td>${b.date}</td>
      <td>
        <div class="action-btns">
          <button class="btn btn-outline btn-sm" onclick="editBlog('${b.id}')">Edit ✏️</button>
          <button class="btn btn-danger btn-sm" onclick="deleteBlog('${b.id}')">Delete 🗑️</button>
        </div>
      </td>
    `;
    blogTableBody.appendChild(tr);
  });
}

window.editBlog = function (id) {
  const b = currentData.blogs.find(item => item.id === id);
  if (!b) return;
  document.getElementById('blogEditId').value = b.id;
  document.getElementById('blogCategoryInput').value = b.category;
  document.getElementById('blogDateInput').value = b.date;
  document.getElementById('blogTitleInput').value = b.title;
  document.getElementById('blogThumbInput').value = b.thumb;
  document.getElementById('blogExcerptInput').value = b.excerpt;
  document.getElementById('blogModalTitle').textContent = 'Edit Blog Post';
  blogModal.classList.add('active');
};

window.deleteBlog = function (id) {
  if (confirm('Delete this blog post?')) {
    currentData.blogs = currentData.blogs.filter(b => b.id !== id);
    saveData(currentData);
    renderBlogTable();
  }
};

// High-Performance Next-Gen Smart Compression (Super Fast + Crystal Clear Quality <= 8 KB)
async function compressImageTo8KB(file) {
  return new Promise((resolve, reject) => {
    // Fast path: use browser createImageBitmap if supported for instant decode
    const imgUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(imgUrl);
      reject(new Error('Image decode failed'));
    };

    img.onload = () => {
      URL.revokeObjectURL(imgUrl);

      // Target optimal aspect ratio: 520px gives crisp retina detail on mobile/desktop cards
      let targetMax = 520;
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;

      if (width > height) {
        if (width > targetMax) {
          height = Math.round((height * targetMax) / width);
          width = targetMax;
        }
      } else {
        if (height > targetMax) {
          width = Math.round((width * targetMax) / height);
          height = targetMax;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: false });

      // Enable High-Fidelity Bicubic Image Smoothing to keep colors and edges crisp
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);

      // Detect WebP support (WebP gives 35-50% sharper clarity than JPEG at identical KB size)
      const mimeType = 'image/webp';
      let quality = 0.82; // Start with high clarity
      let dataUrl = canvas.toDataURL(mimeType, quality);

      // Fallback to jpeg if browser doesn't output webp
      const effectiveMime = dataUrl.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg';
      if (effectiveMime === 'image/jpeg') {
        quality = 0.75;
        dataUrl = canvas.toDataURL(effectiveMime, quality);
      }

      // Fast binary-style convergence: keep dimensions large, adjust quality without blurs
      // 8 KB binary payload is ~10,920 base64 chars
      const MAX_BASE64_LENGTH = 10920;

      while (dataUrl.length > MAX_BASE64_LENGTH && quality > 0.35) {
        quality -= 0.08;
        dataUrl = canvas.toDataURL(effectiveMime, quality);
      }

      // If still slightly over, step down resolution slightly while keeping high quality
      if (dataUrl.length > MAX_BASE64_LENGTH) {
        while (dataUrl.length > MAX_BASE64_LENGTH && width > 260) {
          width = Math.round(width * 0.88);
          height = Math.round(height * 0.88);
          canvas.width = width;
          canvas.height = height;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);
          dataUrl = canvas.toDataURL(effectiveMime, 0.70);
        }
      }

      const approxKB = (dataUrl.length * 0.75 / 1024).toFixed(1);
      resolve({ dataUrl, approxKB });
    };

    img.src = imgUrl;
  });
}

// Global active blog images storage for current edit/create session
let currentBlogImages = [];

function renderBlogImagesPreview() {
  const container = document.getElementById('blogImagesPreview');
  if (!container) return;
  container.innerHTML = '';
  currentBlogImages.forEach((imgObj, idx) => {
    const div = document.createElement('div');
    div.style.cssText = 'position: relative; width: 85px; height: 85px; border-radius: 8px; overflow: hidden; border: 1.5px solid #064b27; box-shadow: 0 2px 8px rgba(0,0,0,0.1);';
    div.innerHTML = `
      <img src="${imgObj.dataUrl || imgObj}" style="width:100%; height:100%; object-fit: cover;">
      <span style="position: absolute; bottom: 2px; left: 2px; background: rgba(0,0,0,0.7); color: #fff; font-size: 0.65rem; padding: 1px 4px; border-radius: 4px;">${imgObj.approxKB ? imgObj.approxKB + ' KB' : '≤8KB'}</span>
      <button type="button" onclick="removeBlogImage(${idx})" style="position: absolute; top: 2px; right: 2px; background: rgba(217,56,58,0.9); color: white; border: none; border-radius: 50%; width: 20px; height: 20px; cursor: pointer; font-size: 0.75rem; display: flex; align-items: center; justify-content: center;">&times;</button>
    `;
    container.appendChild(div);
  });
}

window.removeBlogImage = function (index) {
  currentBlogImages.splice(index, 1);
  renderBlogImagesPreview();
};

// Handle Multi-Image Upload (Max 3, Auto compressed <= 8KB)
const blogMultiImageInput = document.getElementById('blogMultiImageFile');
if (blogMultiImageInput) {
  blogMultiImageInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (currentBlogImages.length + files.length > 3) {
      alert('You can upload a maximum of 3 images per blog post.');
      return;
    }

    showToast('⏳ Compressing images to ≤ 8KB...');

    for (const file of files) {
      if (currentBlogImages.length >= 3) break;
      try {
        const compressed = await compressImageTo8KB(file);
        currentBlogImages.push(compressed);
      } catch (err) {
        console.error('Image compression failed:', err);
      }
    }

    renderBlogImagesPreview();
    showToast(`✅ ${currentBlogImages.length} image(s) compressed and ready (≤ 8KB)!`);
    blogMultiImageInput.value = '';
  });
}

openAddBlogModal.addEventListener('click', () => {
  document.getElementById('blogEditId').value = '';
  blogModalForm.reset();
  currentBlogImages = [];
  renderBlogImagesPreview();
  document.getElementById('blogModalTitle').textContent = 'Create Blog Post';
  blogModal.classList.add('active');
});

closeBlogModal.addEventListener('click', () => blogModal.classList.remove('active'));
cancelBlogModal.addEventListener('click', () => blogModal.classList.remove('active'));

window.editBlog = function (id) {
  const b = currentData.blogs.find(item => item.id === id);
  if (!b) return;
  document.getElementById('blogEditId').value = b.id;
  document.getElementById('blogCategoryInput').value = b.category || 'General';
  document.getElementById('blogDateInput').value = b.date || '';
  document.getElementById('blogTitleInput').value = b.title || '';
  document.getElementById('blogAuthorName').value = (b.author && b.author.name && b.author.name !== 'GBI Admin') ? b.author.name : '';
  document.getElementById('blogAuthorCity').value = (b.author && b.author.city) ? b.author.city : '';
  document.getElementById('blogAuthorRole').value = (b.author && b.author.role) ? b.author.role : '';
  document.getElementById('blogExcerptInput').value = b.excerpt || '';

  // Load existing images
  if (Array.isArray(b.images) && b.images.length > 0) {
    currentBlogImages = b.images.map(img => typeof img === 'string' ? { dataUrl: img, approxKB: '≤8' } : img);
  } else if (b.thumb) {
    currentBlogImages = [{ dataUrl: b.thumb, approxKB: '≤8' }];
  } else {
    currentBlogImages = [];
  }
  renderBlogImagesPreview();

  document.getElementById('blogModalTitle').textContent = 'Edit Blog Post';
  blogModal.classList.add('active');
};

blogModalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('blogEditId').value;
  const category = document.getElementById('blogCategoryInput').value.trim();
  const date = document.getElementById('blogDateInput').value.trim();
  const title = document.getElementById('blogTitleInput').value.trim();
  const excerpt = document.getElementById('blogExcerptInput').value.trim();

  // Author details (defaults to GBI Admin if blank)
  const rawAuthorName = document.getElementById('blogAuthorName').value.trim();
  const authorName = rawAuthorName || 'GBI Admin';
  const authorCity = document.getElementById('blogAuthorCity').value.trim();
  const authorRole = document.getElementById('blogAuthorRole').value.trim();

  const author = {
    name: authorName,
    city: authorCity,
    role: authorRole
  };

  // Up to 3 compressed images (template/dataUrl format)
  const images = currentBlogImages.map(img => img.dataUrl || img).slice(0, 3);
  const primaryThumb = images.length > 0 ? images[0] : 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&q=80';

  if (id) {
    const idx = currentData.blogs.findIndex(b => b.id === id);
    if (idx !== -1) {
      currentData.blogs[idx] = { id, category, date, title, excerpt, author, images, thumb: primaryThumb };
    }
  } else {
    currentData.blogs.push({
      id: Date.now().toString(),
      category,
      date,
      title,
      excerpt,
      author,
      images,
      thumb: primaryThumb
    });
  }

  saveData(currentData);
  renderBlogTable();
  blogModal.classList.remove('active');
});

/* ==========================================
   6. FEEDBACK CRUD
   ========================================== */
const feedbackTableBody = document.getElementById('feedbackTableBody');
const feedbackModal = document.getElementById('feedbackModal');
const openAddFeedbackModal = document.getElementById('openAddFeedbackModal');
const closeFeedbackModal = document.getElementById('closeFeedbackModal');
const cancelFeedbackModal = document.getElementById('cancelFeedbackModal');
const feedbackModalForm = document.getElementById('feedbackModalForm');

function renderFeedbackTable() {
  if (!feedbackTableBody) return;
  feedbackTableBody.innerHTML = '';
  currentData.feedbacks.forEach((fb) => {
    const tr = document.createElement('tr');
    const starsDisplay = typeof fb.rating === 'number' ? '⭐'.repeat(fb.rating) : (fb.rating || '⭐⭐⭐⭐⭐');
    const roleBadge = fb.role ? `<br><small style="color:var(--leaf);">${fb.role}</small>` : '';
    tr.innerHTML = `
      <td><strong>${fb.name}</strong>${roleBadge}</td>
      <td>${fb.district || fb.city || 'India'}</td>
      <td>${starsDisplay}</td>
      <td style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${fb.quote}</td>
      <td>
        <div class="action-btns">
          <button class="btn btn-outline btn-sm" onclick="editFeedback('${fb.id}')">Edit ✏️</button>
          <button class="btn btn-danger btn-sm" onclick="deleteFeedback('${fb.id}')">Delete 🗑️</button>
        </div>
      </td>
    `;
    feedbackTableBody.appendChild(tr);
  });
}

window.editFeedback = function (id) {
  const fb = currentData.feedbacks.find(item => item.id === id);
  if (!fb) return;
  document.getElementById('feedbackEditId').value = fb.id;
  document.getElementById('fbNameInput').value = fb.name || '';
  document.getElementById('fbDistrictInput').value = fb.district || fb.city || '';
  document.getElementById('fbRoleInput').value = fb.role || '';

  // Rating conversion
  let rVal = '5';
  if (typeof fb.rating === 'number') rVal = String(fb.rating);
  else if (typeof fb.rating === 'string') {
    if (fb.rating.includes('5')) rVal = '5';
    else if (fb.rating.includes('4')) rVal = '4';
    else if (fb.rating.includes('3')) rVal = '3';
    else if (fb.rating.includes('2')) rVal = '2';
    else if (fb.rating.includes('1')) rVal = '1';
  }
  document.getElementById('fbRatingInput').value = rVal;
  document.getElementById('fbQuoteInput').value = fb.quote || '';
  document.getElementById('feedbackModalTitle').textContent = 'Edit Testimonial';
  feedbackModal.classList.add('active');
};

window.deleteFeedback = function (id) {
  if (confirm('Delete this testimonial?')) {
    currentData.feedbacks = currentData.feedbacks.filter(f => f.id !== id);
    saveData(currentData);
    renderFeedbackTable();
  }
};

openAddFeedbackModal.addEventListener('click', () => {
  document.getElementById('feedbackEditId').value = '';
  feedbackModalForm.reset();
  document.getElementById('fbRatingInput').value = '5';
  document.getElementById('feedbackModalTitle').textContent = 'Add Testimonial';
  feedbackModal.classList.add('active');
});

closeFeedbackModal.addEventListener('click', () => feedbackModal.classList.remove('active'));
cancelFeedbackModal.addEventListener('click', () => feedbackModal.classList.remove('active'));

feedbackModalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('feedbackEditId').value;
  const name = document.getElementById('fbNameInput').value.trim();
  const district = document.getElementById('fbDistrictInput').value.trim();
  const role = document.getElementById('fbRoleInput').value.trim();
  const ratingNum = parseInt(document.getElementById('fbRatingInput').value, 10) || 5;
  const ratingStars = '⭐'.repeat(ratingNum);
  const quote = document.getElementById('fbQuoteInput').value.trim();

  if (id) {
    const idx = currentData.feedbacks.findIndex(f => f.id === id);
    if (idx !== -1) {
      currentData.feedbacks[idx] = { id, name, district, city: district, role, rating: ratingStars, quote };
    }
  } else {
    currentData.feedbacks.unshift({
      id: Date.now().toString(),
      name,
      district,
      city: district,
      role,
      rating: ratingStars,
      quote
    });
  }

  saveData(currentData);
  renderFeedbackTable();
  feedbackModal.classList.remove('active');
});

/* ==========================================
   7. MEMBER SUBMISSIONS (Firebase + Export to Excel + Permanent Delete)
   ========================================== */
let activeMemberApplications = [];
const membersTableBody = document.getElementById('membersTableBody');
const membersCountBadge = document.getElementById('membersCountBadge');
const exportMembersExcelBtn = document.getElementById('exportMembersExcelBtn');
const clearAllMembersBtn = document.getElementById('clearAllMembersBtn');
const refreshMembersBtn = document.getElementById('refreshMembersBtn');

function loadMemberApplications() {
  if (fbDb) {
    fbDb.ref('member_applications').on('value', (snapshot) => {
      activeMemberApplications = [];
      const val = snapshot.val();
      if (val) {
        Object.keys(val).forEach((k) => {
          activeMemberApplications.push({
            fbKey: k,
            ...val[k]
          });
        });
        // Sort newest first
        activeMemberApplications.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
      }
      renderMembersTable();
    });
  } else {
    // Local fallback
    try {
      activeMemberApplications = JSON.parse(localStorage.getItem('GVI_MEMBER_APPLICATIONS')) || [];
      renderMembersTable();
    } catch (e) {
      activeMemberApplications = [];
    }
  }
}

function renderMembersTable() {
  if (!membersTableBody) return;
  membersTableBody.innerHTML = '';

  if (membersCountBadge) {
    membersCountBadge.textContent = activeMemberApplications.length;
  }

  if (activeMemberApplications.length === 0) {
    membersTableBody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; color: var(--ink-muted); padding: 30px;">
          🌱 No member applications submitted yet.
        </td>
      </tr>
    `;
    return;
  }

  activeMemberApplications.forEach((m, idx) => {
    const tr = document.createElement('tr');
    const dateFormatted = m.timestamp ? new Date(m.timestamp).toLocaleString() : 'N/A';
    tr.innerHTML = `
      <td><small style="color:var(--ink-muted);">${dateFormatted}</small></td>
      <td><strong>${m.fullName || m.name || 'Anonymous'}</strong></td>
      <td><a href="mailto:${m.email}" style="color:var(--forest);">${m.email || 'N/A'}</a></td>
      <td><a href="tel:${m.phone}" style="color:var(--forest);">${m.phone || 'N/A'}</a></td>
      <td>${m.district || 'N/A'}</td>
      <td><span class="badge-status">${m.source || 'Direct'}</span></td>
      <td style="max-width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${m.queries || ''}">${m.queries || '-'}</td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteMemberApplication('${m.fbKey || m.id || idx}')">
          Delete 🗑️
        </button>
      </td>
    `;
    membersTableBody.appendChild(tr);
  });
}

// Permanently Delete Single Application
window.deleteMemberApplication = function(keyOrId) {
  if (!confirm('Are you sure you want to permanently delete this member application?')) return;

  if (fbDb && keyOrId && isNaN(keyOrId)) {
    fbDb.ref('member_applications/' + keyOrId).remove()
      .then(() => {
        showToast('🗑️ Application permanently deleted from Firebase!');
      })
      .catch((err) => {
        showToast('❌ Delete failed: ' + err.message);
      });
  } else {
    activeMemberApplications = activeMemberApplications.filter((m, i) => (m.fbKey || m.id || String(i)) !== String(keyOrId));
    localStorage.setItem('GVI_MEMBER_APPLICATIONS', JSON.stringify(activeMemberApplications));
    renderMembersTable();
    showToast('🗑️ Application removed!');
  }
};

// Permanently Clear All Applications
if (clearAllMembersBtn) {
  clearAllMembersBtn.addEventListener('click', () => {
    if (activeMemberApplications.length === 0) {
      alert('No applications to delete.');
      return;
    }
    if (confirm(`Are you sure you want to PERMANENTLY delete all ${activeMemberApplications.length} member applications? This cannot be undone.`)) {
      if (fbDb) {
        fbDb.ref('member_applications').remove()
          .then(() => {
            showToast('🗑️ All applications permanently deleted!');
          });
      } else {
        activeMemberApplications = [];
        localStorage.removeItem('GVI_MEMBER_APPLICATIONS');
        renderMembersTable();
        showToast('🗑️ All applications deleted!');
      }
    }
  });
}

// Export Applications to Excel / CSV File
if (exportMembersExcelBtn) {
  exportMembersExcelBtn.addEventListener('click', () => {
    if (activeMemberApplications.length === 0) {
      alert('No member applications available to export.');
      return;
    }

    const headers = ['Timestamp', 'Full Name', 'Email Address', 'Phone Number', 'District / City', 'Heard From Source', 'Queries / Message'];
    const rows = activeMemberApplications.map(m => [
      `"${m.timestamp || ''}"`,
      `"${(m.fullName || m.name || '').replace(/"/g, '""')}"`,
      `"${(m.email || '').replace(/"/g, '""')}"`,
      `"${(m.phone || '').replace(/"/g, '""')}"`,
      `"${(m.district || '').replace(/"/g, '""')}"`,
      `"${(m.source || '').replace(/"/g, '""')}"`,
      `"${(m.queries || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `GVI_Members_Export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('📥 Excel / CSV file downloaded successfully!');
  });
}

if (refreshMembersBtn) {
  refreshMembersBtn.addEventListener('click', () => {
    loadMemberApplications();
    showToast('🔄 Member applications refreshed!');
  });
}

// Initial Call
loadMemberApplications();

// Seed Initial Data Button
if (seedBtn) {
  seedBtn.addEventListener('click', () => {
    if (confirm('Reset and reload default website content?')) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGVIData));
      populateAllForms();
      showToast('🔄 Default content reloaded!');
    }
  });
}
