/**
 * Shared word lists. Used by check-anti-slop.mjs (site copy) and
 * article-check.mjs (blog posts and studio drafts).
 */
export const FORBIDDEN_PHRASES = [
  // Spanish AI-slop clichés (Brandbook p. 33 + editorial rubric)
  'disruptivo',
  'disruptiva',
  'revolucionario',
  'revolucionaria',
  'sinergia',
  'de vanguardia',
  'llevar al siguiente nivel',
  'apasionado por la tecnología',
  'transformando el futuro',
  'en el vertiginoso mundo',
  // English AI-slop clichés
  'delve',
  'game-changer',
  'unleash',
  'tapestry',
  'cutting-edge',
  'crafting digital experiences',
  'passionate software engineer',
  'seamless',
  'leverage',
  'elevate your',
  'potenciar',
  'apasionado',
  'let us talk',
  // Design-process jargon leaking into visible copy
  'estilo remotion',
  'remotion-style',
  '· scrollytelling',
  'sistema visual de zero law lab',
  // Typos observed in legacy PDFs / earlier drafts
  'anthorpic',
  'ajustada ajustadas',
  'ruters',
];

export const FORBIDDEN_STYLE_TOKENS = [
  'bg-gradient-',
  'backdrop-blur-xl',
  'shadow-2xl',
];
