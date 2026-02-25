import axios from 'axios';

// Helper function to get session ID for server-side API calls
async function getServerSessionId() {
  try {
    const BACKEND_URL = process.env.BACKEND_URL;

    const response = await axios.post(
      BACKEND_URL,
      { choice: 'get-session-id' },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      }
    );

    console.log('Session generation response:', response.data);
    return response.data?.message ? String(response.data.message) : null;
  } catch (error) {
    console.error('Failed to get server session ID:', error.message);
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const formData = req.body;
    const BACKEND_URL = process.env.BACKEND_URL;

    if (!BACKEND_URL) {
      console.error('Missing required API URL');
      return res.status(500).json({
        success: false,
        message: 'Server configuration error',
      });
    }

    // Generate session ID for anonymous feedback submission
    console.log('Getting session ID for anonymous feedback submission...');
    const sessionId = await getServerSessionId();

    if (!sessionId) {
      console.error('Failed to obtain session ID');
      return res.status(500).json({
        success: false,
        message: 'Failed to establish session',
      });
    }

    console.log('Submitting member feedback with session ID:', sessionId);
    console.log('Form data being sent:', JSON.stringify(formData, null, 2));

    const response = await axios.post(
      BACKEND_URL,
      {
        choice: 'unauthenticated-user-feedback-create',
        'item-type': 'tfe-feedback-form-1',
        ...formData,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: sessionId,
        },
        timeout: 15000,
      }
    );

    console.log('Backend response:', JSON.stringify(response.data, null, 2));
    console.log('Member feedback submitted successfully');
    res.status(200).json({ success: true, data: response.data });
  } catch (error) {
    console.error(
      'Member feedback submission error:',
      error.response?.data || error.message
    );

    // Return appropriate error based on the type
    if (error.response) {
      // The request was made and the server responded with a status code
      res.status(error.response.status).json({
        success: false,
        message: error.response.data?.message || 'Failed to submit feedback',
      });
    } else if (error.request) {
      // The request was made but no response was received
      res.status(500).json({
        success: false,
        message: 'Network error - please try again',
      });
    } else {
      // Something happened in setting up the request
      res.status(500).json({
        success: false,
        message: 'Failed to submit feedback',
      });
    }
  }
}
