/**
 * Datos de muestra del styleguide. No tocan la base de datos: cada
 * componente se renderiza con props escritas a mano para enseñar todas sus
 * variantes (con y sin portada, destacado, nuevo, popular…).
 *
 * Los slugs empiezan por "styleguide-" a propósito: no existen en el CMS,
 * así que cualquier petición real con ellos (p. ej. la descarga) devuelve
 * 404 antes de escribir nada.
 */
import { type ResourceCategory } from "@prisma/client";

import { type PostListItem } from "@/features/blog/types";
import { type ProjectListItem } from "@/features/projects/types";
import { type ServiceListItem } from "@/features/services/types";
import { type ResourceCardData } from "@/features/resources/ResourceCard/ResourceCard";
import { type TopResource } from "@/features/resources/catalog/CatalogAside";
import { type InventoryFile } from "@/features/resources/detail/FileInventory";

const DAY = 24 * 60 * 60 * 1000;
const cover = (seed: string) => `https://picsum.photos/seed/${seed}/800/500`;

export const POSTS: PostListItem[] = [
  {
    id: "sg-post-1",
    slug: "styleguide-core-web-vitals",
    title: "Core Web Vitals sin dolor: guía práctica",
    excerpt: "Cómo medir, priorizar y arreglar LCP, INP y CLS en un proyecto Next.js real.",
    coverUrl: cover("sg-post-1"),
    tags: ["Performance", "SEO", "Next.js"],
    readMinutes: 8,
    dateLabel: "12 dic 2026",
  },
  {
    id: "sg-post-2",
    slug: "styleguide-seo-ia",
    title: "SEO para la era de la IA",
    excerpt: "llms.txt, datos estructurados y contenido que los buscadores con IA citan.",
    coverUrl: null,
    tags: ["SEO", "IA"],
    readMinutes: 6,
    dateLabel: "3 dic 2026",
  },
  {
    id: "sg-post-3",
    slug: "styleguide-design-tokens",
    title: "Design tokens que escalan",
    excerpt: "De variables sueltas a un sistema: color, tipografía, forma y movimiento.",
    coverUrl: cover("sg-post-3"),
    tags: ["Diseño", "CSS"],
    readMinutes: 5,
    dateLabel: "20 nov 2026",
  },
  {
    id: "sg-post-4",
    slug: "styleguide-wallets",
    title: "UX de wallets para humanos",
    excerpt: null,
    coverUrl: null,
    tags: ["Web3"],
    readMinutes: 4,
    dateLabel: "2 nov 2026",
  },
];

export const PROJECTS: ProjectListItem[] = [
  {
    id: "sg-project-1",
    slug: "styleguide-dashboard",
    title: "Dashboard de analítica",
    summary: "Panel en tiempo real con embudos, cohortes y exportación de leads.",
    coverUrl: cover("sg-project-1"),
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    repoUrl: "https://github.com/",
    category: "Aplicación web",
    kind: "Proyecto personal",
  },
  {
    id: "sg-project-2",
    slug: "styleguide-dapp",
    title: "dApp de votación",
    summary: "Votaciones on-chain con firma sin gas y una interfaz clara para no expertos.",
    coverUrl: null,
    stack: ["Solidity", "React", "wagmi"],
    featured: false,
    repoUrl: null,
    category: null,
    kind: "Cliente",
  },
  {
    id: "sg-project-3",
    slug: "styleguide-landing",
    title: "Landing de alto rendimiento",
    summary: "Lighthouse 100 en las cuatro categorías y +38 % de conversión.",
    coverUrl: cover("sg-project-3"),
    stack: ["Astro", "Figma"],
    featured: false,
    repoUrl: "https://github.com/",
    category: "Sitio web",
    kind: null,
  },
];

export const SERVICES: ServiceListItem[] = [
  {
    id: "sg-service-1",
    slug: "styleguide-web",
    title: "Desarrollo web",
    summary: "Sitios y apps rápidos, accesibles y fáciles de mantener.",
    icon: "⚡",
    priceLabel: "$900",
    features: ["Next.js", "SEO técnico", "CMS"],
  },
  {
    id: "sg-service-2",
    slug: "styleguide-ux",
    title: "Diseño UX/UI",
    summary: "Interfaces claras basadas en investigación y prototipos.",
    icon: "🎨",
    priceLabel: null,
    features: ["Figma", "Design system"],
  },
  {
    id: "sg-service-3",
    slug: "styleguide-audit",
    title: "Auditoría SEO",
    summary: "Diagnóstico técnico con un plan de acción priorizado.",
    icon: null,
    priceLabel: "$300",
    features: [],
  },
];

const recent = new Date(Date.now() - 3 * DAY).toISOString();
const old = new Date(Date.now() - 120 * DAY).toISOString();

