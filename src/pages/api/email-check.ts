import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import { translate } from '../../lib/scalegrowth/scalegrowthTranslate';

const BACKEND_URL = process.env.BACKEND_URL;
const SG_URL = process.env.SG_URL;
const SG_ID = process.env.SG_ID;
const SG_SECRET = process.env.SG_SECRET;

interface EmailAuthBody {
  sessionId: string;
  userEmail: string;
}

interface PlatformAccessToken {
  access_token: string;
}

// Helper: Fetch provider profile and translate entry_ fields to human-readable values
const buildCompanyProfile = async (sgid: string, token: string) => {
  const provider = await axios.get(`${SG_URL}/v1/providers/${sgid}/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!provider?.data) {
    return null;
  }

  const profile = provider.data;

  // Separate fields into translatable (arrays of entry_ strings) vs raw values
  const toTranslate: Record<string, string[]> = {};
  const rawFields: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(profile)) {
    if (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every((v) => typeof v === 'string' && v.startsWith('entry_'))
    ) {
      toTranslate[key] = value as string[];
    } else {
      rawFields[key] = value;
    }
  }

  // Translate entry_ fields to human-readable values
  const { translated = {} } = translate(toTranslate) as {
    translated?: Record<string, string[]>;
    errors?: object;
  };

  return { ...rawFields, ...translated };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sessionId, userEmail } = req.body as EmailAuthBody;

  if (!sessionId || !userEmail) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['sessionId', 'userEmail'],
    });
  }

  try {
    const getScalegrowthId = await axios.post(
      BACKEND_URL,
      {
        choice: 'admin-query',
        terms: {
          'item-type': 'business',
          email: userEmail,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: sessionId,
        },
      }
    );

    const sgid = getScalegrowthId.data?.message;

    if (!sgid) {
      return res.status(500).json({ error: 'Failed to get user ID' });
    }

    // 2. Get Scalegrowth Access Token
    const getPlatformAccessToken = await axios.post(
      `${SG_URL}/o/token`,
      {
        grant_type: 'client_credentials',
        client_id: SG_ID!,
        client_secret: SG_SECRET!,
      },
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    console.log(getPlatformAccessToken);
    const { access_token } = getPlatformAccessToken.data as PlatformAccessToken;

    if (!access_token) {
      return res
        .status(500)
        .json({ error: 'Failed to get platform access token' });
    }

    // 3. Get all user context from Platform
    const companyData = await buildCompanyProfile(sgid, access_token);

    if (!companyData) {
      return res.status(500).json({ error: 'Failed to get company data' });
    }

    // Return successful response
    return res.status(200).json({
      message: 'User Authentication succeeded',
      data: {
        sgId: sgid,
        companyProfile: companyData,
      },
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
