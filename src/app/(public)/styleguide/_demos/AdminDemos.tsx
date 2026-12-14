"use client";

import { z } from "zod";

import { AdminTable } from "@/features/admin/AdminTable/AdminTable";
import { AdminForm } from "@/features/admin/AdminForm/AdminForm";
import { type ActionResult, type ColumnConfig, type FieldConfig } from "@/features/admin/types";
import { Badge } from "@/components/ui";

/*
 * AdminTable y AdminForm reciben funciones (editHref, onDelete, action) y
 * una función no puede cruzar del servidor al cliente. Por eso viven en
 * este Client Component, con callbacks de muestra que no escriben nada.
 */

interface DemoRow {
  id: string;
  title: string;
  status: "PUBLISHED" | "DRAFT";
  updated: string;
}

const ROWS: DemoRow[] = [
  { id: "sg-row-1", title: "Checklist SEO técnico", status: "PUBLISHED", updated: "12 dic 2026" },
  { id: "sg-row-2", title: "Kit de UI en Figma", status: "DRAFT", updated: "9 dic 2026" },
  { id: "sg-row-3", title: "Prompts para copywriting", status: "PUBLISHED", updated: "1 dic 2026" },
];

const COLUMNS: ColumnConfig<DemoRow>[] = [
  { key: "title", label: "Título" },
  {
    key: "status",
    label: "Estado",
    render: (row) =>
      row.status === "PUBLISHED" ? (
        <Badge variant="success">Publicado</Badge>
      ) : (
        <Badge variant="warning">Borrador</Badge>
      ),
  },
  { key: "updated", label: "Actualizado" },
];

const DEMO_REJECTION: ActionResult = {
  ok: false,
  error: "Styleguide: esto es una demo, no se guarda ni se elimina nada.",
};

export function AdminTableDemo() {
  return (
    <AdminTable
      rows={ROWS}
      columns={COLUMNS}
      editHref={() => "#admin"}
      onDelete={async () => DEMO_REJECTION}
    />
  );
}

export function AdminTableEmptyDemo() {
  return (
    <AdminTable
      rows={[]}
      columns={COLUMNS}
      editHref={() => "#admin"}
      onDelete={async () => DEMO_REJECTION}
      emptyMessage="Sin registros todavía."
    />
  );
}

const demoSchema = z.object({
  title: z.string().min(3, "Mínimo 3 caracteres"),
  category: z.string(),
  summary: z.string().min(10, "Cuenta un poco más (mín. 10 caracteres)"),
  order: z.coerce.number().int().min(0),
  published: z.boolean(),
});

type DemoValues = z.infer<typeof demoSchema>;

const FIELDS: FieldConfig<DemoValues>[] = [
  {
    name: "title",
    label: "Título",
    type: "text",
    placeholder: "Nombre del recurso",
    required: true,
  },
  {
    name: "category",
    label: "Categoría",
    type: "select",
    options: [
      { value: "WEB", label: "Web" },
      { value: "DISENO", label: "Diseño" },
      { value: "IA", label: "IA" },
    ],
  },
  {
    name: "summary",
    label: "Resumen",
    type: "textarea",
    placeholder: "Qué incluye…",
    required: true,
  },
  { name: "order", label: "Orden", type: "number" },
  { name: "published", label: "Publicado", type: "checkbox" },
];

export function AdminFormDemo() {
  return (
    <AdminForm<DemoValues>
      schema={demoSchema as unknown as z.ZodType<DemoValues>}
      fields={FIELDS}
      defaultValues={{ title: "", category: "WEB", summary: "", order: 0, published: false }}
      action={async () => DEMO_REJECTION}
      submitLabel="Guardar (demo)"
    />
  );
}
