import type { ProjectI18n } from './projects.en';

export const projectsES: Record<string, ProjectI18n> = {
  'golden-aracatuba': {
    pitch: `Rediseño del sitio de un loteo cerrado en Araçatuba, con el hexágono de la marca como hilo conductor.`,
    cat: `Website`,
    lead: `Rediseño del sitio de Golden Araçatuba, un loteo cerrado en el interior del estado de São Paulo, Brasil. Se mantuvo el contenido del sitio actual y el trabajo se centró en lo visual, los íconos y el movimiento.`,
    paras: [
      `La home sigue el orden del sitio: portada, video, presentación, área de recreo, ubicación, cercanías, mapa, proyecto, fotos de la obra, seguridad y llamada final. El hexágono de la marca se vuelve el elemento gráfico que une la página, en el marco de la portada, en el botón del video y en los adornos del fondo, con una paleta de naranja, marrón y crema, Bricolage Grotesque en los títulos y Hanken Grotesk en el texto.`,
      `El prototipo incluye el menú con desplazamiento a cada sección, el formulario "Quero ser Golden" (quiero ser Golden) en un modal, los enlaces a Waze, Google Maps, redes sociales y WhatsApp y el motion, con el auto que recorre el trayecto de las cercanías. El archivo tiene variables, estilos y componentes, además de pantallas para desktop, tablet y mobile.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`, `Motion`],
    caps: [`Home · Desktop`, `Formulario de contacto en modal`, `Tablet · Portada, área de recreo y proyecto`],
  },
  'pingo': {
    pitch: `Marca y sitio de una heladería ficticia, con un mostrador donde armas tu propio helado.`,
    cat: `Website`,
    lead: `Proyecto conceptual de marca y sitio para Pingo, una heladería de gelato que no existe: nombre, mascota, identidad y un sitio en el que puedes armar tu propio helado. La dirección, los precios y los testimonios son de ejemplo.`,
    paras: [
      `El destacado es el "Monte o seu" (arma el tuyo): eliges cono o vaso, apilas las bolas con el cursor o el toque, viertes la salsa, espolvoreas el topping, sigues el valor del pedido y descargas la foto de tu pingo. El mostrador parece un juego de heladería: la mascota atiende, los sabores están en cubetas y el pedido sale en una comanda. En el pie de página, la tarjeta "Pingando hoje" cambia de sabor, color y precio según el día de la semana. En tablet y celular, el menú se abre a pantalla completa, las tarjetas se reorganizan y las secuencias se vuelven carruseles.`,
      `Las pantallas de apoyo también cuentan que es un proyecto de estudio: el formulario muestra una carga y un agradecimiento, los botones de WhatsApp abren un aviso de proyecto ficticio y las direcciones que no existen caen en una página 404 con la mascota derretida.`,
      `La marca nace del momento en que el gelato empieza a escurrir, con el eslogan "come antes que pingue" (come antes de que gotee) y una mascota en forma de gota. Las imágenes fueron generadas con IA y curadas por mí.`,
    ],
    role: [`Branding`, `UI Design`, `Front-end`, `Motion`],
    caps: [`Arma el tuyo · Bolas, salsa y pedido listo`, `Home · Desktop`, `Pie de página · El sabor destacado cambia según el día de la semana`, `Envío del formulario, agradecimiento, aviso de proyecto ficticio y página 404`, `Tablet · Portada, etapas y sabores en dos columnas`, `Móvil · Portada, menú, tarjetas, carrusel, mostrador, agradecimiento, aviso y 404`],
  },
  'arcane-t1': {
    pitch: `Sitio conceptual de la serie Arcane, con siete personajes y siete temas.`,
    cat: `Website`,
    lead: `Estudio personal de un sitio conceptual para la serie Arcane: no existe un sitio oficial de la serie, así que diseñé cómo sería entrar a Piltover y Zaun desde el navegador, con siete personajes y siete temas que cambian el color, el texto y el clima de la página. Concepto independiente, sin vínculo con Riot Games, Fortiche ni Netflix.`,
    paras: [
      `La home sigue el viaje de la serie: hero con cambio de personaje (Jinx, Vi, Caitlyn, Jayce, Viktor, Silco y Ekko), mundos en tarjetas que se elevan al pasar el mouse, la historia en tres actos, el elenco con selector de temas, la escena en bucle de Silco, el tocadiscos, los nueve episodios y un footer de grafiti. Cada elección de personaje cambia paleta, texto y atmósfera a la vez.`,
      `Las interacciones cobran protagonismo: el monito de Jinx que camina, toca los platillos y explota, el tocadiscos donde baja la aguja, el disco gira y el lado B abre Noxus con brasas y niebla, y el grafiti del nombre ARCANE que pinta, brilla y gotea. El design system reúne variables de color, tipografía y espaciado, y el proyecto fue pensado para Desktop, Tablet y Mobile. Sigue siendo un proyecto de diseño: el sitio no fue programado.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`, `Motion`],
    caps: [`Presentación · Mockups`, `Home · Desktop`],
  },
  'genshin-impact': {
    cat: `Website`,
    lead: `Estudio personal de rediseño del sitio oficial de Genshin Impact: una experiencia más clara en la jerarquía, más coherente en la arquitectura de la información y más agradable de usar en cualquier pantalla. Concepto independiente, sin afiliación oficial.`,
    paras: [
      `El trabajo partió de una mirada crítica al sitio actual: secciones con el mismo peso visual, contenidos relacionados dispersos y poca inmersión para un mundo de fantasía. Cada punto se convirtió en una decisión de diseño: escala tipográfica editorial, numerales de sección, hero cinematográfico con cambio de personaje, sitemap en cuatro áreas y menú con dropdown en Información.`,
      `El resultado es una interfaz calma, mágica y editorial, con la paleta "twilight" (azul tinta, dorado perla y pasteles elementales), design system con variables, estilos y componentes, y motion en los detalles, como la estrellita plateada que parpadea. Fue pensada para desktop, tablet y mobile, con áreas táctiles de 44 px y menú a pantalla completa.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`, `Product Design`],
    caps: [`Home · Desktop`],
  },
  'coraline-movie': {
    pitch: `One pager interactivo de la película Coraline, con diseño, motion y front-end hechos por mí.`,
    cat: `Landing page`,
    lead: `Estudio personal de una landing page para la película Coraline, en formato one pager: una página única que lleva a quien visita desde la puerta pequeña hasta la elección final, pasando por los tres mundos de color de la historia. Concepto independiente, sin vínculo oficial con la película ni con el estudio.`,
    paras: [
      `La página sigue la narrativa en capítulos: Palacio Rosa, pasaje, Otro Mundo, Beldam, reparto, tráiler, backstage y veredicto. El hero es interactivo, con la puerta que se abre en túnel, y el texto aparece en inglés, portugués y español. La paleta cambia según el mundo (Mundo Real, Otro Mundo y Beldam), con Almendra en los títulos, Lora en el texto y Special Elite en los detalles.`,
      `El design system reúne variables de color, espaciado, radio e idioma, además de una biblioteca de componentes. El motion cobra protagonismo con la Coraline en stop motion caminando, fantasmas flotantes, la mano que toma la llave y luciérnagas, y la página tiene versiones para Desktop, Tablet y Mobile. El front-end también es mío: además del diseño, desarrollé la página, que está en línea.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Front-end`, `Motion`],
    caps: [`Presentación · Portada, visión general y colores`, `Home · Desktop`, `Responsivo · Desktop, Tablet y Mobile`],
  },
  'renascimento': {
    pitch: `Galería de arte virtual sobre el Renacimiento, diseñada y desarrollada por mí.`,
    cat: `Website`,
    lead: `Estudio personal de una galería de arte virtual sobre el Renacimiento: un sitio en el que quien visita entra al navegador como quien entra a un museo, pasando por contexto histórico, técnicas, maestros y obras. Concepto independiente.`,
    paras: [
      `La home sigue el recorrido de una visita: hero con la Mona Lisa en marco en arco, contexto histórico, fases del período, características, técnicas, el Hombre de Vitruvio, maestros, la galería con siete obras en marcos dorados, el laboratorio de la mirada, la línea de tiempo de las obras y la síntesis. Al hacer clic en un cuadro, se abre la sala de la obra con su ficha, y hay versiones para desktop y mobile.`,
      `La identidad es oscura, con oro y vino, en Playfair Display, Cormorant Garamond y Montserrat. El motion cobra protagonismo en el loading, en el cursor "Ver obra", en el Vitruviano que se arma con el scroll y en la cronología. El front-end también es mío: además del diseño, desarrollé el sitio, que está en línea.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Front-end`, `Motion`],
    caps: [`Presentación · Concepto, marca, color y marcos`, `Home · Desktop`, `Loading, sala de la obra y mobile`],
  },
  'nyxie-dead-air': {
    cat: `Landing page`,
    lead: `Estudio personal de una landing page conceptual para un juego ficticio de ritmo y acción (RPG roguelike) con estética gótico-kawaii, "Nyxie: Dead Air", pensada para presentar el mundo, el personaje y la jugabilidad en una sola página.`,
    paras: [
      `La página reúne Hero con arco de video, Featured Video con tráiler en modal, Historia, Personaje con ficha, stats, kit y turntable, Skins con selector de 10 colores, Poses, Gameplay con HUD, Mundos, Hub, Ediciones, FAQ en accordion, CTA final y pie de página. Fue diseñada para desktop (1600 px), tablet y mobile, con menú abierto en los breakpoints menores.`,
      `Las interacciones y el motion cobran protagonismo: hover en botones y cards, selector de skins, cambio de personaje, corazones flotando y divisores animados. El design system trae variables de color y componentes en Atomic Design. La personaje y los videos fueron generados con IA y curados por mí; el layout, las interacciones y el motion son de mi autoría.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Motion`, `Design System`],
    caps: [`Landing Page · Desktop`],
  },
  'filmow-redesign': {
    cat: `Website`,
    lead: `Estudio personal de rediseño del sitio completo de Filmow, la red social de películas y series: una interfaz oscura, con el azul de la marca como acento, que organiza lo más importante en zonas claras de lectura. Concepto independiente, sin vínculo oficial con la plataforma.`,
    paras: [
      `La home fue reorganizada en zonas numeradas (En alza, Para ti, Cine, Noticias y listas, Comunidad y Explorar), con cards de póster con estados de hover y visto, pestañas, carruseles y tráiler. El rediseño va más allá de la home y cubre el sitio completo: páginas de listado (películas, series, TV, listas, artistas, noticias y grupos), con filtros y orden, además de las pantallas de login y registro.`,
      `El design system reúne variables (primitivos, colores dark/light, espaciado y radio), estilos de texto en Sora e Inter y la biblioteca de componentes, con el azul #1BA3E6 como color de acento sobre superficies oscuras.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`, `Product Design`],
    caps: [`Home · Desktop`, `Listado · Películas`, `Design System`],
  },
  'musgo': {
    cat: `Website`,
    lead: `Estudio personal de identidad visual y mini sitio para un personaje original, Musgo: un monstruito peludo verde oscuro, de ojo central grande y cuernos rosados, que gana juego, tienda y un sistema de marca hecho para dar ganas de abrazar.`,
    paras: [
      `La presentación reúne briefing, concepto, personaje, garabatos de construcción, logotipo, paleta y tipografía (Bagel Fat One, Fredoka y Nunito), además de aplicaciones en productos como peluche, funko, taza, cuaderno y kit escolar. El mini sitio conecta todo: Home, Tienda y Producto, con estilo sticker (borde grueso y sombra pop), animaciones como el giro 360 y el abrazo, y versiones para desktop, tablet y mobile.`,
      `El design system tiene variables de color, tipografía y layout, y una biblioteca de componentes. Las imágenes y los videos del personaje fueron generados con IA y curados por mí; la identidad, la interfaz, las interacciones y el motion son de mi autoría.`,
    ],
    role: [`Branding`, `UI Design`, `Webdesigner`, `Motion`],
    caps: [`Presentación · Marca y personaje`, `Presentación · Color, tipografía y aplicaciones`, `Mini sitio · Home`],
  },
  'monogatari': {
    cat: `Website`,
    lead: `Estudio personal de UI y branding de Monogatari, una revista editorial digital ficticia sobre mitos, leyendas y apariciones de Japón, con identidad visual, interfaz y movimiento pensados como una portada de revista.`,
    paras: [
      `La marca tiene el hanko rojo, un sello imperfecto, como símbolo, el wordmark en Cormorant Garamond y una paleta de rojo, tinta, dorado y papel. La tipografía suma Shippori Mincho para los kanji y Zen Kaku Gothic New para texto e interfaz.`,
      `La home reúne hero con foto que parpadea, manifiesto, ruta de estaciones, destacado, historias, kaidan a la luz de una vela y bestiario, con biblioteca de componentes, fundamentos y pantallas en las versiones Desktop, Tablet y Mobile.`,
    ],
    role: [`UI Design`, `Branding`, `Design System`],
    caps: [`Marca · identidad visual`, `Interfaz · componentes y mockups`, `Home · Desktop`],
  },
  'bad-name': {
    cat: `Website`,
    lead: `Proyecto de sitio para la banda cover Bad Name, de rock y pop: un sitio institucional oscuro, con el morado como acento, que muestra los shows, las noches temáticas, los músicos y la tienda, y lleva a quien visita directo a la contratación.`,
    paras: [
      `La home comienza con un retrato de la banda y un titular que se escribe solo, y sigue con línea de tiempo, formatos de show, noches temáticas, agenda, vocalista, cards de los músicos, tienda, feed de Instagram y un formulario de contratación con mascota. La tienda tiene página propia, con la camiseta en galería y los botones (pins), y el pie de página trae un ticker en movimiento.`,
      `El design system reúne variables de color y espaciado, estilos de texto y componentes como Button, Nav Link, Tag y Musician Card. Las interacciones incluyen hovers, carruseles, ticker y la mascota, y el loader imita una TV de tubo (CRT): un muñeco baila en la barra de carga y la pantalla se apaga antes de abrir el sitio.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Motion`, `Design System`],
    caps: [`Home · Desktop`, `Tienda`, `Loader · Dance`],
  },
  'alfama-web': {
    cat: `Website`,
    lead: `Sitio institucional de Alfama Web, la agencia de soluciones digitales, rediseñado en Figma como sistema completo de páginas y componentes.`,
    paras: [
      `El proyecto cubre Home, Nosotros, Soluciones (con páginas para Inteligencia Artificial, Sistemas a Medida, Websites, Simulador Inmobiliario, Landing Pages, Web App, Intranets e Integración CRM), Proyectos, Blog con búsqueda, artículo, Contacto, Política de Privacidad y páginas de estado (404, gracias y error de formulario), en las versiones Desktop, Tablet y Mobile.`,
      `Incluye biblioteca de componentes, variables de color, espaciado y radio, estilos de texto (Geist, Inter y Geist Mono), especificación de motion y documento de handoff para desarrollo.`,
    ],
    role: [`UI Design`, `Design System`, `Prototipado`],
    caps: [`Home`, `Nosotros`, `Soluciones`, `Proyectos`, `Contacto`],
  },
  'gerador-de-criativos': {
    pitch: `El corredor elige el emprendimiento y descarga las artes oficiales, ya con nombre, celular y registro.`,
    cat: `Producto`,
    lead: `Herramienta en la que el corredor elige el emprendimiento y las categorías y descarga las artes oficiales en Instagram Feed y Stories, ya con nombre, celular y CRECI.`,
    paras: [
      `El corredor genera piezas de un emprendimiento (estado, ciudad, emprendimiento y hasta 3 categorías, con vista previa en tiempo real) y también la imagen de una acción comercial, aplicada sobre el marco del producto.`,
      `El admin registra emprendimientos y campañas, categorías y marcos, y gestiona permisos de usuarios. El producto tiene pantallas para Desktop, Tablet y Mobile y documentación del flujo.`,
    ],
    role: [`UI Design`, `Product Design`, `Design System`, `Prototipado`],
    caps: [`Generar piezas del emprendimiento`, `Piezas listas`, `Admin · Plantillas`],
  },
  'terrah': {
    cat: `Website`,
    lead: `Landing page institucional de Terrah Urbanismo, empresa de urbanismo y desarrollo inmobiliario del Grupo Partemp.`,
    paras: [
      `El sitio reúne Home, La Terrah, Partemp Group, Emprendimientos, página de detalle de emprendimiento, Insights (listado y artículo), Contacto y Política de Privacidad, en versiones Desktop, Tablet y Mobile.`,
      `En la Home, se destacan categorías de emprendimientos, portafolio con filtros por estado y mapa de ubicaciones. El archivo incluye fundamentos de color y tipografía, variables y biblioteca de componentes.`,
    ],
    role: [`UI Design`, `Design System`, `Prototipado`],
    caps: [`Home`, `Emprendimientos`, `Detalle del emprendimiento`],
  },
  'gerador-de-landing-pages': {
    pitch: `Genera landing pages de lanzamientos desde el CV CRM y devuelve los leads al CRM.`,
    cat: `Producto`,
    lead: `Herramienta que genera landing pages de lanzamientos inmobiliarios a partir de los emprendimientos del CV CRM y devuelve los leads al CRM.`,
    paras: [
      `Después del acceso (entrar, recuperar contraseña e invitación), del registro de la empresa, de la conexión con el CV CRM y del vínculo de los emprendimientos, el inicio lista cada uno con el estado de la página. El flujo de creación tiene 7 pasos: datos, formulario, SEO y campaña, estructura, visual, revisión y publicación. Hay 6 estilos visuales: Contemporáneo, Minimalista, Alto estándar, Natural, Urbano y Premium.`,
      `Una vez publicada, la página gana un panel con visitantes, leads, conversión, envíos al CV CRM (con log solo de lo que falló, ya que los leads quedan en el CRM), score de la página y sugerencias. El archivo incluye además el kit de componentes de las páginas generadas, versiones Desktop, Tablet y Mobile y la documentación del flujo.`,
    ],
    role: [`UI Design`, `Product Design`, `Design System`, `Prototipado`],
    caps: [`Acceso y registro · Entrar, conectar el CV CRM y vincular emprendimientos`, `Inicio y creación · Lista de emprendimientos, SEO y campaña, visual e identidad`, `Revisión, publicación e integración · Revisar, página publicada e integración con el CV CRM`],
    mobileCap: `Mobile · inicio, revisión y página publicada`,
  },
  'primasa-camel': {
    cat: `Website`,
    lead: `Sitio institucional de Primasa Camel, constructora de Aracaju, con vitrina de emprendimientos y contenido de la marca.`,
    paras: [
      `El sitio cubre Home, Emprendimientos, página de detalle (Joya Residence), Nosotros, Contacto con opciones de asunto, Blog, Videos, Acompaña tu obra, Prelanzamiento, Política de Privacidad y página 404, con menú y búsqueda en overlay, en Desktop, Tablet y Mobile.`,
      `El archivo reúne componentes en Atomic Design, tokens de color, documentación de las rutas del sitio actual y reglas de interacción, movimiento y responsividad.`,
    ],
    role: [`UI Design`, `Design System`, `Prototipado`],
    caps: [`Home`, `Emprendimientos`, `Detalle del emprendimiento · Joya Residence`],
  },
  'gsp': {
    pitch: `Sitio y simulador de GSP, publicado.`,
    cat: `Website`,
    tags: [`UI Design`, `Simulador`],
  },
  'stanza': {
    pitch: `Sitio de Stanza, publicado.`,
    cat: `Website`,
  },
  'parque-arvoredo': {
    cat: `Landing page`,
    lead: `Landing page de lanzamiento del Parque Arvoredo, un barrio parque planificado en Boituva/SP, enfocado en calidad de vida, bienestar y conexión con la naturaleza.`,
    paras: [
      `La Home presenta el concepto de barrio parque, urbanismo y naturaleza, ocio integrado a la rutina, ubicación, la desarrolladora GSP Loteamentos y un formulario de contacto. Hay además una página dedicada al formulario de lanzamiento.`,
      `El proyecto fue diseñado para desktop, tablet y mobile, con Design System documentado (foundations y componentes).`,
    ],
    role: [`UI Design`, `Design System`, `Webdesigner`],
    caps: [`Home`, `Formulario de lanzamiento`],
  },
  'entre-rios': {
    cat: `Website`,
    lead: `Rediseño del sitio de Água Mineral Entre Rios, preservando el copy original y la marca actual, con cuatro líneas de productos: Agua Mineral, Energizantes, Refrescos y Guaraná Mais.`,
    paras: [
      `El sitio reúne Home, La Entre Rios, Productos (con una página para cada línea), Sostenibilidad, Contacto y Política de Privacidad, además del menú en overlay en los breakpoints menores.`,
      `Fue diseñado para desktop, tablet y mobile, con Design System documentado en Montserrat: colores, tipografía, espaciado, radios, elevación y componentes. El prototipo conecta las pantallas mediante enlaces de navegación.`,
    ],
    role: [`UI Design`, `Design System`, `Prototipado`],
    caps: [`Home`, `Productos`, `Producto: Agua Mineral`],
  },
  'iel': {
    cat: `Website`,
    lead: `Portal institucional del IEL Sergipe, con design system, wireframes, pantallas en desktop, tablet y mobile, mapa del sitio y biblioteca de componentes.`,
    paras: [
      `El portal organiza el contenido en Institucional, Para tu Empresa, Para ti, estudiante, Para ti, profesional, Observatorio de la Industria, Noticias y Contacto. La Home reúne soluciones, últimas noticias, observatorio, tablero de vacantes y canal de dudas.`,
      `El design system documenta tokens (colores, tipografía, espaciado, radios, sombras), grid responsivo con 5 breakpoints, 166 íconos y 23 categorías de componentes con 346 variantes.`,
    ],
    role: [`UI Design`, `Wireframes`, `Design System`],
    caps: [`Home`, `Nuestras Soluciones`, `Sobre el IEL`],
  },
  'fies': {
    cat: `Website`,
    lead: `Portal institucional de la FIES, la Federación de las Industrias del Estado de Sergipe, con design system, pantallas en desktop, tablet y mobile y mapa de contenido.`,
    paras: [
      `La navegación se organiza en Institucional, Soluciones y Servicios, Asociativismo, Actuación, Noticias y Contacto. La Home presenta lo que ofrece la FIES, últimas noticias y el Observatorio de la Industria de Sergipe; la página de noticias trae búsqueda, filtro por categoría y destacado.`,
      `El archivo documenta fundamentos (tokens, tipografía, grid, íconos, dark mode), biblioteca de componentes en atoms, molecules y organisms y plantillas de página.`,
    ],
    role: [`UI Design`, `Design System`, `Mapa de contenido`],
    caps: [`Home`, `Listado de noticias`, `Sobre la FIES`],
  },
  'sesi': {
    cat: `Website`,
    lead: `Nuevo sitio del SESI Sergipe, con design system, mapa de contenido, wireframes y pantallas en desktop, tablet y mobile.`,
    paras: [
      `El sitio cubre Home, Institucional, Nuestras Unidades, Noticias, Política de Privacidad, SESI Educación, SESI Salud, actividades físicas y deportivas (Aracaju e Itabaiana) y la página para tu empresa, además de las páginas Sesinho y EJA.`,
      `El archivo está documentado para personas y para IA: design tokens, tipografía, grid, íconos y biblioteca de componentes en atoms, molecules y organisms, con las mismas pantallas y secciones en los tres breakpoints.`,
    ],
    role: [`UI Design`, `Wireframes`, `Design System`],
    caps: [`Home`, `SESI Educación`, `SESI Salud`],
  },
  'senai': {
    cat: `Website`,
    lead: `Sitio institucional del SENAI Sergipe, diseñado con 36 páginas en tres breakpoints: desktop, tablet y mobile.`,
    paras: [
      `El proyecto organiza la arquitectura de la información del sitio en institucional, cursos, servicios para empresas, plataformas digitales y programas, con páginas como Home, Itinerarios Nacionales y Proyecto de Interiorización.`,
      `El archivo reúne además design tokens, tipografía, grid, íconos y una biblioteca de componentes, junto con la documentación de las rutas del sitio.`,
    ],
    role: [`UI Design`, `Design System`, `Diseño responsivo`],
    caps: [`Home`, `Itinerarios Nacionales`, `Proyecto de Interiorización`],
  },
  'yvaz': {
    cat: `Website`,
    lead: `Sitio institucional de YVAZ INC, desarrolladora de alto estándar que da forma a propiedades singulares en ubicaciones únicas, entre campo y playa.`,
    paras: [
      `La Home presenta la marca, el video concepto, los proyectos singulares y las oficinas. La página Nalú Maraú detalla el emprendimiento de lotes frente al mar en la Península de Maraú, Bahía, con destacados, accesos y formulario de contacto.`,
      `El proyecto incluye menú a pantalla completa, versiones tablet y mobile, formulario y documentación de los tokens de diseño (color, tipografía, espaciado, radio, borde, opacidad y elevación).`,
    ],
    role: [`UI Design`, `Design System`, `Diseño responsivo`],
    caps: [`Home`, `Nalú Maraú`, `Menú`],
  },
  'avendre-pay': {
    cat: `Website`,
    lead: `Sitio de Avendre Pay, plataforma de automatización y control en el pago de comisiones inmobiliarias, con páginas para desarrolladoras y para corredoras.`,
    paras: [
      `La Home presenta la propuesta (comisionamiento inmobiliario con menos burocracia), los dolores que la plataforma elimina y cómo los resuelve, con integración nativa con CV CRM. Las páginas Para desarrolladoras y Para corredoras detallan los beneficios para cada público e incluyen formulario de contacto.`,
      `El proyecto cuenta además con versión mobile y una biblioteca de componentes (cards, botones y secciones).`,
    ],
    role: [`UI Design`, `Diseño responsivo`, `Componentes`],
    caps: [`Home`, `Para desarrolladoras`, `Para corredoras`],
  },
  'gerador-de-conteudo': {
    cat: `Producto`,
    tags: [`Product Design`, `IA`],
    lead: `Agente de Contenido de Alfama Web: herramienta para el cliente final que genera los textos del sitio, con lenguaje simple y un paso por pantalla.`,
    paras: [
      `El Generador vía Figma lee el frame del layout y escribe los textos en el tamaño exacto de cada espacio: el cliente pega el enlace, revisa las secciones, informa el objetivo de la página, revisa los textos y aprueba. El Generador vía URL audita el sitio actual y lo reescribe con foco en SEO y conversión.`,
      `El flujo incluye registro y onboarding, estados de error, configuraciones y datos de la empresa, con ayuda contextual, stepper de 5 pasos y revisión antes de usar. El archivo trae además mapa del producto, marca, componentes y tokens.`,
    ],
    role: [`Product Design`, `UI Design`, `Prototipado`, `Design System`],
    caps: [`Inicio`, `Enviar layout`, `Textos listos`],
  },
  'cv-banco-de-talentos': {
    cat: `Producto`,
    lead: `Portal de vacantes de CV: el Banco de Talentos conecta talentos con las oportunidades del mercado inmobiliario brasileño.`,
    paras: [
      `El listado de vacantes ofrece búsqueda por palabras clave, categoría, tipo de vacante y ubicación, con filtros. La página de la vacante trae el formulario de postulación (nombre, e-mail, teléfono/WhatsApp, currículum y tiempo de conocimiento del CV CRM) y termina en una pantalla de confirmación.`,
      `Las pantallas fueron diseñadas para desktop, tablet y mobile, y el archivo reúne una página de componentes.`,
    ],
    role: [`UI Design`, `Diseño responsivo`, `Componentes`],
    caps: [`Listado de vacantes`, `Detalle de la vacante`, `Postulación confirmada`],
  },
  'indica-cv': {
    cat: `Producto`,
    lead: `Landing page de Indica CV, programa oficial de referidos del CV CRM que paga R$ 500 por cada referido concluido de desarrolladoras, loteadoras y constructoras.`,
    paras: [
      `La página explica cómo funciona en tres pasos (recomendar una empresa, el equipo del CV CRM se pone en contacto y quien recomienda recibe la recompensa), trae formulario de referido, simulador de ganancias y la sección Por qué recomendar el CV CRM con los diferenciales de la plataforma.`,
      `También reúne números de los clientes, prueba social, elección de segmento (constructoras, loteadoras y desarrolladoras), comparativo entre Indica CV y Finder y preguntas frecuentes.`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`],
    caps: [`Home`],
  },
  'lp-comercial-agente-de-ia': {
    cat: `Producto`,
    tags: [`Product Design`, `IA`],
    lead: `Landing page comercial del Agente de IA de AlfamaWeb, que analiza el sitio del cliente y entrega un diagnóstico con problemas técnicos, de contenido y de accesibilidad.`,
    paras: [
      `La página invita al visitante a probar el agente ingresando la URL del sitio, con vista previa del dashboard (SEO, performance, accesibilidad y contenido), y trae un formulario para solicitar el análisis.`,
      `Incluye además el comparativo entre auditoría manual y Agente de IA, los beneficios por área (SEO, performance y conversión), la misión y las preguntas frecuentes. El proyecto cuenta con guía de design system (tipografía Inter, paleta y efectos de botones).`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`],
    caps: [`Home`],
  },
  'aipim': {
    cat: `Website`,
    lead: `Sitio institucional de aipim.tech, empresa de inteligencia artificial para el mercado inmobiliario, con agentes de IA integrados al CRM.`,
    paras: [
      `La home presenta la propuesta (IA sin errores e integrada al CRM), los socios y clientes, los beneficios y los productos: SDR Digital, Asistente de Ventas y Posventa, con la conversación del agente de IA ilustrada en pantalla.`,
      `El proyecto trae además la página interna de producto (SDR Digital, con preguntas frecuentes), Sobre nosotros, Trabaja con nosotros y Política de Privacidad, todas con versiones mobile y mapa del sitio.`,
    ],
    role: [`UI Design`, `Webdesigner`],
    caps: [`Home`, `Producto – SDR Digital`, `Sobre nosotros`],
  },
  'lp-comercial-construtoras': {
    cat: `Landing page`,
    lead: `Landing page comercial de AlfamaWeb dirigida a constructoras y desarrolladoras, que presenta sitios, landing pages y soluciones digitales para el mercado inmobiliario.`,
    paras: [
      `La home destaca la propuesta de la agencia, los números de clientes, las soluciones y los servicios (como Sitios Institucionales), con llamadas para solicitar presupuesto.`,
      `El proyecto incluye la página interna de servicio, la página de contacto con formulario y preguntas frecuentes, además de política de privacidad y página 404, con versiones mobile y documentación de design system (Foundations y Components).`,
    ],
    role: [`UI Design`, `Webdesigner`, `Design System`],
    caps: [`Home`, `Servicio – Sitios Institucionales`, `Contacto`],
  },
  'la-lena-fhv': {
    cat: `Producto`,
    lead: `Portal digital de La Lena Residencial, realización de FHV Urbanismo, para que el equipo de ventas consulte la disponibilidad de lotes y siga el avance de la obra.`,
    paras: [
      `El área del cliente reúne login y registro, home con mapa de disponibilidad (manzanas y lotes con estado, área y valor de lista, reflejado de CV Vendas), actualización de la obra con informes, avisos importantes con notificaciones y perfil.`,
      `El proyecto también contempla el área administrativa y versiones para tótem, tablet y mobile, organizadas en un design system con componentes y variables.`,
    ],
    role: [`UI Design`, `Product Design`, `Design System`],
    caps: [`Home`, `Disponibilidad`, `Detalles del lote`],
  },
  'ad-haus': {
    cat: `Website`,
  },
  'carrilho-infraestrutura': {
    cat: `Website`,
    lead: `Sitio institucional de Carrilho Infraestrutura, grupo de infraestructura e ingeniería industrial, con proyectos, blog y contacto.`,
    paras: [
      `El layout cubre Home, Quiénes Somos, Proyectos (con filtros Todos, En curso, Concluidos y Entregados), detalle de proyecto, Blog, post del blog y Contáctanos, en versiones desktop y mobile.`,
      `Un Design System documentado organiza colores, tipografía, grid y componentes como Navbar, Footer y CTA, con pautas de accesibilidad.`,
    ],
    role: [`UI Design`, `Design System`, `Webdesigner`],
    caps: [`Home`, `Proyectos`, `Detalle del proyecto`],
  },
  'alfama-personalizacao': {
    cat: `Producto`,
    lead: `Panel de personalización de la aplicación de AlfamaWeb: el cliente envía logo, imagen de fondo y color de la marca y sigue la vista previa en tiempo real.`,
    paras: [
      `El panel reúne bienvenida, explicación de cómo funciona y consejos, además de las pantallas de personalización de la apertura (Splash Screen) y del login, con restaurar predeterminado y guardar cambios.`,
      `También forman parte del layout Cambiar contraseña y Biblioteca de íconos, en versiones desktop, tablet y mobile, con documentación de colores, tipografía y Design Tokens.`,
    ],
    role: [`UI Design`, `Product Design`, `Design System`],
    caps: [`Panel`, `Personalización de la apertura`, `Personalización del login`],
  },
  'vex': {
    cat: `Website`,
  },
  'cepjss': {
    cat: `Website`,
    lead: `Sitio institucional del Centro Educacional Professor José Sebastião dos Santos (CEPJSS), escuela de Educación Infantil, Enseñanza Primaria y Secundaria.`,
    paras: [
      `La Home presenta Quiénes Somos, Nuestra Enseñanza (Educación Infantil, Enseñanza Primaria, Enseñanza Secundaria y Enseñanza de Robótica), Beneficios, Destacados con calendario escolar y programa semi-integral, Blog y galería de fotos, con acceso al Portal Académico.`,
      `Un Design System en desarrollo documenta logo, colores, tipografía, espaciado y componentes base como botones y cards.`,
    ],
    role: [`UI Design`, `Design System`, `Webdesigner`],
    caps: [`Home`, `Design System`],
  },
  'skill-mapa-de-conteudo': {
    pitch: `Skill de Claude que lee el layout en Figma y arma el mapa del contenido que el cliente debe enviar.`,
    cat: `Herramienta`,
    lead: `Skill de Claude que lee el layout de un sitio en Figma y genera el mapa de contenido: una página que muestra al cliente lo que necesita enviar, sección por sección.`,
    paras: [
      `Cada sección trae el recorte de la pantalla, los textos con límite de caracteres, imágenes e íconos con tamaño y formato, y los enlaces. El progreso queda guardado en el navegador y, al final, el cliente descarga un paquete con CSV, JSON e imágenes.`,
      `La pantalla mostrada es el mapa del IEL, usado como modelo.`,
    ],
    role: [`Product Design`, `Front-end`],
    caps: [`Mapa de contenido (modelo IEL)`],
  },
  'plugin-wordpress-mapa-de-conteudo': {
    cat: `Herramienta`,
    tags: [`Plugin WP`, `Formulario`],
    lead: `Plugin para WordPress que aloja el formulario del mapa de contenido en el sitio del cliente, con las respuestas guardadas en el propio WordPress.`,
    paras: [
      `El cliente accede mediante un enlace con código, sin login. El plugin usa API REST y tabla propia, y el equipo sigue las respuestas y descarga el CSV.`,
      `Las pantallas mostradas son la guía de uso para el equipo.`,
    ],
    role: [`Product Design`, `Front-end`],
    caps: [`Guía de uso`],
  },
  'hacasa-personalize': {
    pitch: `El cliente personaliza la unidad y la gestión lo acompaña todo en un panel.`,
    cat: `Producto`,
    lead: `Plataforma de personalización de unidades de HACASA: el cliente elige los kits de cada etapa de la obra o hace un proyecto con arquitecto, y la gestión sigue todo en un panel administrativo.`,
    paras: [
      `Del lado del cliente, el inicio de sesión lleva a la selección de la unidad y a los kits en dos etapas, Civil y Revestimientos, con la opción estándar ya marcada, resumen de valores y aprobación con plazo. Quien opta por el proyecto con arquitecto sigue la solicitud, los planos, los materiales, el presupuesto, la ejecución, las conversaciones y los documentos.`,
      `El panel de gestión reúne vista general, seguimiento por unidad, lista maestra, cantidades, plazos y la integración con CV CRM. El archivo tiene un design system en verde y terracota, con tokens y biblioteca de componentes, en versión Desktop.`,
    ],
    role: [`UI Design`, `Product Design`, `Design System`, `Prototipado`],
    caps: [`Cliente · Inicio de sesión, selección de la unidad y kits de la Etapa 01`, `Proyecto con arquitecto · Vista general, presupuesto y conversación`, `Gestión · Vista general, lista maestra e integración con CV CRM`],
  },
};
