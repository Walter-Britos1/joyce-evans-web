import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';
import { useLanguage } from '@/context/LanguageContext';

export const useFooter = () => {
  const { lang } = useLanguage();

  const [footer, setFooter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFooter = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get(`/footer?lang=${lang}`);
      setFooter(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading footer content');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFooter();
  }, [lang]);

  return { footer, loading, error };
};
