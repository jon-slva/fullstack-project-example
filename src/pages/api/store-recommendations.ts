import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

const BACKEND_URL = process.env.BACKEND_URL;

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
    const { sessionId, selectedRecs, recommendedRoles, userEmail, uuid } =
      req.body;

    // Check for required fields
    if (
      !sessionId ||
      !selectedRecs ||
      !recommendedRoles ||
      !userEmail ||
      !uuid
    ) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: [
          'sessionId',
          'selectedRecs',
          'recommendedRoles',
          'userEmail',
        ],
      });
    }

    const response = await axios.post(
      BACKEND_URL,
      {
        choice: 'admin-create',
        'item-type': 'navout-recommendations',
        'user-email': userEmail,
        'query-id': recommendedRoles.query_id,
        'user-context': recommendedRoles.user_context,
        'selected-recommendations': [...selectedRecs],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: sessionId,
        },
      }
    );

    if (!response.data.message?.startsWith('Item created:')) {
      return res.status(500).json({
        error: 'Database write failed',
        details: response.data.message,
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    // Only network errors or non-2xx responses land here
    return res.status(500).json({ error: (error as Error).message });
  }
}
