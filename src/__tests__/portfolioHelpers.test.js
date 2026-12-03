import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/portfolioData';
import {
  filterProjects,
  getFeaturedProjects,
  validateContactForm,
} from '../utils/portfolioHelpers';

describe('filterProjects', () => {
  it('returns all projects including systime when category is Todos and query is empty', () => {
    const all = filterProjects(PROJECTS, 'Todos', '');
    expect(all).toHaveLength(PROJECTS.length);
    expect(all.some((p) => p.id === 'systime')).toBe(true);
  });

  it('filters projects by category', () => {
    const fullStack = filterProjects(PROJECTS, 'Full Stack', '');
    expect(fullStack.length).toBeGreaterThan(0);
    expect(fullStack.every((p) => p.category === 'Full Stack')).toBe(true);
  });

  it('filters projects by technology or keyword case-insensitively', () => {
    const result = filterProjects(PROJECTS, 'Todos', 'typescript');
    expect(result.some((p) => p.id === 'sentinel-urbano-ia')).toBe(true);
    expect(result.some((p) => p.id === 'systime')).toBe(true);
  });

  it('combines category and search query filters', () => {
    const result = filterProjects(PROJECTS, 'Full Stack', 'vitest');
    expect(result.some((p) => p.id === 'ocaplus')).toBe(true);
    expect(result.some((p) => p.id === 'canres-viandes')).toBe(true);
    expect(result.every((p) => p.category === 'Full Stack')).toBe(true);
  });
});

describe('getFeaturedProjects', () => {
  it('returns only projects flagged as featured', () => {
    const featured = getFeaturedProjects(PROJECTS);
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.featured === true)).toBe(true);
  });
});

describe('validateContactForm', () => {
  it('rejects empty or invalid fields', () => {
    const result = validateContactForm({
      name: 'A',
      email: 'correo-invalido',
      subject: 'Hi',
      message: 'Corto',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.subject).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it('accepts a valid contact payload', () => {
    const result = validateContactForm({
      name: 'Carlos Pérez',
      email: 'carlos@ejemplo.com',
      subject: 'Cotización de sistema web',
      message: 'Hola Alejandro, me gustaría cotizar una plataforma web en React.',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });
});
