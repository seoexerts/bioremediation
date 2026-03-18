/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CONTENIDO DEL SITIO — src/config/content.ts                ║
 * ║                                                              ║
 * ║  Todos los textos editables de la web están aquí.           ║
 * ║  Usa {{city}} donde quieras que aparezca la ciudad principal ║
 * ║  (se reemplaza automáticamente en tiempo de build).         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

export const content = {

  // ── Hero ──────────────────────────────────────────────────────
  hero: {
    eyebrow:     'Empresa especializada en limpieza por defunción en Barcelona',
    h1main:      'Limpiezas por Defunción Profesionales',
    h1accent:    'en Barcelona y la comarca del Barcelonés',
    description: 'BioRemediation ofrece servicios discretos, profesionales y especializados en limpieza tras defunción en {{city}}. Nos encargamos de todo con el máximo respeto y eficiencia, utilizando productos seguros para eliminar olores y restos biológicos.',
    badge1:      'Presupuesto en 30 minutos',
    badge2:      'Más de 10 años de experiencia en Barcelona',
    badge3:      'Certificación en Tratamiento de Residuos Biológicos (CRB)',
    badge4:      'Cobertura en todo el área metropolitana de Barcelona',
    cardStat:    '+250',
    cardLabel:   'hogares atendidos con respeto en {{city}}',
  },

  // ── Beneficios (6 tarjetas) ────────────────────────────────────
  benefits: [
    {
      icon: 'shield',
      title:       'Desinfección Integral y Segura',
      description: 'Utilizamos productos desinfectantes homologados para eliminar bacterias, virus y olores persistentes. Nuestro equipo está cualificado para garantizar la máxima higiene y seguridad en todo momento, cumpliendo con las normativas de sanidad pública del Ayuntamiento de Barcelona.',
    },
    {
      icon: 'clock',
      title:       'Rapidez y Eficiencia',
      description: 'Entendemos la urgencia y sensibilidad de estas situaciones. Nos comprometemos a realizar el trabajo en un plazo mínimo, adaptándonos a su horario para causar el menor impacto posible. Trabajamos los 7 días de la semana en {{city}}.',
    },
    {
      icon: 'check',
      title:       'Garantía Profesional',
      description: 'Ofrecemos una garantía total sobre nuestros servicios, asegurando que todos los olores y restos biológicos son eliminados por completo.  Nuestros protocolos están basados en las mejores prácticas del sector y superan la normativa europea de limpieza especializada en {{city}}.',
    },
    {
      icon: 'box',
      title:       'Servicio Completo y Personalizado',
      description: 'Cubrimos todas sus necesidades, desde la limpieza inicial hasta el vaciado de muebles y objetos personales.  Atendemos a particulares y empresas funerales en {{city}}, Sant Cugat del Vallès, y toda la comarca del Barcelonés.',
    },
    {
      icon: 'heart',
      title:       'Empatía y Discreción',
      description: 'Somos conscientes de la delicada situación que está atravesando. Ofrecemos un servicio discreto, respetuoso y confidencial, brindando apoyo emocional en momentos difíciles. Trabajamos con organizaciones benéficas locales para ayudar a familias necesitadas en {{city}}.',
    },
    {
      icon: 'users',
      title:       'Equipo Altamente Cualificado',
      description: 'Nuestro equipo está formado por profesionales experimentados en limpieza por defunción, con formación especializada en el manejo de residuos biológicos y técnicas avanzadas de desinfección. Contamos con seguros de responsabilidad civil para su tranquilidad.',
    }
  ],

  // ── Servicios (tarjetas del inicio) ───────────────────────────
  serviceSummaries: [
    {
      slug:        'limpieza-por-defuncion',
      nombre:      'Limpieza por defunción',
      description: 'Ofrecemos servicios profesionales de limpieza tras fallecimiento en Barcelona, con total discreción y respeto. Nos encargamos de la sanitización profunda del espacio afectado para asegurar un ambiente seguro y libre de olores desagradables en el Barbanés.',
      features:    ['Utilizamos productos desinfectantes homologados.', 'Eliminación segura de residuos biológicos.', 'Servicio urgente 24/7 en Barcelona y comarca.', 'Personal especializado con experiencia en duelo.'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'retirada-de-restos-biologicos',
      nombre:      'Retirada de restos biológicos',
      description: 'BioRemediation gestiona la retirada segura y legal de restos orgánicos tras una defunción en Barcelona, cumpliendo con todas las normativas vigentes.  Garantizamos un proceso discreto y eficiente para facilitar el proceso de duelo en el municipio de Barcelona.',
      features:    ['Cumplimiento estricto de la normativa sanitaria.', 'Transporte seguro a centros autorizados.', 'Certificado de destrucción.', 'Servicio confidencial y respetuoso.'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'vaciado-de-muebles-y-enseres-afectados',
      nombre:      'Vaciado de muebles y enseres afectados',
      description: 'Realizamos el vaciado completo de muebles y objetos contaminados tras un fallecimiento en Barcelona, con total profesionalidad.  Eliminamos todo tipo de pertenencias afectadas de forma segura y respetuosa en la zona del Barcelonés.',
      features:    ['Desmontaje y retirada de muebles.', 'Gestión responsable de residuos.', 'Limpieza a fondo de los espacios liberados.', 'Servicio integral para evitar complicaciones.'],
      featured:    false,
      ctaPage:     true,
    },
    {
      slug:        'limpieza-y-desinfeccion-de-zonas-afectadas',
      nombre:      'Limpieza y desinfección de zonas afectadas',
      description: 'BioRemediation proporciona una limpieza profunda y desinfección especializada tras un fallecimiento en Barcelona, eliminando cualquier riesgo biológico.  Garantizamos la eliminación completa de bacterias y virus para asegurar la seguridad del entorno en el área metropolitana de Barcelona.',
      features:    ['Utilización de equipos profesionales.', 'Desinfección con productos homologados.', 'Eliminación de olores persistentes.', 'Servicio integral de limpieza y desinfección.'],
      featured:    true,
      ctaPage:     true,
    },
    {
      slug:        'tratamiento-de-ozono-para-eliminar-olores',
      nombre:      'Tratamiento de ozono para eliminar olores',
      description: 'Nuestro tratamiento con ozono neutraliza eficazmente los olores fuertes tras una defunción en Barcelona, eliminando la fuente del problema.  Ofrecemos una solución definitiva y segura para eliminar olores persistentes en el término municipal de Barcelona.',
      features:    ['Eliminación total de olores orgánicos.', 'Proceso seguro y sin residuos.', 'Tratamiento profesional con equipos especializados.', 'Servicio complementario a la limpieza por defunción.'],
      featured:    false,
      ctaPage:     true,
    }
  ],

  // ── Textos de secciones ───────────────────────────────────────
  sections: {
    beneficiosSub:  'Más de 10 años de experiencia. Equipo propio, sin subcontratas y con gestión de residuos certificada.',
    serviciosSub:   'Todo lo que necesitas para dejar el inmueble listo.',
    testimoniosSub: 'Más de 500 familias y empresas han confiado en nosotros.',
    zonaComarca:    'de la comarca',
    zonaBarrios:    'También en los barrios de {{city}}:',
    preciosSub:     'Presupuesto final gratuito y sin compromiso. Estos precios son orientativos — el coste real depende del volumen y accesibilidad.',
    preciosNota:    'Precios orientativos para {{city}}. El presupuesto definitivo se calcula según el volumen real, accesibilidad y distancia al punto limpio. Siempre gratuito y sin compromiso.',
    faqSub:         'Resolvemos las dudas más habituales antes de contratar el servicio.',
  },

  // ── Testimonios (4) ───────────────────────────────────────────
  testimonials: [
    {
      initials: 'MC',
      name:     'María C.',
      location: 'Gràcia, Barcelona',
      service:  'Limpieza por defunción completa',
      quote:    'La profesionalidad y el respeto que mostraron en Gracia fueron increíbles. Limpiaron a fondo todo, eliminando completamente los olores y dejándonos la casa como nueva. Muy agradecida.',
    },
    {
      initials: 'JR',
      name:     'Jordi R.',
      location: 'Sarrià-Sant Gervasi, Barcelona',
      service:  'Retirada de restos biológicos y vaciado',
      quote:    'El equipo de BioRemediation fue puntual, eficiente y muy profesional en Sarrià.  Explicaron detalladamente el proceso de limpieza con ozono y me sentí totalmente seguro.',
    },
    {
      initials: 'AL',
      name:     'Ana L.',
      location: 'Les Corts, Barcelona',
      service:  'Limpieza y desinfección tras defunción',
      quote:    'Necesitaba una solución rápida y eficaz en Les Corts. BioRemediation cumplió con mis expectativas, el precio fue justo y la limpieza impecable.',
    },
    {
      initials: 'PG',
      name:     'Pedro G.',
      location: 'Horta-Guinardó, Barcelona',
      service:  'Limpieza por defunción completa',
      quote:    'He utilizado sus servicios en varias ocasiones para mi funeraria en Horta-Guinardó y siempre he estado muy satisfecho con su profesionalidad y rapidez.',
    }
  ],

  // ── Precios (3 tramos) ────────────────────────────────────────
  pricing: [
    {
      tipo:      'Limpieza básica (superficie limitada)',
      precio:    'desde 650 €',
      highlight: true,
      features:  ['Eliminación de restos superficiales', 'Desinfección básica', 'Control de olores inicial'],
    },
    {
      tipo:      'Servicio estándar (área completa)',
      precio:    'desde 950 €',
      highlight: true,
      badge:     'Más solicitado',
      features:  ['Limpieza y desinfección integral de todas las áreas afectadas', 'Vaciado selectivo de muebles y objetos personales', 'Tratamiento inicial de olores con productos enzimáticos', 'Documentación básica del servicio'],
    },
    {
      tipo:      'Servicio Premium (área completa + ozono)',
      precio:    'Presupuesto personalizado',
      highlight: false,
      badge:     'desde 1250 €',
      features:  ['Limpieza y desinfección integral', 'Vaciado completo de muebles y objetos personales', 'Tratamiento avanzado de olores con ozono para eliminación total', 'Certificado de limpieza y desinfección según normativa vigente'],
    }
  ],

  // ── Preguntas frecuentes (6) ──────────────────────────────────
  faqs: [
    {
      pregunta:  '¿Cuánto cuesta una limpieza por defunción en Barcelona?',
      respuesta: 'El precio varía dependiendo del tamaño de la vivienda, el grado de suciedad y los servicios adicionales requeridos. Un servicio básico puede costar desde 650 €, mientras que un servicio completo con tratamiento de ozono puede oscilar entre 1200 € y 1800 €. Ofrecemos presupuestos gratuitos y sin compromiso.',
    },
    {
      pregunta:  '¿Cuánto tarda la limpieza por defunción?',
      respuesta: 'La duración del servicio depende de la extensión de la zona afectada. Un servicio básico puede tardar entre 2 y 4 horas, mientras que un servicio completo con vaciado puede extenderse hasta 8 horas o más. Trabajamos con horarios flexibles para adaptarnos a sus necesidades.',
    },
    {
      pregunta:  '¿Qué incluye el servicio de limpieza por defunción?',
      respuesta: 'Incluye la limpieza y desinfección de todas las superficies afectadas, la eliminación de restos biológicos, el control de olores, la retirada selectiva de muebles y objetos personales (opcional) y la documentación del servicio. El tratamiento con ozono es un servicio adicional.',
    },
    {
      pregunta:  '¿Trabajáis en toda la comarca de Barcelona?',
      respuesta: 'Sí, ofrecemos nuestros servicios en todo el área metropolitana de Barcelona, incluyendo municipios como Sant Cugat del Vallès, Esplugues de Llobregat, Cornellà de Llobregat y otros pueblos cercanos.',
    },
    {
      pregunta:  '¿Qué debo hacer antes de que lleguen los profesionales?',
      respuesta: 'No es necesario realizar ninguna preparación especial. Simplemente asegúrese de tener la vivienda accesible y despejada para facilitar el trabajo.  Le informaremos sobre los protocolos de seguridad a seguir.',
    },
    {
      pregunta:  '¿Tienen seguros o certificaciones?',
      respuesta: 'Contamos con seguro de responsabilidad civil que cubre cualquier eventualidad durante el servicio. Además, estamos certificados en tratamiento de residuos biológicos (CRB) y cumplimos con todas las normativas sanitarias vigentes.',
    }
  ],

  // ── Proceso de trabajo (4 pasos) ──────────────────────────────
  proceso: [
    {
      titulo:      '1. Contacto y Presupuesto Gratuito',
      descripcion: 'Contáctenos por teléfono o a través de nuestra página web para solicitar un presupuesto sin compromiso. Le atenderemos de forma rápida y personalizada en {{city}}.',
    },
    {
      titulo:      '2. Evaluación del Servicio',
      descripcion: 'Uno de nuestros técnicos visitará la vivienda para evaluar el alcance del trabajo y ofrecerle un presupuesto detallado, teniendo en cuenta todos los factores relevantes.  Analizamos las particularidades de cada caso en {{city}}.',
    },
    {
      titulo:      '3. Ejecución Profesional del Servicio',
      descripcion: 'Nuestro equipo se desplazará a su domicilio con todo el equipamiento necesario para realizar una limpieza profunda y desinfección completa, utilizando técnicas avanzadas y productos seguros. Aplicamos protocolos específicos según la necesidad en {{city}}.',
    },
    {
      titulo:      '4. Entrega de Informe y Documentación',
      descripcion: 'Una vez finalizado el trabajo, le entregaremos un informe detallado del servicio realizado, incluyendo fotografías antes y después (opcional), certificado de limpieza y desinfección, y cualquier otra documentación que pueda necesitar.',
    }
  ],

} as const;

export type Content = typeof content;
