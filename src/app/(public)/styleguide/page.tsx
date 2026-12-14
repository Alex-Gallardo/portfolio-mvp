import type { Metadata } from "next";
import Link from "next/link";

// ── Primitivos y layout ──────────────────────────────────────
import { Button, Card, Badge, Input, Textarea } from "@/components/ui";
import { Carousel } from "@/components/ui/Carousel/Carousel";
import { ThemeToggle } from "@/components/layout";

// ── Tarjetas y blog ──────────────────────────────────────────
import { PostCard } from "@/features/blog/components/PostCard/PostCard";
import { BlogList } from "@/features/blog/components/BlogList/BlogList";
import { Toc } from "@/features/blog/components/Toc/Toc";
import { PostContent } from "@/features/blog/components/PostContent/PostContent";
import { ResourceCta } from "@/features/blog/components/ResourceCta/ResourceCta";
import { ProjectCard } from "@/features/projects/components/ProjectCard/ProjectCard";
import { ProjectCta } from "@/features/projects/components/ProjectCta/ProjectCta";
import { ServiceCard } from "@/features/services/components/ServiceCard/ServiceCard";
import { ServiceCta } from "@/features/services/components/ServiceCta/ServiceCta";

// ── Recursos (isla pixel) ────────────────────────────────────
import { ResourceCard } from "@/features/resources/ResourceCard/ResourceCard";
import { CATEGORY_LABELS } from "@/features/resources/categories";
import { pixelFont } from "@/features/resources/pixelFont";
import { GLYPHS, Glyph, type GlyphName } from "@/features/resources/catalog/icons";
import { FileIcon, PixelSprite, UI_SPRITES } from "@/features/resources/detail/sprites";
import { FILE_KIND_LABELS, type FileKind } from "@/features/resources/detail/files";
import { VoxelChest, type ChestState } from "@/features/resources/DownloadModal/VoxelChest";
import { DownloadButton } from "@/features/resources/DownloadButton";
import { EmptyState } from "@/features/resources/catalog/EmptyState";
import { CatalogToolbar } from "@/features/resources/catalog/CatalogToolbar";
import { CatalogSidebar } from "@/features/resources/catalog/CatalogSidebar";
import { CatalogAside } from "@/features/resources/catalog/CatalogAside";
import { FileInventory } from "@/features/resources/detail/FileInventory";
import { Showcase } from "@/features/resources/detail/Showcase";
import { ShareButton } from "@/features/resources/detail/ShareButton";
import { WorkshopCta } from "@/features/resources/WorkshopCta/WorkshopCta";

// ── Secciones de página ──────────────────────────────────────
import { ClosingCta } from "@/features/home/components/ClosingCta/ClosingCta";
import { StackBand } from "@/features/home/components/StackBand/StackBand";
import { AboutBrief } from "@/features/home/components/AboutBrief/AboutBrief";
import { Metrics } from "@/features/home/components/Metrics/Metrics";
import { SocialProof } from "@/features/home/components/SocialProof/SocialProof";
import { CryptoBand } from "@/features/home/components/CryptoBand/CryptoBand";
import { TechMarquee } from "@/features/about/components/TechMarquee/TechMarquee";
import { Values } from "@/features/about/components/Values/Values";
import { Skills } from "@/features/about/components/Skills/Skills";
import { Timeline } from "@/features/about/components/Timeline/Timeline";
import { WorkMethod } from "@/features/about/components/WorkMethod/WorkMethod";
import { Achievements } from "@/features/about/components/Achievements/Achievements";
import { CryptoCta } from "@/features/crypto/components/CryptoCta/CryptoCta";
import { CryptoFaq } from "@/features/crypto/components/CryptoFaq/CryptoFaq";
import { EducationArt } from "@/features/crypto/components/CryptoEducation/illustrations";
import { EDUCATION_CARDS } from "@/features/crypto/education";

// ── Admin y analítica ────────────────────────────────────────
import { Funnel } from "@/features/analytics/components/Funnel/Funnel";
import { RangeFilter } from "@/features/analytics/components/RangeFilter/RangeFilter";
import { TrendChart } from "@/features/analytics/components/TrendChart";
import { DevicesChart } from "@/features/analytics/components/DevicesChart";
import { LeadFilters } from "@/features/leads/components/LeadFilters/LeadFilters";

import { renderMarkdown } from "@/lib/markdown";

import { AdminFormDemo, AdminTableDemo, AdminTableEmptyDemo } from "./_demos/AdminDemos";
import { Specimen, StatusChip, VariantLabel, type MigrationStatus } from "./_demos/Specimen";
import {
  CATEGORY_COUNTS,
  DEVICES_DATA,
  FUNNEL_DATA,
  INVENTORY_FILES,
  LEAD_RESOURCES,
  POSTS,
  PROJECTS,
  RESOURCES,
  SAMPLE_MARKDOWN,
  SERVICES,
  TOP_RESOURCES,
  TREND_DATA,
} from "./_demos/fixtures";
// La ficha de recurso define sus tokens pixel (--px-*, --btn-grad…) en su
// propio .page: los componentes de detail/ los heredan de ahí.
import detalle from "../recursos/[slug]/detalle.module.css";
// Igual con las ilustraciones clay: sus tokens y su contenedor (.art, con
// container queries) viven en el módulo de la sección CryptoEducation.
import education from "@/features/crypto/components/CryptoEducation/CryptoEducation.module.css";
import styles from "./Styleguide.module.css";

/** Ámbito de tokens de la ficha, sin la banda superior que pinta su ::before. */
const PIXEL_SCOPE = `${detalle.page} ${styles.pixelScope}`;
/** Tokens clay (--ce-*) de «Web3, explicado simple», sin sus márgenes de sección. */
const CLAY_SCOPE = `${education.section} ${styles.clayScope}`;

export const metadata: Metadata = {
  title: "Styleguide",
  description:
    "Guía de estilos viva: tokens, componentes y secciones del portafolio, con su equivalente en Flutter / Material 3.",
  robots: { index: false, follow: false },
};

/* ════════════════════════════════════════════════════════════
   Datos de los fundamentos (espejo de src/styles/*.css)
   ════════════════════════════════════════════════════════════ */

const INDEX = [
  { id: "fundamentos", label: "Fundamentos" },
  { id: "componentes-base", label: "Componentes base" },
  { id: "layout", label: "Layout y navegación" },
  { id: "tarjetas", label: "Tarjetas" },
  { id: "blog", label: "Blog" },
  { id: "recursos", label: "Recursos" },
  { id: "ctas", label: "CTAs y bandas" },
  { id: "secciones", label: "Secciones en vivo" },
  { id: "inmersivas", label: "Fuera de escena" },
  { id: "admin", label: "Admin y analítica" },
  { id: "hoja-de-ruta", label: "Hoja de ruta M3" },
] as const;

const PALETTE = [
  {
    group: "Marca",
    items: ["--brand-50", "--brand-500", "--brand-600", "--brand-700", "--accent"],
  },
  { group: "Recursos (escalón 1)", items: ["--resource-1", "--resource-2", "--resource-3"] },
  { group: "Estados", items: ["--success", "--warning", "--danger"] },
] as const;

const CONSTANT_HEX: Record<string, string> = {
  "--brand-50": "#eef4ff",
  "--brand-500": "#4f6bff",
  "--brand-600": "#3b54e6",
  "--brand-700": "#2c40bd",
  "--accent": "#00d4b8",
  "--resource-1": "#ff6b6b",
  "--resource-2": "#ffa94d",
  "--resource-3": "#ffd43b",
  "--success": "#18a957",
  "--warning": "#e2a600",
  "--danger": "#e5484d",
};

const M3_COLOR_ROLE: Record<string, string> = {
  "--brand-50": "primaryContainer",
  "--brand-500": "primary (semilla)",
  "--brand-600": "primary · hover",
  "--brand-700": "onPrimaryContainer",
  "--accent": "secondary",
  "--resource-1": "tertiary",
  "--resource-2": "tertiary · tono 70",
  "--resource-3": "tertiary · tono 90",
  "--success": "extensión (success)",
  "--warning": "extensión (warning)",
  "--danger": "error",
};

