import nookies from 'nookies';
import { validateSession, createAuthApiClient } from '../services/auth';

/**
 * Higher-order function that wraps getServerSideProps with authentication
 *
 * @param {Function} getProps - Async function that receives (context, user, serverApi, sessionId) and returns page props
 * @returns {Function} - Enhanced getServerSideProps function with authentication
 */
export function withAuth(getProps = async () => ({})) {
  return async (context) => {
    // Get the sessionId from cookies
    const cookies = nookies.get(context);
    const sessionId = cookies.sessionId || '';

    // Redirect if no sessionId exists
    if (!sessionId) {
      return redirectToLogin(context);
    }

    try {
      // Validate session using centralized auth service
      const userData = await validateSession(sessionId);

      if (!userData || !userData['user-id']) {
        throw new Error('Invalid session');
      }

      // Create server API client
      const serverApi = createAuthApiClient(true, sessionId);

      // Call the page's getServerSideProps function
      const pageProps = await getProps(context, userData, serverApi, sessionId);
      console.log('withAuth pageProps:', pageProps);

      // Check if pageProps already has a props property
      if (pageProps && pageProps.props) {
        // Return with properly merged props
        return {
          props: {
            user: userData,
            ...pageProps.props, // Extract the inner props
          },
        };
      } else {
        // Return combined props
        return {
          props: {
            user: userData,
            ...pageProps,
          },
        };
      }
    } catch (error) {
      console.error('withAuth error:', error.message);
      return redirectToLogin(context);
    }
  };
}

// Helper function to create login redirect response
function redirectToLogin(context) {
  const { req } = context;
  const redirectPath = req?.url || '';

  const destination = redirectPath
    ? `/login?redirect=${encodeURIComponent(redirectPath)}`
    : '/login';

  return {
    redirect: {
      destination,
      permanent: false,
    },
  };
}
