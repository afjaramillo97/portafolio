/**
 * Sobreplano: the 12 specs up to the public demo (all done; source: /specs in the repository)
 * and what comes next. Advance "what's next" by changing `status` in `nextUp`.
 */
export type SpecStatus = 'done' | 'next' | 'planned';

type Localized = { es: string; en: string };

export const specs: { n: string; status: SpecStatus; title: Localized }[] = [
  { n: '01', status: 'done', title: { es: 'Fundaciones de Python', en: 'Python foundations' } },
  { n: '02', status: 'done', title: { es: 'Esquema v1', en: 'Schema v1' } },
  { n: '03', status: 'done', title: { es: 'API de proyectos', en: 'Projects API' } },
  { n: '04', status: 'done', title: { es: 'Primer scraper', en: 'First scraper' } },
  { n: '05', status: 'done', title: { es: 'Scraper en AWS', en: 'Scraper on AWS' } },
  { n: '06', status: 'done', title: { es: 'Datos confiables y segunda constructora', en: 'Reliable data and a second developer' } },
  { n: '07', status: 'done', title: { es: 'API de lectura', en: 'Read API' } },
  { n: '08', status: 'done', title: { es: 'Asesor con LangGraph y tools', en: 'LangGraph advisor with tools' } },
  { n: '09', status: 'done', title: { es: 'Evals', en: 'Evals' } },
  { n: '10', status: 'done', title: { es: 'Guardrails contra prompt injection', en: 'Prompt-injection guardrails' } },
  {
    n: '11',
    status: 'done',
    title: { es: 'Frontend: búsqueda, ficha, comparador y asesor', en: 'Frontend: search, detail, comparison and advisor' },
  },
  { n: '12', status: 'done', title: { es: 'Despliegue y demo pública', en: 'Deploy and public demo' } },
];

/** After the demo, in order. `n` is null for work without a spec number. */
export const nextUp: { n: string | null; status: Exclude<SpecStatus, 'done'>; title: Localized }[] = [
  { n: null, status: 'next', title: { es: 'Precios vigentes', en: 'Current prices only' } },
  { n: '13', status: 'planned', title: { es: 'Cierre financiero completo', en: 'Full financial closing' } },
  { n: '14', status: 'planned', title: { es: 'Normas y subsidios con RAG', en: 'Rules and subsidies with RAG' } },
  { n: '15', status: 'planned', title: { es: 'Precio por m² por zona', en: 'Price per m² by zone' } },
  { n: '16', status: 'planned', title: { es: 'Ficha ampliada', en: 'Extended project detail' } },
  { n: '17', status: 'planned', title: { es: 'Señales del histórico y alertas', en: 'Price signals and alerts' } },
];
