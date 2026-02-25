// src/services/auth.js
import axios from 'axios';
import Cookies from 'js-cookie';
import { parse, serialize } from 'cookie';

// Constants
const SESSION_COOKIE_NAME = 'sessionId';
const SESSION_COOKIE_OPTIONS = {
  path: '/',
  maxAge: 30 * 24 * 60 * 60, // 30 days
  sameSite: 'lax',
};
const SESSION_CACHE_KEY = 'cached_user_data';
const SESSION_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Cache for session validation
let sessionCache = {
  userData: null,
  timestamp: null,
  sessionId: null,
};

/**
 * Get an initial session ID from the API before login
 * @returns {Promise<string|null>} - Initial session ID or null on failure
 */
export async function getInitialSession() {
  try {
    // Create API client without a session ID
    const api = createAuthApiClient();

    // Request initial session
    const data = await api.post('get-session-id');

    // Extract session ID from response
    let sessionId = data?.message;

    // Debug the response structure
    console.log('Initial session response:', data.message);

    if (sessionId) {
      // Make sure sessionId is a string
      sessionId = String(sessionId);

      // Store this initial session ID in cookie
      console.log('Setting initial session cookie:', sessionId);
      setSessionCookie(sessionId);
      return sessionId;
    }

    return null;
  } catch (error) {
    console.error('Failed to get initial session ID:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
    return null;
  }
}

/**
 * Validate a session using the API
 * @param {string} sessionId - Session ID to validate
 * @param {boolean} forceRefresh - Whether to force a refresh of cached data
 * @returns {Promise<Object|null>} - User data or null if invalid
 */
export async function validateSession(sessionId, forceRefresh = false) {
  // Early return if no sessionId
  if (!sessionId) return null;

  // Check cache if not forced refresh
  if (
    !forceRefresh &&
    sessionCache.userData &&
    sessionCache.sessionId === sessionId &&
    sessionCache.timestamp &&
    Date.now() - sessionCache.timestamp < SESSION_CACHE_DURATION
  ) {
    return sessionCache.userData;
  }

  try {
    // Create API client for validation
    const baseURL =
      typeof window === 'undefined' ? process.env.BACKEND_URL : '/api/proxy';

    const response = await axios({
      method: 'POST',
      url: `${baseURL}`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: sessionId,
      },
      data: { choice: 'personal' },
      timeout: 5000, // Shorter timeout for validation requests
    });

    // Extract user data from response
    const userData = response.data?.message;

    // Cache valid results
    if (userData && userData['user-id']) {
      sessionCache = {
        userData,
        timestamp: Date.now(),
        sessionId,
      };
      return userData;
    }

    return null;
  } catch (error) {
    console.error('Session validation error:', error.message);
    return null;
  }
}

/**
 * Check if user is authenticated (client-side)
 * @returns {Promise<boolean>}
 */
export async function isAuthenticated() {
  const sessionId = getSessionId();
  if (!sessionId) return false;

  const userData = await validateSession(sessionId);
  return !!userData;
}

/**
 * Log in a user with proper session handling
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} - Login result with user data
 */
