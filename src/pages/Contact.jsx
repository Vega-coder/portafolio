import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { PROFILE } from '../data/portfolioData';
import { validateContactForm } from '../utils/portfolioHelpers';
import Magnetic from '../components/motion/Magnetic';
import Reveal from '../components/motion/Reveal';

const INQUIRY_TYPES = [
  'Sistema Web / SaaS',
  'Sitio Corporativo',
  'E-commerce',
  'Consultoría Frontend',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedType, setSelectedType] = useState(INQUIRY_TYPES[0]);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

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

  const handleSelectType = (type) => {
    setSelectedType(type);
    if (!form.subject.trim() || INQUIRY_TYPES.includes(form.subject.trim())) {
      setForm((prev) => ({ ...prev, subject: type }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      Swal.fire({
        title: 'Correo directo',
        text: PROFILE.email,
        confirmButtonText: 'Entendido',
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      subject: form.subject.trim() || selectedType,
    };
    const validation = validateContactForm(payload);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const mailtoSubject = encodeURIComponent(`[${selectedType}] ${payload.subject}`);
    const mailtoBody = encodeURIComponent(
      `Hola ${PROFILE.shortName},\n\nSoy ${payload.name.trim()} (${payload.email.trim()}).\nTipo de proyecto: ${selectedType}\n\n${payload.message.trim()}`
    );

    Swal.fire({
      title: 'Mensaje listo',
      html: `Se abrirá tu cliente de correo para enviarlo a <strong>${PROFILE.email}</strong>.`,
      showCancelButton: true,
      confirmButtonText: 'Abrir correo',
      cancelButtonText: 'Cerrar',
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      }
      setForm(INITIAL_FORM);
      setErrors({});
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-12">
      <Reveal>
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs text-brand">Contacto</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Hablemos de tu proyecto
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Cuéntame qué necesitas construir o mejorar. Respondo normalmente en menos de 24 horas.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <Reveal className="lg:col-span-4 space-y-4" delay={60}>
          <div className="rounded-2xl border border-white/[0.09] bg-dark/70 backdrop-blur-sm p-6 space-y-5">
            <div>
              <p className="font-mono text-[11px] text-slate-400">Correo directo</p>
              <p className="text-sm font-medium text-white mt-1 break-all">
                {PROFILE.email}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-brand hover:text-brand-hover transition-colors"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copiado</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copiar dirección</span>
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <p className="font-mono text-[11px] text-slate-400">GitHub</p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-slate-200 hover:text-brand transition-colors"
              >
                <span>github.com/{PROFILE.handle}</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border-t border-white/[0.08] pt-4">
              <p className="font-mono text-[11px] text-slate-400">Modalidad</p>
              <p className="text-xs text-slate-200 mt-1">
                {PROFILE.location} · Remoto
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{PROFILE.availability}</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={120}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-white/[0.09] bg-dark/70 backdrop-blur-sm p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div className="space-y-2">
              <span className="block font-mono text-[11px] text-slate-400">
                Tipo de proyecto
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleSelectType(type)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                        active
                          ? 'border-brand bg-brand text-white font-semibold shadow-md shadow-brand/20'
                          : 'border-white/10 bg-darker/80 text-slate-300 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Tu nombre"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-darker/90 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors"
                />
                {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Correo
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="tu@correo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-darker/90 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors"
                />
                {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                Asunto
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder={selectedType}
                className="w-full px-3.5 py-2.5 rounded-xl bg-darker/90 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors"
              />
              {errors.subject && <p className="text-xs text-rose-400 mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                Detalles
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Qué problema quieres resolver, alcance aproximado o fechas..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-darker/90 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-brand transition-colors resize-y"
              />
              {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
            </div>

            <Magnetic>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold shadow-lg shadow-brand/25 transition-colors"
              >
                <FiSend className="w-3.5 h-3.5" />
                <span>Preparar mensaje</span>
              </button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
