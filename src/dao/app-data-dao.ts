import "server-only";

import { sampleData } from "@/data/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AppData,
  Curso,
  Estudiante,
  EstudianteCalificaModulo,
  EstudianteRegistraCurso,
  Modulo
} from "@/models/app-data";

export interface AppDataDao {
  getAppData(): Promise<AppData>;
}

type CursoRow = {
  id: number;
  titulo: string;
  descripcion: string;
};

type EstudianteRow = {
  id: number;
  nombre: string;
  email: string;
  fecha_inscripcion: string;
};

type ModuloRow = {
  id: number;
  titulo: string;
  descripcion: string;
  id_curso: number;
};

type EstudianteCalificaModuloRow = {
  puntuacion: number;
  comentario: string;
  id_estudiante: number;
  id_modulo: number;
};

type EstudianteRegistraCursoRow = {
  id_curso: number;
  id_estudiante: number;
};

const toCurso = (row: CursoRow): Curso => row;
const toEstudiante = (row: EstudianteRow): Estudiante => row;
const toModulo = (row: ModuloRow): Modulo => row;
const toCalificacion = (row: EstudianteCalificaModuloRow): EstudianteCalificaModulo => row;
const toRegistro = (row: EstudianteRegistraCursoRow): EstudianteRegistraCurso => row;

export class SupabaseAppDataDao implements AppDataDao {
  private readonly supabase = createSupabaseServerClient();

  async getAppData(): Promise<AppData> {
    await this.seedIfEmpty();

    const [cursos, estudiantes, modulos, calificaciones, registros] = await Promise.all([
      this.getCursos(),
      this.getEstudiantes(),
      this.getModulos(),
      this.getCalificaciones(),
      this.getRegistros()
    ]);

    return { cursos, estudiantes, modulos, calificaciones, registros };
  }

  private async seedIfEmpty() {
    const { count, error } = await this.supabase
      .from("curso")
      .select("*", { count: "exact", head: true });

    if (error) {
      throw new Error(`Supabase error checking seed data: ${error.message}`);
    }

    if ((count ?? 0) > 0) {
      return;
    }

    await this.upsert("curso", sampleData.cursos);
    await this.upsert("estudiante", sampleData.estudiantes);
    await this.upsert("modulo", sampleData.modulos);
    await this.upsert("estudiante_registra_curso", sampleData.registros, "id_curso,id_estudiante");
    await this.upsert(
      "estudiante_califica_modulo",
      sampleData.calificaciones,
      "id_estudiante,id_modulo"
    );
  }

  private async getCursos() {
    const { data, error } = await this.supabase.from("curso").select("*").order("id");

    if (error) {
      throw new Error(`Supabase error loading cursos: ${error.message}`);
    }

    return (data as CursoRow[]).map(toCurso);
  }

  private async getEstudiantes() {
    const { data, error } = await this.supabase.from("estudiante").select("*").order("id");

    if (error) {
      throw new Error(`Supabase error loading estudiantes: ${error.message}`);
    }

    return (data as EstudianteRow[]).map(toEstudiante);
  }

  private async getModulos() {
    const { data, error } = await this.supabase.from("modulo").select("*").order("id");

    if (error) {
      throw new Error(`Supabase error loading modulos: ${error.message}`);
    }

    return (data as ModuloRow[]).map(toModulo);
  }

  private async getCalificaciones() {
    const { data, error } = await this.supabase
      .from("estudiante_califica_modulo")
      .select("*")
      .order("id_modulo")
      .order("id_estudiante");

    if (error) {
      throw new Error(`Supabase error loading calificaciones: ${error.message}`);
    }

    return (data as EstudianteCalificaModuloRow[]).map(toCalificacion);
  }

  private async getRegistros() {
    const { data, error } = await this.supabase
      .from("estudiante_registra_curso")
      .select("*")
      .order("id_curso")
      .order("id_estudiante");

    if (error) {
      throw new Error(`Supabase error loading registros: ${error.message}`);
    }

    return (data as EstudianteRegistraCursoRow[]).map(toRegistro);
  }

  private async upsert(table: string, values: object[], onConflict?: string) {
    const query = this.supabase.from(table).upsert(values, onConflict ? { onConflict } : undefined);
    const { error } = await query;

    if (error) {
      throw new Error(`Supabase error seeding ${table}: ${error.message}`);
    }
  }
}

export async function getAppData() {
  const dao = new SupabaseAppDataDao();
  return dao.getAppData();
}
