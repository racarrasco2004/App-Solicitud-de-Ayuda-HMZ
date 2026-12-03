/**
 * Contenido de las secciones del Portal de Misión y RSE.
 * ⚠️ PROTOTIPO: los textos de Escuela Hospitalaria e Identidad y Valores son de EJEMPLO.
 * Reemplázalos por los oficiales de Misión y RSE y pon MOSTRAR_AVISO_EJEMPLO en false.
 */
export const MOSTRAR_AVISO_EJEMPLO = true

export const escuelaHospitalaria = {
  bajada: 'Acompañamos a niños, niñas y adolescentes hospitalizados para que sigan aprendiendo mientras se recuperan.',
  queEs:
    'La Escuela Hospitalaria lleva la educación al lugar donde está cada estudiante. Cuida que el tratamiento no interrumpa su aprendizaje ni su vínculo con el colegio, y le entrega un espacio de normalidad, juego y compañía.',
  paraQuien: [
    'Niños, niñas y adolescentes en tratamiento u hospitalización',
    'Sus familias, que reciben orientación y compañía',
    'Equipos de salud que trabajan junto a la escuela',
  ],
  pasos: [
    { titulo: 'Nos conocemos', texto: 'Conocemos al estudiante, su situación de salud y sus necesidades de aprendizaje.' },
    { titulo: 'Nos coordinamos', texto: 'Trabajamos con su colegio y con el equipo de salud para definir un plan.' },
    { titulo: 'Aprendemos juntos', texto: 'Las clases se adaptan a la sala, a la cama o a la sala de clases del hospital.' },
  ],
  contacto: 'Datos de contacto por definir con el equipo de la escuela.',
}

export const identidadValores = {
  mision:
    'Acompañar con dignidad y cercanía a pacientes, familias y colaboradores de la Red de Salud, poniendo a la persona en el centro del cuidado.',
  vision:
    'Ser una red de salud reconocida por humanizar la atención y por su compromiso con la comunidad.',
  valores: [
    { nombre: 'Dignidad', texto: 'Cada persona es única y merece un trato respetuoso.' },
    { nombre: 'Compromiso', texto: 'Nos hacemos cargo de lo que cuidamos y de quienes lo cuidan.' },
    { nombre: 'Excelencia', texto: 'Buscamos la mejor calidad técnica y humana.' },
    { nombre: 'Solidaridad', texto: 'Nos hacemos presentes con quienes más lo necesitan.' },
    { nombre: 'Respeto', texto: 'Valoramos las creencias, historias y diferencias de cada uno.' },
    { nombre: 'Trabajo en equipo', texto: 'Cuidamos mejor cuando lo hacemos en conjunto.' },
  ],
  /** Esto sí viene del material entregado por el equipo (presentación de Humanización y Misión y RSE) */
  trabajoJunto: [
    { nombre: 'Cultura', texto: 'Fortalecer la identidad y el sentido de pertenencia.' },
    { nombre: 'Vinculación con el medio', texto: 'Acercar la red a la comunidad.' },
    { nombre: 'Fin de vida', texto: 'Acompañar con respeto los últimos momentos.' },
    { nombre: 'Apoyo a colaboradores', texto: 'Cuidar a quienes cuidan.' },
  ],
}