const THEME_TOKENS = [
  { name: "--bg", light: "#fafafa", dark: "#0a0a0f", m3: "surface" },
  { name: "--bg-elev", light: "#ffffff", dark: "#14141c", m3: "surfaceContainerLow" },
  { name: "--fg", light: "#0e0e11", dark: "#f4f4f8", m3: "onSurface" },
  { name: "--fg-muted", light: "#5b5b66", dark: "#9b9bab", m3: "onSurfaceVariant" },
  { name: "--border", light: "#e6e6ec", dark: "#23232e", m3: "outlineVariant" },
  {
    name: "--glass-bg",
    light: "rgba(255,255,255,.6)",
    dark: "rgba(20,20,28,.55)",
    m3: "— (BackdropFilter)",
  },
  {
    name: "--glass-border",
    light: "rgba(255,255,255,.35)",
    dark: "rgba(255,255,255,.08)",
    m3: "—",
  },
  { name: "--resource-soft", light: "#fff4ec", dark: "#1f1410", m3: "tertiaryContainer" },
] as const;

const FONT_SIZES = [
  { tag: "3xl", var: "--fs-3xl", range: "2.4 → 4.5rem", m3: "displayLarge" },
  { tag: "2xl", var: "--fs-2xl", range: "1.9 → 3rem", m3: "displaySmall / headlineLarge" },
  { tag: "xl", var: "--fs-xl", range: "1.4 → 2rem", m3: "headlineSmall" },
  { tag: "lg", var: "--fs-lg", range: "1.1 → 1.35rem", m3: "titleLarge" },
  { tag: "base", var: "--fs-base", range: "1 → 1.1rem", m3: "bodyLarge" },
  { tag: "sm", var: "--fs-sm", range: "0.85 → 0.95rem", m3: "bodyMedium" },
  { tag: "xs", var: "--fs-xs", range: "0.72 → 0.8rem", m3: "labelSmall / bodySmall" },
] as const;

const FONT_FAMILIES = [
  {
    var: "--font-display",
    stack: '"Sora", var(--font-sans)',
    loaded: false,
    note: "Títulos h1–h3. Sin @font-face ni next/font: hoy cae en la fuente del sistema.",
  },
  {
    var: "--font-sans",
    stack: '"Inter", system-ui, -apple-system, sans-serif',
    loaded: false,
    note: "Texto general. Igual que Sora: declarada pero no cargada.",
  },
  {
    var: "--font-pixel",
    stack: "Pixelify Sans (next/font)",
    loaded: true,
    note: "Solo en la isla de Recursos (cards, hero de la tienda, catálogo).",
  },
] as const;

const SPACES = [
  { var: "--sp-1", px: 4 },
  { var: "--sp-2", px: 8 },
  { var: "--sp-3", px: 12 },
  { var: "--sp-4", px: 16 },
  { var: "--sp-6", px: 24 },
  { var: "--sp-8", px: 32 },
  { var: "--sp-12", px: 48 },
  { var: "--sp-16", px: 64 },
  { var: "--sp-24", px: 96 },
] as const;

const RADII = [
  { var: "--radius-sm", value: "8px", m3: "small (8)" },
  { var: "--radius-md", value: "14px", m3: "medium (12)" },
  { var: "--radius-lg", value: "20px", m3: "large (16) / extraLarge (28)" },
  { var: "--radius-full", value: "999px", m3: "full" },
] as const;

const SHADOWS = [
  { var: "--shadow-sm", value: "0 1px 2px", m3: "elevation level1" },
  { var: "--shadow-md", value: "0 8px 24px", m3: "elevation level3" },
  { var: "--shadow-glow", value: "halo de marca", m3: "— (sin equivalente)" },
  { var: "--resource-glow", value: "halo coral", m3: "— (isla Recursos)" },
] as const;

const BREAKPOINTS = [
  { var: "--bp-sm", value: "480px" },
  { var: "--bp-md", value: "768px" },
  { var: "--bp-lg", value: "1024px" },
  { var: "--bp-xl", value: "1280px" },
] as const;

const WINDOW_CLASSES = [
  { name: "Compact", range: "< 600px", nav: "NavigationBar inferior" },
  { name: "Medium", range: "600 – 839px", nav: "NavigationRail" },
  { name: "Expanded", range: "840 – 1199px", nav: "NavigationRail / Drawer" },
  { name: "Large", range: "1200 – 1599px", nav: "NavigationDrawer fijo" },
  { name: "Extra-large", range: "≥ 1600px", nav: "NavigationDrawer fijo" },
] as const;

const DURATIONS = [
  { var: "--dur-fast", value: "150ms", m3: "Durations.short3" },
  { var: "--dur", value: "280ms", m3: "Durations.medium1–2" },
  { var: "--dur-slow", value: "600ms", m3: "Durations.long4" },
] as const;

const BUTTON_VARIANTS = [
  { variant: "primary", flutter: "FilledButton" },
  { variant: "secondary", flutter: "OutlinedButton" },
  { variant: "ghost", flutter: "TextButton" },
  { variant: "glass", flutter: "FilledButton.tonal" },
  { variant: "resource", flutter: "FilledButton (tertiary)" },
] as const;
const BUTTON_SIZES = ["sm", "md", "lg"] as const;

const BADGE_VARIANTS = [
  { variant: "default", flutter: "Chip" },
  { variant: "brand", flutter: "Chip (primaryContainer)" },
  { variant: "resource", flutter: "Chip (tertiaryContainer)" },
  { variant: "success", flutter: "Chip (success)" },
  { variant: "warning", flutter: "Chip (warning)" },
  { variant: "danger", flutter: "Chip (errorContainer)" },
] as const;

const CHEST_STATES: ChestState[] = ["idle", "loading", "success", "error"];
const FILE_KINDS = Object.keys(FILE_KIND_LABELS) as FileKind[];
const GLYPH_NAMES = Object.keys(GLYPHS) as GlyphName[];
const UI_SPRITE_NAMES = Object.keys(UI_SPRITES) as Array<keyof typeof UI_SPRITES>;

