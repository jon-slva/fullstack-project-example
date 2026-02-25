// API route for sending recommendations to our AI Recommendation Engine
import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

const NAVOUT_URL = process.env.NAVOUT_API_URL;
const NAVOUT_TOKEN = process.env.NAVOUT_API_TOKEN;

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const response = await axios.post(`${NAVOUT_URL}/recommend`, req.body, {
      headers: {
        'Content-Type': 'application/json',
        'X-API-Token': NAVOUT_TOKEN,
      },
    });

    return res.status(200).json(response.data);
  } catch (error) {
    console.error('API Error', error);
    return res.status(500).json({ message: 'Failed to fetch recommendations' });
  }
};

export default handler;
