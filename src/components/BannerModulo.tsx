import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { MOSTRAR_AVISO_EJEMPLO } from '@/config/contenidoPortal'
import { Info } from 'lucide-react'

/** Portada de cada módulo del portal. */
export function BannerModulo({ icono: Icono, titulo, texto, children }: { icono: LucideIcon; titulo: string; texto: string; children?: ReactNode }) {
  return (
    <header className="animar-aparecer gradiente-marca hero-tech destello relative overflow-hidden rounded-3xl p-6 text-white shadow-lg md:p-9">
      <span className="rejilla absolute inset-0" aria-hidden />
      <span className="flotar absolute -top-10 right-10 size-40 rounded-full bg-white/10 blur-sm" aria-hidden />
      <div className="relative max-w-2xl">
        <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30">
          <Icono size={26} aria-hidden />
        </span>
        <h1 className="fuente-cercana text-3xl leading-tight font-bold md:text-5xl">{titulo}</h1>
        <p className="mt-3 text-base text-white/90">{texto}</p>
        {children && <div className="mt-5">{children}</div>}
      </div>
    </header>
  )
}

/** Aviso de que el texto es de ejemplo (se apaga en config/contenidoPortal.ts). */
export function AvisoEjemplo() {
  if (!MOSTRAR_AVISO_EJEMPLO) return null
  return (
    <p className="flex items-start gap-2 rounded-2xl border border-uc-amber/40 bg-uc-amber-light px-4 py-2.5 text-sm text-uc-amber-texto">
      <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
      Contenido de ejemplo para el prototipo. Misión y RSE entregará los textos oficiales.
    </p>
  )
}
