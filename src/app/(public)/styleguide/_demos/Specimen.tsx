import type { ReactNode } from "react";
import styles from "../Styleguide.module.css";

/**
 * Estado de cada pieza en la migración a Material 3 (estilo Flutter):
 * - actual: diseño de hoy, pendiente de migrar.
 * - isla: identidad propia que se conserva (pixel, clay, 3D); solo sus
 *   controles, navegación y transiciones pasan a M3.
 * - migrado: ya usa los tokens y componentes M3.
 */
export type MigrationStatus = "actual" | "isla" | "migrado";

export const STATUS_LABELS: Record<MigrationStatus, string> = {
  actual: "Actual",
  isla: "Isla temática",
  migrado: "Migrado a M3",
};

export function StatusChip({ status }: { status: MigrationStatus }) {
  return (
    <span className={`${styles.status} ${styles[`status_${status}`]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

interface SpecimenProps {
  /** Nombre del componente, tal y como se importa. */
  name: string;
  /** Ruta del archivo dentro de src/. */
  path: string;
  /** Widget equivalente de Flutter / Material 3 al que se migrará. */
  flutter: string;
  status?: MigrationStatus;
  /** Props o variantes relevantes, en una línea. */
  props?: string;
  description?: ReactNode;
  /** Vista previa sin padding (secciones a ancho completo). */
  bleed?: boolean;
  /** Fondo de la vista previa: el del tema o uno oscuro fijo. */
  surface?: "theme" | "dark";
  children?: ReactNode;
}

/** Ficha de un componente: cabecera con metadatos + vista previa en vivo. */
export function Specimen({
  name,
  path,
  flutter,
  status = "actual",
  props,
  description,
  bleed = false,
  surface = "theme",
  children,
}: SpecimenProps) {
  return (
    <article className={styles.specimen}>
      <header className={styles.specimenHead}>
        <div className={styles.specimenTitleRow}>
          <h3 className={styles.specimenName}>{name}</h3>
          <StatusChip status={status} />
        </div>
        <dl className={styles.specimenMeta}>
          <div>
            <dt>Archivo</dt>
            <dd>
              <code>src/{path}</code>
            </dd>
          </div>
          <div>
            <dt>Flutter</dt>
            <dd>
              <code className={styles.flutterCode}>{flutter}</code>
            </dd>
          </div>
          {props ? (
            <div>
              <dt>Props</dt>
              <dd>
                <code>{props}</code>
              </dd>
            </div>
          ) : null}
        </dl>
        {description ? <p className={styles.specimenDesc}>{description}</p> : null}
      </header>
      {children ? (
        <div
          className={[
            styles.preview,
            bleed && styles.previewBleed,
            surface === "dark" && styles.previewDark,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      ) : null}
    </article>
  );
}

/** Etiqueta pequeña sobre cada variante dentro de una vista previa. */
export function VariantLabel({ children }: { children: ReactNode }) {
  return <span className={styles.variantLabel}>{children}</span>;
}
