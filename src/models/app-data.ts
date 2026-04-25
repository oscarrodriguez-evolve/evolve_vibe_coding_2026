export type Curso = {
  id: number;
  titulo: string;
  descripcion: string;
};

export type Estudiante = {
  id: number;
  nombre: string;
  email: string;
  fecha_inscripcion: string;
};

export type Modulo = {
  id: number;
  titulo: string;
  descripcion: string;
  id_curso: number;
};

export type EstudianteCalificaModulo = {
  puntuacion: number;
  comentario: string;
  id_estudiante: number;
  id_modulo: number;
};

export type EstudianteRegistraCurso = {
  id_curso: number;
  id_estudiante: number;
};

export type AppData = {
  cursos: Curso[];
  estudiantes: Estudiante[];
  modulos: Modulo[];
  calificaciones: EstudianteCalificaModulo[];
  registros: EstudianteRegistraCurso[];
};
