import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import NavBar from '@/components/layoud/NavBar';
import Home from '@/components/pages/Home';
import WorkShop from '@/components/pages/WorkShop';
import WorkShopDetails from '@/components/layoud/WorkShopDetails';
import DynamicPage from '@/components/pages/DynamicPage';
import BackToTop from '@/components/layoud/BackToTop';
import Footer from '@/components/layoud/Footer';
import { trackPageView } from '@/services/analytics';

function App() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <>
      <NavBar />

      <Routes>
        {/* Home */}
        <Route path='/' element={<Home />} />

        {/* Workshops */}
        <Route path='/workshops' element={<WorkShop />} />
        <Route path='/workshops/:slug' element={<WorkShopDetails />} />

        {/* Dynamic pages from DB */}
        <Route path='/:slug' element={<DynamicPage />} />
      </Routes>

      <BackToTop />
      <Footer />
    </>
  );
}

export default App;
