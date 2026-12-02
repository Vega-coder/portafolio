import { useState } from 'react';
import { FiCheck, FiCopy, FiGithub, FiSend } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { PROFILE } from '../../data/portfolioData';
import { validateContactForm } from '../../utils/portfolioHelpers';
import Reveal from '../motion/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const ContactUplinkSection = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  const filledSteps = [
    form.name.trim().length >= 2,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
    form.subject.trim().length >= 3,
    form.message.trim().length >= 10,
  ].filter(Boolean).length;

  const progressPct = Math.round((filledSteps / 4) * 100);
  const activeSegments = Math.round((filledSteps / 4) * 20);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      Swal.fire({
        title: 'Frecuencia directa',
        text: PROFILE.email,
        confirmButtonText: 'Entendido',
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Uplink Portafolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Hola ${PROFILE.name},\n\nIndicativo: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
    );

    Swal.fire({
      title: 'Transmisión lista',
      html: `Se abrirá tu cliente de correo para enviar la señal a <strong>${PROFILE.email}</strong>.`,
      showCancelButton: true,
      confirmButtonText: 'Transmitir ahora',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      }
      setForm(INITIAL_FORM);
      setErrors({});
    });
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-8 py-20 space-y-8 scroll-mt-20">
      <Reveal>
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-[40px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
            CONTÁCTAME
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Respondo en menos de 24 horas hábiles · También puedes escribir directo por correo o GitHub.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2A0E61] bg-[#0d0225]/70 text-xs font-mono text-cyan-300 hover:border-cyan-400 transition-colors"
            >
              {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-400" /> : <FiCopy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Correo copiado' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#2A0E61] bg-[#0d0225]/70 text-xs font-mono text-slate-300 hover:border-purple-400 hover:text-white transition-colors"
            >
              <FiGithub className="w-3.5 h-3.5" />
              <span>@{PROFILE.handle}</span>
            </a>
          </div>
        </div>
      </Reveal>

      {/* SECURE UPLINK Terminal */}
      <Reveal delay={80}>
        <div className="relative rounded-2xl border border-[#4b3a9a]/70 bg-[#0a0620]/85 backdrop-blur-md p-6 sm:p-8 shadow-[0_0_40px_rgba(37,27,122,0.35)]">
          {/* Corner reticle brackets */}
          <span aria-hidden="true" className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400/70" />
          <span aria-hidden="true" className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400/70" />
          <span aria-hidden="true" className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400/70" />
          <span aria-hidden="true" className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400/70" />

          {/* Top Terminal Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A0E61] pb-4 mb-6 font-mono text-xs">
            <div className="flex items-center gap-2 text-purple-300">
              <span className="text-cyan-400">{'//'}</span>
              <span className="tracking-widest uppercase font-semibold">SECURE UPLINK</span>
            </div>

            <span
              className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-[11px] ${
                filledSteps === 4
                  ? 'border-cyan-400/50 bg-cyan-500/10 text-cyan-300'
                  : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                  filledSteps === 4 ? 'bg-cyan-400' : 'bg-emerald-400'
                }`}
              />
              {filledSteps === 4 ? 'SIGNAL LOCKED' : 'STANDBY'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Form */}
            <form onSubmit={handleSubmit} noValidate className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="uplink-name" className="block font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-1.5">
                    Indicativo (Nombre)
                  </label>
                  <input
                    id="uplink-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Tu nombre"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030014]/85 border border-[#4b3a9a]/60 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="uplink-email" className="block font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-1.5">
                    Frecuencia (Correo)
                  </label>
                  <input
                    id="uplink-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="tu@correo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#030014]/85 border border-[#4b3a9a]/60 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="uplink-subject" className="block font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-1.5">
                  Asunto de misión
                </label>
                <input
                  id="uplink-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Ej: Desarrollo web, sistema POS o colaboración"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030014]/85 border border-[#4b3a9a]/60 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
                {errors.subject && <p className="text-xs text-rose-400 mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="uplink-message" className="block font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-1.5">
                  Transmisión
                </label>
                <textarea
                  id="uplink-message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Cuéntame sobre tu proyecto, objetivos o plazos..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#030014]/85 border border-[#4b3a9a]/60 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-y"
                />
                {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs font-semibold hover:opacity-90 shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all"
                >
                  <FiSend className="w-3.5 h-3.5" />
                  <span>Transmitir</span>
                </button>

                <span className="font-mono text-[11px] text-slate-400">
                  {filledSteps}/4 canales listos
                </span>
              </div>
            </form>

            {/* Right Isometric Wireframe Comm-Tower SVG */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-[#2A0E61] bg-[#030014]/65 p-5">
              <svg viewBox="0 0 200 220" className="w-44 h-48" aria-hidden="true">
                {/* Base deck */}
                <polygon
                  points="100,165 160,185 100,205 40,185"
                  fill="#150f3f"
                  stroke="#8b6cff"
                  strokeWidth="1.5"
                />
                <polygon
                  points="100,150 140,165 100,180 60,165"
                  fill="#251b7a"
                  stroke="#8b6cff"
                  strokeWidth="1.3"
                />
                {/* Tower lattice */}
                <line x1="78" y1="162" x2="94" y2="54" stroke="#8b6cff" strokeWidth="1.5" />
                <line x1="122" y1="162" x2="106" y2="54" stroke="#8b6cff" strokeWidth="1.5" />
                <line x1="100" y1="170" x2="100" y2="34" stroke="#4b3a9a" strokeWidth="1.5" />

                {/* Cross braces */}
                <line x1="82" y1="138" x2="118" y2="138" stroke="#4b3a9a" strokeWidth="1.2" />
                <line x1="86" y1="112" x2="114" y2="112" stroke="#4b3a9a" strokeWidth="1.2" />
                <line x1="90" y1="86" x2="110" y2="86" stroke="#4b3a9a" strokeWidth="1.2" />

                {/* Progressive cyan signal nodes (light up with filledSteps) */}
                <circle
                  cx="100"
                  cy="138"
                  r="4.5"
                  fill={filledSteps >= 1 ? '#22d3ee' : '#1e1b4b'}
                  stroke="#8b6cff"
                />
                <circle
                  cx="100"
                  cy="112"
                  r="4.5"
                  fill={filledSteps >= 2 ? '#22d3ee' : '#1e1b4b'}
                  stroke="#8b6cff"
                />
                <circle
                  cx="100"
                  cy="86"
                  r="4.5"
                  fill={filledSteps >= 3 ? '#22d3ee' : '#1e1b4b'}
                  stroke="#8b6cff"
                />
                <circle
                  cx="100"
                  cy="32"
                  r="6"
                  fill={filledSteps >= 4 ? '#a5f3fc' : '#251b7a'}
                  stroke={filledSteps >= 4 ? '#22d3ee' : '#8b6cff'}
                  strokeWidth="1.8"
                />

                {/* Signal waves when ready */}
                {filledSteps >= 2 && (
                  <path
                    d="M84 32 Q100 16 116 32"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    opacity="0.7"
                  />
                )}
                {filledSteps >= 4 && (
                  <path
                    d="M74 26 Q100 2 126 26"
                    fill="none"
                    stroke="#a5f3fc"
                    strokeWidth="1.5"
                    opacity="0.9"
                  />
                )}
              </svg>

              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mt-1">
                {filledSteps === 4 ? 'Antena en máxima potencia' : 'Torre de enlace'}
              </p>
            </div>
          </div>

          {/* 20-Segment Payload Progress Bar */}
          <div className="mt-6 pt-4 border-t border-[#2A0E61] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
              {filledSteps === 4 ? 'PAYLOAD READY' : 'AWAITING PAYLOAD'} · {progressPct}%
            </span>

            <div
              className="grid gap-1 w-full sm:w-80"
              style={{ gridTemplateColumns: 'repeat(20, minmax(0, 1fr))' }}
            >
              {Array.from({ length: 20 }, (_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-[2px] transition-colors duration-200 ${
                    i < activeSegments
                      ? 'bg-gradient-to-t from-purple-500 to-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]'
                      : 'bg-[#150f3f]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default ContactUplinkSection;
