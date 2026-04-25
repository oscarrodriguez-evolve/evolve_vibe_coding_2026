import type { AppData } from "@/models/app-data";

export const sampleData: AppData = {
  cursos: [
    {
      id: 1,
      titulo: "Diseño de Interfaces",
      descripcion: "Fundamentos de interfaces limpias, accesibles y consistentes."
    },
    {
      id: 2,
      titulo: "Bases de Datos",
      descripcion: "Modelado relacional, integridad y consultas esenciales."
    }
  ],
  estudiantes: [
    {
      id: 1,
      nombre: "Ana Torres",
      email: "ana@demo.com",
      fecha_inscripcion: "2026-03-02"
    },
    {
      id: 2,
      nombre: "Luis Romero",
      email: "luis@demo.com",
      fecha_inscripcion: "2026-03-05"
    },
    {
      id: 3,
      nombre: "Marta Gil",
      email: "marta@demo.com",
      fecha_inscripcion: "2026-03-08"
    }
  ],
  modulos: [
    {
      id: 1,
      titulo: "Tipografia",
      descripcion: "Jerarquia visual y legibilidad.",
      id_curso: 1
    },
    {
      id: 2,
      titulo: "Componentes",
      descripcion: "Patrones reutilizables para UI.",
      id_curso: 1
    },
    {
      id: 3,
      titulo: "Modelo Relacional",
      descripcion: "Entidades, claves y relaciones.",
      id_curso: 2
    }
  ],
  calificaciones: [
    {
      puntuacion: 9,
      comentario: "Muy claro y practico.",
      id_estudiante: 1,
      id_modulo: 1
    },
    {
      puntuacion: 8,
      comentario: "Buenos ejemplos.",
      id_estudiante: 2,
      id_modulo: 2
    },
    {
      puntuacion: 10,
      comentario: "Perfecto para entender las FK.",
      id_estudiante: 3,
      id_modulo: 3
    }
  ],
  registros: [
    { id_curso: 1, id_estudiante: 1 },
    { id_curso: 1, id_estudiante: 2 },
    { id_curso: 2, id_estudiante: 3 }
  ]
};
