/**
 * Catálogo global de servicios — generado por IA · 18/3/2026
 * Los textos admiten variables {ciudad}, {provincia}, {empresa}.
 */

export interface FAQ { pregunta: string; respuesta: string; }
export interface PasosProceso { titulo: string; descripcion: string; }
export interface ServicioBase {
  slug: string; nombre: string;
  descripcionCorta: string; descripcionLarga: string;
  beneficios: string[]; proceso: PasosProceso[]; faqs: FAQ[];
}

export const servicios: ServicioBase[] = [
  {
    "slug": "limpieza-por-defuncion",
    "nombre": "Limpieza por defunción",
    "descripcionCorta": "Servicio profesional de limpieza por defunción en {ciudad} para una desinfección completa y discreta.",
    "descripcionLarga": "{empresa} ofrece un servicio integral de limpieza por defunción en {ciudad} ({provincia}), abordando la delicada tarea con el máximo respeto y profesionalidad. Nos especializamos en la sanitización profunda y eliminación de olores, utilizando productos desinfectantes específicos para garantizar un ambiente seguro y limpio tras un fallecimiento.  Nuestro equipo altamente capacitado gestiona cada caso con empatía y confidencialidad, ofreciendo soluciones personalizadas a las necesidades de cada familia.",
    "beneficios": [
      "Desinfección completa y especializada en {ciudad} para eliminar cualquier riesgo biológico.",
      "Eliminación eficaz de olores persistentes gracias a técnicas avanzadas del sector.",
      "Cobertura rápida y eficiente tanto en {ciudad} como en toda la provincia de {provincia}.",
      "Certificación en protocolos de limpieza por defunción, asegurando un servicio seguro y profesional.",
      "Presupuestos ajustados desde 150€ según tamaño y complejidad del inmueble."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación inicial del espacio",
        "descripcion": "Nuestro técnico evalúa el alcance de la limpieza, identificando áreas afectadas por fluidos orgánicos y contaminantes para una descontaminación precisa."
      },
      {
        "titulo": "Desinfección y eliminación de residuos biológicos",
        "descripcion": "Aplicamos productos desinfectantes profesionales y eliminamos con seguridad los residuos peligrosos siguiendo las normativas vigentes en {ciudad}, incluyendo restos, manchas y olores."
      },
      {
        "titulo": "Restauración del espacio y documentación",
        "descripcion": "Una vez finalizada la limpieza profunda, restauramos el espacio a su estado original, proporcionando un informe detallado de los trabajos realizados en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta limpieza por defunción en {ciudad}?",
        "respuesta": "El precio varía entre 150€ y 450€ dependiendo del tamaño del inmueble, nivel de suciedad y tipo de intervención necesaria. Ofrecemos presupuesto gratuito y sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda limpieza por defunción en {ciudad}?",
        "respuesta": "La duración oscila entre 2 y 8 horas, dependiendo de la complejidad del caso.  Priorizamos la rapidez sin comprometer la calidad del servicio."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Incluye desinfección con productos homologados, eliminación de fluidos orgánicos, limpieza profunda de superficies y olores, recogida y gestión de residuos peligrosos, y un informe detallado de la intervención realizada. Utilizamos equipos profesionales como hidroaspiradoras y generadores de vapor."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestro servicio de limpieza por defunción en toda la provincia de {provincia}, incluyendo municipios como [insertar algunos municipios relevantes de la provincia] y localidades aledañas."
      }
    ]
  },
  {
    "slug": "retirada-de-restos-biologicos",
    "nombre": "Retirada de restos biológicos",
    "descripcionCorta": "Necesita una retirada de restos biológicos urgente en {ciudad}? BioRemediation le ofrece soluciones profesionales y discretas.",
    "descripcionLarga": "En BioRemediation, entendemos la delicadeza que requiere la limpieza por defunción. Somos especialistas en la retirada de restos biológicos en {ciudad} ({provincia}), ofreciendo un servicio integral y respetuoso con el entorno. Nuestro equipo cualificado utiliza técnicas avanzadas de descontaminación y desinfección para eliminar olores, manchas y cualquier rastro visible, garantizando una completa recuperación del espacio afectado. Contacte con {empresa} hoy mismo para una solución rápida y eficaz.",
    "beneficios": [
      "Limpieza integral tras defunción en {ciudad}, respetando la privacidad de las familias.",
      "Eliminación total de olores y bacterias mediante técnicas avanzadas de descontaminación biológica.",
      "Cobertura completa en {ciudad} y toda la provincia de {provincia}, incluyendo municipios como [Nombre de Municipio 1] y [Nombre de Municipio 2].",
      "Certificación ISO 9001:2015, garantizando la calidad y profesionalidad de nuestro servicio.",
      "Presupuestos personalizados desde 150€ en {ciudad}, con disponibilidad inmediata."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación del alcance de la contaminación",
        "descripcion": "Nuestro equipo evalúa el área afectada para determinar la extensión de la limpieza necesaria, incluyendo análisis de riesgo biológico y evaluación de materiales peligrosos."
      },
      {
        "titulo": "Descontaminación especializada",
        "descripcion": "Aplicamos productos desinfectantes homologados y técnicas avanzadas de limpieza profunda, como nebulización y lavado a presión, para eliminar restos orgánicos, olores persistentes y cualquier microorganismo presente. Se utilizan EPIs completos para garantizar la seguridad del personal."
      },
      {
        "titulo": "Verificación y documentación",
        "descripcion": "Una vez finalizada la limpieza, realizamos una inspección exhaustiva para verificar que se han cumplido los estándares de higiene y seguridad.  Se proporciona un informe detallado con el proceso realizado y productos utilizados en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta retirada de restos biológicos en {ciudad}?",
        "respuesta": "El precio de una retirada de restos biológicos en {ciudad} puede variar entre 150€ y 800€, dependiendo del tamaño del área afectada, el grado de contaminación y la necesidad de materiales especiales. Ofrecemos presupuestos personalizados sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda retirada de restos biológicos en {ciudad}?",
        "respuesta": "La duración del servicio varía según la complejidad del caso. Una limpieza básica puede tardar entre 2 y 4 horas, mientras que casos más complejos pueden requerir hasta un día completo."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Nuestro servicio de retirada de restos biológicos en {ciudad} incluye la evaluación inicial, la limpieza profunda con productos desinfectantes homologados, la eliminación de olores y la gestión adecuada de residuos peligrosos. También ofrecemos servicios adicionales como limpieza de tapicerías y alfombras."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, trabajamos en toda la provincia de {provincia}, incluyendo municipios como [Nombre de Municipio 3], [Nombre de Municipio 4] y [Nombre de Municipio 5].  Consulte nuestra área de cobertura completa en nuestra web."
      }
    ]
  },
  {
    "slug": "vaciado-de-muebles-y-enseres-afectados",
    "nombre": "Vaciado de muebles y enseres afectados",
    "descripcionCorta": "Servicio profesional de vaciado de muebles y enseres afectados en {ciudad} para una gestión discreta y eficiente.",
    "descripcionLarga": "En BioRemediation, entendemos la delicada situación que implica el fallecimiento de un ser querido. Ofrecemos un servicio integral de vaciado de muebles y enseres afectados en {ciudad} ({provincia}), con total respeto y confidencialidad. Nos encargamos del retiro completo de mobiliario, objetos personales y cualquier otro elemento presente en la vivienda, gestionando su destino final según sus indicaciones: donación a organizaciones benéficas, reciclaje responsable o eliminación adecuada.  {empresa} se distingue por su experiencia en limpiezas por defunción y su compromiso con el trato humano y profesional.",
    "beneficios": [
      "Discreción absoluta garantizada en {ciudad}.",
      "Gestión integral de residuos y objetos personales, minimizando su carga emocional.",
      "Cobertura amplia en {ciudad} y toda la provincia de {provincia}, incluyendo municipios como [ejemplo municipio 1] y [ejemplo municipio 2].",
      "Certificación en gestión de residuos especiales para un tratamiento seguro y responsable.",
      "Presupuesto inicial gratuito y rápido, con posibilidad de intervención en menos de 24 horas en casos urgentes."
    ],
    "proceso": [
      {
        "titulo": "Contacto y Presupuesto Gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia, ofreciéndote un presupuesto sin compromiso."
      },
      {
        "titulo": "Evaluación del Volumen y Estado",
        "descripcion": "Nuestro equipo cualificado realiza una valoración precisa de la cantidad de mobiliario y su estado para determinar el mejor método de vaciado y gestión. Incluye análisis de presencia de materiales peligrosos (amianto, etc.)"
      },
      {
        "titulo": "Vaciado Profesional y Limpieza",
        "descripcion": "Realizamos el vaciado con sumo cuidado, respetando la propiedad y las indicaciones del cliente.  Posteriormente, procedemos a una limpieza básica para dejar el espacio en condiciones óptimas."
      },
      {
        "titulo": "Entrega de Documentación y Gestión Final",
        "descripcion": "Te proporcionamos un informe detallado de los elementos retirados y su destino final, así como la documentación necesaria para la gestión administrativa en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta vaciado de muebles y enseres afectados en {ciudad}?",
        "respuesta": "El precio del servicio varía entre 150€ y 600€, dependiendo del volumen de mobiliario, el estado de la vivienda y la complejidad del trabajo.  Solicita un presupuesto gratuito para una valoración precisa."
      },
      {
        "pregunta": "¿Cuánto tarda vaciado de muebles y enseres afectados en {ciudad}?",
        "respuesta": "La duración del servicio oscila entre 2 y 8 horas, dependiendo de la cantidad de elementos a retirar y la accesibilidad del lugar.  Ofrecemos disponibilidad inmediata para casos urgentes."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "El servicio incluye la retirada de muebles, electrodomésticos, ropa, objetos personales y cualquier otro elemento presente en la vivienda; limpieza básica posterior al vaciado; gestión responsable de residuos (donación, reciclaje o eliminación); y entrega de documentación."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos cobertura en toda la provincia de {provincia}, incluyendo municipios como [ejemplo municipio 3], [ejemplo municipio 4] y localidades aledañas.  Consulta nuestra área de servicio completa."
      }
    ]
  },
  {
    "slug": "limpieza-y-desinfeccion-de-zonas-afectadas",
    "nombre": "Limpieza y desinfección de zonas afectadas",
    "descripcionCorta": "Servicio profesional de limpieza y desinfección en {ciudad} para familias que necesitan apoyo.",
    "descripcionLarga": "{empresa} ofrece servicios especializados de limpieza por defunción en {ciudad} ({provincia}), brindando un apoyo discreto y respetuoso en momentos difíciles. Nos encargamos de la sanitización profunda, eliminación de olores y bio-riesgos con equipos profesionales y productos homologados para garantizar la máxima higiene y seguridad.  Nuestro equipo altamente capacitado comprende la sensibilidad de estas situaciones y trabaja con empatía y profesionalidad.",
    "beneficios": [
      "Atención personalizada y discreta en {ciudad} para cada familia.",
      "Eliminación completa de olores y bio-riesgos gracias a nuestra técnica de desinfección especializada.",
      "Cobertura integral en {ciudad} y toda la provincia de {provincia}, incluyendo municipios como [nombre municipio 1], [nombre municipio 2] y [nombre municipio 3].",
      "Certificación ISO 9001, garantizando la calidad y profesionalidad de nuestros servicios.",
      "Presupuestos personalizados desde 150€, con respuesta en menos de 30 minutos."
    ],
    "proceso": [
      {
        "titulo": "Contacto y Evaluación Inicial",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia. Realizamos una evaluación inicial para comprender las necesidades."
      },
      {
        "titulo": "Planificación y Preparación",
        "descripcion": "Elaboramos un plan detallado de limpieza y desinfección, incluyendo la selección de productos adecuados para eliminar bacterias, virus y olores persistentes mediante técnicas de sanitización avanzada."
      },
      {
        "titulo": "Ejecución Profesional",
        "descripcion": "Nuestro equipo, con experiencia en manejo de residuos orgánicos y bio-riesgos, lleva a cabo una limpieza profunda y desinfección exhaustiva utilizando equipos profesionales y protocolos estrictos."
      },
      {
        "titulo": "Verificación y Entrega",
        "descripcion": "Inspeccionamos minuciosamente la zona para asegurar una limpieza completa. Entregamos documentación de desinfección realizada en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta limpieza y desinfección de zonas afectadas en {ciudad}?",
        "respuesta": "El precio varía según el tamaño de la zona, el grado de suciedad y los productos necesarios. Un presupuesto orientativo oscila entre 150€ y 500€."
      },
      {
        "pregunta": "¿Cuánto tarda limpieza y desinfección de zonas afectadas en {ciudad}?",
        "respuesta": "El tiempo de ejecución suele variar entre 2 y 6 horas, dependiendo de la complejidad del caso y el grado de contaminación. Priorizamos la rapidez sin comprometer la calidad."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "Incluye limpieza profunda, desinfección con productos homologados, eliminación de olores, gestión de residuos orgánicos y bio-riesgos, y entrega de informe de sanitización."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, cubrimos toda la provincia de {provincia}, incluyendo municipios como [nombre municipio 1], [nombre municipio 2] y [nombre municipio 3].  También ofrecemos servicios urgentes."
      }
    ]
  },
  {
    "slug": "tratamiento-de-ozono-para-eliminar-olores",
    "nombre": "Tratamiento de ozono para eliminar olores",
    "descripcionCorta": "Eliminamos olores persistentes con tratamiento de ozono en {ciudad}. Solución rápida y eficaz para limpieza por defunción.",
    "descripcionLarga": "En BioRemediation, entendemos la delicadeza que requiere una limpieza por defunción. Ofrecemos un servicio especializado de tratamiento de ozono para eliminar olores fétidos, bacterias y virus residuales después del fallecimiento en {ciudad} ({provincia}). Nuestro proceso de desinfección con ozono es completamente seguro y eficaz, neutralizando incluso los olores más fuertes y creando un ambiente limpio y respetuoso.  {empresa} se compromete a ofrecerte la máxima discreción, profesionalidad y resultados impecables.",
    "beneficios": [
      "Eliminación completa de malos olores en {ciudad}, incluso en casos severos.",
      "Desinfección profunda con ozono, eliminando bacterias y virus que pueden persistir después del fallecimiento.",
      "Cobertura rápida en {ciudad} y toda la provincia de {provincia}, disponibles 24/7 para emergencias.",
      "Certificación en protocolos de limpieza por defunción y manipulación segura de productos desinfectantes.",
      "Presupuestos ajustados a cada caso, desde 150€ según tamaño y complejidad."
    ],
    "proceso": [
      {
        "titulo": "Contacto y presupuesto gratuito",
        "descripcion": "Llámanos o escríbenos. Respondemos en menos de 2 horas en {ciudad} y provincia."
      },
      {
        "titulo": "Evaluación inicial del espacio",
        "descripcion": "Analizamos la extensión del área afectado, tipo de olor y nivel de contaminación para determinar la concentración óptima de ozono."
      },
      {
        "titulo": "Aplicación controlada de ozono",
        "descripcion": "Generamos ozono mediante un equipo especializado, distribuyéndolo uniformemente en el espacio a una concentración segura pero efectiva para neutralizar olores y desinfectar superficies.  Se utiliza tecnología de generación de ozono de alta eficiencia."
      },
      {
        "titulo": "Ventilación y verificación",
        "descripcion": "Una vez finalizado el tratamiento, ventilamos el área para eliminar el exceso de ozono. Verificamos la ausencia total de olores y contaminación mediante mediciones con equipos especializados en {ciudad}."
      }
    ],
    "faqs": [
      {
        "pregunta": "¿Cuánto cuesta tratamiento de ozono para eliminar olores en {ciudad}?",
        "respuesta": "El precio del tratamiento de ozono varía entre 150€ y 400€, dependiendo del tamaño del espacio, la intensidad del olor y el tiempo necesario para completar el proceso.  Ofrecemos presupuestos personalizados sin compromiso."
      },
      {
        "pregunta": "¿Cuánto tarda tratamiento de ozono para eliminar olores en {ciudad}?",
        "respuesta": "El tiempo de aplicación del tratamiento de ozono suele ser de entre 1 y 3 horas, seguido de un período de ventilación de al menos 30 minutos.  En casos más complejos, podría requerir una segunda sesión."
      },
      {
        "pregunta": "¿Qué incluye el servicio en {ciudad}?",
        "respuesta": "El servicio incluye la evaluación inicial del espacio, aplicación controlada de ozono con equipo profesional, ventilación posterior y verificación de resultados. Utilizamos productos desinfectantes homologados y cumplimos con todas las normativas sanitarias."
      },
      {
        "pregunta": "¿Trabajáis en toda la provincia de {provincia}?",
        "respuesta": "Sí, ofrecemos nuestro servicio de tratamiento de ozono para eliminar olores en toda la provincia de {provincia}, incluyendo municipios como [mencionar 3-4 municipios cercanos a ciudad].  Para zonas más alejadas, podría aplicarse un coste adicional por desplazamiento."
      }
    ]
  }
];
