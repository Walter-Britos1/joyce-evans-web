import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const useAboutUs = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/aboutme');

      // tu API devuelve un array
      setAbout(res.data?.[0] ?? null);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading about content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  return {
    about,
    loading,
    error,
    fetchAbout,
  };
};
