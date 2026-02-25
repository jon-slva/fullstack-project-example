import axios from 'axios';
import 'dotenv/config';

const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;

// REUSABLE API FETCH WITH AXIOS
export const fetchData = async (itemType, limit = 3) => {
  try {
    if (!API_URL || !API_KEY) {
      console.error('Missing required environment variables');
      throw new Error('Server configuration error: missing API_URL or API_KEY');
    }

    const response = await axios.post(
      API_URL,
      {
        choice: 'admin-query',
        terms: JSON.stringify({ 'item-type': itemType }),
        limit: limit,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: API_KEY,
        },
      }
    );

    const data = response.data.message;
    console.log(`Fetched ${data.length || 0} ${itemType} records`);

    return data;
  } catch (error) {
    console.error(`Error fetching ${itemType}:`, error);
    return [];
  }
};

// TEST INSERT USER
export const insertTestUser = async () => {
  try {
    const response = await axios.post(
      API_URL,
      {
        choice: 'admin-create',
        'item-type': 'tfe-user',
        email: 'testymctesterson@test.com',
        accredited: true,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: API_KEY,
        },
      }
    );

    console.log('Test user created:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error creating test user:', error);
    throw error;
  }
};

// UPSERT PROCESSED ACCREDITED INVESTORS
export const upsertAccreditationData = async (accreditationData) => {
  const results = {
    created: 0,
    updated: 0,
    errors: 0,
    details: [],
  };

  for (const [email, isAccredited] of Object.entries(accreditationData)) {
    // Only process if the value is explicitly true
    if (isAccredited !== true) {
      continue;
    }

    let action = 'checking user existence';
    try {
      // First, check if user exists
      const existingUserResponse = await axios.post(
        API_URL,
        {
          choice: 'admin-query',
          terms: JSON.stringify({
            'item-type': 'tfe-user',
            email: email,
          }),
          limit: 1,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: API_KEY,
          },
        }
      );

      const existingUsers = existingUserResponse.data.message;

      if (existingUsers && existingUsers.length > 0) {
        action = 'updating existing user';
        // User exists - update them
        const existingUser = existingUsers[0];
        const updateResponse = await axios.post(
          API_URL,
          {
            choice: 'admin-edit',
            'item-id': existingUser['item-id'],
            accredited: true,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: API_KEY,
            },
          }
        );

        results.updated++;
      } else {
        action = 'creating new user';
        // User doesn't exist - create new one
        const createResponse = await axios.post(
          API_URL,
          {
            choice: 'admin-create',
            'item-type': 'tfe-user',
            email: email,
            accredited: true,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: API_KEY,
            },
          }
        );

        results.created++;
      }
    } catch (error) {
      console.error(`❌ Error ${action} for ${email}:`, error.message);
      results.errors++;
      results.details.push({ email, action, error: error.message });
      // continue processing remaining entries
    }
  }

  return results;
};

// EXAMPLE FETCH FROM CTO
// REFERENCE FETCH
// const fetchData = async (itemType, limit = 10000) => {
//   fetch(API_URL, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: API_KEY,
//     },
//     body: JSON.stringify({
//       choice: 'admin-query',
//       terms: JSON.stringify({ 'item-type': itemType }),
//       limit: 3,
//     }),
//   })
//     .then((response) => {
//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }
//       return response.json();
//     })
//     .then((data) => {
//       console.log('Response:', data);
//     })
//     .catch((err) => {
//       console.error('Error:', err);
//     });
// };
