import { useEffect, useMemo, useState } from 'react';
import axiosPublic from '@/api/axiosPublic';
import { buildRows, getRatio, DEFAULT_RATIO } from '@/utils/campaignLayout';

// true si la pantalla es de mobile (se actualiza al rotar o redimensionar)
function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint - 1}px)`;
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (event) => setIsMobile(event.matches);

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return isMobile;
}

export const useCampaingPublic = () => {
  const [campain, setCampain] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [measured, setMeasured] = useState({});

  const isMobile = useIsMobile();

  const fetchCampain = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axiosPublic.get('/campaigns');
      setCampain(res.data);
    } catch (err) {
      const message = err.response?.data?.message || 'Error loading campaigns content';

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampain();
  }, []);

  // Si el backend no manda width/height, se miden las fotos en el navegador
  useEffect(() => {
    const missing = campain.filter((item) => !(item.width && item.height));

    if (missing.length === 0) return;

    let cancelled = false;

    Promise.all(
      missing.map(
        (item) =>
          new Promise((resolve) => {
            const img = new Image();

            img.onload = () => resolve([item.id, img.naturalWidth / img.naturalHeight]);
            img.onerror = () => resolve([item.id, DEFAULT_RATIO]);
            img.src = item.image;
          })
      )
    ).then((entries) => {
      if (!cancelled) setMeasured(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, [campain]);

  // Hasta que todas las proporciones se conocen no se arma el layout (evita saltos)
  const ready = campain.every((item) => (item.width && item.height) || measured[item.id]);

  const images = useMemo(() => campain.map((item) => item.image), [campain]);

  const rows = useMemo(
    () =>
      ready
        ? buildRows(campain, (item) => getRatio(item, measured), isMobile ? 'mobile' : 'desktop')
        : [],
    [campain, measured, ready, isMobile]
  );

  return {
    campain,
    images,
    rows,
    loading: loading || !ready,
    error,
    fetchCampain,
  };
};
