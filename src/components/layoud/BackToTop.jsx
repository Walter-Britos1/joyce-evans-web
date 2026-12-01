import { useBackToTop } from '@/hooks/useBackToTop';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const { isVisible, scrollToTop } = useBackToTop();

  return (
    <div>
      <button
        onClick={scrollToTop}
        className={`z-30 fixed bottom-4 right-4 bg-[#E4215D] text-white p-2 rounded-full shadow-lg transition-all duration-500 transform hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        title='Volver al principio'
      >
        <ChevronUp className='w-8 h-8' />
      </button>
    </div>
  );
}
