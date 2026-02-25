// services/commandCenterServices.js
import { createAuthApiClient } from '@/services/auth';

// Helper functions for metrics calculation
/**
 * Calculate percentage growth between current and previous values
 * @param {number} current - Current period value
 * @param {number} previous - Previous period value
 * @returns {number} Growth percentage
 */
function calculateGrowthPercentage(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Process raw usage data into chart-friendly format
 * @param {Array} data - Raw usage data
 * @param {number} startTime - Start timestamp
 * @param {number} endTime - End timestamp
 * @returns {Array} Formatted usage data for chart
 */
function processUsageData(data, startTime, endTime) {
  // Safety check - ensure data is an array
  if (!Array.isArray(data)) {
    console.warn('processUsageData received non-array data:', data);
    data = []; // Default to empty array to prevent errors
  }

  // Create a map of days to count
  const dayMap = {};

  // Initialize all days with zero
  const dayCount = Math.ceil((endTime - startTime) / (24 * 60 * 60));
  for (let i = 0; i < dayCount; i++) {
    const dayTimestamp = startTime + i * 24 * 60 * 60;
    const dateStr = formatDate(dayTimestamp);
    dayMap[dateStr] = 0;
  }

  // Count logins by day
  data.forEach((item) => {
    try {
      // Check for common timestamp fields in our data
      let timestampField = null;

      // Try different timestamp fields that might be in the data
      if (item?.['last_active']) {
        timestampField = item['last_active'];
      } else if (item?.['modified-at']) {
        timestampField = item['modified-at'];
      } else if (item?.['modified-at-datetime']) {
        // Handle string datetime format
        const parsedDate = new Date(item['modified-at-datetime']);
        if (!isNaN(parsedDate.getTime())) {
          timestampField = Math.floor(parsedDate.getTime() / 1000);
        }
      }

      // Skip if no valid timestamp found
      if (timestampField === null) {
        console.warn('Skipping item with no timestamp fields:', item);
        return;
      }

      // Handle string timestamps
      if (typeof timestampField === 'string') {
        // Check if it's a numeric string
        if (/^\d+$/.test(timestampField)) {
          timestampField = Number(timestampField);
        } else {
          // It's a date string like "2025-06-05 17:19:45"
          const parsedDate = new Date(timestampField);
          if (!isNaN(parsedDate.getTime())) {
            timestampField = Math.floor(parsedDate.getTime() / 1000);
          } else {
            console.warn('Skipping item with invalid date string:', timestampField);
            return;
          }
        }
      }

      // Skip if timestamp is not a number after conversion
      if (isNaN(timestampField)) {
        console.warn('Skipping item with invalid timestamp value:', timestampField);
        return;
      }

      // Convert to number explicitly
      const numTimestamp = Number(timestampField);

      // For millisecond timestamps, convert to seconds for our day map
      // For timestamp > year 2001 in milliseconds (~10^12)
      const timestampInSeconds =
        numTimestamp > 10000000000 ? Math.floor(numTimestamp / 1000) : numTimestamp;

      const dateStr = formatDate(timestampInSeconds);

      // Only increment if we got a valid date string
      if (dateStr !== 'Invalid date' && dayMap[dateStr] !== undefined) {
        dayMap[dateStr]++;
      }
    } catch (error) {
      console.error('Error processing usage data item:', item, error);
    }
  });

  // Convert to array format for chart
  return Object.entries(dayMap).map(([date, value]) => ({
    date,
    value,
  }));
}

/**
 * Format timestamp to readable date
 * @param {number} timestamp - Unix timestamp in seconds or milliseconds
 * @returns {string} Formatted date
 */
function formatDate(timestamp) {
  // Guard against invalid inputs
  if (!timestamp || isNaN(timestamp)) {
    console.warn('Invalid timestamp provided to formatDate:', timestamp);
    return 'Invalid date';
  }

  try {
    // Detect if timestamp is in milliseconds or seconds
    // If timestamp is more than 10^12 (trillion), it's likely in milliseconds
    const date = new Date(timestamp > 10000000000 ? timestamp : timestamp * 1000);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date created from timestamp:', timestamp);
      return 'Invalid date';
    }

    return date.toISOString().split('T')[0]; // YYYY-MM-DD
  } catch (error) {
    console.error('Error formatting date from timestamp:', timestamp, error);
    return 'Invalid date';
  }
}

