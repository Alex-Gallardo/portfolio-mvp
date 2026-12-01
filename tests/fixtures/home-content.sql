INSERT INTO "Resource" (
  "id", "slug", "title", "summary", "content", "coverUrl", "category", "downloadCount", "createdAt", "updatedAt"
)
SELECT
  'test-home-resource-' || n,
  'recurso-de-prueba-' || n,
  (ARRAY[
    'Kit de componentes accesibles para interfaces responsivas',
    'Plantilla de diseño', 'Checklist de SEO técnico', 'Guía de tipografía',
    'Patrones para formularios', 'Plantilla de documentación'
  ])[n],
  'Incluye archivos editables, ejemplos y notas para adaptar el material a un proyecto real.',
  'Contenido de prueba del recurso.',
  (ARRAY[
    '/design/imagegen/personaje-paisaje-1920x1080.png',
    '/hero/scroll/poster-desktop-day.webp', '/blog/hero/blog-hero-poster-v5.webp'
  ])[n],
  (ARRAY['WEB', 'DISENO', 'MARKETING', 'DISENO', 'WEB', 'OTRO']::"ResourceCategory"[])[n],
  14 * n,
  now() - n * interval '1 day',
  now()
FROM generate_series(1, 6) AS seq(n)
ON CONFLICT ("slug") DO NOTHING;

INSERT INTO "ResourceFile" ("id", "resourceId", "label", "storagePath", "fileName")
SELECT 'test-home-resource-file-' || n, 'test-home-resource-' || n,
  'Archivo de prueba', 'fixtures/recurso.pdf', 'recurso.pdf'
FROM generate_series(1, 6) AS seq(n)
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "Project" (
  "id", "slug", "title", "summary", "content", "coverUrl", "stack", "featured", "order", "updatedAt"
) VALUES
  ('test-home-project-1', 'tienda-de-prueba', 'Tienda online headless con catálogo accesible',
   'Una tienda rápida que integra catálogo, búsqueda y pagos.', 'Contenido de prueba del proyecto.',
   '/hero/scroll/poster-desktop-night.webp', ARRAY['Next.js', 'TypeScript', 'Stripe'], true, 1, now()),
  ('test-home-project-2', 'dashboard-de-prueba', 'Dashboard de analítica',
   'Un panel de métricas con visualizaciones claras y accesibles.', 'Contenido de prueba del proyecto.',
   '/design/imagegen/personaje-paisaje-noche-1920x1080.png', ARRAY['React', 'Recharts', 'Prisma'], true, 2, now())
ON CONFLICT ("slug") DO NOTHING;

INSERT INTO "Post" (
  "id", "slug", "title", "excerpt", "content", "coverUrl", "tags", "status", "publishedAt", "updatedAt"
)
SELECT
  'test-home-post-' || n,
  'articulo-de-prueba-' || n,
  (ARRAY[
    'Cómo diseñar una interfaz rápida, accesible y fácil de navegar',
    'Core Web Vitals en verde', 'Introducción a Web3', 'Diseñar sistemas de color', 'Guía de pruebas visuales'
  ])[n],
  'Una guía con ejemplos para aplicar estos principios a sitios web reales.',
  'Contenido de prueba del artículo.',
  (ARRAY[
    '/blog/hero/blog-hero-poster-v5.webp', '/hero/scroll/poster-mobile-day.webp',
    '/design/imagegen/personaje-paisaje-1920x1080.png'
  ])[n],
  ARRAY['desarrollo web', 'accesibilidad', 'rendimiento'],
  'PUBLISHED',
  DATE '2026-06-20' - n,
  now()
FROM generate_series(1, 5) AS seq(n)
ON CONFLICT ("slug") DO NOTHING;
