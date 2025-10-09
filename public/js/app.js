/**
 * Main application logic for the TechKnow E-Learning Platform.
 * Handles state management, rendering, event handling, and all UI interactions.
 */
document.addEventListener('DOMContentLoaded', () => {
  // --- Application State ---
  let courses = [];
  let currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
  let isNightMode = localStorage.getItem('theme') === 'night';

  // --- DOM Elements ---
  const app = document.getElementById('app');
  const header = document.querySelector('header');
  const body = document.body;

  // --- Theme Management ---
  function applyTheme() {
    if (isNightMode) {
      body.classList.add('night-mode');
    } else {
      body.classList.remove('night-mode');
    }
    // Also update button icon
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.textContent = isNightMode ? '☀️' : '🌙';
    }
  }

  // --- User Management ---
  /**
   * Logs a user in, updating state and sessionStorage.
   * @param {object} user - The user object to log in.
   */
  function login(user) {
    currentUser = user;
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    render();
  }
  function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    render();
  }

  // --- Progress Tracking (simulated, uses localStorage) ---
  /**
   * Retrieves user progress from localStorage.
   * @returns {object} The progress object.
   */
  function getProgress() {
    return JSON.parse(localStorage.getItem('progress') || '{}');
  }
  /**
   * Saves user progress to localStorage.
   * @param {object} progress - The progress object to save.
   */
  function setProgress(progress) {
    localStorage.setItem('progress', JSON.stringify(progress));
  }

  // --- Enrollment (simulated, uses localStorage) ---
  /**
   * Retrieves all user enrollments from localStorage.
   * @returns {object} The enrollments object.
   */
  function getEnrollments() {
    return JSON.parse(localStorage.getItem('enrollments') || '{}');
  }
  /**
   * Saves all user enrollments to localStorage.
   * @param {object} enrollments - The enrollments object to save.
   */
  function setEnrollments(enrollments) {
    localStorage.setItem('enrollments', JSON.stringify(enrollments));
  }
  /**
   * Checks if the current user is enrolled in a specific course.
   * @param {number} courseId - The ID of the course to check.
   * @returns {boolean} True if enrolled, false otherwise.
   */
  function isEnrolled(courseId) {
    if (!currentUser) return false;
    const enrollments = getEnrollments();
    return enrollments[currentUser.email] && enrollments[currentUser.email].includes(courseId);
  }

  // --- Rendering ---
  /**
   * Renders the header, conditionally showing navigation based on login status.
   * @param {object} [options] - Rendering options.
   * @param {boolean} [options.showAuthNav=true] - Whether to show Sign In/Sign Up links.
   */
  function renderHeader(options = {}) {
    const { showAuthNav = true } = options;
    if (currentUser) {
      header.innerHTML = `
          <a href="#" id="home-logo-btn" class="header-brand"><img src="images/logo.svg" alt="TechKnow Logo"></a>
          <div class="header-nav">
            <button id="theme-toggle-btn" class="theme-btn">🌙</button>
            <a href="#" id="my-courses-btn">My Courses</a>
            <span>Welcome, ${currentUser.name}!</span>
            <a href="#" id="logout-btn">Sign Out</a>
          </div>
      `;
    } else {
      header.innerHTML = `
          <a href="#" id="home-logo-btn" class="header-brand"><img src="images/logo.svg" alt="TechKnow Logo"></a>
          <div class="header-nav">
            <button id="theme-toggle-btn" class="theme-btn">🌙</button>
            ${showAuthNav ? `
              <a href="#" id="login-nav-btn">Sign In</a>
              <a href="#" id="signup-nav-btn">Sign Up</a>
            ` : ''}
          </div>
      `;
    }
    // We need to apply the theme after rendering the header to set the button icon correctly.
    applyTheme();
  }

  // Add a dedicated event listener to the header for the logo home button.
  // This is more efficient than a global body listener for this specific, persistent element.
  header.addEventListener('click', (e) => {
    if (e.target.closest('#home-logo-btn')) {
      e.preventDefault();
      goHome();
    }
  });

  /**
   * Renders a list of course cards.
   * @param {Array<object>} courseList - The list of courses to render.
   * @returns {string} The HTML string for the course list.
   */
  function renderCourses(courseList) {
    if (courseList.length === 0) {
      return `<p>No courses found matching your search.</p>`;
    }
    return `
      <div class="course-list">
        ${courseList.map(course => `
          <div class="course-card" onclick="showCourse(${course.id})">
            <img src="${course.imageUrl}" alt="${course.title}" class="course-image">
            <div class="course-card-content">
              <div class="course-title">${course.title}</div>
              <div class="course-desc">${course.description}</div>
              <div class="course-meta"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ${course.instructor}</div>
              <div class="course-meta"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${course.duration}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /**
   * Renders the homepage, including the hero section, search/filter controls, and course list.
   * @param {string} [searchTerm=''] - The current search term to filter by.
   * @param {string} [filterInstructor='all'] - The instructor to filter by.
   */
  async function renderHome(searchTerm = '', filterInstructor = 'all') {
    renderHeader({ showAuthNav: true }); // Ensure header is correct for homepage
    app.innerHTML = `<h2>Loading Courses...</h2>`;
    try {
      // Fetch courses only if we haven't already
      if (courses.length === 0) {
        courses = await fetchAllCourses();
      }

      // Filtering logic
      const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterInstructor === 'all' || course.instructor === filterInstructor;
        return matchesSearch && matchesFilter;
      });

      // Get unique instructors for the filter dropdown
      const instructors = ['all', ...new Set(courses.map(course => course.instructor))];

      app.innerHTML = `
        <div class="hero">
          <h1 class="hero-title">Welcome to TechKnow</h1>
          <p class="hero-subtitle">Your journey to mastering new tech skills starts here. Explore our courses and start learning today!</p>
        </div>
        <h2>Courses</h2>
        <div class="filter-controls">
          <div class="search-container">
            <input type="text" id="search-bar" class="search-bar" placeholder="Search for courses..." value="${searchTerm}">
            <button id="search-btn" class="btn search-icon-btn" aria-label="Search">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
          </div>
          <div class="filter-container">
            <label for="instructor-filter" class="filter-label"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Instructor:</label>
            <select id="instructor-filter" class="filter-select" aria-label="Filter by instructor">
              ${instructors.map(instructor => `
                <option value="${instructor}" ${filterInstructor === instructor ? 'selected' : ''}>
                  ${instructor === 'all' ? 'All Instructors' : instructor}
                </option>
              `).join('')}
            </select>
          </div>
        </div>
        <div id="course-list-container">${renderCourses(filteredCourses)}</div>
      `;
    } catch (error) {
      app.innerHTML = `<p style="color: red;">Error loading courses. Please make sure the server is running.</p>`;
      console.error(error);
    }
  }

  /**
   * Renders the "My Courses" page for the logged-in user, showing their enrolled courses and progress.
   */
  async function renderMyCourses() {
    if (!currentUser) {
      renderLoginForm("Please sign in to view your courses.");
      return;
    }

    renderHeader(); // Render header
    app.innerHTML = `<h2>Loading Your Courses...</h2>`;

    try {
      // Fetch all courses if not already fetched
      if (courses.length === 0) {
        courses = await fetchAllCourses();
      }

      const enrollments = getEnrollments();
      const userEnrollments = enrollments[currentUser.email] || [];
      const enrolledCourses = courses.filter(course => userEnrollments.includes(course.id));

      if (enrolledCourses.length === 0) {
        app.innerHTML = `
          <h2>My Courses</h2>
          <div class="my-courses-empty">
            <p>You haven't enrolled in any courses yet.</p>
            <button class="btn" onclick="goHome()">Explore Courses</button>
          </div>
        `;
        return;
      }

      const progress = getProgress();
      const courseCardsHtml = enrolledCourses.map(course => {
        const completedLessons = (progress[course.id] && progress[course.id].completedLessons) || [];
        const totalLessons = course.lessons.length;
        const percent = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
        return `
          <div class="course-card" onclick="showCourse(${course.id})">
            <img src="${course.imageUrl}" alt="${course.title}" class="course-image">
            <div class="course-card-content">
              <div class="course-title">${course.title}</div>
              <div class="course-meta"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> ${completedLessons.length} / ${totalLessons} Lessons (${percent}%)</div>
              <div class="progress-bar-bg course-card-progress">
                <div class="progress-bar-fill" style="width:${percent}%"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      app.innerHTML = `<h2>My Courses</h2><div class="course-list">${courseCardsHtml}</div>`;
    } catch (error) {
      app.innerHTML = `<p style="color: red;">Error loading your courses.</p>`;
      console.error(error);
    }
  }

  /**
   * Renders the detailed view for a single course.
   * @param {number} courseId - The ID of the course to render.
   */
  async function renderCourseDetail(courseId) {
    try {
      const course = await fetchCourseById(courseId);
      if (!course) return renderHome();

      const enrolled = isEnrolled(courseId);
      const progress = getProgress();
      const completedLessons = (progress[courseId] && progress[courseId].completedLessons) || [];

      const percent = Math.round((completedLessons.length / course.lessons.length) * 100);

      let courseContentHtml;
      if (enrolled) {
        courseContentHtml = `
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width:${percent}%"></div>
          </div>
          <div class="course-meta" style="margin-bottom:1rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> Progress: ${percent}% (${completedLessons.length}/${course.lessons.length} lessons)
          </div>
          <ul class="lesson-list">
            ${course.lessons.map(lesson => `
              <li class="lesson-item${completedLessons.includes(lesson.id) ? ' completed' : ''}">
                <span class="lesson-title">${lesson.title} <span class="lesson-duration">(${lesson.duration})</span></span>
                <button class="btn" style="padding:0.3rem 0.8rem;font-size:0.95rem;"
                  onclick="toggleLessonComplete(${course.id},${lesson.id});event.stopPropagation();">
                  ${completedLessons.includes(lesson.id) ? 'Completed' : 'Mark Complete'}
                </button>
              </li>
            `).join('')}
          </ul>
        `;
      } else {
        courseContentHtml = `
          <div class="enroll-section">
            <p>Enroll in this course to track your progress and complete lessons.</p>
            <button class="btn" id="enroll-btn" data-course-id="${course.id}">Enroll Now</button>
          </div>
          <ul class="lesson-list">
            ${course.lessons.map(lesson => `
              <li class="lesson-item">
                <span class="lesson-title">${lesson.title} <span class="lesson-duration">(${lesson.duration})</span></span>
                <button class="btn require-enrollment-btn" style="padding:0.3rem 0.8rem;font-size:0.95rem;">Mark Complete</button>
              </li>
            `).join('')}
          </ul>
        `;
      }

      app.innerHTML = `
        <button class="btn back-btn" onclick="goHome()">← Back to Home</button>
        <img src="${course.imageUrl}" alt="${course.title}" class="course-detail-image">
        <h2>${course.title}</h2>
        <div class="course-meta"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> ${course.instructor}</div>
        <div class="course-meta"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${course.duration}</div>
        <div class="course-desc">${course.description}</div>
        ${courseContentHtml}
      `;
    } catch (error) {
      app.innerHTML = `<p style="color: red;">Error loading course details.</p>`;
      console.error(error);
    }
  }

  /**
   * Renders the login form.
   * @param {string} [error=''] - An optional error message to display.
   */
  function renderLoginForm(error = '') {
    renderHeader({ showAuthNav: false }); // Hide login/signup nav links
    app.innerHTML = `
      <div class="auth-form">
        <button class="btn back-btn" onclick="goHome()">← Back to Home</button>
        <h2>Sign In to TechKnow</h2>
        ${error ? `<div class="error-message">${error}</div>` : ''}
        <form id="login-form">
          <input type="email" name="email" placeholder="Email" required>
          <input type="password" name="password" placeholder="Password" required>
          <button type="submit" class="btn">Sign In</button>
        </form>
        <p>Don't have an account? <a href="#" id="show-signup">Sign Up</a></p>
      </div>
    `;
  }

  /**
   * Renders the signup form.
   * @param {string} [error=''] - An optional error message to display.
   */
  function renderSignupForm(error = '') {
    renderHeader({ showAuthNav: false }); // Hide login/signup nav links
    app.innerHTML = `
      <div class="auth-form">
        <button class="btn back-btn" onclick="goHome()">← Back to Home</button>
        <h2>Create an Account</h2>
        ${error ? `<div class="error-message">${error}</div>` : ''}
        <form id="signup-form">
          <input type="text" name="name" placeholder="Full Name" required>
          <input type="email" name="email" placeholder="Email" required>
          <input type="password" name="password" placeholder="Password" required>
          <button type="submit" class="btn">Sign Up</button>
        </form>
        <p>Already have an account? <a href="#" id="show-login">Sign In</a></p>
      </div>
    `;
  }

  /**
   * The main render function that kicks off the initial page view.
   */
  function render() {
    renderHome();
  }

  // --- Event Handlers ---
  /**
   * Handles the login form submission.
   * @param {Event} e - The form submission event.
   */
  async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const credentials = Object.fromEntries(formData.entries());
    try {
      const user = await loginUser(credentials);
      login(user);
    } catch (error) {
      renderLoginForm(error.message);
    }
  }

  /**
   * Handles the signup form submission.
   * @param {Event} e - The form submission event.
   */
  async function handleSignup(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());
    try {
      const user = await signupUser(userData);
      login(user); // Auto-login after successful signup
    } catch (error) {
      renderSignupForm(error.message);
    }
  }

  // --- UI Helpers ---
  /**
   * Displays a temporary warning message (toast) at the bottom of the screen.
   * @param {string} message - The message to display.
   */
  function showWarningMessage(message) {
    // Prevent multiple toasts
    if (document.querySelector('.warning-toast')) return;

    const toast = document.createElement('div');
    toast.className = 'warning-toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);

    // Animate out and remove
    setTimeout(() => toast.classList.remove('show'), 3000);
    setTimeout(() => document.body.removeChild(toast), 3500);
  }

  // --- Actions (exposed to global scope for inline onclick handlers) ---
  // These functions are attached to the window object to be accessible from
  // HTML strings generated in the render functions.
  window.goHome = renderHome;

  /**
   * Navigates to a course detail page and scrolls to the top.
   * @param {number} courseId - The ID of the course to show.
   */
  window.showCourse = function(courseId) {
    renderCourseDetail(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Event Delegation ---
  // A single event listener on the body to handle clicks for dynamically added elements.
  // This is more performant than adding many individual listeners.
  document.body.addEventListener('click', (e) => {
    // Header and Footer navigation
    if (e.target.id === 'logout-btn') { e.preventDefault(); logout(); }
    if (e.target.id === 'login-nav-btn') { e.preventDefault(); renderLoginForm(); }
    if (e.target.id === 'my-courses-btn') { e.preventDefault(); renderMyCourses(); }
    if (e.target.id === 'signup-nav-btn') { e.preventDefault(); renderSignupForm(); }
    if (e.target.id === 'theme-toggle-btn') {
      isNightMode = !isNightMode;
      localStorage.setItem('theme', isNightMode ? 'night' : 'day');
      applyTheme();
    }
    // Auth form navigation
    if (e.target.id === 'show-signup') { e.preventDefault(); renderSignupForm(); }
    if (e.target.id === 'show-login') { e.preventDefault(); renderLoginForm(); }
    // Footer navigation
    if (e.target.id === 'footer-home-link') { e.preventDefault(); goHome(); }
    if (e.target.id === 'footer-my-courses-link') { e.preventDefault(); renderMyCourses(); }
  });

  // Listener for form submissions within the main app container.
  app.addEventListener('submit', (e) => {
    if (e.target.id === 'login-form') handleLogin(e);
    if (e.target.id === 'signup-form') handleSignup(e);
  });

  // Listener for clicks within the main app container (e.g., search, enroll).
  app.addEventListener('click', (e) => {
    if (e.target.id === 'search-btn') {
      e.preventDefault();
      const searchTerm = document.getElementById('search-bar').value;
      const filterInstructor = document.getElementById('instructor-filter').value;
      renderHome(searchTerm, filterInstructor);
    }
    if (e.target.id === 'enroll-btn') {
      if (!currentUser) {
        renderLoginForm("Please sign in to enroll in a course.");
        return;
      }
      const courseId = parseInt(e.target.dataset.courseId, 10);
      const enrollments = getEnrollments();
      enrollments[currentUser.email] = enrollments[currentUser.email] || [];
      enrollments[currentUser.email].push(courseId);
      setEnrollments(enrollments);
      renderCourseDetail(courseId);
    }
    if (e.target.classList.contains('require-enrollment-btn')) {
      showWarningMessage("Please enroll in the course to track your progress.");
    }
  });

  // Listener for changes within the main app container (e.g., filter dropdown).
  app.addEventListener('change', (e) => {
    if (e.target.id === 'instructor-filter') {
      const searchTerm = document.getElementById('search-bar').value;
      const filterInstructor = e.target.value;
      renderHome(searchTerm, filterInstructor);
    }
  });

  /**
   * Toggles the completion status of a lesson.
   * @param {number} courseId - The ID of the course containing the lesson.
   * @param {number} lessonId - The ID of the lesson to toggle.
   */
  window.toggleLessonComplete = function(courseId, lessonId) {
    const progress = getProgress();
    progress[courseId] = progress[courseId] || { completedLessons: [] };
    const lessonList = progress[courseId].completedLessons;
    const idx = lessonList.indexOf(lessonId);
    if (idx === -1) {
      lessonList.push(lessonId);
    } else {
      lessonList.splice(idx, 1);
    }
    setProgress(progress);
    renderCourseDetail(courseId); // Re-render to show updated state
  };

  // --- Initial Render ---
  applyTheme(); // Apply theme on initial load
  render();
});