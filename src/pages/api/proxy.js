// src/pages/api/proxy.js
import axios from 'axios';

export default async function handler(req, res) {
  // Only allow POST requests to match our API client usage
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { body } = req;
    const sessionId = req.headers.authorization;

    // Validate that we have the required 'choice' parameter
    if (!body || !body.choice) {
      return res.status(400).json({ message: 'Missing required parameters' });
    }

    const apiUrl = process.env.BACKEND_URL;

    // Make the request to the external API with timeout
    const response = await axios({
      method: 'POST',
      url: apiUrl,
      headers: {
        'Content-Type': 'application/json',
        ...(sessionId && { Authorization: sessionId }),
        // Include X-Forwarded-For to help with tracking requests
        'X-Forwarded-For':
          req.headers['x-forwarded-for'] || req.socket.remoteAddress,
      },
      data: body,
      timeout: 15000, // 15 second timeout
    });

    // Return the API response
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('API proxy error:', error.message);

    // Enhanced error handling with specific status codes
    if (error.response) {
      if (error.response.status === 401) {
        console.error('Authentication error:', {
          path: req.url,
          hasAuthHeader: !!req.headers.authorization,
          sessionCookie: req.cookies?.sessionId || 'not present',
        });
      }
      // The request was made and the server responded with a status code
      return res.status(error.response.status).json({
        message: error.response.data?.message || 'API server error',
        code: error.response.status,
      });
    } else if (error.request) {
      // The request was made but no response was received
      return res.status(504).json({
        message: 'API server timeout or no response',
        code: 'TIMEOUT',
      });
    } else {
      // Something happened in setting up the request
      return res.status(500).json({
        message: 'Error setting up the request',
        code: 'REQUEST_SETUP_ERROR',
      });
    }
  }
}