/** Piezas que no se incrustan aquí: inmersivas, globales o con efectos reales. */
const OFFSTAGE: Array<{
  name: string;
  path: string;
  where: string;
  href?: string;
  why: string;
  flutter: string;
  status: MigrationStatus;
}> = [
  {
    name: "NavGlass",
    path: "components/layout/NavGlass/",
    where: "Arriba de esta página",
    href: "#top",
    why: "Lo monta el layout público.",
    flutter: "SliverAppBar + NavigationBar / NavigationRail / NavigationDrawer",
    status: "actual",
  },
  {
    name: "AuroraBackground",
    path: "components/layout/AuroraBackground/",
    where: "Fondo de esta página",
    why: "Lo monta el layout público.",
    flutter: "Scaffold(backgroundColor) + DecoratedBox",
    status: "actual",
  },
  {
    name: "Footer",
    path: "components/layout/Footer/",
    where: "Final de esta página",
    href: "#contacto",
    why: "Lo monta el layout público.",
    flutter: "Column + ListTile + TextButton",
    status: "actual",
  },
  {
    name: "ContactSection · ContactForm",
    path: "features/contact/components/",
    where: "Dentro del Footer",
    href: "#contacto",
    why: 'Envía emails reales y usa id="contacto": duplicarlo rompería el ancla.',
    flutter: "Form + TextFormField + FilledButton + SnackBar",
    status: "actual",
  },
  {
    name: "DownloadModal",
    path: "features/resources/DownloadModal/",
    where: "Global: ábrelo con DownloadButton (Recursos)",
    href: "#recursos",
    why: "Se monta una vez en el layout y lo abre un store.",
    flutter: "showDialog / showModalBottomSheet",
    status: "actual",
  },
  {
    name: "HeroHome",
    path: "features/home/components/HeroHome/",
    where: "/",
    href: "/",
    why: "Vídeo guiado por scroll con stage sticky de varias pantallas.",
    flutter: "CustomScrollView + SliverAppBar.large (isla de vídeo)",
    status: "isla",
  },
  {
    name: "BlogHero · BlogHeroMedia",
    path: "features/blog/components/BlogHero/",
    where: "/blog",
    href: "/blog",
    why: "Vídeo de fondo día/noche a pantalla completa.",
    flutter: "SliverAppBar + VideoPlayer (isla)",
    status: "isla",
  },
  {
    name: "CryptoHero · CryptoScene",
    path: "features/crypto/components/CryptoHero/",
    where: "/crypto",
    href: "/crypto",
    why: "Escena three.js (WebGL) a pantalla completa.",
    flutter: "Stack + Texture (isla 3D)",
    status: "isla",
  },
  {
    name: "CryptoEducation · EducationScroll · EducationGrid",
    path: "features/crypto/components/CryptoEducation/",
    where: "/crypto",
    href: "/crypto",
    why: "Scroll sticky de varias pantallas. Sus ilustraciones sí están en Secciones.",
    flutter: "CustomScrollView + SliverPersistentHeader",
    status: "isla",
  },
  {
    name: "DesignScrollExperience",
    path: "features/design/components/DesignScrollExperience/",
    where: "/design",
    href: "/design",
    why: "Experiencia inmersiva con su propio layout (grupo (immersive)).",
    flutter: "Isla inmersiva (CustomPainter + ScrollController)",
    status: "isla",
  },
  {
    name: "RecursosHero · ShopCanvas(shop)",
    path: "features/resources/RecursosHero/",
    where: "/recursos",
    href: "/recursos",
    why: "Escena pixel animada en canvas a pantalla completa.",
    flutter: "CustomPainter + Ticker (isla pixel)",
    status: "isla",
  },
  {
    name: "RecursosIntro",
    path: "features/resources/RecursosIntro/",
    where: "/recursos",
    href: "/recursos",
    why: "Contiene el h1 de su página.",
    flutter: "Card.filled + Text(displaySmall)",
    status: "isla",
  },
  {
    name: "CellarBackdrop · ShopCanvas(cellar)",
    path: "features/resources/CellarBackdrop/",
    where: "/recursos",
    href: "/recursos",
    why: "Fondo sticky del catálogo, en canvas.",
    flutter: "Stack + CustomPainter (isla pixel)",
    status: "isla",
  },
  {
    name: "AboutHero",
    path: "features/about/components/AboutHero/",
    where: "/about",
    href: "/about",
    why: "Contiene el h1 de su página.",
    flutter: "CircleAvatar + Text(displayMedium) + FilledButton",
    status: "actual",
  },
  {
    name: "Login",
    path: "app/login/page.tsx",
    where: "/login",
    href: "/login",
    why: "Página propia fuera del layout público.",
    flutter: "Card + TextFormField + FilledButton",
    status: "actual",
  },
  {
    name: "AdminShell",
    path: "components/admin/AdminShell/",
    where: "/admin",
    href: "/admin",
    why: "Requiere sesión.",
    flutter: "Scaffold + NavigationRail / NavigationDrawer",
    status: "actual",
  },
  {
    name: "FileRepeater · FileRow",
    path: "features/admin/FileRepeater/",
    where: "/admin/recursos/new",
    href: "/admin/recursos/new",
    why: "Sube archivos reales a Supabase Storage.",
    flutter: "ReorderableListView + ListTile + LinearProgressIndicator",
    status: "actual",
  },
  {
    name: "ContentEditor · NavEditor · SectionEditor · KeyValueForm",
    path: "features/settings/components/",
    where: "/admin/ajustes",
    href: "/admin/ajustes",
    why: "Ejecutan server actions sobre el CMS.",
    flutter: "Form + ReorderableListView + SwitchListTile",
    status: "actual",
  },
  {
    name: "PostForm · ProjectForm · ServiceForm · ResourceForm (+ *Table)",
    path: "features/{blog,projects,services,resources}/",
    where: "/admin/posts, /admin/proyectos…",
    href: "/admin/posts",
    why: "Envoltorios de AdminForm / AdminTable con server actions reales.",
    flutter: "Form / DataTable",
    status: "actual",
  },
  {
    name: "opengraph-image",
    path: "lib/og.tsx",
    where: "/blog/[slug]/opengraph-image",
    why: "Imagen PNG generada en servidor, no HTML.",
    flutter: "—",
    status: "actual",
  },
  {
    name: "Tracker · JsonLd · PauseOffscreen",
    path: "features/analytics · components/seo · features/home",
    where: "Global / dentro de CryptoBand",
    why: "Sin interfaz: analítica, datos estructurados y pausa fuera de pantalla.",
    flutter: "— / VisibilityDetector",
    status: "actual",
  },
];

const ROADMAP = [
  {
    phase: "Fase 0",
    title: "Styleguide completo",
    state: "En curso",
    items: [
      "Inventario de todos los tokens, componentes y secciones.",
      "Equivalente Flutter y estado de migración por pieza.",
    ],
  },
  {
    phase: "Fase 1",
    title: "Fundamentos Material 3",
    state: "Pendiente",
    items: [
      "ColorScheme desde la semilla #4f6bff (claro y oscuro), tertiary = coral.",
      "TextTheme de 15 roles con Roboto Flex (next/font).",
      "Shape, elevación 0–5, state layers, Easing y Durations.",
      "Window size classes. Los tokens actuales pasan a ser alias.",
    ],
  },
  {
    phase: "Fase 2",
    title: "Componentes base M3",
    state: "Pendiente",
    items: [
      "Botones Filled/Tonal/Outlined/Text/Elevated, IconButton, FAB, SegmentedButton.",
      "Card, TextField con etiqueta flotante, Chips, Switch, Checkbox, Radio, Slider.",
      "Badge, Progress, Snackbar, Dialog, BottomSheet, Tooltip, Menu, ListTile e InkWell (ripple).",
    ],
  },
  {
    phase: "Fase 3",
    title: "Navegación y transiciones",
    state: "Pendiente",
    items: [
      "TopAppBar con scroll, NavigationBar (móvil), NavigationRail (tablet) y Drawer.",
      "View Transitions: FadeThrough entre rutas y Container Transform (Hero) de card a detalle.",
    ],
  },
  {
    phase: "Fase 4",
    title: "Migración por páginas",
    state: "Pendiente",
    items: [
      "Home → Blog → Proyectos y Servicios → Recursos → Crypto → About → Contacto → Login y Admin.",
      "Un PR por página; las islas conservan su arte.",
    ],
  },
] as const;

const FINDINGS = [
  {
    title: "Inter y Sora no se cargan",
    text: "tokens.css las declara, pero no hay next/font ni @font-face: el sitio usa la fuente del sistema. Se resuelve en la Fase 1 con Roboto Flex.",
  },
  {
    title: "--sp-5 no existe",
    text: "Se usa en AdminForm, Funnel, CryptoFaq, AchievementCard, settings y leads, pero la escala salta de --sp-4 a --sp-6: esos gap y padding quedan en 0.",
  },
  {
    title: "Enlaces legales rotos",
    text: "El Footer enlaza a /privacidad y /terminos, que no tienen página.",
  },
  {
    title: "Navegación desigual",
    text: "El Footer lista Servicios y Proyectos; NavGlass no. La Fase 3 unifica los destinos.",
  },
] as const;

/* ════════════════════════════════════════════════════════════ */

function SectionHeader({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={styles.sectionHead}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={`${id}-title`} className={styles.sectionTitle}>
        {title}
      </h2>
      {children ? <p className={styles.sectionDesc}>{children}</p> : null}
    </header>
  );
}

