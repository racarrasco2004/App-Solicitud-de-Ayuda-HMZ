import { ImageOff, Megaphone, Settings2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { EstadoVacio } from '@/components/ui/EstadoVacio'
import { PageHeader } from '@/components/ui/PageHeader'
import { useAnuncios } from '@/context/AnunciosContext'
import { useAuth } from '@/context/AuthContext'

export function Novedades() {
  const { visibles, srcDe } = useAnuncios()
  const { usuario } = useAuth()
  const gestiona = usuario?.rol === 'coordinador' || usuario?.rol === 'administrador'
  return (
    <>
      <PageHeader
        titulo="Anuncios y novedades"
        subtitulo="Campañas, programas y noticias de Humanización y Misión y RSE."
        acciones={gestiona ? (
          <Link to="/anuncios"><Button variante="outline" icono={Settings2} tabIndex={-1}>Administrar anuncios</Button></Link>
        ) : undefined}
      />
      {visibles.length === 0 ? (
        <div className="rounded-3xl border border-linea bg-superficie shadow-sm">
          <EstadoVacio icono={Megaphone} titulo="Aún no hay novedades" texto="Cuando se publiquen anuncios, los verás aquí." />
        </div>
      ) : (
        <ul className="escalonar grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((a) => {
            const src = srcDe(a.imagen)
            return (
              <li key={a.id} className="group alza overflow-hidden rounded-3xl border border-linea bg-superficie shadow-sm">
                <div className="aspect-[16/9] overflow-hidden bg-white">
                  {src ? <img src={src} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <span className="grid size-full place-items-center bg-superficie-3 text-tinta-3"><ImageOff size={28} aria-hidden /></span>}
                </div>
                <div className="p-4">
                  <h2 className="text-base font-extrabold text-tinta">{a.titulo}</h2>
                  <p className="mt-1 text-sm text-tinta-2">{a.texto}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
