import { useEffect, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';
import { useLanguage } from '@/context/LanguageContext';

export const useWorkshops = () => {
  const { lang } = useLanguage();

  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWorkshops = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get(`/workshops?lang=${lang}`);

      const publishedWorkshops = res.data.filter((workshop) => workshop.published === true);

      setWorkshops(publishedWorkshops);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading workshops');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkshops();
  }, [lang]);

  return { workshops, loading, error };
};