export async function login(email, password) {
  try {
    // Step 1: Ensure we have an initial session ID
    let sessionId = getSessionId();
    if (!sessionId) {
      sessionId = await getInitialSession();
      if (!sessionId) {
        return { success: false, error: 'Could not establish session' };
      }
    }

    // Step 2: Create API client with the initial session ID
    const api = createAuthApiClient(false, sessionId);

    // Step 3: Make login request with credentials
    const data = await api.post('login', { email, password });
    console.log('Login response:', data);
    // Step 4: Check if login was successful and we have a new session ID
    if (data.message['session-id'] && data.message) {
      const userData = data.message;

      // Step 5: Extract the authenticated session ID from user data
      const authenticatedSessionId = userData['session-id'] || data.sessionId;

      // If we have a new session ID, update the cookie
      if (authenticatedSessionId && authenticatedSessionId !== sessionId) {
        setSessionCookie(authenticatedSessionId);

        // Update the session cache with the new ID and user data
        sessionCache = {
          userData,
          timestamp: Date.now(),
          sessionId: authenticatedSessionId,
        };
      } else {
        // No new session ID, but still cache the user data with current session
        sessionCache = {
          userData,
          timestamp: Date.now(),
          sessionId,
        };
      }

      return {
        success: true,
        user: userData,
      };
    }

    return {
      success: false,
      error: data?.message || 'Login failed',
    };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
}

/**
 * Log out the current user
 */
export function logout() {
  // Clear session cookie
  removeSessionCookie();

  // Clear session cache
  sessionCache = {
    userData: null,
    timestamp: null,
    sessionId: null,
  };
}

/**
 * Get the session ID from cookies
 * @returns {string|null} - Session ID or null
 */
export function getSessionId() {
  // Only use client-side cookies
  if (typeof window !== 'undefined') {
    try {
      return Cookies.get(SESSION_COOKIE_NAME) || null;
    } catch (err) {
      console.error('Error getting cookie:', err);
      return null;
    }
  }
  return null;
}

/**
 * Set the session cookie with minimal options
 * @param {string} value - Session ID to set
 */
export function setSessionCookie(value) {
  if (typeof window !== 'undefined') {
    try {
      // Make absolutely sure value is a string
      const stringValue = String(value || '');

      // Use minimal options to avoid parsing errors
      Cookies.set(SESSION_COOKIE_NAME, stringValue, {
        path: '/',
        expires: 30, // 30 days
      });

      console.log('Cookie set successfully');
    } catch (err) {
      console.error('Error setting cookie:', err);
    }
  }
}

/**
 * Remove the session cookie
 */
export function removeSessionCookie() {
  if (typeof window !== 'undefined') {
    try {
      Cookies.remove(SESSION_COOKIE_NAME, { path: '/' });
    } catch (err) {
      console.error('Error removing cookie:', err);
    }
  }
}

/**
 * Generate a redirect to login URL with the current path as redirect target
 * @param {string} currentPath - Current path to redirect back to
 * @returns {string} - Login URL with redirect parameter
 */
export function getLoginRedirectUrl(currentPath) {
  const redirectPath = encodeURIComponent(currentPath || '/dashboard');
  return `/login?redirect=${redirectPath}`;
}

/**
 * Create an API client with auth headers
 * @param {boolean} isServer - Whether this is running on the server
 * @param {string} sessionIdOverride - Optional session ID override
 * @returns {Object} - API client with post method
 */
export function createAuthApiClient(
  isServer = false,
  sessionIdOverride = null
) {
  // Determine base URL based on environment
  const baseURL = isServer ? process.env.BACKEND_URL : '/api/proxy';
  console.log('baseURL', baseURL);
  // Get session ID (use override if provided)
  const sessionId = sessionIdOverride || getSessionId();

  // Return simplified API client
  return {
    post: async (choice, data = {}) => {
      try {
        const response = await axios({
          method: 'POST',
          url: baseURL,
          headers: {
            'Content-Type': 'application/json',
            ...(sessionId && { Authorization: sessionId }),
          },
          data: { choice, ...data },
          timeout: 10000,
        });
        return response.data;
      } catch (error) {
        console.error(`API error (${choice}):`, error.message);
        throw error;
      }
    },
  };
}

// For server-side cookie operations in middleware/getServerSideProps
export const serverCookies = {
  get: (req) => {
    try {
      const cookies = parse(req.headers.cookie || '');
      return cookies[SESSION_COOKIE_NAME] || null;
    } catch (err) {
      console.error('Error parsing server cookies:', err);
      return null;
    }
  },

  set: (res, value) => {
    try {
      const stringValue = String(value || '');
      const cookie = serialize(SESSION_COOKIE_NAME, stringValue, {
        path: '/',
        maxAge: 30 * 24 * 60 * 60, // 30 days in seconds
      });
      res.setHeader('Set-Cookie', cookie);
    } catch (err) {
      console.error('Error setting server cookie:', err);
    }
  },

  remove: (res) => {
    try {
      const cookie = serialize(SESSION_COOKIE_NAME, '', {
        path: '/',
        maxAge: 0,
      });
      res.setHeader('Set-Cookie', cookie);
    } catch (err) {
      console.error('Error removing server cookie:', err);
    }
  },
};

// Auth Service Exports
// export const authService = {
//   validateSession,
//   isAuthenticated,
//   login,
//   logout,
//   getSessionId,
//   setSessionCookie,
//   removeSessionCookie,
//   getLoginRedirectUrl,
//   createAuthApiClient
// };
