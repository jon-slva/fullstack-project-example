import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

const BACKEND_URL = process.env.BACKEND_URL;
const BACKEND_EMAIL = process.env.BACKEND_EMAIL;
const BACKEND_PASS = process.env.BACKEND_PASS;

/**
 * API route to proxy requests to BACKEND database
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 1. Get session ID
    const getSessionId = await axios.post(
      BACKEND_URL,
      {
        choice: 'get-session-id',
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    const sessionId = getSessionId.data?.message;

    if (!sessionId) {
      return res.status(500).json({ error: 'Failed to get session ID' });
    }

    // 2. Authenticate session ID
    const login = await axios.post(
      BACKEND_URL,
      {
        choice: 'login',
        email: BACKEND_EMAIL,
        password: BACKEND_PASS,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: sessionId,
        },
      }
    );

    // Debug: log the actual response from backend
    // console.log('Login response:', JSON.stringify(login.data, null, 2));

    if (!login.data?.message) {
      return res.status(401).json({
        error: 'Authentication failed',
        step: 'login',
        receivedData: login.data,
        hint: 'Expected response.data.message["session-id"] but got different structure',
      });
    }

    // Return successful response
    return res.status(200).json({
      message: 'Auth succeeded',
      data: sessionId,
    });
  } catch (error) {
    const axiosError = error as {
      response?: { status: number; data: unknown };
      message?: string;
    };
    console.error('Error calling BACKEND API:', axiosError.message);

    if (axiosError.response) {
      return res.status(axiosError.response.status).json({
        error: 'BACKEND API error',
        details: axiosError.response.data,
      });
    }

    return res.status(500).json({
      error: 'Failed to authenticate with backend',
      details: axiosError.message,
    });
  }
}