export default async function StyleguidePage() {
  const { html, toc } = await renderMarkdown(SAMPLE_MARKDOWN);

  return (
    <div className={`container ${styles.page}`} id="top">
      {/* ===== Cabecera ===== */}
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Design system · v0 → Material 3</p>
        <h1 className={styles.pageTitle}>Styleguide</h1>
        <p className={styles.pageLead}>
          Todos los tokens, componentes y secciones del portafolio, renderizados con el código real.
          Cada ficha indica su archivo, sus props y el widget de{" "}
          <strong>Flutter / Material 3</strong> al que se migrará. Cambia el tema para revisarlo
          todo en claro y oscuro.
        </p>
        <div className={styles.heroActions}>
          <ThemeToggle />
          <span className={styles.legend}>
            <StatusChip status="actual" /> pendiente de migrar
          </span>
          <span className={styles.legend}>
            <StatusChip status="isla" /> conserva su arte; controles a M3
          </span>
          <span className={styles.legend}>
            <StatusChip status="migrado" /> ya usa M3
          </span>
        </div>
      </header>

      <div className={styles.layout}>
        {/* ===== Índice ===== */}
        <nav className={styles.index} aria-label="Índice del styleguide">
          <p className={styles.indexTitle}>Índice</p>
          <ol className={styles.indexList}>
            {INDEX.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.indexLink}>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.main}>
          {/* ═══════════════ FUNDAMENTOS ═══════════════ */}
          <section id="fundamentos" className={styles.section} aria-labelledby="fundamentos-title">
            <SectionHeader id="fundamentos" eyebrow="01" title="Fundamentos">
              Tokens de <code>src/styles/tokens.css</code>, <code>themes.css</code> y{" "}
              <code>animations.css</code>. Al lado, el rol de Material 3 que los sustituirá.
            </SectionHeader>

            <Specimen
              name="Color"
              path="styles/tokens.css"
              flutter="ColorScheme.fromSeed(seedColor: Color(0xFF4F6BFF))"
              description="Paleta constante en ambos temas. El azul de marca será la semilla del esquema M3 y el coral de recursos, el tono tertiary."
            >
              {PALETTE.map((g) => (
                <div key={g.group} className={styles.swatchGroup}>
                  <VariantLabel>{g.group}</VariantLabel>
                  <div className={styles.swatchGrid}>
                    {g.items.map((v) => (
                      <div key={v} className={styles.swatch}>
                        <div className={styles.swatchBox} style={{ background: `var(${v})` }} />
                        <span className={styles.swatchVar}>{v}</span>
                        <span className={styles.swatchHex}>{CONSTANT_HEX[v]}</span>
                        <span className={styles.swatchRole}>{M3_COLOR_ROLE[v]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className={styles.swatchGroup}>
                <VariantLabel>Gradiente</VariantLabel>
                <div className={styles.gradientBar} style={{ background: "var(--resource-grad)" }}>
                  <code>--resource-grad</code>
                </div>
              </div>
            </Specimen>

            <Specimen
              name="Colores de tema"
              path="styles/themes.css"
              flutter="ThemeData(colorScheme: …, brightness) + ThemeMode"
              description='Cambian con <html data-theme="dark">. La muestra usa el tema activo; la tabla, los dos valores.'
            >
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Token</th>
                      <th>Muestra</th>
                      <th>Claro</th>
                      <th>Oscuro</th>
                      <th>Rol M3</th>
                    </tr>
                  </thead>
                  <tbody>
                    {THEME_TOKENS.map((t) => (
                      <tr key={t.name}>
                        <td>
                          <code>{t.name}</code>
                        </td>
                        <td>
                          <span
                            className={styles.chipSwatch}
                            style={{ background: `var(${t.name})` }}
                          />
                        </td>
                        <td>
                          <span className={styles.chipSwatch} style={{ background: t.light }} />
                          <code>{t.light}</code>
                        </td>
                        <td>
                          <span className={styles.chipSwatch} style={{ background: t.dark }} />
                          <code>{t.dark}</code>
                        </td>
                        <td>{t.m3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Specimen>

            <Specimen
              name="Tipografía"
              path="styles/tokens.css · app/globals.css"
              flutter="TextTheme (display / headline / title / body / label) · Roboto Flex"
              description="Escala fluida con clamp(): cambia el ancho de la ventana y se ajusta sola. h1–h3 usan --font-display con peso 400."
            >
              <VariantLabel>Familias</VariantLabel>
              <ul className={`${styles.familyList} ${pixelFont.variable}`}>
                {FONT_FAMILIES.map((f) => (
                  <li key={f.var} className={styles.family}>
                    <span
                      className={styles.familySample}
                      style={{
                        fontFamily:
                          f.var === "--font-pixel" ? "var(--font-pixel)" : `var(${f.var})`,
                      }}
                    >
                      Aa Bb 123
                    </span>
                    <span>
                      <code>{f.var}</code> · {f.stack}{" "}
                      <Badge variant={f.loaded ? "success" : "warning"}>
                        {f.loaded ? "cargada" : "no se carga"}
                      </Badge>
                      <span className={styles.familyNote}>{f.note}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <VariantLabel>Escala</VariantLabel>
              {FONT_SIZES.map((f) => (
                <div key={f.var} className={styles.typeRow}>
                  <span className={styles.typeTag}>
                    {f.tag}
                    <small>{f.range}</small>
                    <small className={styles.typeRole}>{f.m3}</small>
                  </span>
                  <span
                    className={styles.typeSample}
                    style={{ fontSize: `var(${f.var})`, fontFamily: "var(--font-display)" }}
                  >
                    Construyo experiencias web
                  </span>
                </div>
              ))}

              <VariantLabel>Elementos de texto</VariantLabel>
              <div className={styles.prose}>
                <h1>Encabezado h1</h1>
                <h2>Encabezado h2</h2>
                <h3>Encabezado h3</h3>
                <p>
                  Párrafo base con <strong>negrita</strong>, <em>cursiva</em>,{" "}
                  <a href="#fundamentos">un enlace</a> y <code>código en línea</code>.
                </p>
                <p className={styles.muted}>Texto secundario con --fg-muted.</p>
                <ul>
                  <li>Lista sin orden</li>
                  <li>Segundo elemento</li>
                </ul>
              </div>
            </Specimen>

            <Specimen
              name="Espaciado"
              path="styles/tokens.css"
              flutter="EdgeInsets / SizedBox (rejilla de 4dp)"
              description="Escala de 4px. Ojo: no existe --sp-5 aunque varios módulos lo usan (ver hallazgos)."
            >
              {SPACES.map((s) => (
                <div key={s.var} className={styles.spaceRow}>
                  <span className={styles.spaceTag}>
                    {s.var} <small>{s.px}px</small>
                  </span>
                  <div className={styles.spaceBar} style={{ width: `var(${s.var})` }} />
                </div>
              ))}
            </Specimen>

            <Specimen
              name="Forma (radios)"
              path="styles/tokens.css"
              flutter="ShapeScale: extraSmall 4 · small 8 · medium 12 · large 16 · extraLarge 28 · full"
            >
              <div className={styles.radiusGrid}>
                {RADII.map((r) => (
                  <div key={r.var} className={styles.radiusItem}>
                    <div className={styles.radiusBox} style={{ borderRadius: `var(${r.var})` }} />
                    <code>{r.var}</code>
                    <small>
                      {r.value} → {r.m3}
                    </small>
                  </div>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="Elevación y sombras"
              path="styles/tokens.css · styles/themes.css"
              flutter="Material(elevation: 0–5) + surfaceTintColor"
              description="En M3 la elevación es sobre todo tonal (la superficie se tiñe de primary) y la sombra pasa a segundo plano."
            >
              <div className={styles.elevationGrid}>
                {SHADOWS.map((s) => (
                  <div
                    key={s.var}
                    className={styles.elevationBox}
                    style={{ boxShadow: `var(${s.var})` }}
                  >
                    <code>{s.var}</code>
                    <small>{s.value}</small>
                    <small className={styles.typeRole}>{s.m3}</small>
                  </div>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="Glass"
              path="styles/tokens.css · styles/themes.css"
              flutter="BackdropFilter(ImageFilter.blur) — sin rol M3"
              description="--glass-bg, --glass-border y --glass-blur (14px). Lo usan NavGlass y Button glass; M3 lo sustituye por superficies tonales."
            >
              <div className={styles.glassStage}>
                <div className={styles.glassCard}>
                  <strong>Superficie glass</strong>
                  <span>blur(var(--glass-blur)) saturate(160%)</span>
                </div>
              </div>
            </Specimen>

            <Specimen
              name="Layout y breakpoints"
              path="styles/tokens.css · app/globals.css (.container)"
              flutter="LayoutBuilder + window size classes (MediaQuery.sizeOf)"
              description="Contenedor de 1120px con margen lateral fluido (--gutter). Los breakpoints actuales se sustituirán por las clases de ventana de M3."
            >
              <div className={styles.containerDemo}>
                <span className={styles.gutterMark}>--gutter</span>
                <span className={styles.containerMark}>
                  .container · max-width: var(--container) = 1120px
                </span>
                <span className={styles.gutterMark}>--gutter</span>
              </div>
              <div className={styles.bpColumns}>
                <div>
                  <VariantLabel>Hoy</VariantLabel>
                  <div className={styles.bpGrid}>
                    {BREAKPOINTS.map((b) => (
                      <div key={b.var} className={styles.bpCard}>
                        <code>{b.var}</code>
                        <strong>{b.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <VariantLabel>Material 3 (Fase 1)</VariantLabel>
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <tbody>
                        {WINDOW_CLASSES.map((w) => (
                          <tr key={w.name}>
                            <td>
                              <strong>{w.name}</strong>
                            </td>
                            <td>{w.range}</td>
                            <td>{w.nav}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </Specimen>

            <Specimen
              name="Motion"
              path="styles/tokens.css · styles/animations.css"
              flutter="Easing.emphasized / Easing.standard · Durations.short1 … extralong4"
              description="Pasa el cursor por cada pista para ver la duración. --ease = cubic-bezier(0.22, 0.61, 0.36, 1). Todo respeta prefers-reduced-motion."
            >
              <div className={styles.motionList}>
                {DURATIONS.map((d) => (
                  <div key={d.var} className={styles.motionTrack} tabIndex={0}>
                    <span
                      className={styles.motionDot}
                      style={{ transitionDuration: `var(${d.var})` }}
                    />
                    <span className={styles.motionLabel}>
                      <code>{d.var}</code> {d.value} → {d.m3}
                    </span>
                  </div>
                ))}
              </div>

              <VariantLabel>Utilidades globales</VariantLabel>
              <div className={styles.row}>
                <div className={styles.utilDemo}>
                  <div className={`${styles.demoBox} u-fade-up`} />
                  <code>.u-fade-up</code>
                </div>
                <div className={styles.utilDemo}>
                  <div className={`${styles.demoBox} u-float`} />
                  <code>.u-float</code>
                </div>
                <div className={styles.utilDemo}>
                  <div className={`${styles.demoBox} reveal`} />
                  <code>.reveal</code>
                  <small>scroll-driven (CSS)</small>
                </div>
                <div className={styles.utilDemo}>
                  <div className={styles.skeletonStack}>
                    <div className={styles.skeleton} style={{ width: "80%" }} />
                    <div className={styles.skeleton} />
                    <div className={styles.skeleton} style={{ width: "60%" }} />
                  </div>
                  <code>@keyframes shimmer</code>
                </div>
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ COMPONENTES BASE ═══════════════ */}
          <section
            id="componentes-base"
            className={styles.section}
            aria-labelledby="componentes-base-title"
          >
            <SectionHeader id="componentes-base" eyebrow="02" title="Componentes base">
              Primitivos de <code>src/components/ui</code>: la base que la Fase 2 reemplaza por
              componentes Material 3 manteniendo, donde se pueda, la misma API.
            </SectionHeader>

            <Specimen
              name="Button"
              path="components/ui/Button/Button.tsx"
              flutter="FilledButton · OutlinedButton · TextButton · FilledButton.tonal"
              props="variant · size · loading · disabled (+ atributos de <button>)"
            >
              <div className={styles.tableWrap}>
                <table className={`${styles.table} ${styles.matrix}`}>
                  <thead>
                    <tr>
                      <th>variant</th>
                      {BUTTON_SIZES.map((s) => (
                        <th key={s}>{s}</th>
                      ))}
                      <th>loading</th>
                      <th>disabled</th>
                      <th>Flutter</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUTTON_VARIANTS.map((b) => (
                      <tr key={b.variant}>
                        <td>
                          <code>{b.variant}</code>
                        </td>
                        {BUTTON_SIZES.map((s) => (
                          <td key={s}>
                            <Button variant={b.variant} size={s}>
                              {b.variant === "resource" ? "Descargar" : "Acción"}
                            </Button>
                          </td>
                        ))}
                        <td>
                          <Button variant={b.variant} loading>
                            Cargando
                          </Button>
                        </td>
                        <td>
                          <Button variant={b.variant} disabled>
                            Inactivo
                          </Button>
                        </td>
                        <td>
                          <code className={styles.flutterCode}>{b.flutter}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Specimen>

            <Specimen
              name="Badge"
              path="components/ui/Badge/Badge.tsx"
              flutter="Chip / Badge"
              props="variant: default | brand | resource | success | warning | danger"
            >
              <div className={styles.row}>
                {BADGE_VARIANTS.map((b) => (
                  <span key={b.variant} className={styles.labeled}>
                    <Badge variant={b.variant}>{b.variant}</Badge>
                    <small>{b.flutter}</small>
                  </span>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="Card"
              path="components/ui/Card/Card.tsx"
              flutter="Card.outlined · Card + InkWell"
              props="interactive?: boolean"
              description="La interactiva se eleva al pasar el cursor; en M3 será una state layer + ripple."
            >
              <div className={styles.cardRow}>
                <Card>
                  <h3 className={styles.cardTitle}>Card normal</h3>
                  <p className={styles.muted}>Contenedor estático con borde.</p>
                </Card>
                <Card interactive>
                  <h3 className={styles.cardTitle}>Card interactiva</h3>
                  <p className={styles.muted}>Se eleva al hover.</p>
                </Card>
              </div>
            </Specimen>

            <Specimen
              name="Input"
              path="components/ui/Input/Input.tsx"
              flutter="TextField(decoration: InputDecoration(border: OutlineInputBorder()))"
              props="label · hint · error · disabled · ref (+ atributos de <input>)"
            >
              <div className={styles.formGrid}>
                <Input name="sg-email" type="email" label="Email" placeholder="tu@correo.com" />
                <Input
                  name="sg-hint"
                  label="Con ayuda"
                  placeholder="Tu nombre"
                  hint="No spam, prometido."
                />
                <Input
                  name="sg-err"
                  label="Con error"
                  defaultValue="correo@"
                  error="Ese email no parece válido"
                />
                <Input name="sg-dis" label="Deshabilitado" placeholder="No editable" disabled />
              </div>
            </Specimen>

            <Specimen
              name="Textarea"
              path="components/ui/Textarea/Textarea.tsx"
              flutter="TextField(maxLines: null, minLines: 4)"
              props="label · hint · error · disabled · ref"
            >
              <div className={styles.formGrid}>
                <Textarea name="sg-msg" label="Mensaje" placeholder="Cuéntame tu idea…" />
                <Textarea
                  name="sg-msg-err"
                  label="Con error"
                  defaultValue="Hola"
                  error="Cuéntame un poco más"
                />
              </div>
            </Specimen>

            <Specimen
              name="Carousel · CarouselShell"
              path="components/ui/Carousel/"
              flutter="CarouselView (M3)"
              props="items · renderItem · getKey · ariaLabel"
              description="Server Component que resuelve renderItem y entrega los <li> a CarouselShell (cliente): flechas, scroll-snap y barra de progreso."
            >
              <Carousel
                ariaLabel="Carrusel de ejemplo"
                items={Array.from({ length: 8 }, (_, i) => i + 1)}
                getKey={(n) => String(n)}
                renderItem={(n) => (
                  <Card className={styles.carouselItem}>
                    <span className={styles.carouselNum}>{String(n).padStart(2, "0")}</span>
                    <p className={styles.muted}>Slide de ejemplo</p>
                  </Card>
                )}
              />
            </Specimen>
          </section>

          {/* ═══════════════ LAYOUT ═══════════════ */}
          <section id="layout" className={styles.section} aria-labelledby="layout-title">
            <SectionHeader id="layout" eyebrow="03" title="Layout y navegación">
              <code>src/components/layout</code>. NavGlass, AuroraBackground y Footer ya están
              montados en esta misma página por el layout público: se documentan en{" "}
              <a href="#inmersivas">Fuera de escena</a>.
            </SectionHeader>

            <Specimen
              name="ThemeToggle"
              path="components/layout/ThemeToggle/ThemeToggle.tsx"
              flutter="IconButton + ThemeMode (o Switch con thumbIcon)"
              description="Switch accesible (role=switch) conectado a useThemeStore; persiste en localStorage."
            >
              <div className={styles.row}>
                <ThemeToggle />
                <span className={styles.muted}>Pruébalo: toda la página cambia de tema.</span>
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ TARJETAS ═══════════════ */}
          <section id="tarjetas" className={styles.section} aria-labelledby="tarjetas-title">
            <SectionHeader id="tarjetas" eyebrow="04" title="Tarjetas de contenido">
              Las cards de Home, Blog, Proyectos, Servicios y Recursos con datos de muestra. En la
              Fase 3 abrirán su detalle con un Container Transform (el <em>Hero</em> de Flutter).
            </SectionHeader>

            <Specimen
              name="PostCard"
              path="features/blog/components/PostCard/PostCard.tsx"
              flutter="Card + InkWell → OpenContainer"
              props="post: PostListItem · compact?"
              description="Con portada, sin portada (placeholder) y sin extracto; abajo, la variante compacta de la portada."
            >
              <div className={styles.grid3}>
                {POSTS.slice(0, 3).map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
              <VariantLabel>compact</VariantLabel>
              <div className={styles.grid3}>
                {POSTS.slice(1, 4).map((p) => (
                  <PostCard key={p.id} post={p} compact />
                ))}
              </div>
            </Specimen>

            <Specimen
              name="ProjectCard"
              path="features/projects/components/ProjectCard/ProjectCard.tsx"
              flutter="Card.outlined + OpenContainer"
              props="project: ProjectListItem · compact?"
              description="Destacado con repo, Web3 sin portada (categoría inferida del stack) y sin categoría; iconos de stack de simple-icons."
            >
              <div className={styles.grid3}>
                {PROJECTS.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
              <VariantLabel>compact</VariantLabel>
              <div className={styles.grid3}>
                {PROJECTS.map((p) => (
                  <ProjectCard key={p.id} project={p} compact />
                ))}
              </div>
            </Specimen>

            <Specimen
              name="ServiceCard"
              path="features/services/components/ServiceCard/ServiceCard.tsx"
              flutter="Card.filled + ListTile"
              props="service: ServiceListItem"
              description="Con icono y precio, sin precio, y sin icono ni features."
            >
              <div className={styles.grid3}>
                {SERVICES.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </Specimen>

            <Specimen
              name="ResourceCard"
              path="features/resources/ResourceCard/ResourceCard.tsx"
              flutter="Card + FilledButton (isla pixel)"
              status="isla"
              props="resource: ResourceCardData · priority? · compact?"
              description="Una por categoría. Sellos: «Nuevo» (< 21 días) y «Popular» (≥ 100 descargas); formatos, peso y destellos 8-bit. El botón abre el DownloadModal real (con un slug inexistente: la API responde 404 y no guarda nada)."
            >
              <div className={styles.grid3}>
                {RESOURCES.map((r) => (
                  <ResourceCard key={r.slug} resource={r} />
                ))}
              </div>
              <VariantLabel>compact</VariantLabel>
              <div className={styles.grid3}>
                {RESOURCES.slice(0, 3).map((r) => (
                  <ResourceCard key={r.slug} resource={r} compact />
                ))}
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ BLOG ═══════════════ */}
          <section id="blog" className={styles.section} aria-labelledby="blog-title">
            <SectionHeader id="blog" eyebrow="05" title="Blog">
              Listado con filtros, tabla de contenidos, contenido renderizado desde markdown y el
              CTA de recurso que se inserta en los artículos.
            </SectionHeader>

            <Specimen
              name="BlogList"
              path="features/blog/components/BlogList/BlogList.tsx"
              flutter="Wrap(FilterChip) + GridView"
              props="posts: PostListItem[]"
              description="Filtro por tag en cliente con Button (primary = activo, ghost = inactivo)."
            >
              <BlogList posts={POSTS} />
            </Specimen>

            <div className={styles.split}>
              <Specimen
                name="Toc"
                path="features/blog/components/Toc/Toc.tsx"
                flutter="ExpansionTile + ListTile"
                props="items: TocItem[]"
                description="<details> abierto; los h3 se sangran."
              >
                <Toc items={toc} />
              </Specimen>

              <Specimen
                name="ResourceCta"
                path="features/blog/components/ResourceCta/ResourceCta.tsx"
                flutter="Card.filled (tertiaryContainer) + FilledButton"
                props="slug · title · summary"
              >
                <ResourceCta
                  slug="styleguide-recurso-1"
                  title="Checklist SEO técnico"
                  summary="Los 40 puntos que reviso antes de lanzar cualquier sitio."
                />
              </Specimen>
            </div>

            <Specimen
              name="PostContent"
              path="features/blog/components/PostContent/PostContent.tsx"
              flutter="SelectableText.rich / flutter_markdown"
              props="html: string (de renderMarkdown)"
              description="Mismo pipeline que los artículos: remark-gfm, slug, anclas autolink y resaltado de código."
            >
              <PostContent html={html} />
            </Specimen>
          </section>

          {/* ═══════════════ RECURSOS ═══════════════ */}
          <section
            id="recursos"
            className={`${styles.section} ${pixelFont.variable}`}
            aria-labelledby="recursos-title"
          >
            <SectionHeader id="recursos" eyebrow="06" title="Recursos (isla pixel)">
              La tienda de recursos tiene identidad propia: fuente Pixelify Sans, sprites 8-bit y
              escenas en canvas. Se conserva como isla; solo sus controles pasan a M3.
            </SectionHeader>

            <Specimen
              name="Glyph"
              path="features/resources/catalog/icons.tsx"
              flutter="Icon (isla pixel)"
              status="isla"
              props="name: GlyphName · size? · className?"
            >
              <div className={styles.iconGrid}>
                {GLYPH_NAMES.map((g) => (
                  <span key={g} className={styles.iconCell}>
                    <Glyph name={g} size={28} />
                    <code>{g}</code>
                  </span>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="FileIcon · PixelSprite"
              path="features/resources/detail/sprites.tsx"
              flutter="Icon (isla pixel)"
              status="isla"
              props="FileIcon: kind · scale? — PixelSprite: sprite · scale? · accent?"
            >
              <VariantLabel>FileIcon (un tipo por extensión)</VariantLabel>
              <div className={styles.iconGrid}>
                {FILE_KINDS.map((k) => (
                  <span key={k} className={styles.iconCell}>
                    <FileIcon kind={k} scale={4} />
                    <code>{FILE_KIND_LABELS[k]}</code>
                  </span>
                ))}
              </div>
              <VariantLabel>UI_SPRITES</VariantLabel>
              <div className={styles.iconGrid}>
                {UI_SPRITE_NAMES.map((n) => (
                  <span key={n} className={styles.iconCell}>
                    <PixelSprite sprite={UI_SPRITES[n]} scale={4} accent="var(--resource-1)" />
                    <code>{n}</code>
                  </span>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="VoxelChest"
              path="features/resources/DownloadModal/VoxelChest.tsx"
              flutter="AnimatedSwitcher + Transform (isla)"
              status="isla"
              props='state: "idle" | "loading" | "success" | "error"'
              description="Cofre en CSS 3D que acompaña los estados del DownloadModal."
            >
              <div className={styles.chestGrid}>
                {CHEST_STATES.map((s) => (
                  <div key={s} className={styles.chestCell}>
                    <VoxelChest state={s} />
                    <code>{s}</code>
                  </div>
                ))}
              </div>
            </Specimen>

            <Specimen
              name="DownloadButton"
              path="features/resources/DownloadButton.tsx"
              flutter="FilledButton → showDialog"
              props="resourceSlug · resourceTitle? · fileId? · label? · className?"
              description="Abre el DownloadModal global vía useDownloadModalStore. No trae estilos propios: los pone quien lo usa."
            >
              <DownloadButton
                resourceSlug="styleguide-recurso-1"
                resourceTitle="Checklist SEO técnico"
                className={styles.demoButton}
                label="Abrir DownloadModal"
              />
            </Specimen>

            <Specimen
              name="CatalogToolbar"
              path="features/resources/catalog/CatalogToolbar.tsx"
              flutter="SegmentedButton + InputChip"
              status="isla"
              props="activeCategory? · orden · results"
              description="Sin filtro y con la categoría Diseño activa (se quita con un clic)."
            >
              <div className={styles.stackGap}>
                <CatalogToolbar orden="destacados" results={18} />
                <CatalogToolbar activeCategory="DISENO" orden="nuevos" results={4} />
              </div>
            </Specimen>

            <div className={styles.split}>
              <Specimen
                name="CatalogSidebar"
                path="features/resources/catalog/CatalogSidebar.tsx"
                flutter="NavigationDrawer / NavigationRail"
                status="isla"
                props="activeCategory? · orden · counts · total"
              >
                <CatalogSidebar
                  activeCategory="WEB"
                  orden="destacados"
                  counts={CATEGORY_COUNTS}
                  total={18}
                />
              </Specimen>

              <Specimen
                name="CatalogAside"
                path="features/resources/catalog/CatalogAside.tsx"
                flutter="Card + ListTile"
                status="isla"
                props="totalResources · totalDownloads · liveCategories · top"
              >
                <CatalogAside
                  totalResources={18}
                  totalDownloads={720}
                  liveCategories={6}
                  top={TOP_RESOURCES}
                />
              </Specimen>
            </div>

            <Specimen
              name="EmptyState"
              path="features/resources/catalog/EmptyState.tsx"
              flutter="Center(Column(Icon, Text, TextButton))"
              status="isla"
              props="activeCategory? · orden"
            >
              <div className={styles.split}>
                <EmptyState orden="destacados" />
                <EmptyState activeCategory="MARKETING" orden="destacados" />
              </div>
            </Specimen>

            <Specimen
              name="Showcase"
              path="features/resources/detail/Showcase.tsx"
              flutter="Hero + Transform (isla)"
              status="isla"
              props="title · coverUrl · fallbackKind · categoryLabel · isNew?"
              description="Vitrina de la ficha: se inclina hacia el puntero por pasos de 2°. Sin portada muestra el icono pixel del tipo de archivo."
            >
              <div className={`${styles.showcaseGrid} ${PIXEL_SCOPE}`}>
                <Showcase
                  title="Kit de UI en Figma"
                  coverUrl={null}
                  fallbackKind="figma"
                  categoryLabel={CATEGORY_LABELS.DISENO}
                  isNew
                />
                <Showcase
                  title="Checklist SEO técnico"
                  coverUrl={null}
                  fallbackKind="pdf"
                  categoryLabel={CATEGORY_LABELS.WEB}
                />
              </div>
            </Specimen>

            <Specimen
              name="FileInventory"
              path="features/resources/detail/FileInventory.tsx"
              flutter="ListView(ListTile) + FilledButton"
              status="isla"
              props="resourceSlug · resourceTitle · files: InventoryFile[]"
              description="Casillas de inventario: icono por tipo, extensión, peso y botón de descarga por archivo."
            >
              <div className={PIXEL_SCOPE}>
                <FileInventory
                  resourceSlug="styleguide-recurso-1"
                  resourceTitle="Checklist SEO técnico"
                  files={INVENTORY_FILES}
                />
              </div>
            </Specimen>

            <Specimen
              name="ShareButton"
              path="features/resources/detail/ShareButton.tsx"
              flutter="IconButton + SnackBar"
              status="isla"
              props="title"
              description="Copia el enlace de la página actual y muestra «¡Enlace copiado!»."
            >
              <div className={PIXEL_SCOPE}>
                <ShareButton title="Styleguide" />
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ CTAs ═══════════════ */}
          <section id="ctas" className={styles.section} aria-labelledby="ctas-title">
            <SectionHeader id="ctas" eyebrow="07" title="CTAs y bandas">
              Cierres de página que llevan al contacto, a servicios o a recursos.
            </SectionHeader>

            <div className={styles.split}>
              <Specimen
                name="ProjectCta"
                path="features/projects/components/ProjectCta/ProjectCta.tsx"
                flutter="Card.filled + FilledButton"
                props="slug · title"
              >
                <ProjectCta slug="styleguide-dashboard" title="Dashboard de analítica" />
              </Specimen>
              <Specimen
                name="ServiceCta"
                path="features/services/components/ServiceCta/ServiceCta.tsx"
                flutter="Card.filled + FilledButton"
                props="slug · title"
              >
                <ServiceCta slug="styleguide-web" title="Desarrollo web" />
              </Specimen>
            </div>

            <Specimen
              name="ClosingCta"
              path="features/home/components/ClosingCta/ClosingCta.tsx"
              flutter="Card.filled (primaryContainer) + FilledButton"
              bleed
            >
              <ClosingCta />
            </Specimen>

            <Specimen
              name="CryptoCta"
              path="features/crypto/components/CryptoCta/CryptoCta.tsx"
              flutter="Card.filled + FilledButton + OutlinedButton"
              bleed
            >
              <CryptoCta />
            </Specimen>

            <Specimen
              name="WorkshopCta"
              path="features/resources/WorkshopCta/WorkshopCta.tsx"
              flutter="Stack(CustomPainter) + Card + FilledButton"
              status="isla"
              description="Escena pixel del taller (ShopCanvas «workshop») con el panel encima."
              bleed
            >
              <div className={pixelFont.variable}>
                <WorkshopCta />
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ SECCIONES EN VIVO ═══════════════ */}
          <section id="secciones" className={styles.section} aria-labelledby="secciones-title">
            <SectionHeader id="secciones" eyebrow="08" title="Secciones en vivo">
              Secciones autocontenidas de Home, About y Crypto, montadas tal cual (sin props o con
              sus valores por defecto).
            </SectionHeader>

            <Specimen
              name="StackBand"
              path="features/home/components/StackBand/StackBand.tsx"
              flutter="AnimatedBuilder (marquee) + Icon"
              props="label? · speed? · reverse?"
              description="Cinta infinita 100% CSS con dos filas en sentidos opuestos."
              bleed
            >
              <StackBand />
            </Specimen>

            <Specimen
              name="TechMarquee"
              path="features/about/components/TechMarquee/TechMarquee.tsx"
              flutter="AnimatedBuilder (marquee) + Chip"
              props="title? · speed? · reverse?"
              bleed
            >
              <TechMarquee />
            </Specimen>

            <Specimen
              name="AboutBrief"
              path="features/home/components/AboutBrief/AboutBrief.tsx"
              flutter="Card + AnimatedSwitcher (slides)"
              props="eyebrow? · title? · body? · href? · slides? · interval?"
              bleed
            >
              <AboutBrief />
            </Specimen>

            <Specimen
              name="Metrics"
              path="features/home/components/Metrics/Metrics.tsx"
              flutter="Card + TweenAnimationBuilder (contadores)"
              bleed
            >
              <Metrics />
            </Specimen>

            <Specimen
              name="SocialProof"
              path="features/home/components/SocialProof/SocialProof.tsx"
              flutter="CarouselView / GridView de Card"
              bleed
            >
              <SocialProof />
            </Specimen>

            <Specimen
              name="CryptoBand · CryptoBandArt"
              path="features/home/components/CryptoBand/"
              flutter="Card + Stack (isla clay)"
              status="isla"
              bleed
            >
              <CryptoBand />
            </Specimen>

            <Specimen
              name="Values"
              path="features/about/components/Values/Values.tsx"
              flutter="GridView de Card.filled"
              bleed
            >
              <Values />
            </Specimen>

            <Specimen
              name="Skills"
              path="features/about/components/Skills/Skills.tsx"
              flutter="Wrap(Chip) por nivel"
              status="isla"
              bleed
            >
              <Skills />
            </Specimen>

            <Specimen
              name="Timeline"
              path="features/about/components/Timeline/Timeline.tsx"
              flutter="Stepper(type: vertical)"
              bleed
            >
              <Timeline />
            </Specimen>

            <Specimen
              name="WorkMethod"
              path="features/about/components/WorkMethod/WorkMethod.tsx"
              flutter="TabBar + TabBarView"
              description="Pestañas accesibles con flechas del teclado."
              bleed
            >
              <WorkMethod />
            </Specimen>

            <Specimen
              name="Achievements · AchievementCard"
              path="features/about/components/Achievements/"
              flutter="GridView de Card + Transform (foil holográfico)"
              status="isla"
              bleed
            >
              <Achievements />
            </Specimen>

            <Specimen
              name="CryptoFaq"
              path="features/crypto/components/CryptoFaq/CryptoFaq.tsx"
              flutter="ExpansionPanelList / ExpansionTile"
              bleed
            >
              <CryptoFaq />
            </Specimen>

            <Specimen
              name="EducationArt"
              path="features/crypto/components/CryptoEducation/illustrations.tsx"
              flutter="AnimatedBuilder + Transform (isla clay)"
              status="isla"
              props='kind: "wallet" | "tx" | "contracts" | "tokens" | "ux"'
              description="Ilustraciones claymorphism en CSS de la sección «Web3, explicado simple»."
            >
              <div className={`${styles.artGrid} ${CLAY_SCOPE}`}>
                {EDUCATION_CARDS.map((c) => (
                  <figure key={c.key} className={styles.artCell}>
                    <div className={`${styles.artStage} ${education[c.key] ?? ""}`}>
                      <div className={education.art}>
                        <EducationArt kind={c.key} />
                      </div>
                    </div>
                    <figcaption>
                      <code>{c.key}</code> · {c.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Specimen>
          </section>

          {/* ═══════════════ FUERA DE ESCENA ═══════════════ */}
          <section id="inmersivas" className={styles.section} aria-labelledby="inmersivas-title">
            <SectionHeader id="inmersivas" eyebrow="09" title="Fuera de escena">
              Piezas que no se incrustan aquí porque ya están en esta página, ocupan varias
              pantallas, traen su propio h1 o tienen efectos reales (emails, subidas, CMS). Sigue el
              enlace para verlas en su sitio.
            </SectionHeader>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Componente</th>
                    <th>Dónde verlo</th>
                    <th>Por qué no está aquí</th>
                    <th>Flutter</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {OFFSTAGE.map((o) => (
                    <tr key={o.name}>
                      <td>
                        <strong>{o.name}</strong>
                        <br />
                        <code className={styles.pathCode}>src/{o.path}</code>
                      </td>
                      <td>
                        {o.href ? (
                          o.href.startsWith("#") ? (
                            <a href={o.href} className={styles.inlineLink}>
                              {o.where}
                            </a>
                          ) : (
                            <Link href={o.href} className={styles.inlineLink}>
                              {o.where}
                            </Link>
                          )
                        ) : (
                          o.where
                        )}
                      </td>
                      <td>{o.why}</td>
                      <td>
                        <code className={styles.flutterCode}>{o.flutter}</code>
                      </td>
                      <td>
                        <StatusChip status={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ═══════════════ ADMIN ═══════════════ */}
          <section id="admin" className={styles.section} aria-labelledby="admin-title">
            <SectionHeader id="admin" eyebrow="10" title="Admin y analítica">
              Piezas del panel. Las acciones son de muestra: guardar o eliminar devuelve un error de
              demo y los filtros enlazan al admin real (requiere sesión).
            </SectionHeader>

            <Specimen
              name="AdminTable"
              path="features/admin/AdminTable/AdminTable.tsx"
              flutter="DataTable / PaginatedDataTable"
              props="rows · columns · editHref · onDelete · emptyMessage?"
              description="Con filas (celdas con Badge) y vacía. En móvil cada fila se apila usando data-label."
            >
              <AdminTableDemo />
              <VariantLabel>Sin filas</VariantLabel>
              <AdminTableEmptyDemo />
            </Specimen>

            <Specimen
              name="AdminForm"
              path="features/admin/AdminForm/AdminForm.tsx"
              flutter="Form + TextFormField + DropdownMenu + CheckboxListTile"
              props="schema (zod) · fields · defaultValues · action · submitLabel?"
              description="react-hook-form + zod. Envía vacío para ver la validación; con datos válidos verás el error de servidor de la demo."
            >
              <AdminFormDemo />
            </Specimen>

            <div className={styles.split}>
              <Specimen
                name="RangeFilter"
                path="features/analytics/components/RangeFilter/RangeFilter.tsx"
                flutter="SegmentedButton"
                props="active"
              >
                <RangeFilter active="7d" />
              </Specimen>

              <Specimen
                name="LeadFilters"
                path="features/leads/components/LeadFilters/LeadFilters.tsx"
                flutter="FilterChip + DropdownMenu"
                props="resources · activeResource? · activeRange"
              >
                <LeadFilters
                  resources={LEAD_RESOURCES}
                  activeResource="sg-lead-1"
                  activeRange="30d"
                />
              </Specimen>
            </div>

            <Specimen
              name="Funnel"
              path="features/analytics/components/Funnel/Funnel.tsx"
              flutter="Column(LinearProgressIndicator)"
              props="data: { visitors, resourceViews, leads, downloads, contacts }"
            >
              <Funnel data={FUNNEL_DATA} />
            </Specimen>

            <div className={styles.split}>
              <Specimen
                name="TrendChart"
                path="features/analytics/components/TrendChart.tsx"
                flutter="fl_chart LineChart"
                props="data: { day, count }[]"
              >
                <TrendChart data={TREND_DATA} />
              </Specimen>
              <Specimen
                name="DevicesChart"
                path="features/analytics/components/DevicesChart.tsx"
                flutter="fl_chart PieChart"
                props="data: { name, value }[]"
              >
                <DevicesChart data={DEVICES_DATA} />
              </Specimen>
            </div>
          </section>

          {/* ═══════════════ HOJA DE RUTA ═══════════════ */}
          <section
            id="hoja-de-ruta"
            className={styles.section}
            aria-labelledby="hoja-de-ruta-title"
          >
            <SectionHeader id="hoja-de-ruta" eyebrow="11" title="Hoja de ruta Material 3">
              El portafolio adopta el lenguaje de Flutter (Material 3) sin dejar Next.js: se
              conservan SEO, SSR, CMS y admin. Cada fase es una rama y un PR; este styleguide se
              actualiza en cada una.
            </SectionHeader>

            <ol className={styles.roadmap}>
              {ROADMAP.map((r) => (
                <li key={r.phase} className={styles.roadmapItem}>
                  <div className={styles.roadmapHead}>
                    <span className={styles.roadmapPhase}>{r.phase}</span>
                    <Badge variant={r.state === "En curso" ? "brand" : "default"}>{r.state}</Badge>
                  </div>
                  <h3 className={styles.roadmapTitle}>{r.title}</h3>
                  <ul className={styles.roadmapList}>
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <h3 className={styles.subTitle}>Hallazgos de esta auditoría</h3>
            <div className={styles.findings}>
              {FINDINGS.map((f) => (
                <Card key={f.title}>
                  <h4 className={styles.findingTitle}>{f.title}</h4>
                  <p className={styles.muted}>{f.text}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
