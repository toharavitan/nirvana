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
import { reviews, site, type content } from "./site";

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
    eyebrow: "Introducción",
    headline: "Su oasis tropical privado en el corazón de Tamarindo.",
    body: [
      "Nirvana Villas es una colección familiar de villas de lujo, diseñada con " +
        "cuidado para reunir arquitectura moderna, belleza natural, privacidad " +
        "y comodidad.",
      "Rodeada de exuberantes jardines tropicales y a pocos pasos de la playa, " +
        "cada villa ofrece su propia piscina privada y un espacio tranquilo para " +
        "relajarse, desconectarse y disfrutar la verdadera esencia Pura Vida. " +
        "Bienvenido a Nirvana: su hogar en el paraíso.",
    ],
    stats: [
      { label: "villas privadas" },
      { label: "huéspedes por villa" },
      { label: "a pie de la playa" },
      { label: "calificación · 206 estadías" },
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
      { value: "7 min a pie" },
      { label: "Tiendas y restaurantes", value: "1 min a pie" },
      { value: "15 min a pie" },
      { label: "Aeropuerto de Liberia (LIR)", value: "1 h 15 en carro" },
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
      headline: "Más que un servicio, un toque personal para su estadía.",
      body: [
        "Nuestro Nirvana Concierge está aquí para ayudarle a vivir lo mejor de " +
          "Tamarindo y Costa Rica, encargándose de los detalles para que usted " +
          "solo disfrute cada momento.",
        "Desde catamaranes al atardecer, surf y tours de aventura hasta chefs " +
          "privados, masajes en la villa, playas escondidas, experiencias en la " +
          "naturaleza y traslados al aeropuerto, le ayudamos a crear una " +
          "estadía completamente a su medida.",
      ],
      tagline: "Su estadía. Su experiencia. Su Pura Vida.",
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
    eyebrow: "Reseñas",
    headline: "Lo que dicen los huéspedes.",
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
    },
    essence: { figure: "Fig. 01" },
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
        "Tamarindo, Guanacaste: la playa, las estaciones, cómo llegar desde los " +
        "aeropuertos de Liberia y San José, y qué hacer en los alrededores.",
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
    eyebrow: "Tamarindo",
    headline: "Un pueblo de playa con su propio ritmo.",
    lead:
      "Tamarindo está en la costa pacífica de Guanacaste, en el noroeste de " +
      "Costa Rica: un pueblo de playa vibrante donde se unen la naturaleza " +
      "tropical, el agua cálida, los atardeceres sobre el mar, la cultura local " +
      "y una comunidad internacional. Aquí la vida va a otro ritmo: relajado, " +
      "cálido y sin prisa.",
    seasons: {
      eyebrow: "Cuándo venir",
      headline: "Cálido todo el año.",
      items: [
        {
          name: "Estación seca",
          months: "Más o menos de diciembre a abril",
          body: "Cielos despejados y el mayor sol del año.",
        },
        {
          name: "Estación verde",
          months: "De mayo a noviembre",
          body: "Paisajes exuberantes, menos gente y lluvias cortas por la tarde.",
        },
      ],
      note: "Hay buenas olas en todas las épocas.",
    },
    gettingHere: {
      eyebrow: "Cómo llegar",
      headline: "Más cerca de lo que cree.",
      airports: [
        { name: "Liberia — Daniel Oduber Quirós (LIR)", value: "Unos 75 minutos por carretera" },
        { name: "San José — Juan Santamaría (SJO)", value: "Unas 4–5 horas por carretera" },
      ],
      transfer:
        "Nuestro concierge puede coordinar un traslado privado desde el " +
        "aeropuerto, para que un chofer lo espere a su llegada.",
      fromVillas: "Desde las villas",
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
    eyebrow: "Las villas",
    headline: "Nuestras villas.",
    lead:
      "Una colección familiar en el corazón de Tamarindo: cada villa es " +
      "completamente privada, con su propia piscina, tres habitaciones y a una " +
      "corta caminata de la playa.",
    rowEyebrow: "Nirvana Villas",
    blurb:
      "Una villa completamente privada en el corazón de Tamarindo: su propia " +
      "piscina con muros y BBQ, tres habitaciones y tres baños completos, y un " +
      "baño exterior junto al agua. Playa Tamarindo está a siete minutos a pie.",
    facts: "Para {guests} huéspedes · 3 habitaciones · 3 baños · Piscina privada",
    viewAmenities: "Ver comodidades",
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
    closing:
      "¿Tiene otra pregunta? Escríbanos a {email}; le respondemos personalmente.",
    items: [
      {
        q: "¿Dónde está ubicado Nirvana Villas Tamarindo?",
        a:
          `Nirvana Villas está en el corazón de ${site.location.town}, ` +
          `${site.location.province}, ${site.location.country}, en ` +
          `${site.location.address}. La propiedad está a unas cuadras tranquilas ` +
          "de Playa Tamarindo, a poca distancia a pie de la playa, los " +
          "restaurantes y el centro del pueblo.",
      },
      {
        q: "¿Cuántas villas hay y para cuántos huéspedes es cada una?",
        a:
          "Hay seis villas privadas. Cinco de ellas, de la Villa 01 a la Villa " +
          "05, tienen capacidad para 6 huéspedes cada una, con tres habitaciones " +
          "y tres baños. La más grande, Almendro, es para hasta 8 huéspedes. La " +
          "colección completa se puede reservar en conjunto para grupos grandes " +
          "y eventos.",
      },
      {
        q: "¿Cada villa tiene su propia piscina privada?",
        a:
          "Sí. Cada villa tiene su propia piscina privada, rodeada de jardines " +
          "tropicales, así que su espacio exterior nunca se comparte con otros " +
          "huéspedes.",
      },
      {
        q: "¿Cuáles son los horarios de entrada y salida?",
        a:
          "La entrada es a partir de las 3:00 p. m. y la salida a más tardar a " +
          "las 10:00 a. m. Si necesita una entrada temprana o una salida tardía, " +
          "consulte a nuestro concierge con anticipación y haremos lo posible " +
          "por acomodarlo según las demás estadías.",
      },
      {
        q: "¿Cómo reservo una estadía en Nirvana Villas?",
        a:
          "Puede reservar directamente en nuestro anuncio de Airbnb, escribirnos a " +
          `${site.contact.email} o enviarnos un WhatsApp al ` +
          `${site.contact.phone}. Con gusto le ayudamos a elegir la villa ` +
          "adecuada para su grupo.",
      },
      {
        q: "¿Qué tan lejos está la playa?",
        a:
          "Playa Tamarindo está a una corta caminata, a solo unas cuadras del " +
          "portón de la propiedad. Es una de las playas de surf y para nadar más " +
          "conocidas de Guanacaste, con atardeceres sobre el Pacífico casi todas " +
          "las tardes.",
      },
      {
        q: "¿Cómo llego a Nirvana Villas desde el aeropuerto?",
        a:
          "El aeropuerto internacional más cercano es el Aeropuerto " +
          "Internacional Daniel Oduber Quirós (LIR) en Liberia, a unos 75 " +
          "minutos en carro. El Aeropuerto Internacional Juan Santamaría (SJO), " +
          "cerca de San José, está a unas cuatro o cinco horas por carretera. " +
          "Nuestro concierge puede coordinar un traslado privado para que un " +
          "chofer lo espere a su llegada.",
      },
      {
        q: "¿La propiedad es adecuada para familias con niños?",
        a:
          "Totalmente. Nirvana es una colección familiar pensada para familias, " +
          "con villas amplias, piscinas privadas y un sendero cerrado y sin " +
          "carros dentro de la propiedad. Los niños deben estar siempre " +
          "supervisados por un adulto dentro y alrededor de las piscinas.",
      },
      {
        q: "¿Qué comodidades incluye cada villa?",
        a:
          "Cada villa incluye piscina privada, aire acondicionado, wifi de alta " +
          "velocidad gratuito, cocina totalmente equipada, lavadora y secadora, " +
          "y un espacio de parqueo asignado dentro de la propiedad. La limpieza " +
          "diaria, el servicio de concierge y el acceso a la playa forman parte " +
          "de cada estadía.",
      },
      {
        q: "¿Se incluye limpieza diaria?",
        a:
          "Sí. Ofrecemos limpieza diaria entre las 9:00 a. m. y las 12:00 p. m. " +
          "El equipo refresca las habitaciones y los baños, ordena las áreas " +
          "comunes y la cocina, lava los platos que queden en el fregadero, saca " +
          "la basura y hace una limpieza ligera de la villa cada día. Se puede " +
          "coordinar limpieza adicional durante su estadía cuando sea posible, " +
          "y podrían aplicar cargos extra según la solicitud.",
      },
      {
        q: "¿Hay una tarifa de limpieza?",
        a:
          "Sí. Se agrega una tarifa única de limpieza de $95 a cada reservación. " +
          "Cubre la limpieza diaria que mantiene su villa fresca, limpia y " +
          "cómoda durante toda su estadía.",
      },
      {
        q: "¿Hay parqueo disponible?",
        a:
          "Sí. Cada villa cuenta con un espacio de parqueo asignado dentro de la " +
          "propiedad cerrada.",
      },
      {
        q: "¿El wifi es suficientemente rápido para trabajar a distancia?",
        a:
          "Sí. Todas las villas tienen wifi de alta velocidad gratuito, apto para " +
          "teletrabajo y videollamadas, lo que hace de Nirvana una base cómoda " +
          "para una estadía de trabajo más larga en Tamarindo.",
      },
      {
        q: "¿El concierge puede coordinar actividades y tours?",
        a:
          "Sí. Nuestro concierge puede coordinar toda la gama de experiencias en " +
          "Guanacaste: clases de surf, días en catamarán y yate, esnórquel y " +
          "buceo, cabalgatas, tours en cuadraciclo, canopy, observación de vida " +
          "silvestre y perezosos, aguas termales, cataratas y más, y puede " +
          "reservarlas antes o durante su estadía. La guía de experiencias del " +
          "sitio tiene la lista completa.",
      },
      {
        q: "¿Qué idiomas habla su equipo?",
        a: "Nuestro equipo habla inglés y español.",
      },
      {
        q: "¿Se permiten mascotas?",
        a:
          "No. No se permiten mascotas en ninguna parte de la propiedad. Las " +
          "mascotas no autorizadas pueden generar un cargo de $500.",
      },
      {
        q: "¿Se permite fumar?",
        a:
          "No. Está estrictamente prohibido fumar y usar velas o incienso dentro " +
          "de las villas. Fumar en el interior genera un cargo de $500 y la " +
          "terminación inmediata de la estadía.",
      },
      {
        q: "¿Se permiten fiestas o eventos?",
        a:
          "No. Las fiestas, los eventos y las reuniones grandes están " +
          "estrictamente prohibidos, y solo se permite el ingreso de los " +
          "huéspedes registrados en la reservación. Las horas de silencio son de " +
          "10:00 p. m. a 7:00 a. m., por respeto a los demás huéspedes y vecinos.",
      },
      {
        q: "¿Cuál es la mejor época del año para visitar Tamarindo?",
        a:
          "Tamarindo es cálido y tropical todo el año. La estación seca va más o " +
          "menos de diciembre a abril, con más sol, mientras que la estación " +
          "verde, de mayo a noviembre, trae paisajes exuberantes, menos gente y " +
          "lluvias cortas por la tarde. Hay buenas olas en todas las épocas.",
      },
      {
        q: "¿Qué tan bien calificado está Nirvana Villas?",
        a:
          `Los huéspedes califican a Nirvana Villas con ${reviews.rating} de 5 ` +
          `en ${reviews.count} estadías, y destacan siempre la privacidad, las ` +
          "piscinas, la limpieza y la ubicación cerca de la playa.",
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
        heading: "Fumar, velas e incienso",
        body:
          "Está estrictamente prohibido fumar y usar velas o incienso dentro de " +
          "la villa. Fumar dentro de la villa genera un cargo de $500 y la " +
          "terminación inmediata de la estadía.",
      },
      {
        heading: "Mascotas",
        body:
          "No se permiten mascotas en la propiedad. Las mascotas no autorizadas " +
          "pueden generar un cargo de $500.",
      },
      {
        heading: "Horas de silencio",
        body:
          "Las horas de silencio son de 10:00 p. m. a 7:00 a. m. Por favor sea " +
          "considerado con los demás huéspedes y nuestros vecinos manteniendo el " +
          "ruido y la música a un volumen respetuoso.",
      },
      {
        heading: "Fiestas y eventos",
        body:
          "Las fiestas, los eventos y las reuniones grandes están estrictamente " +
          "prohibidos. Incumplir esta política resultará en la terminación " +
          "inmediata de la estadía.",
      },
      {
        heading: "Solo huéspedes registrados",
        body:
          "Solo se permite el ingreso a la propiedad de los huéspedes registrados " +
          "en la reservación. No se permiten visitas externas ni huéspedes no " +
          "registrados. Esta política existe por la seguridad, la privacidad y la " +
          "comodidad de todos los que se hospedan en Nirvana Villas.",
      },
      {
        heading: "Toallas y ropa de cama",
        body:
          "Las toallas de baño y la ropa de cama deben permanecer dentro de la " +
          "villa. Se proporcionan toallas de piscina y playa para usar durante su " +
          "estadía. Se aplicará un cargo de reposición de $25 por cada toalla " +
          "perdida o dañada.",
      },
      {
        heading: "Daños",
        body:
          "Cualquier daño en la villa debe reportarse de inmediato al equipo de " +
          "Nirvana Villas.",
      },
      {
        heading: "Actividades ilegales",
        body:
          "Cualquier actividad ilegal está estrictamente prohibida en la " +
          "propiedad y resultará en la terminación inmediata de la estadía.",
      },
      {
        heading: "Aire acondicionado",
        body:
          "Por favor apague el aire acondicionado al salir de la villa y mantenga " +
          "puertas y ventanas cerradas mientras esté encendido.",
      },
      {
        heading: "Seguridad en la piscina",
        body:
          "El uso de la piscina es bajo su propio riesgo. No se permite vidrio " +
          "dentro ni alrededor del área de la piscina. Los niños deben estar " +
          "supervisados por un adulto en todo momento mientras usen la piscina o " +
          "estén cerca de ella.",
      },
      {
        heading: "Sistema séptico",
        body:
          "Nuestras villas usan un sistema séptico. Por favor no tire papel " +
          "higiénico, toallitas, productos de higiene femenina ni ningún otro " +
          "producto sanitario en los inodoros. Deséchelos en los basureros que " +
          "encontrará en cada baño.",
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
