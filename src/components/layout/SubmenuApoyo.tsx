import { NavLink, useLocation } from 'react-router-dom'
import { HeartHandshake } from 'lucide-react'
import { esRutaDeApoyo, menu } from '@/config/navegacion'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/utils/cn'

/** Barra de secciones del módulo de Apoyo (solo se ve dentro de ese módulo). */
export function SubmenuApoyo() {
  const { usuario } = useAuth()
  const { pathname } = useLocation()
  if (!usuario || !esRutaDeApoyo(pathname)) return null
  const items = menu.filter((m) => m.roles.includes(usuario.rol))
  return (
    <nav aria-label="Apoyo Espiritual y Psicológico" className="mb-5 flex items-center gap-2 overflow-x-auto rounded-2xl border border-linea bg-superficie/80 p-1.5 shadow-xs backdrop-blur">
      <span className="ml-2 hidden shrink-0 items-center gap-1.5 text-xs font-bold tracking-wide text-uc-purple-texto uppercase sm:flex">
        <HeartHandshake size={14} aria-hidden /> Apoyo
      </span>
      {items.map(({ ruta, etiqueta, icono: Icono }) => (
        <NavLink
          key={ruta}
          to={ruta}
          end={ruta === '/apoyo'}
          className={({ isActive }) =>
            cn(
              'flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors',
              isActive ? 'bg-uc-purple-light text-uc-purple-texto' : 'text-tinta-2 hover:bg-superficie-3',
            )
          }
        >
          <Icono size={15} aria-hidden />
          {etiqueta}
        </NavLink>
      ))}
    </nav>
  )
}
