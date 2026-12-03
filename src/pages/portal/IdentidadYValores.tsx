import { Compass, Eye, Target } from 'lucide-react'
import { AvisoEjemplo, BannerModulo } from '@/components/BannerModulo'
import { LogosAreas } from '@/components/LogosAreas'
import { identidadValores as c } from '@/config/contenidoPortal'

export function IdentidadYValores() {
  return (
    <div className="space-y-6">
      <BannerModulo icono={Compass} titulo="Identidad y Valores" texto="Lo que somos, lo que creemos y cómo cuidamos a las personas en la Red de Salud UC CHRISTUS." />
      <AvisoEjemplo />

      <div className="grid gap-4 md:grid-cols-2">
        {[{ t: 'Misión', icono: Target, texto: c.mision }, { t: 'Visión', icono: Eye, texto: c.vision }].map(({ t, icono: Icono, texto }) => (
          <section key={t} className="alza rounded-3xl border border-linea bg-superficie p-6 shadow-sm">
            <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-uc-purple-light text-uc-purple-texto"><Icono size={22} aria-hidden /></span>
            <h2 className="fuente-cercana text-2xl font-bold text-uc-purple-texto">{t}</h2>
            <p className="mt-2 text-sm leading-relaxed text-tinta-2">{texto}</p>
          </section>
        ))}
      </div>

      <section aria-label="Valores">
        <h2 className="fuente-cercana mb-3 text-2xl font-bold text-uc-purple-texto">Nuestros valores</h2>
        <ul className="escalonar grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.valores.map((v) => (
            <li key={v.nombre} className="alza rounded-2xl border border-linea bg-superficie p-4 shadow-sm">
              <p className="texto-gradiente text-lg font-extrabold">{v.nombre}</p>
              <p className="mt-1 text-sm text-tinta-2">{v.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-linea bg-superficie p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-4">
          <LogosAreas alto="h-12" className="ring-1 ring-linea" />
          <h2 className="fuente-cercana text-2xl font-bold text-uc-purple-texto">Humanización y Misión y RSE, juntas</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.trabajoJunto.map((t) => (
            <li key={t.nombre} className="rounded-2xl bg-superficie-2 p-4">
              <p className="text-sm font-extrabold text-tinta">{t.nombre}</p>
              <p className="mt-1 text-sm text-tinta-2">{t.texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
