// src/lib/apiClient.js
import axios from 'axios';
import { getSessionId, createAuthApiClient } from '@/services/auth';

/**
 * Create an API client that works in both browser and server environments
 * @param {boolean} isServer - Whether the client is running on the server
 * @param {string} sessionId - Optional session ID to use for authentication
 */
const createApiClient = (isServer = false, sessionId = null) => {
  return createAuthApiClient(isServer, sessionId);
};

// Export default client-side instance for convenience
export default createApiClient();

// Export factory function for server-side or custom usage
export { createApiClient };