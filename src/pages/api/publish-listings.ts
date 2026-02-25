import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import { ListingDraft } from '../../components/onboarding/types';

const BACKEND_URL = process.env.BACKEND_URL;

interface PublishListingsBody {
  sessionId: string;
  listingsToPublish: ListingDraft[];
  queryId: number;
  userEmail: string;
  uuid: string;
}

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
    const { sessionId, listingsToPublish, queryId, userEmail, uuid } =
      req.body as PublishListingsBody;

    // Check for required fields
    if (!sessionId || !listingsToPublish || !queryId || !userEmail || !uuid) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['sessionId', 'listingsToPublish', 'queryId'],
      });
    }

    const promises = listingsToPublish.map((listing: ListingDraft) => {
      return axios.post(
        BACKEND_URL,
        {
          choice: 'admin-create',
          'item-type': 'navout-listings-to-publish',
          'user-email': userEmail,
          'query-id': queryId,
          // uuid: uuid,
          id: `${queryId}-${listing.id}`,
          title: listing.title,
          description: listing.description,
          advisor_category: listing.advisor_category,
          post: listing.post,
          metadata: {
            category: listing.metadata.category,
            score: listing.metadata.score,
          },
          explanation: {
            reason: listing.explanation.reason,
            score: listing.explanation.score,
            factors: {
              base_score: listing.explanation.factors.base_score,
            },
          },
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: sessionId,
          },
        }
      );
    });

    const responses = await Promise.all(promises);

    // Validate all responses
    const failures = responses.filter(
      (response) => !response.data.message?.startsWith('Item created:')
    );

    if (failures.length > 0) {
      return res.status(500).json({
        error: 'Some Databased writes failed',
        details: failures.map((failure) => failure.data.message),
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    // Only network errors or non-2xx responses land here
    return res.status(500).json({ error: (error as Error).message });
  }
}
