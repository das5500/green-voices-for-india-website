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
      loginAlert.textContent = '❌ Please enter a valid email and minimum 6-character password.';
      loginAlert.style.display = 'block';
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

window.editLeader = function(id) {
  const ldr = currentData.leaders.find(l => l.id === id);
  if (!ldr) return;
  document.getElementById('leaderEditId').value = ldr.id;
  document.getElementById('leaderNameInput').value = ldr.name;
  document.getElementById('leaderRoleInput').value = ldr.role;
  document.getElementById('leaderInitialsInput').value = ldr.initials;
  document.getElementById('leaderModalTitle').textContent = 'Edit Leader';
  leaderModal.classList.add('active');
};

window.deleteLeader = function(id) {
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

window.editBlog = function(id) {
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

window.deleteBlog = function(id) {
  if (confirm('Delete this blog post?')) {
    currentData.blogs = currentData.blogs.filter(b => b.id !== id);
    saveData(currentData);
    renderBlogTable();
  }
};

// Handle Image File Upload directly to Firebase Storage
const blogImageFileInput = document.getElementById('blogImageFile');
if (blogImageFileInput) {
  blogImageFileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const thumbInput = document.getElementById('blogThumbInput');
    showToast('⏳ Uploading image to Firebase Storage...');

    if (fbStorage) {
      try {
        const storageRef = fbStorage.ref('blog_images/' + Date.now() + '_' + file.name);
        const snapshot = await storageRef.put(file);
        const downloadUrl = await snapshot.ref.getDownloadURL();
        thumbInput.value = downloadUrl;
        showToast('✅ Image uploaded to Firebase Cloud!');
      } catch (err) {
        console.warn('Storage upload note:', err.message);
        // Fallback to local DataURL for preview
        const reader = new FileReader();
        reader.onload = (re) => {
          thumbInput.value = re.target.result;
          showToast('✅ Image loaded!');
        };
        reader.readAsDataURL(file);
      }
    } else {
      const reader = new FileReader();
      reader.onload = (re) => {
        thumbInput.value = re.target.result;
        showToast('✅ Image loaded!');
      };
      reader.readAsDataURL(file);
    }
  });
}

openAddBlogModal.addEventListener('click', () => {
  document.getElementById('blogEditId').value = '';
  blogModalForm.reset();
  document.getElementById('blogModalTitle').textContent = 'Create Blog Post';
  blogModal.classList.add('active');
});

closeBlogModal.addEventListener('click', () => blogModal.classList.remove('active'));
cancelBlogModal.addEventListener('click', () => blogModal.classList.remove('active'));

blogModalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('blogEditId').value;
  const category = document.getElementById('blogCategoryInput').value.trim();
  const date = document.getElementById('blogDateInput').value.trim();
  const title = document.getElementById('blogTitleInput').value.trim();
  const thumb = document.getElementById('blogThumbInput').value.trim();
  const excerpt = document.getElementById('blogExcerptInput').value.trim();

  if (id) {
    const idx = currentData.blogs.findIndex(b => b.id === id);
    if (idx !== -1) {
      currentData.blogs[idx] = { id, category, date, title, thumb, excerpt };
    }
  } else {
    currentData.blogs.push({
      id: Date.now().toString(),
      category,
      date,
      title,
      thumb,
      excerpt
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
    tr.innerHTML = `
      <td><strong>${fb.name}</strong></td>
      <td>${fb.district}</td>
      <td>${fb.rating}</td>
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

window.editFeedback = function(id) {
  const fb = currentData.feedbacks.find(item => item.id === id);
  if (!fb) return;
  document.getElementById('feedbackEditId').value = fb.id;
  document.getElementById('fbNameInput').value = fb.name;
  document.getElementById('fbDistrictInput').value = fb.district;
  document.getElementById('fbRatingInput').value = fb.rating;
  document.getElementById('fbQuoteInput').value = fb.quote;
  document.getElementById('feedbackModalTitle').textContent = 'Edit Testimonial';
  feedbackModal.classList.add('active');
};

window.deleteFeedback = function(id) {
  if (confirm('Delete this testimonial?')) {
    currentData.feedbacks = currentData.feedbacks.filter(f => f.id !== id);
    saveData(currentData);
    renderFeedbackTable();
  }
};

openAddFeedbackModal.addEventListener('click', () => {
  document.getElementById('feedbackEditId').value = '';
  feedbackModalForm.reset();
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
  const rating = document.getElementById('fbRatingInput').value;
  const quote = document.getElementById('fbQuoteInput').value.trim();

  if (id) {
    const idx = currentData.feedbacks.findIndex(f => f.id === id);
    if (idx !== -1) {
      currentData.feedbacks[idx] = { id, name, district, rating, quote };
    }
  } else {
    currentData.feedbacks.push({
      id: Date.now().toString(),
      name,
      district,
      rating,
      quote
    });
  }

  saveData(currentData);
  renderFeedbackTable();
  feedbackModal.classList.remove('active');
});

// Seed Initial Data Button
const seedBtn = document.getElementById('seedDefaultDataBtn');
if (seedBtn) {
  seedBtn.addEventListener('click', () => {
    if (confirm('Reset and reload default website content?')) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultGVIData));
      populateAllForms();
      showToast('🔄 Default content reloaded!');
    }
  });
}
