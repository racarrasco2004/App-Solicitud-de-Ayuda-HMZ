import { Check, GraduationCap } from 'lucide-react'
import { AvisoEjemplo, BannerModulo } from '@/components/BannerModulo'
import { escuelaHospitalaria as c } from '@/config/contenidoPortal'

export function EscuelaHospitalaria() {
  return (
    <div className="space-y-6">
      <BannerModulo icono={GraduationCap} titulo="Escuela Hospitalaria" texto={c.bajada} />
      <AvisoEjemplo />

      <section className="rounded-3xl border border-linea bg-superficie p-6 shadow-sm">
        <h2 className="fuente-cercana mb-2 text-2xl font-bold text-uc-purple-texto">¿Qué es?</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-tinta-2">{c.queEs}</p>
      </section>

      <section className="rounded-3xl border border-linea bg-superficie p-6 shadow-sm">
        <h2 className="fuente-cercana mb-3 text-2xl font-bold text-uc-purple-texto">¿A quién acompaña?</h2>
        <ul className="grid gap-2.5 md:grid-cols-3">
          {c.paraQuien.map((t) => (
            <li key={t} className="flex gap-2.5 rounded-2xl bg-superficie-2 p-3.5 text-sm text-tinta-2">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-uc-green-light text-uc-green-texto">
                <Check size={12} aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Cómo funciona">
        <h2 className="fuente-cercana mb-3 text-2xl font-bold text-uc-purple-texto">¿Cómo funciona?</h2>
        <ol className="escalonar grid gap-4 md:grid-cols-3">
          {c.pasos.map((p, i) => (
            <li key={p.titulo} className="alza rounded-3xl border border-linea bg-superficie p-5 shadow-sm">
              <span className="gradiente-marca mb-3 grid size-9 place-items-center rounded-full text-sm font-extrabold text-white">{i + 1}</span>
              <h3 className="text-base font-extrabold text-tinta">{p.titulo}</h3>
              <p className="mt-1 text-sm text-tinta-2">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-dashed border-linea-fuerte bg-superficie p-5 text-sm text-tinta-3">
        <strong className="text-tinta-2">Contacto: </strong>{c.contacto}
      </section>
    </div>
  )
}
