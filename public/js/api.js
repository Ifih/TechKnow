// Base URL for all API requests.
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Fetches all available courses from the server.
 * @returns {Promise<Array<object>>} A promise that resolves to an array of course objects.
 * @throws {Error} If the network request fails.
 */
async function fetchAllCourses() {
  const response = await fetch(`${API_BASE_URL}/courses`);
  if (!response.ok) {
    throw new Error('Failed to fetch courses');
  }
  return await response.json();
}

/**
 * Fetches a single course by its ID.
 * @param {number} courseId - The ID of the course to fetch.
 * @returns {Promise<object>} A promise that resolves to the course object.
 * @throws {Error} If the network request fails.
 */
async function fetchCourseById(courseId) {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`);
  if (!response.ok) throw new Error('Failed to fetch course details');
  return await response.json();
}

/**
 * Sends user credentials to the server for authentication.
 * @param {object} credentials - The user's email and password.
 * @returns {Promise<object>} A promise that resolves to the user object (without password).
 * @throws {Error} If login fails (e.g., invalid credentials).
 */
async function loginUser(credentials) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Login failed');
  }
  return await response.json();
}

/**
 * Sends new user data to the server to create an account.
 * @param {object} userData - The new user's name, email, and password.
 * @returns {Promise<object>} A promise that resolves to the new user object (without password).
 * @throws {Error} If signup fails (e.g., email already exists).
 */
async function signupUser(userData) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Sign up failed');
  }
  return await response.json();
}