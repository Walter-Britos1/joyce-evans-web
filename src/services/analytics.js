import { getVisitorId } from '@/utils/visitor';

const ANALYTICS_ENDPOINT = import.meta.env.VITE_API_URL;

export const trackPageView = async (path) => {
  try {
    await fetch(`${ANALYTICS_ENDPOINT}/analytic/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        visitorId: getVisitorId(),
        path,
      }),
    });
  } catch (error) {
    console.error('Tracking error:', error);
  }
};
