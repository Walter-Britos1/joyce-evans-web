import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const usePortraitsPublic = () => {
  const [portraits, setPortraits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortraits = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/portraits');
      setPortraits(res.data);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading portraits content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortraits();
  }, []);

  return {
    portraits,
    loading,
    error,
    fetchPortraits,
  };
};
