import { ArrowLeft, CalendarDays, Mail, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BannerModulo } from '@/components/BannerModulo'
import { CarruselAnuncios } from '@/components/CarruselAnuncios'

const programas = [
  { titulo: 'Programa uno', texto: 'Breve descripción de lo que ofrece este programa y a quién está dirigido.' },
  { titulo: 'Programa dos', texto: 'Otra línea de trabajo del equipo, con su propio contenido y contacto.' },
  { titulo: 'Programa tres', texto: 'Cada equipo decide cuántos programas muestra y cómo los llama.' },
]

/** Página de ejemplo: así se vería la sección de otro equipo dentro del portal. */
export function EquipoEjemplo() {
  return (
    <div className="space-y-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-uc-purple-texto hover:underline">
        <ArrowLeft size={16} aria-hidden /> Volver al inicio
      </Link>

      <BannerModulo
        icono={Users}
        titulo="Nombre de otro equipo"
        texto="Aquí el equipo cuenta quiénes son y cómo puede ayudar a los colaboradores de la Red de Salud."
      >
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold ring-1 ring-white/40">Página de ejemplo</span>
      </BannerModulo>

      <p className="rounded-2xl border border-uc-amber/40 bg-uc-amber-light px-4 py-2.5 text-sm text-uc-amber-texto">
        Esta es una sección de ejemplo para mostrar cómo se vería un equipo dentro del portal. Todo el contenido es ficticio y cada equipo lo edita a su manera.
      </p>

      <section aria-label="Programas">
        <h2 className="fuente-cercana mb-3 text-2xl font-bold text-uc-purple-texto">Lo que hacemos</h2>
        <ul className="escalonar grid gap-4 md:grid-cols-3">
          {programas.map((p) => (
            <li key={p.titulo} className="alza rounded-3xl border border-linea bg-superficie p-5 shadow-sm">
              <h3 className="text-base font-extrabold text-tinta">{p.titulo}</h3>
              <p className="mt-1 text-sm text-tinta-2">{p.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <CarruselAnuncios titulo="Novedades del equipo" />

      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-start gap-3 rounded-3xl border border-linea bg-superficie p-5 shadow-sm">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-uc-purple-light text-uc-purple-texto"><CalendarDays size={22} aria-hidden /></span>
          <div>
            <h3 className="text-base font-extrabold text-tinta">Pide una atención</h3>
            <p className="mt-1 text-sm text-tinta-2">Aquí iría el botón o formulario propio del equipo, como el del módulo de Apoyo.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-3xl border border-linea bg-superficie p-5 shadow-sm">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-uc-purple-light text-uc-purple-texto"><Mail size={22} aria-hidden /></span>
          <div>
            <h3 className="text-base font-extrabold text-tinta">Contacto</h3>
            <p className="mt-1 text-sm text-tinta-2">equipo@ucchristus.cl · Anexo 0000</p>
          </div>
        </div>
      </section>
    </div>
  )
}
