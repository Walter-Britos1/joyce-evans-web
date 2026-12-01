import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';
import { useLanguage } from '@/context/LanguageContext';

export const useHomePublic = () => {
  const { lang } = useLanguage();

  const [home, setHome] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHome = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get(`/home?lang=${lang}`);
      setHome(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading home content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHome();
  }, [lang]);

  return { home, loading, error };
};
