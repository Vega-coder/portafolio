import { useEffect, useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';

/**
 * Sello editorial circular que rota suavemente al hacer scroll.
 */
const RotatingStamp = ({ label = 'EXPLORAR TRABAJO · VEGA · ', onClick }) => {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    let ticking = false;
    const updateAngle = () => {
      setAngle(window.scrollY * 0.22);
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateAngle);
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-24 h-24 rounded-full flex items-center justify-center text-ink hover:text-brand transition-colors"
      aria-label="Desplazar hacia los proyectos"
    >
      <svg
        viewBox="0 0 120 120"
        style={{ transform: `rotate(${angle}deg)` }}
        className="w-full h-full transition-transform duration-75"
      >
        <defs>
          <path
            id="stamp-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-current font-mono text-[10px] uppercase tracking-[0.22em]">
          <textPath href="#stamp-circle">{label}</textPath>
        </text>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center">
        <FiArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
      </span>
    </button>
  );
};

export default RotatingStamp;
