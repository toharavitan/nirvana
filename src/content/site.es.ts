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
    eyebrow: "Bienvenida",
    headline: "Bienvenido a Nirvana Villas.",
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
    stats: [
      { label: "villas privadas" },
      { value: "8 min", label: "a pie de la playa" },
      { label: "calificación" },
    ],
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
    concierge: {
      eyebrow: "Servicio de Concierge Nirvana",
      headline: "La mejor manera de vivir Tamarindo no siempre está en una guía.",
      body: [
        "Viene de saber adónde ir, a quién llamar y qué experiencias realmente " +
          "valen la pena.",
        "**Ahí es donde entra nuestro concierge.**",
        "Vivir aquí nos ha dado la oportunidad de descubrir a las personas, los " +
          "lugares y las experiencias que hacen tan especial esta parte de " +
          "Costa Rica. A través de nuestro servicio de concierge compartimos " +
          "ese conocimiento local con usted, para que viva Tamarindo y sus " +
          "alrededores de una manera sencilla, personal y auténtica.",
        "Para algunos, eso significa aventura: navegar el Pacífico al " +
          "atardecer, recorrer Guanacaste en cuadraciclo o UTV, descubrir " +
          "cataratas y vida silvestre, o atrapar su primera ola. Para otros, " +
          "puede ser un masaje en la villa, una cena preparada por un chef " +
          "privado, una playa tranquila lejos de la gente o simplemente saber " +
          "cuál es el lugar perfecto para pasar la tarde.",
        "Desde el transporte al aeropuerto hasta reservaciones y " +
          "recomendaciones locales, nos encargamos de los detalles para que " +
          "usted pase menos tiempo planeando y más tiempo disfrutando.",
        "No hay una sola manera de vivir Costa Rica. Algunos días son para la " +
          "aventura; otros son mejores sin ningún lugar adonde ir.",
      ],
      tagline: "Cuéntenos cómo imagina sus vacaciones perfectas y le ayudamos a hacerlas realidad.",
    },
    transfers: {
      eyebrow: "Transporte privado",
      headline: "Un chofer esperándole al aterrizar.",
      body:
        "Coordinamos transporte privado desde y hacia las villas, desde los " +
        "aeropuertos de Liberia, San José y Tamarindo. Envíenos los datos de " +
        "su vuelo y nosotros nos encargamos del resto.",
      airports: [
        { name: "Aeropuerto de Liberia (LIR)", value: "1.5 h en carro" },
        { name: "Aeropuerto de San José (SJO)", value: "5 h en carro" },
      ],
    },
    eyebrow: "Experiencias",
    headline: "Descubra Costa Rica, a su manera.",
    intro:
      "Desde aventuras en el mar y vida silvestre tropical hasta cataratas, " +
      "volcanes y atardeceres inolvidables, Costa Rica está lista para que la " +
      "explore. Nuestro Nirvana Concierge le ayuda a descubrir y coordinar " +
      "experiencias cuidadosamente seleccionadas en Tamarindo y sus " +
      "alrededores, para que cada parte de su estadía sea sencilla.",
    menu: [
      {
        category: "Océano",
        items: [
          { name: "Surf" },
          { name: "Catamarán" },
          { name: "Yate privado" },
          { name: "Esnórquel" },
          { name: "Buceo" },
        ],
      },
      {
        category: "Aventura",
        items: [
          { name: "Cuadraciclos (ATV)" },
          { name: "UTV" },
          { name: "Canopy" },
          { name: "Tubing en río" },
          { name: "Cabalgatas" },
        ],
      },
      {
        category: "Naturaleza",
        items: [
          { name: "Río Celeste" },
          { name: "Cataratas" },
          { name: "Perezosos" },
          { name: "Vida silvestre" },
          { name: "Estero de Tamarindo" },
        ],
      },
      {
        category: "Volcán y bosque",
        items: [
          { name: "Rincón de la Vieja" },
          { name: "Aguas termales" },
          { name: "Baños de barro" },
          { name: "Puentes colgantes" },
        ],
      },
      {
        category: "Bienestar",
        items: [
          { name: "Masaje en la villa" },
          { name: "Relajación" },
          { name: "Bienestar" },
        ],
      },
      {
        category: "Explorar",
        items: [
          { name: "Playas cercanas" },
          { name: "Transporte privado" },
          { name: "Alquiler de carrito de golf" },
        ],
      },
    ],
    closing: {
      headline: "Permítanos crear su experiencia.",
      body:
        "Contacte a nuestro concierge para descubrir más experiencias y planear " +
        "su estadía.",
      guideLabel: "Ver todas las experiencias",
      contactLabel: "Contactar al concierge",
    },
  },

  reviews: {
    eyebrow: "Experiencias de huéspedes",
    headline: "Lo que dicen los huéspedes.",
    ratingLabel: "Calificación de {rating} · {count} estadías en Airbnb",
    badge: "Favorito de los huéspedes",
    distinction: "Entre el 10 % de los mejores alojamientos de Airbnb",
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

  map: {
    eyebrow: "Encuéntrenos",
    headline: "En el mapa.",
    viewLabel: "Vista del mapa",
    mapTab: "Mapa",
    streetTab: "Street View",
    mapTitle: "Mapa de Nirvana Villas, Tamarindo",
    streetTitle: "Street View cerca de Nirvana Villas, Tamarindo",
    consent:
      "El mapa interactivo lo ofrece Google Maps, que puede guardar sus propias " +
      "cookies. Cárguelo para ver la ubicación en el mapa.",
    load: "Cargar el mapa",
    openFallback: "O abrir en Google Maps",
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
      contact: "Contacto",
      logoLine: "Tamarindo",
    },
    location: { imageAlt: "Un valle verde y boscoso entre la neblina" },
    experiences: {
      whatsappMessage:
        "¡Hola! Nos encantaría la ayuda del Nirvana Concierge para planear " +
        "experiencias durante nuestra estadía.",
      openInGuide: "{name} — abrir en la guía",
      mapAlt: "Mapa de la República de Costa Rica, dibujado en 1889",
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
    footer: {
      info: "Información",
      faq: "Preguntas frecuentes",
      terms: "Términos y condiciones",
      privacy: "Política de privacidad",
      accessibility: "Accesibilidad",
      houseManual: "Manual de la casa",
      contact: "Contacto",
      bookOnAirbnb: "Reservar en Airbnb",
      property: "La propiedad",
      rights: "Todos los derechos reservados.",
      operatedBy: "Operado con orgullo por",
    },
  },

  meta: {
    defaultTitle:
      "Nirvana Tamarindo Boutique Villas — Villas de lujo en Tamarindo, Costa Rica",
    ogTitle: "Nirvana Tamarindo Boutique Villas — Villas de lujo en Tamarindo",
    ogImageAlt: "Nirvana Tamarindo Boutique Villas, Tamarindo, Costa Rica",
    slogan: "Su hogar en el paraíso.",
    villas: {
      title: "Nuestras villas en Tamarindo",
      description:
        "Las seis villas privadas de Nirvana Tamarindo, cada una con su propia " +
        "piscina, tres habitaciones y a poca distancia de Playa Tamarindo, " +
        "Guanacaste, Costa Rica.",
    },
    experiences: {
      title: "Concierge",
      description:
        "El Nirvana Concierge: mar, aventura, naturaleza, volcanes, bienestar y " +
        "más, coordinado en Tamarindo y sus alrededores para que su estadía sea " +
        "sencilla.",
    },
    tamarindo: {
      title: "Tamarindo",
      description:
        "Tamarindo, Guanacaste: la aldea de pescadores que se volvió pueblo de " +
        "surf, el estilo de vida Pura Vida, un poco sobre Guanacaste y nuestra " +
        "guía local.",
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
        "Respuestas a las preguntas más comunes sobre hospedarse en Nirvana " +
        "Villas Tamarindo: ubicación, villas y piscinas, horarios de entrada, " +
        "reservaciones, comodidades, el concierge, cómo llegar desde el " +
        "aeropuerto de Liberia y políticas de la casa.",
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
    article: {
      title: "Tamarindo y el estilo de vida Pura Vida",
      paragraphs: [
        "Mucho antes de convertirse en uno de los pueblos de playa más " +
          "conocidos de Costa Rica, Tamarindo era una pequeña aldea de " +
          "pescadores en la costa pacífica de Guanacaste. La vida aquí era " +
          "sencilla y muy ligada al mar, y llegar a esta parte del país era " +
          "toda una aventura.",
        "Luego llegaron los surfistas.",
        "Atraídos por el agua cálida, las playas hermosas y las olas " +
          "constantes, los surfistas empezaron a llegar y, con el tiempo, los " +
          "siguieron viajeros de todo el mundo. La pequeña aldea de pescadores " +
          "creció poco a poco hasta convertirse en el animado pueblo costero " +
          "que se ve hoy, donde se unen la cultura costarricense, la " +
          "naturaleza, el surf y una comunidad internacional.",
        "El surf sigue siendo parte importante de la identidad de Tamarindo. " +
          "La bahía tiene olas suaves que la hacen ideal para aprender, sobre " +
          "todo para principiantes, niños y familias. Los surfistas con más " +
          "experiencia pueden explorar algunas de las playas de surf más " +
          "conocidas de Guanacaste, como Playa Grande, Langosta, Avellanas y " +
          "Playa Negra.",
        "Pero Tamarindo es mucho más que surf.",
        "La naturaleza siempre está cerca. Los monos congo se escuchan en los " +
          "árboles, las aves tropicales son parte de la banda sonora de la " +
          "mañana y, al otro lado del estero, está el Parque Nacional Marino " +
          "Las Baulas, un sitio de anidación importante para la tortuga baula.",
        "Tamarindo también se ha convertido en hogar de personas de todo el " +
          "mundo. Distintos idiomas y culturas comparten este pequeño pueblo " +
          "junto al mar y le dan el carácter relajado, colorido y acogedor que " +
          "tiene hoy.",
        "Y quizá la mejor manera de entender la vida aquí es con dos palabras " +
          "sencillas: **Pura Vida**.",
        "Las escuchará en todas partes en Costa Rica. Pura Vida puede " +
          "significar hola, gracias o simplemente que todo está bien. Pero es " +
          "más que una expresión: es una manera de ver la vida, de valorar lo " +
          "que se tiene, de sacar tiempo para la gente, de estar cerca de la " +
          "naturaleza y de disfrutar las cosas simples.",
        "En Tamarindo, eso puede ser surfear temprano, tomarse un café en la " +
          "playa, caminar descalzo por la arena, compartir una comida al aire " +
          "libre o detener lo que esté haciendo para ver el sol desaparecer en " +
          "el Pacífico.",
        "Así que, mientras esté aquí, tómese su tiempo. Explore las playas, " +
          "disfrute el mar, conozca a la gente, vea el atardecer y descubra su " +
          "propio significado de **Pura Vida**.",
      ],
      images: {
        aerialAlt: "Tamarindo desde el aire: las villas entre los árboles, el pueblo y la bahía al fondo",
        surfboardsAlt: "Tablas de surf apoyadas en una palmera sobre la arena",
        surferAlt: "Un surfista caminando por la playa con su tabla bajo las palmeras",
      },
    },
    guanacaste: {
      title: "Un poco sobre Guanacaste",
      paragraphs: [
        "Más allá de las playas, Guanacaste tiene un carácter muy propio. Este " +
          "rincón del noroeste de Costa Rica está marcado por el bosque seco " +
          "tropical, el campo abierto, las haciendas ganaderas y una fuerte " +
          "tradición sabanera.",
        "El sabanero, el vaquero tradicional de Guanacaste, es un símbolo " +
          "importante de la región. Una forma de vida construida alrededor de " +
          "los caballos, el ganado y la tierra sigue influyendo en las " +
          "tradiciones, la música y las celebraciones locales.",
        "Guanacaste también guarda una rica herencia indígena chorotega. En " +
          "pueblos como Guaitil y San Vicente, los artesanos siguen creando " +
          "cerámica tradicional con barro local, pigmentos naturales y técnicas " +
          "transmitidas de generación en generación.",
        "Hoy, Guanacaste une todos estos mundos: pueblos de surf y pequeños " +
          "caseríos, playas y montañas, tradiciones locales y personas que han " +
          "hecho de este rincón de Costa Rica su hogar.",
        "Tamarindo puede ser donde usted se hospeda, pero Guanacaste es el " +
          "paisaje y la cultura que lo rodean.",
      ],
      mapAlt: "Mapa de la República de Costa Rica dibujado en 1889, con Guanacaste al noroeste",
    },
    localGuide: {
      eyebrow: "Recomendaciones",
      headline: "Nuestra guía local",
      lead:
        "Los lugares que les recomendamos a nuestros propios amigos: dónde " +
        "comer en Tamarindo y las playas que valen la pena.",
      dining: {
        title: "Restaurantes",
        note: "Nuestros restaurantes favoritos, muy pronto.",
      },
      beaches: {
        title: "Playas cercanas",
        note: "Las playas que más nos gustan cerca de Tamarindo, muy pronto.",
      },
    },
    thingsToDo: {
      eyebrow: "Qué hacer",
      headline: "Mar, bosque y volcán, muy cerca.",
      body:
        "Clases de surf, catamaranes al atardecer, esnórquel y buceo, canopy, el " +
        "Estero de Tamarindo, las aguas termales y cataratas alrededor del " +
        "Rincón de la Vieja: nuestro concierge puede coordinarlo todo.",
      cta: "Ver lo que coordina el concierge",
    },
  },

  villasPage: {
    headline: "Nuestras villas",
    blurb:
      "Una villa completamente privada en el corazón de Tamarindo: su propia " +
      "piscina con muros y BBQ, tres habitaciones y tres baños completos, y un " +
      "baño exterior junto al agua. Playa Tamarindo está a ocho minutos a pie.",
    facts: "{guests} huéspedes · 3 habitaciones · 3 baños · Piscina privada",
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
    eyebrow: "Bueno saber",
    headline: "Preguntas frecuentes",
    lead:
      "Todo lo que los huéspedes suelen preguntar antes de su estadía: dónde " +
      "estamos, cómo funcionan las villas y qué esperar al llegar.",
    closing: "¿Tiene otra pregunta? Escríbanos a {email}; le respondemos personalmente.",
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
        q: "¿De qué tamaño es la villa?",
        a:
          "Cada villa ofrece aproximadamente 240 m² de espacio privado en total, " +
          "incluyendo la villa y el área de la piscina privada. El área techada " +
          "mide aproximadamente 160 m².",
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
        q: "¿Hay parqueo disponible?",
        a:
          "Cada villa tiene un espacio de parqueo asignado. Si trae un vehículo " +
          "adicional, hay parqueo en la calle junto a la entrada del complejo.",
      },
      {
        q: "¿Las villas son accesibles en silla de ruedas?",
        a:
          "Sí, nuestras villas son accesibles en silla de ruedas, con acceso sin " +
          "escalones y puertas y pasillos amplios para moverse con facilidad por " +
          "toda la propiedad.",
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
        q: "¿El agua es potable?",
        a:
          "Cada villa tiene una refrigeradora con agua filtrada y hielo. Le " +
          "recomendamos usarla para beber durante su estadía.",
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
        q: "¿Nirvana tiene secadoras de pelo para los huéspedes?",
        a: "Sí, cada villa cuenta con 2 secadoras de pelo.",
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
        heading: "Quiénes somos",
        body:
          "Nirvana Villas Tamarindo (“Nirvana”, “nosotros”) opera este sitio web " +
          "para presentar nuestras villas y recibir solicitudes de reservación. " +
          "Esta política explica qué información recopilamos y cómo la " +
          "manejamos. TODO(client): agregar el nombre legal de la empresa y el " +
          "domicilio registrado.",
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
          "sitio funcione. El mapa interactivo de ubicación lo ofrece Google " +
          "Maps y solo se carga cuando usted decide cargarlo; al hacerlo, Google " +
          "puede guardar sus propias cookies, por eso dejamos esa decisión en " +
          "sus manos. TODO(client): actualizar esta sección si más adelante se " +
          "agregan herramientas de analítica o marketing.",
      },
      {
        heading: "Conservación de datos",
        body:
          "Conservamos los datos de las solicitudes el tiempo necesario para " +
          "responderle y llevar un registro de las reservaciones, y luego los " +
          "eliminamos o anonimizamos. TODO(client): confirmar un plazo de " +
          "conservación específico.",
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
