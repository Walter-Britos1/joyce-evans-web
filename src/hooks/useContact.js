import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const useContact = () => {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContact = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/contact');

      // 🔥 devuelve un objeto (singleton)
      setContact(res.data ?? null);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading contact content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContact();
  }, []);

  return {
    contact,
    loading,
    error,
    fetchContact,
  };
};
