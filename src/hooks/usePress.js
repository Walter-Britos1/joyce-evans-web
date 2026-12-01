import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const usePressPublic = () => {
  const [press, setPress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPress = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/press');
      setPress(res.data);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading press content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPress();
  }, []);

  return {
    press,
    loading,
    error,
    fetchPress,
  };
};
