/**
 * Spanish copy.
 *
 * Mirrors the English bundle in site.ts, text only: anything left out here —
 * image keys, links, numbers, or a line not yet translated — falls back to
 * English automatically. Written in Costa Rican Spanish, addressing guests
 * as "usted".
 *
 * Guest reviews stay in the guests' own words (English); only their dates and
 * the surrounding labels are translated.
 *
 * TODO(client): have a native speaker review, especially the legal pages.
 */
import type { Translation } from "./index";
import { site, type content } from "./site";

export const es: Translation<typeof content> = {
  site: {
    tagline: "Villas de lujo y hotel boutique en Tamarindo, Costa Rica",
    description:
      "Nirvana Villas Tamarindo — una colección familiar de villas de lujo en " +
      "el corazón de Tamarindo, Costa Rica. Cada villa privada tiene su propia " +
      "piscina, a poca distancia de la playa, y une la arquitectura moderna con " +
      "el verdadero espíritu Pura Vida.",
    keywords: [
      "Nirvana Villas Tamarindo",
      "villas en Tamarindo",
      "villas de lujo Tamarindo Costa Rica",
      "hotel boutique Tamarindo",
      "villa con piscina privada Tamarindo",
      "alquiler vacacional Tamarindo",
      "villas en Guanacaste",
      "villas cerca de Playa Tamarindo",
      "villas para familias Costa Rica",
      "villas Pura Vida",
    ],
    contact: {
      whatsappMessage:
        "¡Hola! Nos gustaría reservar unas vacaciones en Nirvana Tamarindo. " +
        "¿Podrían compartirnos disponibilidad y tarifas?",
      whatsappLabel: "¿Quiere reservar sus vacaciones?",
    },
  },

  hero: {
    subtitle: "Seis villas privadas, a unas cuadras del Pacífico.",
    scrollHint: "Deslice para llegar",
    cta: "[ Conozca las villas ]",
  },

  threshold: {
    eyebrow: "La llegada",
    headline: "Pasando el portón, el camino se vuelve silencio.",
    body:
      "La propiedad mira hacia adentro. Un solo sendero de palmeras la recorre " +
      "de punta a punta, seis villas se abren a él y nadie pasa de largo. Lo " +
      "que llega hasta usted aquí es el agua, el viento entre las palmas y poco " +
      "más.",
  },

  essence: {
    headline: "Bienvenido a Nirvana Villas",
    body: [
      "Somos una colección familiar de villas de lujo en el corazón de " +
        "Tamarindo, creada para ofrecer el equilibrio perfecto entre comodidad " +
        "y descanso. Rodeadas de jardines tropicales, nuestras villas combinan " +
        "la arquitectura moderna con la calidez natural de la madera y el " +
        "concreto, creando un oasis tranquilo y elegante pensado para sus " +
        "vacaciones perfectas.",
      "Cada detalle ha sido pensado con cuidado para crear una estadía " +
        "memorable, en la que pueda bajar el ritmo, relajarse y vivir el " +
        "verdadero espíritu Pura Vida. Le damos la más cálida bienvenida a " +
        "Nirvana Villas y esperamos que su estadía con nosotros sea agradable " +
        "y cómoda.",
    ],
    signoff: "Bienvenido a Nirvana. Bienvenido a la Pura Vida.",
    caption: "El sendero de palmeras, a mediodía",
  },

  details: {
    eyebrow: "Los detalles",
    headline: "Lo que encontrará.",
    items: [
      { title: "Tres habitaciones, tres baños", body: "Tres amplias habitaciones y tres baños completos, más un cuarto baño exterior junto a la piscina." },
      { title: "Piscina privada y BBQ", body: "Con muros y jardines alrededor, iluminada de noche y con ducha exterior." },
      { title: "Cocina completa", body: "Amplia y totalmente equipada: isla de mármol, electrodomésticos de tamaño completo, agua filtrada y hielo." },
      { title: "Aire acondicionado", body: "Una unidad en cada habitación y en la sala y la cocina, con abanicos de techo en toda la villa." },
      { title: "Wifi y área de trabajo", body: "Internet de alta velocidad en toda la villa, con escritorio para los días en que trabaja a medias." },
      { title: "TV y cable", body: "En la sala, para las noches en que prefiere quedarse." },
      { title: "Toallas y amenidades", body: "Toallas de baño y de piscina, y productos de baño hechos en Costa Rica por una empresa familiar que nos alegra apoyar." },
      { title: "Limpieza diaria", body: "Un equipo en sitio ordena la villa cada mañana." },
      { title: "Concierge", body: "Traslados al aeropuerto, tours y reservaciones, coordinados para usted." },
      { title: "Lavandería", body: "Lavadora y secadora dentro de cada villa." },
      { title: "Con portón y seguridad", body: "Seguridad 24/7, ingreso autónomo con teclado y parqueo privado." },
      { title: "Espacio de sobra", body: "Unos 240 m² de espacio privado en total, 160 m² de ellos bajo techo." },
    ],
  },

  location: {
    eyebrow: "Viva Tamarindo",
    headline: "Más que un destino, un estilo de vida.",
    body:
      "Tamarindo es un pueblo de playa vibrante donde se unen la naturaleza " +
      "tropical, las cálidas aguas del Pacífico, atardeceres hermosos, la " +
      "cultura local y una comunidad internacional. Aquí la vida va a otro " +
      "ritmo: relajado, cálido y sin prisa. Baje el ritmo, reconéctese, viva el " +
      "momento y descubra el verdadero espíritu Pura Vida.",
    distances: [
      { value: "8 min a pie" },
      { label: "Tiendas y restaurantes", value: "1 min a pie" },
      { value: "15 min a pie" },
      { label: "Aeropuerto de Liberia (LIR)", value: "1.5 h en carro" },
    ],
  },

  inquiry: {
    eyebrow: "Reservaciones",
    headline: "Venga y quédese.",
    body:
      "Cuéntenos cuándo piensa venir y cuántas personas son, y le responderemos " +
      "con disponibilidad y tarifas.",
    social: "Favorito de los huéspedes en Airbnb: 4.99 en 206 estadías.",
    success: {
      headline: "Gracias.",
      body: "Recibimos su mensaje y le contactaremos muy pronto.",
    },
  },

  experiences: {
    headline: "Qué hacer durante su visita a Tamarindo",
    intro:
      "Desde aventuras en el mar hasta vida silvestre tropical, cataratas, volcanes y atardeceres inolvidables, Costa Rica está lista para que la explore. Nuestro equipo de concierge de Nirvana le ayuda a descubrir y coordinar experiencias cuidadosamente seleccionadas en Tamarindo y sus alrededores, para que cada parte de su estadía sea sencilla.",
    activities: [
      {
        title: "Transporte privado",
        body: "Coordinamos transporte privado desde y hacia las villas, desde los aeropuertos de Liberia, San José y Tamarindo. Envíenos los datos de su vuelo y nosotros nos encargamos del resto.",
        includes: "",
      },
      {
        title: "Alquiler de carrito de golf",
        body: "Una manera práctica de recorrer el pueblo.",
        includes: "",
      },
      {
        title: "Paseo por las playas del norte",
        body: "Visite las playas Brasilito, Flamingo, Penca, Conchal y Potrero, con la libertad de explorar cada una a su propio ritmo.",
        includes: "Tour de medio día · Transporte incluido · Agua, cerveza, refrescos y snacks",
      },
      {
        title: "Clases de surf",
        body: "Algo que hay que hacer en el pueblo. Clases privadas, semiprivadas y grupales para principiantes y surfistas con experiencia, según la marea.",
        includes: "Clase de 2 horas · Instructor certificado · Tabla, licra y agua",
      },
      {
        title: "Masaje en la villa",
        body: "Relajante, de tejido profundo, reflexología, piedras calientes o bambú, con un masajista profesional certificado y sin salir de la villa.",
        includes: "",
      },
      {
        title: "Tour en bote por el estero de Tamarindo",
        body: "Viva la naturaleza de cerca: monos, cocodrilos, aves coloridas y mucho más.",
        includes: "Tour de 2 horas · Transporte incluido · Guía local bilingüe · Agua y fruta",
      },
      {
        title: "Cabalgatas",
        body: "Recorra a caballo la playa de Tamarindo, o elija el tour más largo por playa y bosque.",
        includes: "Tour de 1 o 2 horas · Guía",
      },
      {
        title: "Tour en ATV y UTV",
        body: "Salga hacia Puerto Viejo y Playa Real, con una parada para nadar o hacer esnórquel. También se puede combinar con el canopy.",
        includes: "Tour de 2 a 2.5 horas · Transporte incluido · Guía, agua y fruta",
      },
      {
        title: "Canopy",
        body: "Una aventura emocionante al aire libre: deslícese por los cables a través del bosque y disfrute de vistas impresionantes.",
        includes: "Tour de 1.5 a 2 horas · Transporte incluido · Guía bilingüe · 7 cables",
      },
      {
        title: "Tour en bote, de mañana o al atardecer",
        body: "La belleza de las aguas de Tamarindo y sus playas cercanas, en yate privado, catamarán privado o catamarán compartido.",
        includes: "Tour de 5 horas · Esnórquel · Barra libre · Almuerzo o snacks",
      },
      {
        title: "Esnórquel en Las Catalinas",
        body: "Uno de los mejores lugares de Guanacaste para hacer esnórquel, con peces de arrecife, rayas águila, tortugas marinas y coral.",
        includes: "Tour de 5 horas · Transporte incluido · Instructor bilingüe · Equipo",
      },
      {
        title: "Buceo en Las Catalinas",
        body: "Sitios de buceo de fama mundial y una vida marina diversa, desde delfines y tortugas hasta mantarrayas y tiburones de arrecife. Para principiantes y buzos certificados.",
        includes: "Tour de 5 horas · Instructor bilingüe · Equipo · Agua, fruta y snacks",
      },
      {
        title: "Volcán y Parque Nacional Rincón de la Vieja",
        body: "Camine hasta la catarata Oropéndola para un baño refrescante y luego relájese en las aguas termales y el baño de barro de Río Negro. Elija la versión de aventura o la relajada.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Catarata La Leona y tubing",
        body: "Una caminata junto a las aguas celestes del río Blanco, entre cuevas y cañones, hasta la cueva que guarda la catarata La Leona, seguida de tubing en el río.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Combo de aventura Buena Vista",
        body: "Canopy, tobogán en la selva, puentes colgantes, cabalgata, catarata, aguas termales y baño de barro, todo en Rincón de la Vieja.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Mega combo Guachipelín",
        body: "Canopy sobre el cañón del río Blanco, cabalgata, tubing en el río, aguas termales en Río Negro y baño de barro volcánico.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Río Celeste y catarata Llanos del Cortez",
        body: "Una caminata por el bosque lluvioso hasta las impresionantes aguas turquesa de Río Celeste, y luego un baño en la catarata Llanos del Cortez.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Río Celeste y santuario de perezosos",
        body: "Camine hasta Río Celeste y luego visite el santuario Jungle Life para ver de cerca perezosos, ranas, aves y flores.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
      {
        title: "Catarata Llanos del Cortez y santuario de perezosos",
        body: "Vistas impresionantes y un baño refrescante en la catarata, seguidos de una visita al santuario de perezosos Jungle Life.",
        includes: "Tour de día completo · Transporte incluido · Almuerzo costarricense · Guía bilingüe",
      },
    ],
    chapters: [
      { title: "En el agua" },
      { title: "Playa y bosque" },
      { title: "Excursiones de día completo" },
      { title: "En la villa y por el pueblo" },
    ],
    openBook: "Abrir el libro de concierge",
    contact: {
      headline: "Contacte a nuestro equipo de concierge",
      body: "Cuéntenos qué tiene en mente o pídanos más información. Le ayudamos a planearlo.",
      email: "Envíenos un correo",
      whatsapp: "Escríbanos por WhatsApp",
    },
  },

  reviews: {
    eyebrow: "Experiencias de huéspedes",
    headline: "Lo que dicen los huéspedes.",
    ratingLabel: "Calificación de {rating} · {count} estadías en Airbnb",
    badge: "Favorito de los huéspedes",
    items: [
      { date: "septiembre de 2026" },
      { date: "agosto de 2026" },
      { location: "Huésped de Airbnb desde hace 12 años", date: "agosto de 2026" },
      { location: "Huésped de Airbnb desde hace 4 años", date: "agosto de 2026" },
      { date: "agosto de 2026" },
      { date: "julio de 2026" },
      { location: "Huésped de Airbnb desde hace 5 años", date: "julio de 2026" },
      { date: "junio de 2026" },
      { location: "Huésped de Airbnb desde hace 3 años", date: "junio de 2026" },
      { date: "mayo de 2026" },
      { date: "mayo de 2026" },
      { date: "julio de 2026" },
    ],
  },

  guide: {
    title: "Qué hacer durante su visita a Tamarindo",
    subtitle: "La guía de experiencias de Nirvana",
  },

  manual: {
    title: "Manual de la casa",
  },

  moments: {
    headline: "Unos cuantos momentos.",
    captions: ["En el pueblo", "La vida silvestre", "Cataratas", "El surf", "El Pacífico"],
  },

  shoreline: {
    eyebrow: "La costa",
    headline: "El Pacífico, a una corta caminata del portón.",
    body:
      "Playa Tamarindo se curva a lo largo de dos kilómetros de bahía: la ola " +
      "del pueblo, agua tranquila para nadar y un atardecer sobre el mar casi " +
      "todas las tardes. Desde Nirvana es una caminata corta y con sombra: " +
      "salga de la villa en chancletas y estará en la arena antes de que se " +
      "derrita el hielo de su bebida.",
    imageAlt: "Vista aérea de Playa Tamarindo: la bahía, la arena dorada y el Pacífico",
  },

  footerBrands: {
    nirvana: ["Calle Corona, Tamarindo", "Guanacaste, Costa Rica"],
    almendro: ["Calle Vascos, Tamarindo", "Guanacaste, Costa Rica"],
  },

  map: {
    headline: "En el mapa",
    mapTitle: "Mapa de {name}",
    consent:
      "Los mapas interactivos los ofrece Google Maps, que puede guardar sus " +
      "propias cookies. Cárguelos para ver dónde están nuestras villas.",
    load: "Cargar los mapas",
    open: "Abrir en Google Maps",
  },

  ui: {
    nav: {
      villas: "Villas",
      concierge: "Concierge",
      faq: "Preguntas",
      tamarindo: "Tamarindo",
      reservation: "Reservación",
      bookYourStay: "Reserve su estadía",
      bookShort: "Reservar",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      backToTop: "{name} — volver arriba",
      home: "{name} — inicio",
      language: "Idioma",
      logoLine: "Tamarindo",
    },
    location: { imageAlt: "Un valle verde y boscoso entre la neblina" },
    experiences: {
      whatsappMessage:
        "¡Hola! Nos encantaría la ayuda del Nirvana Concierge para planear " +
        "experiencias durante nuestra estadía.",
      viewAndBook: "Ver y reservar",
      openInBook: "{title}: ver y reservar en el libro de concierge",
      book: "Reservar {title}",
      bookMessage:
        "¡Hola! Nos gustaría reservar: {title}.\nFecha:\nNúmero de personas:",
    },
    inquiry: {
      name: "Nombre",
      namePlaceholder: "Su nombre",
      email: "Correo electrónico",
      emailPlaceholder: "usted@ejemplo.com",
      villa: "Villa",
      villaPlaceholder: "¿Qué villa le gustaría?",
      notSure: "Todavía no sé",
      guests: "Huéspedes",
      guestsPlaceholder: "¿Cuántas personas son?",
      message: "Algo más",
      messagePlaceholder: "Ocasión, preguntas, lo que debamos saber",
      send: "Enviar solicitud",
      sending: "Enviando…",
      errorName: "Por favor indíquenos un nombre.",
      errorEmail: "Ese correo electrónico no parece correcto.",
      errorGeneric: "Algo salió mal. Por favor intente de nuevo.",
      errorNetwork:
        "No pudimos conectar con el servidor. Revise su conexión e intente de nuevo.",
    },
    calendar: {
      label: "Sus fechas",
      placeholder: "Seleccione su llegada y salida",
    },
    reviews: {
      dialogLabel: "Reseñas de huéspedes — calificación de {rating} en {count} estadías",
      countLabel: "{count} reseñas",
      close: "Cerrar reseñas",
      readAll: "Leer las {count} reseñas en Airbnb",
      showAll: "Ver más reseñas",
      previous: "Reseña anterior",
      next: "Reseña siguiente",
      pause: "Pausar las reseñas",
      play: "Reanudar las reseñas",
      originalLanguage: "Las reseñas se muestran en su idioma original.",
    },
    guideBook: {
      dialogLabel: "{title} — guía para hojear",
      close: "Cerrar guía",
      previous: "Página anterior",
      next: "Página siguiente",
      pageAlt: "{title} — página {n}",
      download: "Descargar PDF",
    },
    whatsapp: { messageUs: "Escríbanos por WhatsApp" },
    availability: { label: "Ver disponibilidad" },
    cookies: {
      label: "Cookies",
      body: "Nos gustaría mostrarle dónde están nuestras villas en Google Maps, que puede guardar cookies de Google. ¿Está de acuerdo?",
      accept: "Aceptar",
      decline: "Rechazar",
      settings: "Preferencias de cookies",
    },
    footer: {
      info: "Información",
      faq: "Preguntas frecuentes",
      terms: "Términos y condiciones",
      privacy: "Política de privacidad",
      accessibility: "Accesibilidad",
      houseManual: "Manual de la casa",
      contact: "Contacto",
      rights: "Todos los derechos reservados.",
      operatedBy: "Operado con orgullo por",
    },
  },

  meta: {
    defaultTitle:
      "Nirvana Tamarindo Boutique Villas — Villas de lujo en Tamarindo, Costa Rica",
    description:
      "Villas de lujo de gestión familiar en el corazón de Tamarindo, Costa Rica. Seis " +
      "villas privadas con piscina propia, a pocos pasos de la playa.",
    ogImageAlt: "Nirvana Tamarindo Boutique Villas, Tamarindo, Costa Rica",
    slogan: "Su hogar en el paraíso.",
    villas: {
      title: "Villas con piscina privada en Tamarindo",
      description:
        "Seis villas privadas en Tamarindo, Costa Rica, cada una con su propia piscina, " +
        "para seis a ocho huéspedes, a ocho minutos a pie de la playa.",
    },
    experiences: {
      title: "Tours en Tamarindo y concierge",
      description:
        "Surf, paseos en barco, zip line, Río Celeste, volcanes y masajes en la villa: " +
        "tours desde Tamarindo, coordinados por el concierge de Nirvana.",
    },
    tamarindo: {
      title: "Tamarindo, Costa Rica: pueblo y playas",
      description:
        "Conozca Tamarindo, Costa Rica: el pueblo de surf junto al mar y sus playas " +
        "cercanas, de Playa Langosta y Playa Grande a Conchal y Las Catalinas.",
    },
    reservation: {
      title: "Reservación",
      description:
        "Reserve su estadía en Nirvana Villas Tamarindo: indíquenos sus fechas y " +
        "el número de huéspedes y le responderemos con disponibilidad y tarifas.",
    },
    faq: {
      title: "Preguntas frecuentes",
      description:
        "Horarios de entrada, cancelaciones, parqueo, cómo llegar y qué hay cerca: " +
        "respuestas a las preguntas más comunes sobre hospedarse en Nirvana Tamarindo.",
    },
    terms: {
      title: "Términos y condiciones",
      description:
        "Políticas para huéspedes y reglas de la casa para hospedarse en Nirvana " +
        "Villas Tamarindo.",
    },
    privacy: {
      title: "Política de privacidad",
      description:
        "Cómo Nirvana Villas Tamarindo recopila, usa y protege la información " +
        "que usted comparte al consultar por una estadía.",
    },
    accessibility: {
      title: "Accesibilidad",
      description:
        "Nuestro compromiso de mantener el sitio de Nirvana Villas Tamarindo " +
        "accesible para todos, y cómo contactarnos si algo le dificulta el uso.",
    },
  },

  tamarindoPage: {
    titleRest: "y el estilo de vida pura vida",
    paragraphs: [
      "Empezó como una aldea de pescadores. Luego la encontraron los surfistas, y el resto es historia.",
      "Hoy, Tamarindo es un pequeño pueblo junto al mar con una gran personalidad. La selva nunca está lejos, el verde está en todas partes, hay monos congo en los árboles, canto de aves al amanecer y el océano al final de cada calle.",
      "La bahía de Tamarindo es uno de los mejores lugares para aprender a surfear, con olas suaves y amigables que la hacen una gran opción para principiantes y familias. Para los surfistas con experiencia, toda una costa de olas espera cerca, desde Playa Langosta hasta Playa Grande y Playa Avellanas. Sea cual sea su nivel, en Tamarindo hay una ola con su nombre.",
      "Pero lo que de verdad hace especial a este lugar es su gente. Vienen de todos los rincones del mundo, cada quien con su idioma y su historia, y de alguna manera todos se entienden. Es un pueblo donde en cada mesa se mezclan los acentos y cada conversación empieza con una sonrisa. Los desconocidos se vuelven vecinos, y los vecinos se vuelven amigos, muchas veces con un cóctel compartido al atardecer.",
      "Y quizá la mejor manera de entender la vida aquí es con dos palabras: Pura Vida.",
      "Las escuchará en todas partes en Costa Rica. Pueden significar hola, gracias o simplemente que todo está bien. Pero es más que una expresión. Es una manera de ver la vida: valorar lo que se tiene, sacar tiempo para la gente, estar cerca de la naturaleza y disfrutar las pequeñas cosas.",
      "Así que, mientras esté aquí, tómese su tiempo. Explore las playas, nade en el mar y descubra su propio significado de Pura Vida.",
    ],
    panoramaAlt: "La bahía de Tamarindo desde el aire, con el pueblo, el estero y Playa Grande al fondo",
    beaches: {
      title: "Playas cercanas",
      open: "Leer sobre {name}",
      close: "Cerrar",
      items: [
        {
          paragraphs: [
            "Justo al sur de Tamarindo, Playa Langosta es un tramo de costa más tranquilo y natural. La arena dorada, la orilla rocosa y los atardeceres del Pacífico la hacen sentir serena e intacta, aunque está a solo minutos del pueblo.",
            "También es conocida por su surf. Las olas de izquierda y derecha atraen a surfistas intermedios y con experiencia, mientras que las rocas, el arrecife y las corrientes más fuertes la hacen menos apta para principiantes y exigen más cuidado al nadar.",
            "¿No surfea? Lleve un libro y busque un lugar a la sombra de los árboles junto a la arena. Es un escape fácil del bullicio de Tamarindo.",
            "**Venga por el surf y quédese por el atardecer. Langosta es uno de los escapes más hermosos de Tamarindo.**",
          ],
        },
        {
          paragraphs: [
            "Amplia, salvaje y de una belleza natural, Playa Grande es parte del Parque Nacional Marino Las Baulas y una de las playas de surf más conocidas de la región.",
            "Su larga extensión de arena y su entorno protegido la hacen ideal para caminar, descansar y disfrutar la naturaleza. Las olas constantes atraen a surfistas con experiencia, mientras que las corrientes fuertes pueden dificultar la natación.",
            "Playa Grande también es un sitio protegido de anidación de la tortuga baula, y solo es posible observarlas en tours guiados durante la temporada de anidación.",
            "Desde Tamarindo, un pequeño bote taxi le cruza el estero en pocos minutos, según la marea. También puede llegar en carro.",
            "**Agreste, abierta y moldeada por el Pacífico, Playa Grande es uno de los verdaderos clásicos de la costa.**",
          ],
        },
        {
          paragraphs: [
            "A unos 30 minutos al sur de Tamarindo, Playa Avellanas es una amplia franja de arena clara, árboles con sombra y costa virgen, con manglares justo detrás de la playa. Su ambiente relajado, de pies descalzos, es perfecto para una larga caminata, una hora de pereza a la sombra o un día entero junto al mar.",
            "También es uno de los lugares de surf favoritos de la zona. Varias rompientes a lo largo de la playa ofrecen algo para cada nivel, desde olas suaves para principiantes hasta olas rápidas y potentes para surfistas con experiencia, incluida la famosa Little Hawaii.",
            "Aquí no hay pueblo: solo naturaleza, buenas olas y atardeceres por los que vale la pena quedarse.",
            "**Natural, relajada y hecha para largos días de playa, Avellanas captura el espíritu tranquilo de la costa pacífica de Costa Rica.**",
          ],
        },
        {
          paragraphs: [
            "A unos 45 minutos al norte de Tamarindo, Las Catalinas es un pueblo costero de hermoso diseño, entre el Pacífico y el bosque seco tropical de Guanacaste. La arquitectura de inspiración mediterránea, las plazas encantadoras y las vistas al mar le dan un carácter único en la costa y, como no se permiten carros en el centro, todo se recorre a pie.",
            "El pueblo está en Playa Danta, una bahía tranquila y resguardada, perfecta para nadar, hacer kayak y paddle. En las colinas de atrás encontrará senderos para caminar y andar en bicicleta de montaña por el bosque, con hermosas vistas de la costa. Desde la playa también se ven las islas Santa Catalina, muy conocidas para el buceo.",
            "Pase el día paseando por las calles, viendo las tiendas, explorando los senderos o descansando en la playa.",
            "**Con naturaleza, arquitectura y un estilo de vida costero en un solo lugar, Las Catalinas es un maravilloso paseo de un día desde Tamarindo.**",
            "En el camino, vale la pena parar en Playa Flamingo. Su marina es un lindo lugar para un café o algo ligero, con vista a los botes y al Pacífico.",
            "Un poco distinta a cualquier otro lugar de la costa, y bien vale el viaje.",
          ],
        },
        {
          paragraphs: [
            "Famosa por su agua turquesa y una orilla hecha de millones de pequeños fragmentos de concha, Playa Conchal es una de las playas más reconocibles de Guanacaste. Su nombre viene de la palabra concha, y las conchas trituradas les dan a partes de la playa su aspecto y textura característicos.",
            "El agua es clara y tranquila, ideal para nadar y hacer esnórquel. Rodeada de vegetación tropical, tiene todo lo que se busca en un día clásico de playa en Guanacaste: agua cálida, sol y una orilla como ninguna otra.",
            "Agua turquesa y una orilla hecha de conchas. Conchal es Guanacaste en su máxima belleza.",
          ],
        },
        {
          paragraphs: [
            "También conocida como Playa Real, aunque los locales la llaman Bahía de los Piratas, esta playa apartada está a unos 35 minutos de Tamarindo. Rodeada de naturaleza y por lo general más tranquila que las playas más conocidas de la zona, es un lindo lugar para nadar, hacer esnórquel y descansar junto al mar.",
            "Lo que más la distingue es la pequeña isla frente a la costa. Con marea baja se puede cruzar la orilla rocosa hasta la isla y explorar su pequeña cueva, una mini aventura que le da a Piratas mucho de su carácter. Revise la marea antes de ir y regrese antes de que suba el agua. Los zapatos de agua son indispensables.",
            "**Apartada, natural y un poco aventurera, Bahía de los Piratas es una de las joyas escondidas de la zona.**",
          ],
        },
        {
          paragraphs: [
            "También conocida como Playa Zapotillal, Playa Minas es una playa apartada y sin desarrollo a unos 30 minutos de Tamarindo, lejos de los pueblos de playa más concurridos. Con arena clara, agua azul cristalina y sombra bajo los árboles, es el lugar perfecto para bajar el ritmo y descubrir un lado más tranquilo de Guanacaste.",
            "Un pequeño sendero cerca de la playa sube a Punta Sabana, con vistas panorámicas de la costa hasta Playa Conchal y Playa Flamingo. Es un desvío corto y una linda manera de ver esta parte de Guanacaste desde arriba.",
            "El camino es de lastre y está en mal estado, por lo que se recomienda un vehículo alto, sobre todo en la época verde. No hay servicios en la playa y las corrientes pueden ser fuertes, así que lleve todo lo que necesite para el día y nade con cuidado.",
            "Lejos de las multitudes y hermosamente intacta, Playa Minas es para quienes quieren alejarse un poco más de todo.",
          ],
        },
        {
          paragraphs: [
            "A unos 30 minutos al sur de Tamarindo, Playa Negra es una de las playas de surf más conocidas de Costa Rica. A pesar de su nombre, la arena no es negra. La arena clara, la costa rocosa y las potentes olas del Pacífico le dan un carácter agreste y natural muy propio.",
            "El verdadero atractivo es el surf. Famosa por la película de culto The Endless Summer II, su ola derecha de arrecife produce olas rápidas y potentes y tubos impresionantes, que atraen a surfistas intermedios y con experiencia de todo el mundo.",
            "Aunque no surfee, Negra vale la visita por su ambiente relajado y la oportunidad de ver a los surfistas desde la playa. Por el arrecife y las rocas, nade con cuidado.",
            "Agreste, relajada y construida alrededor de una gran ola, Playa Negra es una verdadera parte de la historia del surf en Guanacaste.",
          ],
        },
      ],
    },
  },

  villasPage: {
    headline: "Nuestras villas",
    facts: "{guests} huéspedes · 3 habitaciones · 3 baños · Piscina privada",
    thingsToKnow: "Información útil",
    know: [
      { title: "Check-in / check-out", lines: ["Check-in desde las 3:00 p. m.", "Check-out a las 10:00 a. m."] },
      {
        title: "Parqueo",
        lines: [
          "Cada villa tiene un espacio de parqueo asignado.",
          "Los vehículos adicionales pueden parquearse en la calle, junto a la entrada del complejo.",
          "Mantenga el carro cerrado y no deje objetos de valor.",
        ],
      },
      {
        title: "Ubicación",
        lines: [
          "Calle Corona, Tamarindo, Guanacaste.",
          "Google Maps o Waze: Nirvana Boutique Villas.",
          "A 8 minutos a pie de la playa; a 3 minutos del supermercado, el banco y la farmacia.",
        ],
      },
      {
        title: "Reglas de la casa",
        lines: [
          "No fumar ni encender velas o incienso dentro de la villa",
          "No se permiten mascotas",
          "Horas de silencio de 10:00 p. m. a 7:00 a. m.",
          "No se permiten fiestas ni eventos",
          "Solo huéspedes registrados",
          "Los niños deben estar supervisados en la piscina; no se permite vidrio en el área",
        ],
      },
    ],
    allRules: "Todos los términos y condiciones",
    viewAmenities: "Ver comodidades",
    amenities: [
      "Hasta {guests} huéspedes",
      "Habitación principal: cama king, baño privado, vestidor y caja fuerte",
      "Mini master: cama queen, baño privado, clóset y balcón privado con vista a un pequeño jardín",
      "Habitación central: cama king, clóset y una gran ventana flotante hacia un jardín privado (baño completo al final del pasillo)",
      "Productos de baño locales",
      "Ropa de cama y toallas premium",
      "Toallas de baño y de piscina limpias",
      "Aire acondicionado con control individual",
      "Abanicos de techo",
      "Wi-Fi de alta velocidad confiable",
      "Cortinas blackout",
      "Cocina totalmente equipada",
      "Mesa de comedor",
      "Agua potable filtrada y hielo",
      "Sala con un sofá amplio",
      "Smart TV",
      "Juegos de mesa",
      "Piscina privada con muebles de exterior y camas de día",
      "Ducha exterior",
      "Parrilla de carbón",
      "Lavadora, secadora y detergente",
    ],
    stayHere: "Hospédese aquí",
    photosLabel: "Fotos de {name}",
    previousPhoto: "Foto anterior de {name}",
    nextPhoto: "Foto siguiente de {name}",
    photoAlt: "{name} en Nirvana Tamarindo — vista {n}",
  },

  faq: {
    headline: "Preguntas frecuentes",
    items: [
      { q: "¿A qué hora es el check-in?", a: "3:00 p. m." },
      { q: "¿A qué hora es el check-out?", a: "10:00 a. m." },
      {
        q: "¿Puedo hacer el check-in temprano?",
        a:
          "El check-in temprano depende de la disponibilidad de la villa, de si " +
          "tenemos huéspedes saliendo el día de su llegada y de nuestro horario " +
          "de limpieza. Haremos lo posible por atender su solicitud siempre que " +
          "podamos.",
      },
      {
        q: "¿Es posible hacer el check-out tarde?",
        a:
          "El check-out tardío depende de la disponibilidad de la villa, de si " +
          "tenemos huéspedes llegando el día de su salida y de nuestro horario " +
          "de limpieza. El check-out a las 12:00 p. m. o más tarde tiene un " +
          "cargo adicional. Haremos lo posible por atender su solicitud siempre " +
          "que podamos.",
      },
      {
        q: "¿Cuáles son sus políticas de cancelación?",
        a:
          "Si la reservación se cancela o se modifica dentro de los 30 días " +
          "previos a la fecha de llegada, se cobrará el 100 % de la reservación.\n" +
          "Tenga en cuenta que en caso de no presentarse (no-show) se cobrará el " +
          "100 % del monto total de la reservación.",
      },
      {
        q: "¿Cómo hago una reservación?",
        a:
          "Puede reservar en nuestro sitio web haciendo clic en “Reserve su " +
          "estadía”, en la esquina superior derecha, o escribiéndonos a " +
          `${site.contact.email}.`,
      },
      {
        q: "¿Cuál es su dirección?",
        a:
          "Calle Corona, provincia de Guanacaste, Tamarindo.\n" +
          "Nos encuentra en Google Maps o Waze como: Nirvana Boutique Villas.",
      },
      {
        q: "¿Se permiten mascotas?",
        a:
          "Nuestras villas son libres de mascotas y no permitimos mascotas en la " +
          "propiedad. Gracias por su comprensión.",
      },
      {
        q: "¿Y si tengo un perro de servicio?",
        a:
          "Les pedimos a los huéspedes que viajan con un perro de servicio que " +
          "nos avisen con anticipación y presenten la documentación que exija " +
          "la ley aplicable.",
      },
      {
        q: "¿Hay parqueo disponible?",
        a:
          "Cada villa tiene un espacio de parqueo asignado. Si trae un vehículo " +
          "adicional, hay parqueo en la calle junto a la entrada del complejo.",
      },
      {
        q: "¿Se permite fumar en las villas?",
        a:
          "Está estrictamente prohibido fumar dentro de las villas. Los huéspedes " +
          "pueden fumar en los patios exteriores, incluida la terraza de la " +
          "piscina y el patio trasero. Le pedimos mantener puertas y ventanas " +
          "cerradas al fumar afuera, para que el humo y los olores no entren a " +
          "la villa.",
      },
      {
        q: "¿Hay Wi-Fi en la villa?",
        a: "Sí, todas nuestras villas tienen Wi-Fi de alta velocidad gratuito, disponible en toda la villa.",
      },
      {
        q: "¿Es fácil moverse por Tamarindo sin carro?",
        a:
          "¡Sí! Tamarindo es un pueblo pequeño y caminable, y nuestras villas " +
          "están a poca distancia a pie de la playa, restaurantes, tiendas y " +
          "servicios. Recorrer Tamarindo a pie es fácil y agradable, así que no " +
          "necesita carro durante su estadía.",
      },
      { q: "¿Qué tan lejos estamos de la playa?", a: "A 8 minutos a pie de nuestras villas." },
      {
        q: "¿A qué aeropuerto me conviene llegar?",
        a:
          "El aeropuerto de Liberia está a 1.5 horas en carro de Nirvana Villas.\n" +
          "El aeropuerto de San José está a 5 horas en carro de Nirvana Villas.",
      },
      {
        q: "¿Me pueden ayudar a coordinar el transporte?",
        a:
          "Sí, con gusto coordinamos su transporte desde y hacia las villas. " +
          `Escriba a nuestro equipo de concierge a ${site.contact.email} y le ` +
          "ayudamos con lo que necesite.",
      },
      {
        q: "¿Hay vuelos nacionales?",
        a: "¡Sí! Hay vuelos nacionales desde San José hasta el aeropuerto de Tamarindo, que está a poca distancia en carro de nuestras villas. Nuestro equipo de concierge le ayudará con gusto.",
      },
      {
        q: "¿Hay un supermercado cerca?",
        a:
          "El supermercado más cercano es Vindi, una tienda de conveniencia a 3 " +
          "minutos a pie de la villa.",
      },
      {
        q: "¿Dónde está el cajero automático más cercano?",
        a:
          "El banco más cercano es BAC, junto a Vindi, a 3 minutos a pie de la " +
          "villa. Para cambiar dinero en el banco necesitará su pasaporte.",
      },
      {
        q: "¿Dónde está la farmacia más cercana?",
        a:
          "La farmacia más cercana es Fischel, junto a Vindi, a 3 minutos a pie " +
          "de la villa.",
      },
      {
        q: "¿Dónde está el médico más cercano?",
        a:
          "Para emergencias en el pueblo:\n\n" +
          "Diria Emergency Center\n+506 6325 7355\nAbierto 24/7\n\n" +
          "Doctor Piloto\n+506 2653 1974\n9 a. m. – 5 p. m.",
      },
      {
        q: "¿De qué tamaño es la villa?",
        a:
          "Cada villa ofrece aproximadamente 240 m² de espacio privado en total, " +
          "incluyendo la villa y el área de la piscina privada. El área techada " +
          "mide aproximadamente 160 m².",
      },
      {
        q: "¿Las villas son accesibles en silla de ruedas?",
        a:
          "Sí, nuestras villas son accesibles en silla de ruedas, con acceso sin " +
          "escalones y puertas y pasillos amplios para moverse con facilidad por " +
          "toda la propiedad.",
      },
      {
        q: "¿El agua es potable?",
        a:
          "Cada villa tiene una refrigeradora con agua filtrada y hielo. Le " +
          "recomendamos usarla para beber durante su estadía.",
      },
      {
        q: "¿Hay servicio de lavandería?",
        a: "Cada villa tiene su propia lavadora y secadora, y el detergente es cortesía de la casa.",
      },
    ],
  },

  terms: {
    eyebrow: "Políticas para huéspedes",
    headline: "Términos y condiciones",
    lead:
      "Algunas reglas de la casa que mantienen cada villa, y cada estadía, tan " +
      "tranquila y privada como debe ser.",
    sections: [
      {
        heading: "Horario de check-in / check-out",
        body: "Check-in: 3:00 p. m.\nCheck-out: 10:00 a. m.",
      },
      {
        heading: "Ocupación de la villa",
        body:
          "La capacidad máxima de la villa es de 6 huéspedes (Nirvana) y 8 " +
          "huéspedes (Almendro).",
      },
      {
        heading: "Fumar, velas e incienso",
        body:
          "Está estrictamente prohibido fumar, encender velas o incienso dentro " +
          "de la villa. Fumar dentro de la villa tendrá una multa de $500 y la " +
          "terminación inmediata de la estadía.",
      },
      {
        heading: "Mascotas",
        body:
          "No se permiten mascotas en la propiedad. Las mascotas no autorizadas " +
          "pueden generar una multa de $500.\n" +
          "Animales de servicio: les pedimos a los huéspedes que viajan con un " +
          "perro de servicio que nos avisen con anticipación y presenten la " +
          "documentación que exija la ley aplicable.",
      },
      {
        heading: "Horas de silencio",
        body:
          "Las horas de silencio son de 10:00 p. m. a 7:00 a. m. Por favor, sea " +
          "considerado con los demás huéspedes y con nuestros vecinos y mantenga " +
          "el ruido y la música a un volumen respetuoso.",
      },
      {
        heading: "Fiestas y eventos",
        body:
          "Están estrictamente prohibidas las fiestas, los eventos y las " +
          "reuniones grandes. Incumplir esta política resultará en la " +
          "terminación inmediata de la estadía.",
      },
      {
        heading: "Solo huéspedes registrados",
        body:
          "Solo se permiten en la propiedad los huéspedes registrados en la " +
          "reservación. No se permiten visitas externas ni huéspedes no " +
          "registrados. Esta política existe por la seguridad, la privacidad y " +
          "la comodidad de todos los que se hospedan en Nirvana Villas.",
      },
      {
        heading: "Toallas y ropa de cama",
        body:
          "Las toallas de baño y la ropa de cama deben permanecer dentro de la " +
          "villa. Durante su estadía le damos toallas de piscina/playa. Se " +
          "cobrarán $25 por cada toalla perdida o dañada.",
      },
      {
        heading: "Daños",
        body:
          "Cualquier daño a la villa debe reportarse de inmediato al equipo de " +
          "Nirvana.",
      },
      {
        heading: "Actividades ilegales",
        body:
          "Está estrictamente prohibida cualquier actividad ilegal en la " +
          "propiedad, y resultará en la terminación inmediata de la estadía.",
      },
      {
        heading: "Aire acondicionado",
        body:
          "Por favor, apague el aire acondicionado al salir de la villa y " +
          "mantenga puertas y ventanas cerradas mientras esté encendido.",
      },
      {
        heading: "Seguridad en la piscina",
        body:
          "El uso de la piscina es bajo su propio riesgo. No se permite vidrio " +
          "dentro ni alrededor de la piscina. Los niños deben estar supervisados " +
          "por un adulto en todo momento mientras usen la piscina o estén cerca " +
          "de ella.",
      },
      {
        heading: "Sistema séptico",
        body:
          "Nuestras villas usan un sistema séptico. Por favor, no tire papel " +
          "higiénico, toallitas, productos de higiene femenina ni ningún otro " +
          "producto sanitario en los inodoros. Deséchelos en los basureros de " +
          "cada baño.",
      },
    ],
    closing:
      "Gracias por ayudarnos a cuidar nuestras villas y por respetar la " +
      "comodidad y la privacidad de todos en Nirvana Villas.",
  },

  privacy: {
    eyebrow: "Legal",
    headline: "Política de privacidad",
    lead: "Qué recopilamos cuando consulta por una estadía y cómo lo cuidamos.",
    sections: [
      {
        // TODO(client): agregar el nombre legal de la empresa y el domicilio registrado.
        heading: "Quiénes somos",
        body:
          "Nirvana Villas Tamarindo (“Nirvana”, “nosotros”) opera este sitio web " +
          "para presentar nuestras villas y recibir solicitudes de reservación. " +
          "Esta política explica qué información recopilamos y cómo la " +
          "manejamos.",
      },
      {
        heading: "Información que recopilamos",
        body:
          "Cuando nos envía una solicitud de reservación, recopilamos los datos " +
          "que usted ingresa en el formulario: su nombre, correo electrónico, la " +
          "villa que le interesa, sus fechas de llegada y salida, el número de " +
          "huéspedes y cualquier mensaje que agregue. No solicitamos datos de " +
          "pago en este sitio web.",
      },
      {
        heading: "Cómo usamos su información",
        body:
          "Usamos estos datos únicamente para responder su consulta, verificar " +
          "disponibilidad y ayudarle a organizar su estadía. No vendemos ni " +
          "alquilamos su información personal a nadie.",
      },
      {
        heading: "Cómo se comparte",
        body:
          "Las solicitudes llegan a nuestro propio equipo de reservaciones y " +
          "concierge mediante una conexión segura. Compartimos su información " +
          "con proveedores de servicios solo cuando es necesario para " +
          "responderle y gestionar su estadía, y solo en la medida requerida.",
      },
      {
        heading: "Servicios de terceros",
        body:
          "Algunos enlaces y funciones lo llevan a servicios con sus propias " +
          "políticas de privacidad: reservar en Airbnb, escribirnos por WhatsApp " +
          "y la guía alojada en Google Drive. El sitio también usa Google Fonts " +
          "para la tipografía y se sirve a través de nuestro proveedor de " +
          "hosting. No controlamos cómo esos terceros procesan los datos en sus " +
          "plataformas.",
      },
      {
        heading: "Cookies y analítica",
        body:
          "Este sitio no usa cookies publicitarias ni de seguimiento entre " +
          "sitios, y nuestra propia analítica de visitas no usa cookies. Su " +
          "navegador puede guardar pequeñas preferencias necesarias para que el " +
          "sitio funcione, como su decisión sobre las cookies. El mapa " +
          "interactivo de ubicación lo ofrece Google Maps, que puede guardar sus " +
          "propias cookies. Se lo preguntamos al llegar, y el mapa se carga solo " +
          "únicamente si usted acepta. Puede cambiar su respuesta cuando quiera en " +
          "“Preferencias de cookies”, al pie de cada página.",
      },
      {
        // TODO(client): confirmar un plazo de conservación específico.
        heading: "Conservación de datos",
        body:
          "Conservamos los datos de las solicitudes el tiempo necesario para " +
          "responderle y llevar un registro de las reservaciones, y luego los " +
          "eliminamos o anonimizamos.",
      },
      {
        heading: "Sus derechos",
        body:
          "Puede solicitarnos acceder, corregir o eliminar la información " +
          "personal que nos ha compartido. Escríbanos al correo de abajo y con " +
          "gusto le ayudamos.",
      },
      {
        heading: "Privacidad de menores",
        body:
          "Este sitio está dirigido a adultos que planean una estadía. No " +
          "recopilamos intencionalmente información personal de menores.",
      },
      {
        heading: "Cambios a esta política",
        body:
          "Podemos actualizar esta política de vez en cuando. Cualquier cambio se " +
          "publicará en esta página.",
      },
    ],
    closing: "¿Preguntas sobre su privacidad? Escríbanos a",
  },

  accessibility: {
    eyebrow: "Legal",
    headline: "Accesibilidad",
    lead:
      "Cómo mantenemos este sitio accesible para todos, y cómo contactarnos si " +
      "algo falla.",
    figures: {
      entranceAlt: "Una cinta métrica que muestra el ancho del umbral de la entrada de huéspedes",
      entranceCaption: "Entrada de huéspedes de más de 81 cm de ancho",
      pathAlt: "Un sendero pavimentado, iluminado y a nivel que lleva a la entrada de huéspedes",
      pathCaption: "Un sendero iluminado y a nivel hasta la entrada",
    },
    sections: [
      {
        heading: "Nuestro compromiso",
        body:
          "Queremos que todas las personas puedan explorar nuestras villas y " +
          "planear su estadía, sin importar el dispositivo o la tecnología de " +
          "asistencia que usen. Buscamos cumplir el espíritu de las pautas WCAG " +
          "2.1 AA y seguir mejorando.",
      },
      {
        heading: "Lo que hemos hecho",
        body:
          "El sitio está construido con encabezados y secciones con sentido, se " +
          "puede navegar con el teclado y las imágenes tienen texto alternativo " +
          "descriptivo. Los colores se eligieron para un contraste legible, y el " +
          "diseño se adapta a pantallas pequeñas y al zoom.",
      },
      {
        heading: "Movimiento y animación",
        body:
          "Si su dispositivo está configurado para reducir el movimiento, el " +
          "sitio lo respeta: las animaciones decorativas y las ligadas al " +
          "desplazamiento se suavizan para que el contenido se mantenga quieto y " +
          "tranquilo.",
      },
      {
        heading: "Limitaciones conocidas",
        body:
          "Algunas funciones dependen de lo visual: la guía del concierge se " +
          "presenta como un libro que se hojea, por eso incluimos al lado una " +
          "versión en PDF, y algunas herramientas externas (como Airbnb) siguen " +
          "sus propios estándares de accesibilidad cuando usted sale de nuestro " +
          "sitio.",
      },
      {
        heading: "¿Necesita ayuda?",
        body:
          "Si algo de este sitio le dificulta el uso, o prefiere planear una " +
          "reservación de otra forma, contáctenos: con gusto le ayudamos por " +
          "correo, teléfono o WhatsApp.",
      },
      {
        heading: "Trabajo continuo",
        body:
          "La accesibilidad nunca está terminada. Revisamos el sitio a medida " +
          "que lo ampliamos y agradecemos los comentarios que nos ayudan a " +
          "mejorar.",
      },
    ],
    closing: "Escríbanos a",
  },
};
