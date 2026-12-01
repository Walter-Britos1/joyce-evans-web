import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';
import { useLanguage } from '@/context/LanguageContext';

export const useMenu = () => {
  const { lang } = useLanguage();

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get(`/menu?lang=${lang}`);
      setMenuItems(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, [lang]);

  return { menuItems, loading, error };
};
