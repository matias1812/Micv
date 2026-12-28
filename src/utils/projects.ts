export const projects=[
 {
  slug:'vyneural',name:'Vyneural',href:'https://www.vyneural.cl/',store:'https://play.google.com/store/apps/details?id=com.vyneural.bineural',logo:'/projects/vyneural-logo.png',logoStyle:'brand-square',
  typeEs:'Producto propio · Web y Android',typeEn:'Own product · Web and Android',statusEs:'Disponible',statusEn:'Available',
  es:'Generador de ritmos binaurales y experiencias de audio interactivas, disponible en la web y Google Play.',en:'Interactive binaural beat and audio experiences, available on the web and Google Play.',
  detailEs:'Vyneural es una iniciativa de Vyneural SpA que conecta desarrollo de software, audio digital y experiencias visuales. Permite explorar frecuencias binaurales generadas en tiempo real y personalizar sesiones desde el navegador y Android.',
  detailEn:'Vyneural is a Vyneural SpA initiative connecting software development, digital audio and visual experiences. Explore real-time binaural frequencies and customize sessions on the web and Android.',
  roleEs:'Fundador · Desarrollo de producto y software',roleEn:'Founder · Product and software development',
  challengeEs:'Crear una experiencia de audio accesible, inmediata y personalizable sin depender de grabaciones preproducidas, con una identidad visual coherente entre web y Android.',challengeEn:'Create an accessible, immediate and customizable audio experience without relying on prerecorded audio, with a consistent visual identity across web and Android.',
  solutionEs:'Generar audio mediante el navegador, organizar experiencias por objetivo, ofrecer controles y visualizaciones interactivas y llevar el producto a Android. El proyecto también incorpora cuentas, planes y herramientas de soporte.',solutionEn:'Generate audio in the browser, organize experiences by goal, offer interactive controls and visualizations, and bring the product to Android. The project also includes accounts, plans and support tools.',
  validationEs:'Producto publicado en la web y en Google Play. El trabajo continúa con mejoras de estabilidad, experiencia de uso y revisión de flujos comerciales. No se presentan los ritmos binaurales como tratamiento médico.',validationEn:'Published on the web and Google Play. Ongoing work focuses on stability, user experience and commercial flows. Binaural beats are not presented as medical treatment.',
  modules:[
   {es:'Motor de audio',en:'Audio engine',descEs:'Generación de tonos y frecuencias en tiempo real mediante Web Audio, con selección de experiencias y controles de sesión.',descEn:'Real-time tone and frequency generation through Web Audio, with experience selection and session controls.'},
   {es:'Interfaz y visualización',en:'Interface and visualization',descEs:'Experiencias visuales, navegación adaptable y personalización de las sesiones de audio.',descEn:'Visual experiences, responsive navigation and audio session customization.'},
   {es:'Web y Android',en:'Web and Android',descEs:'Acceso desde navegador y aplicación Android disponible en Google Play.',descEn:'Access through the browser and the Android application available on Google Play.'},
   {es:'Operación del producto',en:'Product operations',descEs:'Cuentas, suscripciones, soporte y panel administrativo para gestionar el producto y revisar sus flujos.',descEn:'Accounts, subscriptions, support and an admin panel to manage the product and review its workflows.'},
   {es:'Contenido educativo',en:'Educational content',descEs:'Páginas informativas sobre frecuencias y el contexto del proyecto, con navegación pública.',descEn:'Informational pages about frequencies and the project, with public navigation.'}
  ],
  tech:['JavaScript','Web Audio','WebGL','Android'],
  slides:[
   {src:'/projects/vyneural-home.webp',es:'Inicio de Vyneural',en:'Vyneural homepage'},
   {src:'/projects/vyneural.webp',es:'Experiencias de audio',en:'Audio experiences'},
   {src:'/projects/vyneural-2.webp',es:'Disponible en Google Play',en:'Available on Google Play'},
   {src:'/projects/vyneural-benefits.webp',es:'Información y exploración de frecuencias',en:'Frequency information and exploration'},
   {src:'/projects/vyneural-about.webp',es:'Historia y tecnología de Vyneural',en:'Vyneural history and technology'}
  ]
 },
 {
  slug:'aphanes-lab',name:'APHANES LAB',href:'https://aphanes-lab.vercel.app/',logo:'/projects/aphanes-logo.svg',logoStyle:'brand-dark',
  typeEs:'Producto propio · Ciencia y educación',typeEn:'Own product · Science and education',statusEs:'En desarrollo · Alfa',statusEn:'In development · Alpha',
  es:'Laboratorio educativo de física y astronomía en 3D. Construye y explora tu propio universo.',en:'Interactive 3D physics and astronomy lab. Build and explore your own universe.',
  detailEs:'APHANES LAB busca hacer visible lo invisible. Es un entorno experimental en 3D para explorar sistemas planetarios, fenómenos gravitatorios y laboratorios de física con documentación de modelos, límites y pruebas. Actualmente se desarrolla y valida por etapas.',
  detailEn:'APHANES LAB aims to make the invisible visible. It is a 3D experimental environment for planetary systems, gravitational phenomena and physics labs, with documentation of models, limitations and tests. Development and validation are ongoing.',
  roleEs:'Fundador · Dirección de producto y desarrollo',roleEn:'Founder · Product direction and development',
  challengeEs:'Convertir fenómenos difíciles de imaginar en experimentos visuales manipulables. La dificultad es combinar escalas muy diferentes y mantener claridad sobre qué representa cada modelo, sin confundir una animación con una validación física.',challengeEn:'Turn difficult-to-imagine phenomena into manipulable visual experiments. The challenge is combining very different scales and making each model’s meaning clear, without confusing animation with physical validation.',
  solutionEs:'Escena interactiva en WebGL, catálogo de cuerpos, controles de tiempo y cámara, laboratorios específicos y una academia. Los fenómenos gravitatorios, la mecánica y la óptica se exploran con modelos documentados y resultados comprobables cuando corresponde.',solutionEn:'An interactive WebGL scene, body catalog, time and camera controls, focused labs and an academy. Gravitational phenomena, mechanics and optics are explored with documented models and checkable results where appropriate.',
  validationEs:'Alfa pública, con desarrollo incremental, pruebas numéricas y recorridos de navegador. Los modelos ideales, las aproximaciones visuales y las hipótesis de investigación se distinguen explícitamente; no se afirma que todo el universo esté resuelto.',validationEn:'Public alpha with incremental development, numerical tests and browser workflows. Ideal models, visual approximations and research hypotheses are explicitly distinguished; the project does not claim to solve the entire universe.',
  modules:[
   {es:'Universo 3D',en:'3D universe',descEs:'Construcción de escenarios, selección de cuerpos, sistemas planetarios, cámara y escalas de representación.',descEn:'Scene construction, body selection, planetary systems, camera and display scales.'},
   {es:'Simulación física',en:'Physics simulation',descEs:'Modelos gravitatorios, órbitas, experimentos de mecánica, gases y óptica con parámetros modificables.',descEn:'Gravitational models, orbits and experiments in mechanics, gases and optics with adjustable parameters.'},
   {es:'Relatividad y astrofísica',en:'Relativity and astrophysics',descEs:'Laboratorios de horizonte de sucesos, trayectorias de luz y comparación de fenómenos extremos mediante modelos definidos.',descEn:'Event-horizon labs, light trajectories and comparison of extreme phenomena using defined models.'},
   {es:'Academia y PHOS',en:'Academy and PHOS',descEs:'Lecciones interactivas, guía contextual y explicaciones vinculadas al contenido científico del laboratorio.',descEn:'Interactive lessons, contextual guide and explanations linked to the lab’s scientific content.'},
   {es:'Reproducibilidad',en:'Reproducibility',descEs:'Pruebas, documentación de supuestos y herramientas de medición y conservación de experimentos según las capacidades disponibles.',descEn:'Tests, assumptions documentation, measurement and experiment preservation tools according to available capabilities.'}
  ],
  tech:['JavaScript','WebGL','HTML / CSS','Modelos numéricos'],
  slides:[
   {src:'/projects/aphanes.webp',es:'Simulador de universo',en:'Universe simulator'},
   {src:'/projects/aphanes-2.webp',es:'Academia de APHANES LAB',en:'APHANES LAB academy'},
   {src:'/projects/aphanes-labs.webp',es:'Laboratorio de relatividad y ondas',en:'Relativity and wave laboratory'},
   {src:'/projects/aphanes-astro.webp',es:'Astrofísica y horizonte de sucesos',en:'Astrophysics and event horizon'}
  ]
 },
 {
  slug:'ocaranza',name:'Ocaranza Propiedades',href:'https://ocaranza.vercel.app/',logo:'/projects/ocaranza-logo.png',logoStyle:'brand-light',
  typeEs:'Desarrollo a medida · Inmobiliaria',typeEn:'Custom development · Real estate',statusEs:'En etapa de entrega',statusEn:'Delivery stage',
  es:'Plataforma web inmobiliaria con CRM y gestión comercial, desarrollada a medida para Ocaranza.',en:'Custom real estate website with a CRM and commercial management for Ocaranza.',
  detailEs:'Plataforma digital diseñada para Ocaranza Propiedades, con un sitio público renovado y herramientas internas de gestión de propiedades, clientes y procesos comerciales. La experiencia integra búsqueda y publicación de propiedades, con un CRM a medida. Las capturas muestran exclusivamente el sitio público.',
  detailEn:'A digital platform designed for Ocaranza Propiedades, combining a redesigned public website with internal tools for property, customer and commercial management. It integrates property search and publishing with a custom CRM. Screenshots show only the public website.',
  roleEs:'Desarrollo full stack · Proyecto para cliente',roleEn:'Full-stack development · Client project',
  challengeEs:'Unificar la experiencia pública de corretaje con la administración comercial de propiedades y solicitudes. La plataforma debe facilitar la búsqueda para el visitante y mantener flujos coherentes para el equipo interno.',challengeEn:'Unify the public brokerage experience with commercial administration of properties and requests. The platform must support visitor search while maintaining consistent internal workflows.',
  solutionEs:'Diseño y desarrollo de un sitio inmobiliario adaptable con filtros, fichas y formularios, conectado a un sistema de gestión a medida. El proyecto integra el catálogo, estados de propiedades y procesos de seguimiento comercial.',solutionEn:'Design and development of a responsive real estate site with filters, listings and forms, connected to a custom management system. The project integrates the catalog, property statuses and commercial tracking workflows.',
  validationEs:'Versión accesible en el enlace público indicado, actualmente en etapa de entrega y revisión del cliente. Las imágenes del portafolio se limitan a páginas públicas; no se muestran pantallas con expedientes, clientes ni información interna.',validationEn:'The version is accessible at the indicated public URL and is currently in client delivery and review. Portfolio images are limited to public pages; screens containing records, clients or internal information are not shown.',
  modules:[
   {es:'Sitio público y catálogo',en:'Public site and catalog',descEs:'Búsqueda y filtros por operación, tipo y ubicación; navegación adaptada a escritorio y móvil.',descEn:'Search and filtering by transaction, type and location; navigation adapted to desktop and mobile.'},
   {es:'Gestión de propiedades',en:'Property management',descEs:'Organización de fichas y estados de disponibilidad para los flujos de publicación.',descEn:'Listing organization and availability statuses for publishing workflows.'},
   {es:'CRM comercial',en:'Commercial CRM',descEs:'Herramientas internas a medida para organizar contactos, solicitudes y seguimiento comercial.',descEn:'Custom internal tools for contact, request and commercial tracking organization.'},
   {es:'Contacto y servicios',en:'Contact and services',descEs:'Formularios públicos, presentación de servicios y vías de contacto con el equipo.',descEn:'Public forms, service presentation and contact routes to the team.'},
   {es:'Rentals',en:'Rentals',descEs:'Sección pública para explorar alojamientos y acceder a sus reservas externas.',descEn:'Public section for discovering accommodations and accessing their external bookings.'}
  ],
  tech:['JavaScript','REST APIs','Python','PostgreSQL'],
  slides:[
   {src:'/projects/ocaranza.webp',es:'Página de inicio pública',en:'Public homepage'},
   {src:'/projects/ocaranza-2.webp',es:'Servicios inmobiliarios',en:'Real estate services'},
   {src:'/projects/ocaranza-search.webp',es:'Buscador y catálogo inmobiliario',en:'Real estate search and catalog'},
   {src:'/projects/ocaranza-contact.webp',es:'Flujo de contacto público',en:'Public contact flow'},
   {src:'/projects/ocaranza-rentals.webp',es:'Ocaranza Rentals',en:'Ocaranza Rentals'}
  ]
 }
] as const;
