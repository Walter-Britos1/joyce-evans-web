import { useParams } from 'react-router-dom';
import { useMenu } from '@/hooks/useMenu';

import Portraits from './Portraits';
import Fashion from './Fashion';
import Press from './Press';
import Campaigns from './Campaigns';
import AboutUs from './AboutUs';
import ContactForm from './ContactForm';
import SkeletonMenu from '@/components/skeletons/SkeletonMenu';

export default function DynamicPage() {
  const { slug } = useParams();
  const { menuItems, loading } = useMenu();

  if (loading) {
    return <div className='text-center py-40'>Loading...</div>;
  }

  const currentPage = menuItems.find((item) => item.slug === slug);

  if (!currentPage) {
    return <SkeletonMenu />;
  }

  switch (currentPage.page_key) {
    case 'portraits':
      return <Portraits />;

    case 'fashion':
      return <Fashion />;

    case 'press':
      return <Press />;

    case 'campaigns':
      return <Campaigns />;

    case 'about':
      return <AboutUs />;

    case 'contact':
      return <ContactForm />;

    default:
      return <div className='text-center py-40 text-xl'>Page not found</div>;
  }
}
