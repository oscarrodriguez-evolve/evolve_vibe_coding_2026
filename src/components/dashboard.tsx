import Link from "next/link";
import { ArrowUpRight, BookOpen, GraduationCap, Layers3, Star } from "lucide-react";
import type { AppData, Curso, Estudiante, Modulo } from "@/models/app-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function Dashboard({ data }: { data: AppData }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-white text-slate-700 ring-1 ring-slate-200">Supabase</Badge>
          <Link
            href="/api-docs"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
          >
            Ver documentacion de la API
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950">
          Cursos, modulos y estudiantes en una vista minima
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          Datos de ejemplo persistidos en <code>Supabase PostgreSQL</code>, sin CRUD y con el
          menor codigo posible.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BookOpen} label="Cursos" value={data.cursos.length} />
        <StatCard icon={Layers3} label="Modulos" value={data.modulos.length} />
        <StatCard icon={GraduationCap} label="Estudiantes" value={data.estudiantes.length} />
        <StatCard icon={Star} label="Calificaciones" value={data.calificaciones.length} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Cursos</CardTitle>
            <CardDescription>
              Cada curso resume sus modulos, estudiantes inscritos y valoraciones.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.cursos.map((curso) => (
              <CourseCard
                key={curso.id}
                curso={curso}
                data={data}
              />
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Estudiantes</CardTitle>
              <CardDescription>Informacion basica y cursos registrados.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.estudiantes.map((estudiante) => (
                <StudentRow
                  key={estudiante.id}
                  estudiante={estudiante}
                  cursos={data.cursos}
                  registros={data.registros}
                />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Relaciones</CardTitle>
              <CardDescription>El modelo relacional representado de forma visual.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                <strong>CURSO</strong> 1:N <strong>MODULO</strong>
              </p>
              <p>
                <strong>ESTUDIANTE</strong> N:M <strong>CURSO</strong> mediante{" "}
                <strong>ESTUDIANTE_REGISTRA_CURSO</strong>
              </p>
              <p>
                <strong>ESTUDIANTE</strong> N:M <strong>MODULO</strong> mediante{" "}
                <strong>ESTUDIANTE_CALIFICA_MODULO</strong>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value
}: {
  icon: typeof BookOpen;
  label: string;
  value: number;
}) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

function CourseCard({ curso, data }: { curso: Curso; data: AppData }) {
  const modulos = data.modulos.filter((modulo) => modulo.id_curso === curso.id);
  const registros = data.registros.filter((registro) => registro.id_curso === curso.id);

  return (
    <article className="rounded-2xl bg-slate-50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900">{curso.titulo}</h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-500">{curso.descripcion}</p>
        </div>
        <Badge>{registros.length} inscritos</Badge>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {modulos.map((modulo) => (
          <ModuleRow
            key={modulo.id}
            modulo={modulo}
            data={data}
          />
        ))}
      </div>
    </article>
  );
}

function ModuleRow({ modulo, data }: { modulo: Modulo; data: AppData }) {
  const reviews = data.calificaciones.filter((item) => item.id_modulo === modulo.id);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-slate-900">{modulo.titulo}</p>
      <p className="mt-1 text-sm text-slate-500">{modulo.descripcion}</p>

      <div className="mt-3 space-y-2">
        {reviews.length > 0 ? (
          reviews.map((review) => {
            const estudiante = data.estudiantes.find((item) => item.id === review.id_estudiante);

            return (
              <div
                key={`${review.id_estudiante}-${review.id_modulo}`}
                className="rounded-xl bg-slate-50 p-3 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-700">{estudiante?.nombre}</span>
                  <span className="text-slate-900">{review.puntuacion}/10</span>
                </div>
                <p className="mt-1 text-slate-500">{review.comentario}</p>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-slate-400">Sin calificaciones.</p>
        )}
      </div>
    </div>
  );
}

function StudentRow({
  estudiante,
  cursos,
  registros
}: {
  estudiante: Estudiante;
  cursos: Curso[];
  registros: AppData["registros"];
}) {
  const inscritos = registros
    .filter((registro) => registro.id_estudiante === estudiante.id)
    .map((registro) => cursos.find((curso) => curso.id === registro.id_curso)?.titulo)
    .filter(Boolean);

  return (
    <article className="rounded-2xl bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{estudiante.nombre}</h3>
          <p className="text-sm text-slate-500">{estudiante.email}</p>
        </div>
        <span className="text-xs text-slate-400">{estudiante.fecha_inscripcion}</span>
      </div>
      <p className="mt-3 text-sm text-slate-600">
        {inscritos.length > 0 ? inscritos.join(" · ") : "Sin cursos registrados"}
      </p>
    </article>
  );
}
