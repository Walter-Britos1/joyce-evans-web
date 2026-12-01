import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const useFashionPublic = () => {
  const [fashion, setFashion] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFashion = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/fashion');
      setFashion(res.data);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading fashion content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFashion();
  }, []);

  return {
    fashion,
    loading,
    error,
    fetchFashion,
  };
};
