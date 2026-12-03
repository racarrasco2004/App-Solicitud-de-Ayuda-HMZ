import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Compass,
  HandHeart,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import edificio from '@/assets/edificio-uc-christus.jpg'
import { CarruselAnuncios } from '@/components/CarruselAnuncios'
import { Button } from '@/components/ui/Button'
import { nombreDeRol } from '@/config/navegacion'
import { useAuth } from '@/context/AuthContext'
import { useConfiguracionPortal } from '@/context/ConfiguracionPortalContext'
import { primerNombre } from '@/utils/formato'

export function PortalInicio() {
  const { usuario } = useAuth()
  const { config } = useConfiguracionPortal()

  if (!usuario) return null

  const esGestion = usuario.rol === 'coordinador' || usuario.rol === 'administrador'

  return (
    <div className="space-y-8">
      {/* HERO INSTITUCIONAL */}
      <header className="animar-aparecer gradiente-marca hero-tech destello relative overflow-hidden rounded-3xl p-6 text-white shadow-lg md:p-10">
        <span className="rejilla absolute inset-0" aria-hidden />
        <img
          src={edificio}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover opacity-15 mix-blend-luminosity"
        />
        <span
          className="flotar pointer-events-none absolute -top-12 right-12 size-48 rounded-full bg-white/12 blur-md"
          aria-hidden
        />
        <span
          className="flotar pointer-events-none absolute -right-10 bottom-2 size-32 rounded-full bg-sky-300/15 blur-sm"
          style={{ animationDelay: '-3.5s' }}
          aria-hidden
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-bold tracking-wider text-white/95 uppercase backdrop-blur-xs">
              <Sparkles size={14} className="text-amber-200" aria-hidden />
              <span>Dirección de Misión y RSE · Red de Salud UC CHRISTUS</span>
            </div>

            <h1 className="fuente-cercana mt-4 text-3xl leading-tight font-bold md:text-5xl">
              Bienvenido al Portal de Misión y RSE
            </h1>

            <p className="mt-2 text-sm font-medium text-white/85">
              Hola, <span className="font-bold text-white">{primerNombre(usuario.nombre)}</span> · Perfil:{' '}
              <span className="underline decoration-white/40 underline-offset-4">
                {nombreDeRol[usuario.rol]}
              </span>
            </p>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90">
              Un espacio institucional diseñado para acompañar, cuidar y fortalecer a nuestras
              personas, pacientes, familias y equipos, centralizando el acceso al programa de apoyo y
              las novedades vigentes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/apoyo">
                <Button
                  variante="outline"
                  tamano="lg"
                  relieve
                  icono={HeartHandshake}
                  tabIndex={-1}
                  className="border-white !bg-white !text-uc-purple"
                >
                  Ir a la sección de Apoyo
                </Button>
              </Link>

              {esGestion ? (
                <Link
                  to="/solicitudes"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/12 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <ClipboardList size={17} aria-hidden />
                  <span>Gestionar solicitudes</span>
                </Link>
              ) : (
                <Link
                  to="/nueva-solicitud"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/12 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <HandHeart size={17} aria-hidden />
                  <span>Solicitar acompañamiento</span>
                </Link>
              )}
            </div>
          </div>

          {/* Tarjeta de vidrio lateral */}
          <div className="lg:col-span-4">
            <div className="cristal rounded-2xl p-5 text-tinta">
              <div className="flex items-center gap-2 text-sm font-bold text-uc-purple-texto">
                <Compass size={17} aria-hidden />
                <span>Nuestro sentido y misión</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-tinta-2">
                Promovemos una cultura de encuentro, respeto por la dignidad humana y cuidado
                integral para quienes sirven y se atienden en nuestra red.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-linea pt-3.5 text-xs">
                <div>
                  <span className="block font-bold text-tinta">Confidencialidad</span>
                  <span className="text-tinta-3">Resguardo en cada atención</span>
                </div>
                <div>
                  <span className="block font-bold text-tinta">Acompañamiento</span>
                  <span className="text-tinta-3">Individual y por equipos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* AVISO DESTACADO DE PORTADA (si está activo en Administración) */}
      {config.avisoPortada && (
        <div
          role="status"
          className="animar-aparecer flex items-start gap-3 rounded-2xl border border-uc-purple/25 bg-uc-purple-light px-4 py-3.5 text-sm text-uc-purple-texto shadow-xs"
        >
          <Megaphone size={18} className="mt-0.5 shrink-0" aria-hidden />
          <p className="font-medium">{config.avisoPortada}</p>
        </div>
      )}

      {/* SECCIÓN PROTAGONISTA DE APOYO EMOCIONAL Y ESPIRITUAL */}
      <section
        aria-labelledby="titulo-seccion-apoyo"
        className="animar-aparecer rounded-3xl border border-linea bg-superficie p-6 shadow-sm md:p-8"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-linea-suave pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-uc-purple-texto uppercase">
              <ShieldCheck size={14} aria-hidden />
              Programa Institucional de Humanización
            </span>
            <h2
              id="titulo-seccion-apoyo"
              className="texto-gradiente mt-1 text-2xl font-extrabold tracking-tight md:text-3xl"
            >
              Apoyo Emocional y Espiritual
            </h2>
          </div>

          <Link
            to="/apoyo"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-uc-blue-texto transition-opacity hover:opacity-80"
          >
            <span>Entrar al módulo completo</span>
            <ChevronRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Descripción y líneas de atención */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-lg font-bold text-tinta md:text-xl">
              Cuidamos a quienes cuidan y acompañamos cada momento significativo
            </h3>

            <p className="text-sm leading-relaxed text-tinta-2 md:text-base">
              Accede a contención emocional temprana, acompañamiento entre pares y asistencia
              espiritual respetuosa de tus creencias, tanto de manera individual como para equipos
              clínicos y administrativos.
            </p>

            <div className="escalonar grid gap-3 pt-1 sm:grid-cols-3">
              <Link
                to="/apoyo#programas"
                className="alza rounded-2xl border border-linea bg-superficie-2 p-4"
              >
                <span className="block text-xs font-extrabold tracking-wide text-uc-purple-texto">
                  PAEC
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-tinta-2">
                  Primera ayuda emocional y contención temprana frente a situaciones complejas.
                </span>
              </Link>

              <Link
                to="/apoyo#programas"
                className="alza rounded-2xl border border-linea bg-superficie-2 p-4"
              >
                <span className="block text-xs font-extrabold tracking-wide text-uc-blue-texto">
                  PARES
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-tinta-2">
                  Acompañamiento horizontal y espacios de cuidado entre equipos de trabajo.
                </span>
              </Link>

              <Link
                to="/apoyo#programas"
                className="alza rounded-2xl border border-linea bg-superficie-2 p-4"
              >
                <span className="block text-xs font-extrabold tracking-wide text-turquesa-texto">
                  Asistencia Espiritual
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-tinta-2">
                  Escucha activa, acompañamiento humano y apoyo trascendente integral.
                </span>
              </Link>
            </div>
          </div>

          {/* Tarjeta de accesos directos del área */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-uc-purple-borde bg-uc-purple-light/60 p-5 lg:col-span-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-uc-purple-texto">
                <Users size={16} aria-hidden />
                <span>Accesos directos de Apoyo</span>
              </div>
              <p className="text-xs leading-relaxed text-tinta-2">
                Revisa cómo funciona el acompañamiento, conoce los programas disponibles o registra
                una nueva solicitud en pocos pasos.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <Link
                to="/apoyo"
                className="relieve gradiente-marca group flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <span>Explorar sección de Apoyo</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>

              <Link
                to="/nueva-solicitud"
                className="flex w-full items-center justify-between rounded-xl border border-linea bg-superficie px-4 py-2.5 text-sm font-semibold text-tinta transition-colors hover:border-uc-purple-borde hover:text-uc-purple-texto"
              >
                <span>Registrar nueva solicitud</span>
                <HandHeart size={16} className="text-uc-purple-texto" aria-hidden />
              </Link>

              <Link
                to={esGestion ? '/solicitudes' : '/mis-solicitudes'}
                className="flex w-full items-center justify-between rounded-xl border border-linea bg-superficie px-4 py-2.5 text-sm font-medium text-tinta-2 transition-colors hover:border-uc-blue-borde hover:text-uc-blue-texto"
              >
                <span>{esGestion ? 'Ver bandeja de solicitudes' : 'Revisar mis solicitudes'}</span>
                <ClipboardList size={16} className="text-uc-blue-texto" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ANUNCIOS EN PORTADA (conectado a AnunciosContext) */}
      <section aria-label="Anuncios y novedades" className="animar-aparecer">
        <CarruselAnuncios />
      </section>
    </div>
  )
}