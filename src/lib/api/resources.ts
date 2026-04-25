export type PrimitiveFieldType = "number" | "string";

export type ResourceConfig = {
  routeSegment: string;
  tableName: string;
  primaryKey: string[];
  fields: string[];
  fieldTypes: Record<string, PrimitiveFieldType>;
  defaultOrderBy: string[];
};

export const resourceConfigs = {
  cursos: {
    routeSegment: "cursos",
    tableName: "curso",
    primaryKey: ["id"],
    fields: ["id", "titulo", "descripcion"],
    fieldTypes: {
      id: "number",
      titulo: "string",
      descripcion: "string"
    },
    defaultOrderBy: ["id"]
  },
  estudiantes: {
    routeSegment: "estudiantes",
    tableName: "estudiante",
    primaryKey: ["id"],
    fields: ["id", "nombre", "email", "fecha_inscripcion"],
    fieldTypes: {
      id: "number",
      nombre: "string",
      email: "string",
      fecha_inscripcion: "string"
    },
    defaultOrderBy: ["id"]
  },
  modulos: {
    routeSegment: "modulos",
    tableName: "modulo",
    primaryKey: ["id"],
    fields: ["id", "titulo", "descripcion", "id_curso"],
    fieldTypes: {
      id: "number",
      titulo: "string",
      descripcion: "string",
      id_curso: "number"
    },
    defaultOrderBy: ["id"]
  },
  "estudiante-califica-modulo": {
    routeSegment: "estudiante-califica-modulo",
    tableName: "estudiante_califica_modulo",
    primaryKey: ["id_estudiante", "id_modulo"],
    fields: ["puntuacion", "comentario", "id_estudiante", "id_modulo"],
    fieldTypes: {
      puntuacion: "number",
      comentario: "string",
      id_estudiante: "number",
      id_modulo: "number"
    },
    defaultOrderBy: ["id_modulo", "id_estudiante"]
  },
  "estudiante-registra-curso": {
    routeSegment: "estudiante-registra-curso",
    tableName: "estudiante_registra_curso",
    primaryKey: ["id_curso", "id_estudiante"],
    fields: ["id_curso", "id_estudiante"],
    fieldTypes: {
      id_curso: "number",
      id_estudiante: "number"
    },
    defaultOrderBy: ["id_curso", "id_estudiante"]
  }
} satisfies Record<string, ResourceConfig>;

export type ResourceName = keyof typeof resourceConfigs;

export function getResourceConfig(resource: string) {
  return resourceConfigs[resource as ResourceName] ?? null;
}
