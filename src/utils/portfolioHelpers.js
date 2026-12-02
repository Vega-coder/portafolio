/**
 * Filtra los proyectos por categoría y texto de búsqueda (título, resumen o tecnologías).
 * @param {Array} projects
 * @param {string} category
 * @param {string} query
 * @returns {Array}
 */
export function filterProjects(projects, category = 'Todos', query = '') {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      !category || category === 'Todos' || project.category === category;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchableText = [
      project.title,
      project.subtitle,
      project.summary,
      project.category,
      ...(project.tech || []),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Retorna únicamente los proyectos destacados para la portada.
 * @param {Array} projects
 * @returns {Array}
 */
export function getFeaturedProjects(projects) {
  return projects.filter((project) => Boolean(project.featured));
}

/**
 * Valida los campos del formulario de contacto.
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {{ valid: boolean, errors: Record<string, string> }}
 */
export function validateContactForm(values) {
  const errors = {};
  const name = (values?.name || '').trim();
  const email = (values?.email || '').trim();
  const subject = (values?.subject || '').trim();
  const message = (values?.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (subject.length < 3) {
    errors.subject = 'Escribe un asunto breve para tu mensaje.';
  }

  if (message.length < 10) {
    errors.message = 'Cuéntame un poco más sobre tu proyecto (mínimo 10 caracteres).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
