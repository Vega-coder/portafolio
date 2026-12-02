import { useState } from 'react';

/**
 * Mascota espacial flotante en esquina inferior derecha que invita a ir a Contacto.
 */
const ContactMascotFab = ({ showHint, onNavigateContact }) => {
  const [hovered, setHovered] = useState(false);
  const bubbleVisible = hovered || showHint;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {bubbleVisible && (
        <div className="px-3 py-1.5 rounded-full border border-cyan-400/40 bg-[#0d0225]/95 backdrop-blur-md text-[11px] font-medium text-cyan-200 shadow-lg shadow-purple-950/60 animate-reveal">
          ✦ ¡Toca para contactar!
        </div>
      )}

      <button
        type="button"
        onClick={onNavigateContact}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Ir a la sección de contacto"
        className="group relative w-14 h-14 rounded-full border border-[#7042f861] bg-[#0d0225]/90 backdrop-blur-md flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:scale-110 transition-transform animate-float-bob"
      >
        <svg viewBox="0 0 64 64" className="w-10 h-10" aria-hidden="true">
          {/* Little horns */}
          <path d="M18 18 L12 8 L24 14 Z" fill="#a855f7" />
          <path d="M46 18 L52 8 L40 14 Z" fill="#a855f7" />
          {/* Cute cosmic alien body */}
          <ellipse cx="32" cy="35" rx="18" ry="17" fill="#22d3ee" />
          <ellipse cx="32" cy="39" rx="13" ry="11" fill="#67e8f9" opacity="0.55" />
          {/* Eyes */}
          <circle cx="25" cy="31" r="3.6" fill="#030014" />
          <circle cx="39" cy="31" r="3.6" fill="#030014" />
          <circle cx="26" cy="29.8" r="1.3" fill="#ffffff" />
          <circle cx="40" cy="29.8" r="1.3" fill="#ffffff" />
          {/* Smile */}
          <path
            d="M27 39 Q32 43 37 39"
            stroke="#030014"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </button>
    </div>
  );
};

export default ContactMascotFab;