/** Una card por categoría, alternando sellos (nuevo / popular) y portadas. */
const RESOURCE_SEEDS: Array<{
  category: ResourceCategory;
  title: string;
  downloads: number;
  fresh?: boolean;
  withCover?: boolean;
  types?: string[];
  size?: string;
}> = [
  {
    category: "WEB",
    title: "Checklist SEO técnico",
    downloads: 412,
    withCover: true,
    types: ["pdf", "md"],
    size: "1,2 MB",
  },
  { category: "DISENO", title: "Kit de UI en Figma", downloads: 38, fresh: true, types: ["fig"] },
  { category: "IA", title: "Prompts para copywriting", downloads: 156, fresh: true },
  {
    category: "APPS",
    title: "Plantilla de PRD",
    downloads: 12,
    withCover: true,
    types: ["docx", "pdf"],
  },
  { category: "BLOCKCHAIN", title: "Guía de wallets", downloads: 0, types: ["pdf"] },
  {
    category: "MARKETING",
    title: "Calendario de contenidos",
    downloads: 97,
    types: ["xlsx", "csv"],
    size: "240 KB",
  },
  { category: "OTRO", title: "Pack de iconos", downloads: 5, types: ["zip", "svg"] },
];

export const RESOURCES: ResourceCardData[] = RESOURCE_SEEDS.map((r, i) => ({
  slug: `styleguide-recurso-${i + 1}`,
  title: r.title,
  summary: "Recurso de muestra para el styleguide: así se ve el resumen en la card.",
  category: r.category,
  coverUrl: r.withCover ? cover(`sg-res-${i + 1}`) : null,
  downloadCount: r.downloads,
  fileCount: r.types?.length ?? 1,
  fileTypes: r.types ?? null,
  fileSize: r.size ?? null,
  publishedAt: r.fresh ? recent : old,
}));

export const CATEGORY_COUNTS: Partial<Record<ResourceCategory, number>> = {
  WEB: 6,
  DISENO: 4,
  IA: 3,
  APPS: 2,
  BLOCKCHAIN: 2,
  MARKETING: 1,
};

export const TOP_RESOURCES: TopResource[] = RESOURCES.slice(0, 3).map((r) => ({
  slug: r.slug,
  title: r.title,
  coverUrl: null,
  category: r.category,
  downloadCount: r.downloadCount,
}));

export const INVENTORY_FILES: InventoryFile[] = [
  {
    id: "sg-file-1",
    label: "Guía principal",
    fileName: "checklist-seo.pdf",
    mimeType: "application/pdf",
    sizeBytes: 1_240_000,
  },
  {
    id: "sg-file-2",
    label: "Plantilla editable",
    fileName: "kit-ui.fig",
    mimeType: null,
    sizeBytes: 8_400_000,
  },
  {
    id: "sg-file-3",
    label: "Hoja de seguimiento",
    fileName: "seguimiento.xlsx",
    mimeType: null,
    sizeBytes: 86_000,
  },
  {
    id: "sg-file-4",
    label: "Código de ejemplo",
    fileName: "ejemplo.tsx",
    mimeType: "text/plain",
    sizeBytes: 4_200,
  },
  {
    id: "sg-file-5",
    label: "Todo en un zip",
    fileName: "pack-completo.zip",
    mimeType: "application/zip",
    sizeBytes: null,
  },
];

export const SAMPLE_MARKDOWN = `
## Introducción

Este bloque se renderiza con el **mismo pipeline** que los artículos del blog
(remark + rehype), con *énfasis*, [enlaces](/blog) y \`código en línea\`.

### Listas

- Elemento con **negrita**
- Elemento con \`código\`
  - Subelemento

1. Primer paso
2. Segundo paso

### Código

\`\`\`ts
export function greet(name: string): string {
  return \`Hola, \${name}\`;
}
\`\`\`

## Citas y tablas

> El rendimiento es una funcionalidad.

| Métrica | Objetivo |
| ------- | -------- |
| LCP     | < 2,5 s  |
| INP     | < 200 ms |
| CLS     | < 0,1    |
`;

export const TREND_DATA = Array.from({ length: 14 }, (_, i) => ({
  day: `${i + 1} dic`,
  count: Math.round(40 + 25 * Math.sin(i / 2) + i * 4),
}));

export const DEVICES_DATA = [
  { name: "desktop", value: 58 },
  { name: "mobile", value: 36 },
  { name: "tablet", value: 6 },
];

export const FUNNEL_DATA = {
  visitors: 4820,
  resourceViews: 1310,
  leads: 284,
  downloads: 251,
  contacts: 19,
};

export const LEAD_RESOURCES = [
  { id: "sg-lead-1", title: "Checklist SEO técnico", count: 142 },
  { id: "sg-lead-2", title: "Kit de UI en Figma", count: 88 },
  { id: "sg-lead-3", title: "Prompts para copywriting", count: 54 },
];
