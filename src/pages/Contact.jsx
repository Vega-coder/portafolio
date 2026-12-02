import { useState } from 'react';
import { FiCheck, FiCopy, FiGithub, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { PROFILE } from '../data/portfolioData';
import { validateContactForm } from '../utils/portfolioHelpers';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      Swal.fire({
        title: 'Correo de contacto',
        text: PROFILE.email,
        icon: 'info',
        confirmButtonText: 'Entendido',
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateContactForm(form);

    if (!validation.valid) {
      setErrors(validation.errors);
      Swal.fire({
        title: 'Revisa los campos',
        text: 'Por favor completa correctamente los campos requeridos antes de enviar.',
        icon: 'warning',
        confirmButtonText: 'Corregir',
      });
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Portafolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Hola ${PROFILE.shortName},\n\nSoy ${form.name.trim()} (${form.email.trim()}).\n\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    Swal.fire({
      title: 'Mensaje listo para enviar',
      html: `Se abrirá tu cliente de correo para enviar el mensaje a <strong>${PROFILE.email}</strong>.`,
      icon: 'success',
      showCancelButton: true,
      confirmButtonText: 'Abrir correo',
      cancelButtonText: 'Solo cerrar',
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = mailtoUrl;
      }
      setForm(INITIAL_FORM);
      setErrors({});
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-brand">
          Contacto
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Trabajemos juntos
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          ¿Necesitas una aplicación web a medida, un sistema administrativo o mejorar un
          producto existente? Escríbeme y conversemos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Direct channels */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-dark/80 p-6 space-y-5">
            <h2 className="text-lg font-bold text-white">Canales directos</h2>

            <div className="rounded-xl bg-darker border border-slate-800 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-brand">
                <FiMail className="w-4 h-4" />
                <span>Correo electrónico</span>
              </div>
              <p className="text-sm font-semibold text-slate-200 break-all">
                {PROFILE.email}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-brand transition-colors pt-1"
              >
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Correo copiado</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl bg-darker border border-slate-800 hover:border-brand/60 p-4 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-brand">
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
              </div>
              <p className="text-sm font-semibold text-slate-200 mt-1">
                github.com/{PROFILE.handle}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Revisa repositorios públicos y actividad reciente.
              </p>
            </a>

            <div className="rounded-xl bg-darker border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-brand">
                <FiMapPin className="w-4 h-4" />
                <span>Ubicación y modalidad</span>
              </div>
              <p className="text-sm font-semibold text-slate-200 mt-1">
                {PROFILE.location}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{PROFILE.availability}</p>
            </div>
          </div>
        </aside>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-slate-800 bg-dark/80 p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-bold text-slate-300 mb-1.5">
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Tu nombre"
                className="w-full px-4 py-2.5 rounded-xl bg-darker border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors"
              />
              {errors.name && (
                <p className="text-xs text-rose-400 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold text-slate-300 mb-1.5">
                Correo
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="tu@correo.com"
                className="w-full px-4 py-2.5 rounded-xl bg-darker border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-300 mb-1.5">
              Asunto
            </label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={handleChange('subject')}
              placeholder="Ej: Desarrollo de aplicación web o cotización"
              className="w-full px-4 py-2.5 rounded-xl bg-darker border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors"
            />
            {errors.subject && (
              <p className="text-xs text-rose-400 mt-1">{errors.subject}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-bold text-slate-300 mb-1.5">
              Mensaje
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={form.message}
              onChange={handleChange('message')}
              placeholder="Cuéntame brevemente qué quieres construir, tiempos estimados o requerimientos..."
              className="w-full px-4 py-3 rounded-xl bg-darker border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand transition-colors resize-y"
            />
            {errors.message && (
              <p className="text-xs text-rose-400 mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-lg shadow-brand/25 transition-all"
          >
            <FiSend className="w-4 h-4" />
            <span>Preparar mensaje</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
