import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';

export const useLogoPublic = () => {
  const [logo, setLogo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLogo = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/logo');

      // backend devuelve array → usamos el primero
      const activeLogo = res.data?.[0] || null;

      setLogo(activeLogo);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading website logo';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogo();
  }, []);

  return {
    logo,
    loading,
    error,
    fetchLogo,
  };
};