/**
 * Format timestamp to readable date/time
 * @param {number} timestamp - Unix timestamp in seconds or milliseconds
 * @returns {string} Formatted date/time
 */
function formatTimestamp(timestamp) {
  if (!timestamp || isNaN(timestamp)) {
    return 'Invalid date';
  }

  try {
    // Detect if timestamp is in milliseconds or seconds
    const date = new Date(timestamp > 10000000000 ? timestamp : timestamp * 1000);
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    return date.toLocaleString();
  } catch (error) {
    console.error('Error formatting timestamp:', timestamp, error);
    return 'Invalid date';
  }
}

/**
 * Process raw activity data into chart-friendly format
 * @param {Array} data - Raw activity data
 * @param {number} startTime - Start timestamp
 * @param {number} endTime - End timestamp
 * @returns {Array} Formatted activity data for chart
 */
function processActivityData(data, startTime, endTime) {
  // Safety check - ensure data is an array
  if (!Array.isArray(data)) {
    data = []; // Default to empty array to prevent errors
  }

  // Create a map of days to count
  const dayMap = {};

  // Initialize all days with zero
  const dayCount = Math.ceil((endTime - startTime) / (24 * 60 * 60));
  for (let i = 0; i < dayCount; i++) {
    const dayTimestamp = startTime + i * 24 * 60 * 60;
    const dateStr = formatDate(dayTimestamp);
    dayMap[dateStr] = 0;
  }

  // Process each activity item
  data.forEach((item) => {
    try {
      // Only use last_active for activity chart
      let lastActiveTs = item.last_active;
      if (!lastActiveTs) {
        return;
      }

      let timestampInSeconds;
      if (typeof lastActiveTs === 'string') {
        // Parse the date string to get timestamp
        const parsedDate = new Date(lastActiveTs);
        if (isNaN(parsedDate.getTime())) {
          return; // Invalid date string
        }
        timestampInSeconds = Math.floor(parsedDate.getTime() / 1000);
      } else if (typeof lastActiveTs === 'number') {
        // Handle numeric timestamp (milliseconds or seconds)
        timestampInSeconds = lastActiveTs < 10000000000 
          ? lastActiveTs 
          : Math.floor(lastActiveTs / 1000);
      } else {
        return; // Invalid type
      }

      // Skip if no valid timestamp
      if (isNaN(timestampInSeconds) || !timestampInSeconds) {
        return;
      }

      // Skip if timestamp is outside our range
      if (timestampInSeconds < startTime || timestampInSeconds > endTime) {
        return;
      }

      const dateStr = formatDate(timestampInSeconds);
      if (dateStr !== 'Invalid date' && dayMap[dateStr] !== undefined) {
        dayMap[dateStr]++;
      }
    } catch (error) {
      console.error('Error processing activity data item:', item, error);
    }
  });



  // Convert to array format for chart and sort by date
  const result = Object.entries(dayMap)
    .map(([date, value]) => ({
      date,
      value,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return result;
}

export const adminApi = {
  /**
   * Fetch all dashboard metrics for admin overview by making multiple API calls
   * @param {string} sessionId - Session ID for authenticated API calls
   * @returns {Promise<Object>} Aggregated dashboard metrics data
   */
  async fetchDashboardMetrics(sessionId = null) {
    const api = createAuthApiClient(true, sessionId);
    const now = Math.floor(Date.now() / 1000); // Current time in seconds since epoch

    // Time periods for comparison
    const oneWeekAgo = now - 7 * 24 * 60 * 60;
    const twoWeeksAgo = now - 14 * 24 * 60 * 60;
    const oneMonthAgo = now - 30 * 24 * 60 * 60;

    try {
      // Use Promise.allSettled instead of Promise.all to handle individual failures
      const results = await Promise.allSettled([
        // 1a. Member users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'member' },
          count: 'true',
        }),

        // 1b. Business users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'business' },
          count: 'true',
        }),

        // 1c. Luma users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'luma-user' },
          count: 'true',
        }),

        // 1d. Mentor users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'mentor' },
          count: 'true',
        }),

        // 1e. Luma Event users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'luma-event-user' },
          count: 'true',
        }),

        // 1f. Hubspot Contact users count
        api.post('admin-query', {
          choice: 'admin-query',
          terms: { 'item-type': 'hubspot-contact' },
          count: 'true',
        }),

        // 2. New users (last 7 days)
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'greater-than-field': 'created-at',
            'greater-than-value': oneWeekAgo * 1000, // Convert to milliseconds
          },
          count: 'true',
        }),

        // 3. Users from previous period (7-14 days ago) for growth calculation
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'greater-than-field': 'created-at',
            'greater-than-value': twoWeeksAgo * 1000, // Convert to milliseconds
            'lesser-than-field': 'created-at',
            'lesser-than-value': oneWeekAgo * 1000, // Convert to milliseconds
          },
          count: 'true',
        }),

        // 4. Active sessions (users active in last 24 hours)
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'greater-than-field': 'modified-at',
            'greater-than-value': (now - 24 * 60 * 60) * 1000, // Convert to milliseconds
          },
          count: 'true',
        }),

        // 5. Sessions from previous period for growth calculation
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'greater-than-field': 'modified-at',
            'greater-than-value': (now - 48 * 60 * 60) * 1000,
            'lesser-than-field': 'modified-at',
            'lesser-than-value': (now - 24 * 60 * 60) * 1000,
          },
          count: 'true',
        }),

        // 6. Recent activity logs (using business records since we know they exist)
        api
          .post('admin-query', {
            choice: 'admin-query',
            terms: {
              'item-type': 'business',
            },
            limit: 10,
            sort: { 'modified-at': -1 },
          })
          .catch(() => {
            // Return placeholder data for activity logs if this fails
            return { message: [] };
          }),

        // 7. Usage data for chart (last 30 days, daily)
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'greater-than-field': 'created-at',
            'greater-than-value': oneMonthAgo * 1000, // Convert to milliseconds
          },
          limit: 10000,
          sort: { 'created-at': 1 },
        }),

        // Add activity data query (fetch members with last_active not null)
        api.post('admin-query', {
          choice: 'admin-query',
          terms: {
            'item-type': 'member',
            'last_active': { $ne: null }
          },
          limit: 10000,
        }),
      ]);

      // Extract values or provide defaults for each result
      const [
        memberUsersResult,
        businessUsersResult,
        lumaUsersResult,
        mentorUsersResult,
        lumaEventUsersResult,
        hubspotContactUsersResult,
        newUsersResult,
        previousPeriodUsersResult,
        activeSessionsResult,
        previousSessionsResult,
        activityLogsResult,
        usageDataResult,
        activityDataResult,
      ] = results;

      // Safe extraction function to handle real API response format
      const safeExtract = (result, defaultValue = 0, isCount = true) => {
        // Check if promise was fulfilled
        if (result.status !== 'fulfilled') {
          console.warn('API call rejected:', result.reason);
          return defaultValue;
        }

        try {
          // Check if the value has a message property
          if (result.value && result.value.message !== undefined) {
            const message = result.value.message;

            // For count queries where message is a number
            if (isCount && typeof message === 'number') {
              return message;
            }

            // For count queries where message might be an array (fallback)
            if (isCount && Array.isArray(message) && message.length > 0) {
              const count = Number(message[0]);
              return isNaN(count) ? 0 : count;
            }

            // For data queries, return the entire message array
            if (!isCount && Array.isArray(message)) {
              return message;
            }

            // If message is a string or other type, try to convert to number for counts
            if (isCount && message !== undefined) {
              const count = Number(message);
              return isNaN(count) ? 0 : count;
            }
          }

          console.warn('Unexpected API response format:', result.value);
          return defaultValue;
        } catch (error) {
          console.error('Error extracting data from API response:', error);
          return defaultValue;
        }
      };

      // Safely extract all counts (passing true for isCount parameter)
      const memberUsersCount = safeExtract(memberUsersResult, 0, true);
      const businessUsersCount = safeExtract(businessUsersResult, 0, true);
      const lumaUsersCount = safeExtract(lumaUsersResult, 0, true);
      const mentorUsersCount = safeExtract(mentorUsersResult, 0, true);
      const lumaEventUsersCount = safeExtract(lumaEventUsersResult, 0, true);
      const hubspotContactUsersCount = safeExtract(hubspotContactUsersResult, 0, true);
      const newUsersResponse = safeExtract(newUsersResult, 0, true);
      const previousPeriodUsersResponse = safeExtract(previousPeriodUsersResult, 0, true);
      const activeSessionsResponse = safeExtract(activeSessionsResult, 0, true);
      const previousSessionsResponse = safeExtract(previousSessionsResult, 0, true);

      // For arrays, provide empty arrays as defaults (passing false for isCount parameter)
      const activityLogsResponse = safeExtract(activityLogsResult, [], false);
      const usageDataResponse = safeExtract(usageDataResult, [], false);
      const activityDataResponse = safeExtract(activityDataResult, [], false);

      // Create placeholder activity logs if none were returned
      const placeholderActivityLogs = [
        {
          'user-name': 'System',
          action: 'Application started',
          timestamp: now.toString(),
        },
        {
          'user-name': 'Admin',
          action: 'Dashboard viewed',
          timestamp: (now - 3600).toString(),
        },
      ];

      // Use real activity logs if available, otherwise use placeholders
      const effectiveActivityLogs =
        Array.isArray(activityLogsResponse) && activityLogsResponse.length > 0
          ? activityLogsResponse
          : placeholderActivityLogs;

      // Calculate total users by summing all user type counts
      const totalUsersResponse =
        Number(memberUsersCount) +
        Number(businessUsersCount) +
        Number(lumaUsersCount) +
        Number(mentorUsersCount) +
        Number(lumaEventUsersCount) +
        Number(hubspotContactUsersCount);

      // Calculate growth percentages (with fallbacks to prevent NaN)
      const userGrowth = calculateGrowthPercentage(
        Number(newUsersResponse) || 0,
        Number(previousPeriodUsersResponse) || 0
      );

      const sessionGrowth = calculateGrowthPercentage(
        Number(activeSessionsResponse) || 0,
        Number(previousSessionsResponse) || 0
      );

      // Process usage data for chart
      const usageTrends = processUsageData(
        Array.isArray(usageDataResponse) ? usageDataResponse : [],
        oneMonthAgo,
        now
      );

      // Process activity data for chart
      const activityTrends = processActivityData(
        Array.isArray(activityDataResponse) ? activityDataResponse : [],
        oneMonthAgo,
        now
      );

      // TEMPORARY DEBUG: Check what's in activityTrends
      console.log('DEBUG - activityTrends array:', activityTrends);
      console.log('DEBUG - activityDataResponse length:', Array.isArray(activityDataResponse) ? activityDataResponse.length : 'not array');
      console.log('DEBUG - Sample activityDataResponse:', Array.isArray(activityDataResponse) ? activityDataResponse.slice(0, 3) : activityDataResponse);

      // Process activity logs
      const recentActivity = effectiveActivityLogs.map((log) => ({
        user: log['email'] || log['sg_id'] || log['billing_details']?.name || 'Unknown User',
        action:
          log['choice'] || (log['status'] === 'succeeded' ? 'Payment succeeded' : 'Item Modified'),
        time: formatTimestamp(log['timestamp'] || log['last_active'] || now),
      }));

      // Build a map of date -> users for drill-down
      const activityUsersByDate = {};
      if (Array.isArray(activityDataResponse)) {
        activityDataResponse.forEach(user => {
          if (!user.last_active) return;
          let ts = user.last_active;
          if (typeof ts === 'string' && /^\d+$/.test(ts)) ts = Number(ts);
          if (typeof ts === 'string') {
            const parsed = new Date(ts);
            if (!isNaN(parsed.getTime())) ts = Math.floor(parsed.getTime() / 1000);
          }
          if (typeof ts === 'number' && ts > 10000000000) ts = Math.floor(ts / 1000);
          const date = formatDate(ts);
          if (!activityUsersByDate[date]) activityUsersByDate[date] = [];
          activityUsersByDate[date].push(user);
        });
      }

      // Return the aggregated metrics
      const finalResult = {
        totalUsers: Number(totalUsersResponse) || 0,
        activeSessions: Number(activeSessionsResponse) || 0,
        newUsers: Number(newUsersResponse) || 0,
        userGrowth: userGrowth || 0,
        sessionGrowth: sessionGrowth || 0,
        registrationGrowth: userGrowth || 0, // Same as userGrowth in this case
        usageTrends: Array.isArray(usageTrends) ? usageTrends : [],
        recentActivity: Array.isArray(recentActivity) ? recentActivity : [],
        memberUsers: Number(memberUsersCount) || 0, // Include all user counts for detailed metrics
        businessUsers: Number(businessUsersCount) || 0,
        lumaUsers: Number(lumaUsersCount) || 0,
        mentorUsers: Number(mentorUsersCount) || 0,
        lumaEventUsers: Number(lumaEventUsersCount) || 0,
        hubspotContactUsers: Number(hubspotContactUsersCount) || 0,
        activityTrends: Array.isArray(activityTrends) ? activityTrends : [],
        activityRawUsers: Array.isArray(activityDataResponse) ? activityDataResponse : [],
        activityUsersByDate,
      };

      return finalResult;
    } catch (error) {
      console.error('Error in fetchDashboardMetrics:', error);
      // Return default fallback data
      return {
        totalUsers: 0,
        activeSessions: 0,
        newUsers: 0,
        userGrowth: 0,
        sessionGrowth: 0,
        registrationGrowth: 0,
        usageTrends: [],
        recentActivity: [],
        memberUsers: 0,
        businessUsers: 0,
        lumaUsers: 0,
        mentorUsers: 0,
        lumaEventUsers: 0,
        hubspotContactUsers: 0,
        activityTrends: [],
        activityRawUsers: [],
        activityUsersByDate: {},
      };
    }
  },

  /**
   * Fetch users with filtering, pagination and sorting
   * @param {Object} options - Query options
   * @param {number} options.page - Page number (1-based)
   * @param {number} options.limit - Results per page
   * @param {string} options.sortField - Field to sort by
   * @param {string} options.sortOrder - 'asc' or 'desc'
   * @param {Object} options.search - Search term (reserved for future implementation)
   * @param {Object} options.dateRange - Date range for filtering
   * @param {string} sessionId - User session ID for server-side API calls
   * @returns {Promise<Object>} User data with pagination info
   */
  async fetchUsers(
    {
      page = 1,
      limit = 20,
      sortField = 'created-at',
      sortOrder = 'desc',
      search = null, // { field, value }
      dateRange = null,
      userType = 'member', // Default to 'member'
    } = {},
    sessionId = null,
    isServer = true
  ) {
    const api = createAuthApiClient(isServer, sessionId);
    const skip = (page - 1) * limit;
    const validUserTypes = [
      'member',
      'business',
      'luma-user',
      'mentor',
      'luma-event-user',
      'hubspot-contact',
    ];
    let itemType = userType;
    // Validate userType against known types
    if (!validUserTypes.includes(userType)) {
      console.warn(`Invalid userType "${userType}" provided. Defaulting to "member".`);
      itemType = 'member'; // Default to member if invalid type
    }

    try {
      // Build query terms object
      const terms = {
        'item-type': `${itemType}`, // Use validated userType
      };

      // Add search if provided
      if (search && search.field && search.value) {
        // Add the search field and value directly to the terms
        terms[search.field] = search.value;
      }

      // Add date range if provided
      if (dateRange && dateRange.start && dateRange.end) {
        terms['greater-than-field'] = 'created-at';
        terms['greater-than-value'] = Math.floor(dateRange.start.getTime() / 1000).toString();
        terms['lesser-than-field'] = 'created-at';
        terms['lesser-than-value'] = Math.floor(dateRange.end.getTime() / 1000).toString();
      }

      // Get total count first
      const countResponse = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        count: 'true',
      });

      console.log('Count response:', countResponse);

      // Extract count from response
      const total = countResponse?.message || 0;

      // Then get the actual data
      const usersResponse = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        limit: limit,
        skip: skip,
        sort: { [sortField]: sortOrder === 'asc' ? 1 : -1 },
      });

      // Extract users from response
      const users = Array.isArray(usersResponse?.message) ? usersResponse.message : [];

      return {
        users,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error) {
      console.error('Error fetching users:', error);
      return {
        users: [],
        total: 0,
        page,
        limit,
        totalPages: 0,
      };
    }
  },

  /**
   * Fetch analytics data with date range filtering
   * @param {Object} options - Query options
   * @param {string} options.dateRange - Predefined range or custom
   * @param {Date} options.startDate - Custom start date
   * @param {Date} options.endDate - Custom end date
   * @param {string} sessionId - User session ID for server-side API calls
   * @returns {Promise<Object>} Analytics data
   */
  async fetchAnalytics(
    { dateRange = 'last30days', startDate = null, endDate = null } = {},
    sessionId = null
  ) {
    const api = createAuthApiClient(!!sessionId, sessionId);

    try {
      // Calculate start and end timestamps
      let start, end;

      if (startDate && endDate) {
        // Custom date range
        start = Math.floor(startDate.getTime() / 1000);
        end = Math.floor(endDate.getTime() / 1000);
      } else {
        // Predefined ranges
        const now = Math.floor(Date.now() / 1000);
        end = now;

        switch (dateRange) {
          case 'last7days':
            start = now - 7 * 24 * 60 * 60;
            break;
          case 'last30days':
            start = now - 30 * 24 * 60 * 60;
            break;
          case 'last90days':
            start = now - 90 * 24 * 60 * 60;
            break;
          default:
            start = now - 30 * 24 * 60 * 60; // Default 30 days
        }
      }

      const response = await api.post('admin-query', {
        choice: 'admin-query',
        terms: {
          'item-type': 'member', // Using member data as analytics since we know it exists
          'greater-than-field': 'created-at',
          'greater-than-value': start.toString(),
          'lesser-than-field': 'created-at',
          'lesser-than-value': end.toString(),
        },
        limit: 10000, // Get all data in the range
        sort: { 'created-at': 1 }, // Sort by time ascending
      });

      // Extract and process analytics data
      const analyticsData = Array.isArray(response?.message) ? response.message : [];

      // Process data into a format useful for analytics
      const result = {
        rawData: analyticsData,
        dailyCounts: processUsageData(analyticsData, start, end),
        total: analyticsData.length,
        timeRange: {
          start: formatDate(start),
          end: formatDate(end),
        },
      };

      return result;
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      return {
        rawData: [],
        dailyCounts: [],
        total: 0,
        timeRange: {
          start: null,
          end: null,
        },
      };
    }
  },

  /**
   * Fetch content items
   * @param {Object} options - Query options
   * @param {string} sessionId - User session ID for server-side API calls
   * @returns {Promise<Object>} Content items with pagination info
   */
  async fetchContent(
    {
      contentType = 'all',
      page = 1,
      limit = 20,
      sortField = 'created-at',
      sortOrder = 'desc',
      search = null,
    } = {},
    sessionId = null
  ) {
    const api = createAuthApiClient(!!sessionId, sessionId);
    const skip = (page - 1) * limit;

    try {
      // Build query terms
      const terms = {
        // Since there's no specific content type, use business for demo
        'item-type': 'business',
      };

      // Add content type filter if not 'all'
      if (contentType !== 'all') {
        terms['business-type'] = contentType;
      }

      // Add search if provided
      if (search) {
        terms['$text'] = { $search: search };
      }

      // Get total count
      const countResponse = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        count: 'true',
      });

      const total = countResponse?.message || 0;

      // Get the actual data
      const contentResponse = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        limit,
        skip,
        sort: { [sortField]: sortOrder === 'asc' ? 1 : -1 },
      });

      const items = Array.isArray(contentResponse?.message) ? contentResponse.message : [];

      return {
        items,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error) {
      console.error('Error fetching content:', error);
      return {
        items: [],
        total: 0,
        page,
        limit,
        totalPages: 0,
      };
    }
  },

  /**
   * Fetch system logs
   * @param {Object} options - Query options
   * @param {string} sessionId - User session ID for server-side API calls
   * @returns {Promise<Object>} System logs with pagination info
   */
  async fetchSystemLogs(
    { page = 1, limit = 50, logLevel = null, startDate = null, endDate = null } = {},
    sessionId = null
  ) {
    const api = createAuthApiClient(!!sessionId, sessionId);
    const skip = (page - 1) * limit;

    try {
      // Build query terms - using member data since we know it exists
      const terms = {
        'item-type': 'member',
      };

      // Add log level filter if provided
      if (logLevel) {
        terms['status'] = logLevel;
      }

      // Add date range if provided
      if (startDate && endDate) {
        terms['greater-than-field'] = 'created-at';
        terms['greater-than-value'] = Math.floor(startDate.getTime() / 1000).toString();
        terms['lesser-than-field'] = 'created-at';
        terms['lesser-than-value'] = Math.floor(endDate.getTime() / 1000).toString();
      }

      const response = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        limit,
        skip,
        sort: { 'created-at': -1 }, // Most recent first
      });

      const logs = Array.isArray(response?.message) ? response.message : [];

      // Get total count
      const countResponse = await api.post('admin-query', {
        choice: 'admin-query',
        terms: terms,
        count: 'true',
      });

      const total = countResponse?.message || 0;

      return {
        logs,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch (error) {
      console.error('Error fetching system logs:', error);
      return {
        logs: [],
        total: 0,
        page,
        limit,
        totalPages: 0,
      };
    }
  },

  /**
   * Fetch users active on a specific date (by last_active field)
   * @param {string} dateStr - Date string in YYYY-MM-DD format
   * @param {Object} options - Additional options (pagination, etc.)
   * @param {string} sessionId - Session ID for authenticated API calls
   * @returns {Promise<Object>} Users active on that date
   */
  async fetchUsersActiveOnDate(dateStr, { page = 1, limit = 50 } = {}, sessionId = null) {
    const api = createAuthApiClient(true, sessionId);
    // Parse the date string to get start and end timestamps (in seconds)
    const startDate = new Date(dateStr + 'T00:00:00Z');
    const endDate = new Date(dateStr + 'T23:59:59Z');
    const startTs = Math.floor(startDate.getTime() / 1000);
    const endTs = Math.floor(endDate.getTime() / 1000);
    const skip = (page - 1) * limit;
    try {
      const response = await api.post('admin-query', {
        choice: 'admin-query',
        terms: {
          'item-type': 'member',
          'greater-than-field': 'last_active',
          'greater-than-value': startTs.toString(),
          'lesser-than-field': 'last_active',
          'lesser-than-value': endTs.toString(),
        },
        limit,
        skip,
        sort: { 'last_active': -1 },
      });
      const users = Array.isArray(response?.message) ? response.message : [];
      return { users, page, limit };
    } catch (error) {
      console.error('Error fetching users active on date:', error);
      return { users: [], page, limit };
    }
  },
};
