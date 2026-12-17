// Spanish (neutral, "tú", "videos" and "móvil" as in the Play listing). App names match the app's
// values-es strings: Fotos, Vídeos, Audio, Documentos, Restaurar, Recuperados, Papelera,
// A fondo (tab), Análisis profundo, Proteger (tab), Proteger archivos nuevos.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const es: Dict = {
  defaultDescription:
    'Recupera fotos, videos, audios y documentos borrados en Android. Sin root, sin cuenta, y tus archivos nunca salen de tu móvil.',

  ui: {
    skip: 'Saltar al contenido',
    homeAria: 'Inicio de Undeleter',
    menu: 'Menú',
    mainNav: 'Principal',
    darkTheme: 'Tema oscuro',
    nav: { features: 'Funciones', guides: 'Guías', how: 'Cómo funciona', faq: 'Preguntas' },
    getOnPlay: 'Descárgalo en Google Play',
    install: 'Instalar',
    stickyLine: 'Gratis en Google Play · Sin root',
    home: 'Inicio',
    learnMore: 'Más información',
    learnMoreAbout: (x: string) => ` sobre ${x}`,
    faqHeading: 'Preguntas frecuentes',
    footerBlurb: 'Recupera fotos, videos, audios y documentos borrados en Android. Sin root, sin cuenta, y tus archivos se quedan en tu móvil.',
    explore: 'Explorar',
    about: 'Acerca de',
    privacy: 'Política de privacidad',
    terms: 'Términos',
    contact: 'Contacto',
    language: 'Idioma',
    inEnglish: '(en inglés)',
    trademarks: 'Google Play es una marca de Google LLC. Android es una marca de Google LLC.',
    ctaHeading: '¿Acabas de borrar algo? Analiza antes de que se sobrescriba.',
    ctaText: 'Cuanto antes analices, más posibilidades tienes. Undeleter es gratis para descargar y analizar, funciona sin root y deja tus archivos en tu móvil.',
    guideCtaHeading: 'Analiza tu móvil con Undeleter',
    guideCtaText: 'Gratis para descargar y analizar. Sin root, sin cuenta, y tus archivos nunca salen de tu móvil.',
    minRead: (n: number) => `${n} min de lectura`,
    updated: 'Actualizado el',
    byTeam: `Por el equipo de ${SITE.name}`,
    quickAnswer: 'Respuesta rápida',
    onThisPage: 'En esta página',
    alsoAsk: 'Otras preguntas frecuentes',
    relatedGuides: 'Guías relacionadas',
    breadcrumb: 'Ruta de navegación',
  },

  content: {
    trust: [
      { label: 'Sin root', text: 'Funciona en Android 7 y versiones posteriores sin rootear el móvil.' },
      { label: 'Funciona sin conexión', text: 'El análisis y la recuperación se hacen en tu móvil, incluso sin internet.' },
      { label: 'Sin cuenta', text: 'No tienes que registrarte. Tus archivos nunca se suben a ningún sitio.' },
      { label: 'Vista previa', text: 'Mira cada archivo antes de restaurarlo y restaura solo lo que quieras.' },
    ],
    how: [
      { title: 'Analiza', text: 'Elige Fotos, Vídeos, Audio o Documentos, o haz un análisis profundo de todo a la vez.' },
      { title: 'Revisa', text: 'Mira lo que Undeleter ha encontrado. Busca, ordena y filtra los resultados, y abre cualquier archivo para comprobarlo.' },
      { title: 'Restaura', text: 'Selecciona los archivos que quieras y toca Restaurar. Se guardan de nuevo en tu móvil, todos juntos en Recuperados.' },
    ],
    fileTypes: [
      { label: 'Fotos', formats: 'JPG, PNG, HEIC, WebP y más' },
      { label: 'Videos', formats: 'MP4, MOV, 3GP, MKV y más' },
      { label: 'Audio', formats: 'Notas de voz, grabaciones y música' },
      { label: 'Documentos', formats: 'PDF, Word, Excel, PowerPoint y archivos de texto' },
    ],
    extras: [
      { title: 'Papelera', text: 'Los archivos que quitas en Undeleter esperan en su Papelera de 3 a 30 días, como elijas, antes de borrarse.' },
      { title: 'Recuperados', text: 'Todo lo que restauras se guarda junto en un solo lugar.' },
      { title: 'Bloqueo de la app', text: 'Protege Recuperados, la Papelera y Photo Guard con un PIN o tu huella.' },
      { title: 'Limpiador de archivos grandes', text: 'Mira qué ocupa tu almacenamiento y borra lo que ya no necesitas.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Recuperar fotos',
        card: 'Encuentra fotos borradas en papeleras, carpetas de apps y lugares ocultos, y restáuralas en tu galería.',
        title: 'Recuperar fotos borradas en Android sin root',
        description: 'Recupera fotos borradas en Android sin root. Undeleter revisa papeleras, carpetas de apps y archivos ocultos, te deja ver cada foto y restaura las que elijas.',
        h1: 'Recupera fotos borradas en Android',
        lede: '¿Has borrado una foto sin querer? Undeleter busca donde suelen quedar las fotos borradas, te enseña lo que encuentra y restaura solo las fotos que elijas. Sin root y sin cuenta.',
        shotAlt: 'Recuperación de fotos de Undeleter con fotos borradas encontradas en papeleras y carpetas de apps, cuatro seleccionadas y listas para restaurar',
        sections: [
          {
            h: 'Dónde busca Undeleter las fotos borradas',
            p: ['Cuando borras una foto, Android y muchas apps no la eliminan del todo al momento. Undeleter revisa los lugares donde a menudo siguen quedando copias:'],
            list: [
              'La papelera del sistema y las papeleras de las apps de galería y de archivos',
              'Las carpetas de papelera y de caché que otras apps dejan en tu almacenamiento',
              'Archivos y carpetas ocultos que tu galería no muestra',
              'Las copias más pequeñas que tu móvil guarda para las vistas previas. Si el original ya no está, Undeleter a menudo encuentra una de estas versiones de menor resolución',
            ],
          },
          {
            h: 'Míralas antes de restaurar',
            p: [
              'Cada foto muestra su resolución y su tamaño, así distingues un original a tamaño completo de una copia pequeña. Busca por nombre de archivo, ordena y filtra los resultados, y abre cualquier foto antes de decidir.',
              'Las fotos restauradas vuelven a tu móvil y se guardan juntas en Recuperados, para que las encuentres fácilmente.',
            ],
          },
          { h: 'Formatos de foto', p: ['JPG, PNG, HEIC, WebP y otros formatos de imagen habituales, incluidas capturas de pantalla y fotos guardadas desde apps de mensajería.'] },
          {
            h: 'Cómo recuperar fotos borradas con Undeleter',
            steps: [
              'Instala Undeleter desde Google Play y permite el acceso al almacenamiento, que necesita para revisar tu móvil.',
              'Toca Fotos. El análisis revisa las papeleras, tu galería y los archivos multimedia ocultos.',
              'Mira las fotos que encuentra y selecciona las que quieras.',
              'Toca Restaurar. Tus fotos se guardan de nuevo en tu móvil.',
            ],
          },
          {
            h: 'Qué puedes esperar',
            p: [
              'Undeleter solo puede restaurar fotos que todavía estén en algún lugar de tu móvil o de la tarjeta SD. Cuando Android reutiliza el espacio que ocupaba una foto, esa foto se sobrescribe y ninguna app puede recuperarla. Por eso, analizar poco después de borrar da más posibilidades.',
              `Para no volver a perder una foto nueva, activa Photo Guard: guarda una copia privada de cada foto nueva durante ${FREE} días (${PREM} días con Premium).`,
            ],
          },
        ],
        faq: [
          { q: '¿Puedo recuperar fotos borradas en Android sin root?', a: 'Sí. Undeleter no necesita root. Busca fotos borradas en papeleras, carpetas de apps, archivos ocultos y copias de vista previa que una app normal puede leer.' },
          { q: '¿Por qué una foto recuperada es más pequeña que la original?', a: 'Cuando la foto original ya no está, a veces Undeleter solo encuentra la copia pequeña que tu móvil guardó para las vistas previas. Cada resultado muestra su resolución y su tamaño, así sabes qué vas a obtener antes de restaurarlo.' },
          { q: '¿Dónde se guardan las fotos recuperadas?', a: 'De nuevo en tu móvil, en una carpeta Recuperados que puedes abrir desde la app y desde tu galería.' },
        ],
      },
      'video-recovery': {
        name: 'Recuperar videos',
        card: 'Encuentra videos borrados y ocultos, reprodúcelos primero y restaura los que necesites.',
        title: 'Recuperar videos borrados en Android',
        description: 'Recupera videos borrados en Android sin root. Undeleter encuentra videos MP4, MOV, 3GP y MKV borrados y ocultos, te deja verlos primero y restaura los que elijas.',
        h1: 'Recupera videos borrados en Android',
        lede: 'Undeleter busca videos borrados y ocultos en tu móvil y tu tarjeta SD, te deja reproducir cada uno antes de restaurarlo y guarda los que elijas de nuevo en tu móvil.',
        shotAlt: 'Pestaña Archivos de Undeleter con el historial de Recuperados, Papelera y Optimizados, y distintivos de sin root, nada se sube, funciona sin conexión y restaurar desde la Papelera',
        sections: [
          {
            h: 'Encuentra videos borrados y ocultos',
            p: ['Los videos ocupan mucho, así que los móviles y las apps suelen moverlos a una papelera antes de eliminarlos de verdad. Undeleter revisa esas carpetas, la papelera del sistema y las carpetas ocultas que tu galería no muestra.'],
            list: [
              'Videos que borraste de la galería o de un gestor de archivos',
              'Videos que las apps guardan en carpetas ocultas',
              'Videos en una tarjeta SD o una memoria USB, con el análisis profundo',
            ],
          },
          { h: 'Míralos antes de restaurar', p: ['Abre cualquier video de los resultados para verlo primero. Restaura solo los que quieras; se guardan de nuevo en tu móvil, todos juntos en Recuperados.'] },
          { h: 'Formatos de video', p: ['MP4, MOV, 3GP, MKV y otros formatos de video habituales.'] },
          {
            h: 'Cómo recuperar videos borrados con Undeleter',
            steps: [
              'Abre Undeleter y toca Vídeos.',
              'Espera a que termine el análisis. Deja la app abierta mientras revisa tu almacenamiento.',
              'Reproduce los videos que encuentre y selecciona los que quieras.',
              'Toca Restaurar.',
            ],
          },
          {
            h: 'Qué puedes esperar',
            p: [
              'Un video solo se puede restaurar mientras siga en tu móvil. Como los videos son grandes, las fotos y videos nuevos y las actualizaciones de apps sobrescriben pronto el espacio que ocupaban, así que analiza cuanto antes y no grabes videos nuevos hasta hacerlo.',
              'Photo Guard también puede guardar copias privadas de los videos nuevos si activas la opción de incluir videos.',
            ],
          },
        ],
        faq: [
          { q: '¿Puedo recuperar un video borrado de mi móvil?', a: 'A menudo sí, si el video sigue en tu móvil. Undeleter revisa papeleras, carpetas ocultas y, con el análisis profundo, tu tarjeta SD. Los videos que ya se han sobrescrito no los puede recuperar ninguna app.' },
          { q: '¿Puedo ver un video antes de restaurarlo?', a: 'Sí. Puedes reproducir cualquier video de los resultados y luego restaurar solo los que quieras.' },
          { q: '¿Recupera videos de una tarjeta SD?', a: 'Sí. El análisis profundo puede revisar una tarjeta SD o una memoria USB además del almacenamiento interno, en cuanto eliges la unidad en el selector de carpetas de Android.' },
        ],
      },
      'deep-scan': {
        name: 'Análisis profundo',
        card: 'Un solo análisis para fotos, videos, audio y documentos, incluidos archivos renombrados, tarjetas SD y memorias USB.',
        title: 'Análisis profundo: recuperar archivos, audios y documentos en Android',
        description: 'El análisis profundo recupera fotos, videos, audios y documentos borrados en Android en un solo análisis, incluso archivos sin extensión o con una incorrecta, en la memoria interna, tarjetas SD y memorias USB.',
        h1: 'Análisis profundo: todos los tipos de archivo en un solo análisis',
        lede: 'Cuando un análisis rápido no basta, el análisis profundo busca más allá. Revisa fotos, videos, audio y documentos a la vez, encuentra archivos guardados con un nombre equivocado y puede incluir tu tarjeta SD o una memoria USB.',
        shotAlt: 'Pantalla de análisis profundo de Undeleter: elige fotos, videos, audio y documentos, con archivos renombrados y el análisis semanal activados',
        sections: [
          {
            h: 'Qué añade el análisis profundo',
            list: [
              'Fotos, videos, audio y documentos en un solo análisis',
              'Archivos sin extensión o con una equivocada: el análisis profundo los abre para ver qué son en realidad',
              'Una tarjeta SD o una memoria USB además del almacenamiento interno, en el mismo análisis',
              'Un análisis semanal opcional que te avisa cuando aparecen fotos, videos o audios borrados recientemente',
            ],
          },
          { h: 'Recuperar audios y documentos', p: ['El análisis profundo encuentra notas de voz, grabaciones y música, y documentos como PDF, Word, Excel, PowerPoint y archivos de texto, siempre que sigan en tu almacenamiento.'] },
          { h: 'Tarjetas SD y memorias USB', p: ['Elige la unidad en el selector de carpetas de Android y Undeleter mantiene acceso de solo lectura a ella, para analizarla junto con tu almacenamiento interno. Puedes quitar ese acceso cuando quieras en los ajustes del móvil.'] },
          {
            h: 'Cómo hacer un análisis profundo',
            steps: [
              'Abre Undeleter y ve a la pestaña A fondo.',
              'En Elige qué analizar, marca fotos, videos, audio, documentos o todo, y si quieres incluir archivos renombrados. Añade una tarjeta SD o una memoria USB si también quieres analizarla.',
              'Inicia el análisis y revisa lo que encuentra, ordenado por tipo.',
            ],
          },
          { h: 'Analizar es gratis, restaurar es Premium', p: ['El análisis profundo es gratis, así ves exactamente lo que encuentra antes de decidir. Restaurar los resultados del análisis profundo forma parte de Premium. Los análisis rápidos de Fotos, Vídeos, Audio y Documentos también pueden restaurar archivos en la versión gratuita.'] },
        ],
        faq: [
          { q: '¿Qué diferencia hay entre un análisis rápido y el análisis profundo?', a: 'Un análisis rápido busca un tipo de archivo, como Fotos o Vídeos. El análisis profundo busca fotos, videos, audio y documentos a la vez, abre los archivos sin extensión o con una equivocada para ver qué son y puede incluir una tarjeta SD o una memoria USB.' },
          { q: '¿Puedo recuperar audios y notas de voz borrados?', a: 'Sí, si siguen en tu almacenamiento. El análisis profundo encuentra notas de voz, grabaciones y archivos de música.' },
          { q: '¿El análisis profundo es gratis?', a: 'Hacer un análisis profundo es gratis, así puedes ver lo que encuentra. Restaurar sus resultados forma parte de Premium.' },
          { q: '¿Qué hace el análisis semanal?', a: 'Si lo activas, Undeleter analiza una vez por semana y te envía una notificación cuando aparecen fotos, videos o audios borrados recientemente. Puedes desactivarlo cuando quieras.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Una copia privada de cada foto nueva durante ${FREE} días (${PREM} días con Premium), para que una foto borrada siempre pueda volver.`,
        title: 'Photo Guard: no vuelvas a perder una foto nueva en Android',
        description: `Photo Guard guarda una copia privada de cada foto nueva de tu móvil Android durante ${FREE} días (${PREM} días con Premium), para que puedas restaurarla aunque la borres de la galería.`,
        h1: 'Photo Guard: no vuelvas a perder una foto nueva',
        lede: 'La recuperación funciona mejor cuando queda algo que recuperar. Activa Photo Guard y Undeleter guarda una copia privada de cada foto nueva; si luego se borra de tu galería o de otra app, puedes restaurarla en segundos.',
        shotAlt: 'La pestaña Proteger de Undeleter con Proteger archivos nuevos activado, para que cada foto nueva tenga una copia privada lista para restaurar',
        sections: [
          {
            h: 'Cómo funciona Photo Guard',
            p: ['En la app, Photo Guard está en la pestaña Proteger, donde se llama Proteger archivos nuevos.'],
            list: [
              'Elige las carpetas que quieres proteger, como Cámara y Capturas de pantalla',
              'Cada foto nueva en esas carpetas recibe una copia privada, guardada dentro de la app y oculta en tu galería',
              'Activa la opción de incluir videos para proteger también los videos nuevos (ocupan mucho más espacio)',
              'Si se borra una foto protegida, Undeleter la muestra como a salvo y puedes restaurarla',
            ],
          },
          {
            h: 'Cuánto tiempo se guardan las copias',
            p: [
              `Las copias se guardan durante ${FREE} días, o ${PREM} días con Premium, y luego se eliminan solas. Premium también da a Photo Guard más espacio de almacenamiento.`,
              'Photo Guard tiene un límite de almacenamiento para no llenar nunca tu móvil. Si queda poco espacio, se pausa, conserva las copias que ya tiene y vuelve a empezar solo cuando hay sitio.',
            ],
          },
          { h: 'Privado desde el diseño', p: ['Las copias se quedan en tu móvil. No se suben, están ocultas para tu galería y otras apps, y quedan fuera de las copias de seguridad del dispositivo y de las transferencias entre móviles. Puedes borrar todas las copias cuando quieras.'] },
          {
            h: 'Pruébalo',
            steps: [
              'Abre la pestaña Proteger en Undeleter, activa Proteger archivos nuevos y elige las carpetas que quieres proteger.',
              'Haz una captura de pantalla y espera unos segundos.',
              'Borra la captura de tu galería y vuelve a Undeleter. Aparece como a salvo, lista para restaurar.',
            ],
          },
        ],
        faq: [
          { q: '¿Photo Guard es una copia de seguridad en la nube?', a: 'No. Las copias se quedan en tu móvil, ocultas en la galería, y nunca se suben. Eso también significa que no te protegen si pierdes o restableces el móvil, así que mantén una copia en la nube para eso.' },
          { q: '¿Cuánto tiempo guarda Photo Guard las copias?', a: `${FREE} días en la versión gratuita y ${PREM} días con Premium. Después, las copias se eliminan solas.` },
          { q: '¿Photo Guard llenará mi almacenamiento?', a: 'No. Tiene un límite de almacenamiento. Si a tu móvil le queda poco espacio, se pausa y conserva las copias que ya tiene.' },
        ],
      },
      'duplicate-finder': {
        name: 'Buscador de duplicados',
        card: 'Encuentra fotos, videos y archivos duplicados, quédate con una copia y mueve el resto a la Papelera.',
        title: 'Buscar y eliminar fotos y archivos duplicados en Android',
        description: 'Encuentra fotos, videos y archivos duplicados en Android comparando su contenido, quédate con la mejor copia y mueve el resto a la Papelera de Undeleter, desde donde aún puedes restaurarlos.',
        h1: 'Busca y elimina fotos y archivos duplicados',
        lede: 'Las fotos repetidas, los videos reenviados y los archivos descargados dos veces llenan tu móvil sin que te des cuenta. Undeleter los encuentra comparando lo que hay dentro de cada archivo, marca qué copia conservar y mueve el resto a su Papelera.',
        shotAlt: 'Pantalla Archivos duplicados de Undeleter agrupando fotos idénticas, con una copia marcada para conservar y las copias sobrantes seleccionadas',
        sections: [
          { h: 'Encuentra duplicados reales, no solo nombres parecidos', p: ['Undeleter compara los archivos por su contenido. Primero agrupa los archivos del mismo tamaño y luego los compara paso a paso hasta que solo quedan copias idénticas, así nunca confunde dos fotos distintas con el mismo nombre.'] },
          { h: 'Quédate con la copia correcta', p: ['En cada grupo, Undeleter elige qué copia conservar, y tú revisas todos los grupos antes de quitar nada.'] },
          { h: 'Nada se pierde por error', p: ['Los duplicados quitados van primero a la Papelera de Undeleter. Se quedan ahí de 3 a 30 días, según elijas en Ajustes (7 días por defecto), para que puedas restaurar lo que quieras si cambias de opinión.'] },
          {
            h: 'También en la app: fotos parecidas y archivos grandes',
            list: [
              'Fotos parecidas: ráfagas y fotos casi idénticas agrupadas para que te quedes con la mejor',
              'Limpiador de archivos grandes: te muestra qué ocupa tu almacenamiento',
            ],
          },
        ],
        faq: [
          { q: '¿Cómo sabe Undeleter que dos archivos están duplicados?', a: 'Compara el contenido de los archivos, no sus nombres. Los archivos del mismo tamaño se comparan paso a paso hasta que solo quedan copias exactas.' },
          { q: '¿Puedo deshacer la eliminación de un duplicado?', a: 'Sí. Los duplicados quitados van a la Papelera de Undeleter y se quedan ahí el tiempo que hayas elegido (7 días por defecto), así que puedes restaurarlos.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Compresor de fotos y videos',
        card: 'Reduce el tamaño de fotos y videos grandes para liberar espacio. Tus originales nunca se sobrescriben.',
        title: 'Comprimir fotos y videos en Android para liberar espacio',
        description: 'Comprime fotos y videos grandes en Android para liberar almacenamiento. Undeleter guarda copias más pequeñas, conserva los datos de la foto y nunca sobrescribe tus originales.',
        h1: 'Comprime fotos y videos para liberar espacio',
        lede: 'Las fotos grandes, las capturas antiguas y los videos largos ocupan la mayor parte del almacenamiento del móvil. Undeleter te muestra cuánto puedes ahorrar, crea copias más pequeñas y nunca sobrescribe tus originales.',
        shotAlt: 'Pantalla Archivos duplicados de Undeleter con las herramientas Optimizar fotos y Optimizar vídeos para reducir fotos y videos grandes',
        sections: [
          { h: 'Mira en qué se va el espacio', p: ['Undeleter ordena tus archivos multimedia en grupos como fotos grandes, capturas antiguas e imágenes descargadas, y te muestra cuánto espacio podría liberar cada grupo antes de empezar.'] },
          { h: 'Solo lo que de verdad se reducirá', p: ['Las fotos que ya están bien comprimidas se dejan como están, para no perder calidad a cambio de nada. Los datos de la foto, como la fecha en que se hizo, se conservan en la nueva copia.'] },
          {
            h: 'Tus originales siguen a salvo',
            list: [
              'Las copias más pequeñas se guardan en Pictures/Undeleter/Optimised',
              'Tus originales nunca se sobrescriben',
              'Si decides sustituir un original, primero va a la Papelera de Undeleter, desde donde aún puedes restaurarlo',
            ],
          },
          { h: 'Videos en segundo plano', p: ['La compresión de videos sigue funcionando aunque salgas de la app, con una notificación que muestra el progreso.'] },
        ],
        faq: [
          { q: '¿Comprimir fotos reduce su calidad?', a: 'Las copias comprimidas son más pequeñas, así que se cambia algo de detalle por espacio. Undeleter se salta las fotos que ya están bien comprimidas y nunca sobrescribe tus originales, así puedes comparar antes de sustituir nada.' },
          { q: '¿Dónde se guardan las fotos y videos comprimidos?', a: 'En Pictures/Undeleter/Optimised, en tu móvil.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Recuperar archivos',
        items: [
          { q: '¿Cómo recupero fotos borradas en Android sin root?', a: 'Instala Undeleter, toca Fotos y deja que analice. Revisa papeleras, carpetas de apps, archivos ocultos y copias de vista previa, y nada de eso necesita root. Mira lo que encuentra, selecciona las fotos que quieras y toca Restaurar.' },
          { q: '¿Puedo recuperar videos borrados de mi móvil?', a: 'A menudo sí, si el video sigue en tu móvil. Toca Vídeos o haz un análisis profundo, reproduce los videos que encuentre y restaura los que quieras.' },
          { q: '¿Undeleter puede recuperar cualquier archivo borrado?', a: 'Ninguna app puede. Undeleter solo restaura archivos que siguen en tu móvil o tarjeta SD. Cuando Android reutiliza el espacio que ocupaba un archivo, este se sobrescribe y ninguna app puede recuperarlo. Analizar poco después de borrar da más posibilidades.' },
          { q: '¿Puede recuperar archivos de hace años o después de restablecer el móvil?', a: 'Es muy poco probable. Con el tiempo, y tras un restablecimiento, el espacio de los archivos antiguos casi siempre se sobrescribe. Undeleter es más útil con archivos borrados recientemente, y Photo Guard protege las fotos nuevas a partir de ahora.' },
          { q: '¿Por qué algunas fotos recuperadas tienen menos resolución?', a: 'Si el original ya no está, Undeleter puede encontrar todavía la copia pequeña que tu móvil guardó para las vistas previas. Cada resultado muestra su resolución y su tamaño, así lo sabes antes de restaurarlo.' },
          { q: '¿Adónde van los archivos recuperados?', a: 'De nuevo a tu móvil, todos juntos en Recuperados, que puedes abrir desde la app.' },
          { q: '¿Funciona con tarjetas SD?', a: 'Sí. El análisis profundo puede incluir una tarjeta SD o una memoria USB en cuanto la eliges en el selector de carpetas de Android. Analizar es gratis; restaurar sus resultados forma parte de Premium.' },
          { q: '¿Puede recuperar mensajes o contactos borrados?', a: 'No. Undeleter recupera archivos: fotos, videos, audios y documentos. No recupera mensajes de chat, contactos ni registros de llamadas.' },
        ],
      },
      {
        title: 'Privacidad y seguridad',
        items: [
          { q: '¿Mis archivos salen de mi móvil?', a: 'No. El análisis, la recuperación, Photo Guard y todas las demás funciones se ejecutan en tu móvil. Tus archivos nunca se suben y Undeleter no necesita cuenta.' },
          { q: '¿Por qué Undeleter necesita acceso a todos los archivos?', a: 'Para buscar en tu almacenamiento archivos recuperables, ocultos, duplicados y grandes, y para guardar los archivos que restauras. Android solo ofrece este permiso como todo o nada. Puedes retirarlo cuando quieras en los ajustes del móvil.' },
          { q: '¿Undeleter funciona sin internet?', a: 'Sí. Todas las funciones van sin conexión. Internet solo se usa para los anuncios y las suscripciones.' },
          { q: '¿Puedo bloquear la app?', a: 'Sí. El bloqueo de la app protege Recuperados, la Papelera y Photo Guard con un PIN o tu huella.' },
        ],
      },
      {
        title: 'Precio, anuncios y Premium',
        items: [
          { q: '¿Undeleter es gratis?', a: 'Undeleter es gratis para descargar y analizar. Puedes restaurar archivos de los análisis rápidos tras un anuncio breve, o elegir Premium para restauraciones ilimitadas, restaurar los resultados del análisis profundo y no ver anuncios.' },
          { q: '¿Qué añade Premium?', a: `Restauraciones ilimitadas, restaurar los resultados del análisis profundo, sin anuncios y copias de Photo Guard guardadas durante ${PREM} días en lugar de ${FREE} días, con más espacio. Premium es una suscripción opcional semanal, mensual o anual.` },
          { q: '¿Cómo cancelo Premium?', a: 'En Google Play Store, en Pagos y suscripciones y luego Suscripciones. Premium sigue activo hasta el final del periodo que pagaste. Desinstalar la app no cancela la suscripción.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: recuperar fotos, videos y archivos borrados en Android',
      description: 'Recupera fotos, videos, audios y documentos borrados en Android sin root. Revisa antes de restaurar, protege tus fotos nuevas con Photo Guard y libera espacio. Tus archivos nunca salen del móvil.',
      eyebrow: 'Recuperación de fotos, videos y archivos para Android',
      h1: 'Recupera fotos, videos y archivos borrados en Android',
      lede: '¿Has borrado algo sin querer? Undeleter analiza tu móvil, te enseña lo que encuentra y restaura solo lo que elijas. Sin root, sin cuenta, y tus archivos nunca salen de tu móvil.',
      howLink: 'Cómo funciona',
      highlightsLabel: 'Ventajas',
      highlights: ['Sin root', 'Sin conexión', 'Sin cuenta', 'Android 7+'],
      heroAlt: 'Pantalla de inicio de Undeleter con Fotos, Videos, Audio y Documentos para recuperar, y un aviso de que se restauraron 12 fotos',
      bannerAlt: 'Undeleter: recupera fotos y videos borrados. Más de 250.000 usuarios confían en Undeleter; 4 en 1 para fotos, videos, audio y documentos; sin root, nada se sube, funciona sin conexión, restaura desde la Papelera',
      howEyebrow: 'Cómo funciona',
      howH2: 'Tres pasos para recuperar tus archivos',
      featuresEyebrow: 'Funciones',
      featuresH2: 'Recupera, protege y libera espacio con una sola app',
      showcase: [
        {
          eyebrow: 'Análisis profundo',
          title: 'Busca más allá cuando un análisis rápido no basta',
          text: 'El análisis profundo revisa fotos, videos, audio y documentos de una vez, abre archivos guardados con un nombre equivocado y puede incluir una tarjeta SD o una memoria USB. Analizar es gratis; restaurar sus resultados forma parte de Premium.',
          points: ['Todos los tipos de archivo en un solo análisis', 'Encuentra archivos renombrados y sin extensión', 'Análisis semanal opcional de archivos recién borrados'],
          alt: 'Análisis profundo de Undeleter: elige fotos, videos, audio y documentos, con archivos renombrados incluidos',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Una copia privada de cada foto nueva',
          text: `Activa Photo Guard y cada foto nueva tendrá una copia privada durante ${FREE} días (${PREM} días con Premium). Si se borra más tarde, puedes restaurarla en segundos.`,
          points: ['Elige las carpetas que quieres proteger', 'Las copias se quedan en tu móvil, ocultas en la galería', 'Se pausa sola cuando queda poco espacio'],
          alt: 'La pestaña Proteger con Proteger archivos nuevos activado, guardando una copia privada de cada foto nueva',
        },
        {
          eyebrow: 'Liberar espacio',
          title: 'Reduce fotos y videos grandes sin perder los originales',
          text: 'Mira cuánto ocupan las fotos grandes, las capturas antiguas y las descargas, crea copias más pequeñas y quita los duplicados. Los originales nunca se sobrescriben.',
          points: ['Comprime fotos y videos', 'Encuentra archivos duplicados', 'Lo que quitas espera en la Papelera antes de borrarse'],
          alt: 'Archivos duplicados de Undeleter agrupando fotos idénticas, con las herramientas Optimizar fotos y Optimizar vídeos',
        },
      ],
      typesEyebrow: 'Qué recupera',
      typesH2: 'Fotos, videos, audio y documentos',
      goodToKnow: 'Conviene saberlo',
      soonH2: 'Por qué importa analizar pronto',
      soonP: 'Cuando borras un archivo, Android marca su espacio como libre, pero no lo borra al momento. Hasta que se guarda algo nuevo ahí, a menudo el archivo todavía se puede encontrar. En cuanto ese espacio se reutiliza, el archivo se sobrescribe y ninguna app puede recuperarlo.',
      soonPoints: ['Analiza lo antes posible después de borrar', 'Evita hacer fotos o videos nuevos hasta que hayas analizado', 'Activa Photo Guard para poder restaurar siempre las fotos nuevas'],
      soonLink: 'Qué puede y qué no puede recuperar Undeleter',
      privacyEyebrow: 'Privado desde el diseño',
      privacyH2: 'Tus archivos se quedan en tu móvil',
      privacyP: 'Undeleter no tiene servidores que reciban tus archivos. Todo ocurre en tu dispositivo.',
      allQuestions: 'Todas las preguntas',
    },
    how: {
      title: 'Cómo recupera Undeleter los archivos borrados (y qué no puede recuperar)',
      description: 'Cómo Undeleter encuentra y restaura fotos, videos y archivos borrados en Android sin root, por qué los archivos sobrescritos no vuelven y cómo se protege tu privacidad.',
      h1: 'Cómo recupera Undeleter los archivos borrados',
      lede: 'Qué pasa cuando borras un archivo, dónde busca Undeleter y una explicación honesta de lo que se puede y no se puede recuperar.',
      shotAlt: 'Recuperación de fotos de Undeleter con fotos borradas encontradas en papeleras y carpetas de apps, listas para restaurar',
      bodyHtml: `
<h2>Qué pasa cuando borras un archivo</h2>
<p>Borrar un archivo normalmente no lo elimina del todo al momento. A menudo primero pasa a una papelera, la de Android o la de la app desde la que lo borraste. Incluso después, Android simplemente marca ese espacio como libre. Los datos del archivo siguen ahí hasta que se escribe algo nuevo encima.</p>
<p>Por eso los archivos borrados hace poco son mucho más fáciles de recuperar que los antiguos, y por eso conviene analizar antes de hacer fotos nuevas o instalar actualizaciones.</p>
<h2>Dónde busca Undeleter</h2>
<p>Un análisis pasa por cinco fases, y puedes ver cada una en pantalla:</p>
<ol>
<li><strong>Lectura de la papelera del sistema.</strong> Android 11 y versiones posteriores guardan durante un tiempo los archivos borrados recientemente en una papelera del sistema. Undeleter la lee primero.</li>
<li><strong>Búsqueda en papeleras.</strong> La galería, el gestor de archivos y otras apps suelen tener sus propias papeleras en tu almacenamiento.</li>
<li><strong>Indexación de tu galería.</strong> Undeleter compara lo que hay en esos lugares con lo que sigue en tu galería.</li>
<li><strong>Búsqueda de archivos ocultos.</strong> Archivos y carpetas ocultos, y las copias pequeñas de vista previa que guarda tu móvil.</li>
<li><strong>Comprobación de lo encontrado.</strong> Undeleter revisa los resultados antes de mostrártelos.</li>
</ol>
<p>El análisis profundo va más allá: busca también audios y documentos, abre los archivos sin extensión o con una equivocada para ver qué son en realidad y puede incluir una tarjeta SD o una memoria USB.</p>
<h2>Analiza, revisa, restaura</h2>
<ol>
<li><strong>Analiza.</strong> Elige Fotos, Vídeos, Audio o Documentos, o haz un análisis profundo de todo a la vez.</li>
<li><strong>Revisa.</strong> Mira lo que Undeleter ha encontrado. Busca, ordena y filtra los resultados, y abre cualquier archivo para comprobarlo.</li>
<li><strong>Restaura.</strong> Selecciona los archivos que quieras y toca Restaurar. Se guardan de nuevo en tu móvil, todos juntos en Recuperados.</li>
</ol>
<h2>Qué no puede recuperar Undeleter</h2>
<p>Preferimos ser claros en esto antes que prometer demasiado:</p>
<ul>
<li><strong>Archivos sobrescritos.</strong> Cuando Android reutiliza el espacio de un archivo, ese archivo desaparece para cualquier app, incluida la nuestra.</li>
<li><strong>Archivos de hace mucho tiempo o tras restablecer el móvil.</strong> En casi todos los casos ese espacio ya se ha reutilizado.</li>
<li><strong>Mensajes, contactos y registros de llamadas.</strong> Undeleter recupera archivos: fotos, videos, audios y documentos.</li>
<li><strong>Archivos que solo estaban en la nube.</strong> Para esos, revisa la papelera de tu servicio en la nube.</li>
</ul>
<p>Si un análisis no encuentra nada, normalmente significa que el archivo ya se ha sobrescrito. Para que no vuelva a pasar con tus fotos nuevas, activa <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>Tu privacidad</h2>
<ul>
<li>Todas las funciones se ejecutan en tu móvil y van sin conexión. Tus archivos nunca se suben y no hay servidores que los reciban.</li>
<li>Undeleter pide <strong>acceso a todos los archivos</strong> para poder revisar tu almacenamiento y guardar los archivos restaurados. Android solo ofrece este permiso como todo o nada; puedes retirarlo cuando quieras en los ajustes del móvil.</li>
<li>No hace falta cuenta ni root.</li>
<li>Internet solo se usa para los anuncios de la versión gratuita y para las suscripciones.</li>
</ul>
<p>Tienes todos los detalles en la <a href="@/privacy-policy/" hreflang="en">política de privacidad</a> (en inglés).</p>
<h2>Gratis y Premium</h2>
<p>Undeleter es gratis para descargar y analizar. Puedes restaurar archivos tras un anuncio breve, o elegir Premium para restauraciones ilimitadas, sin anuncios y con copias de Photo Guard guardadas durante ${PREM} días en lugar de ${FREE}. Restaurar los resultados del análisis profundo también forma parte de Premium; el análisis profundo en sí es gratis. Premium es una suscripción opcional que se renueva automáticamente y se puede cancelar cuando quieras en Google Play.</p>`,
      tipHtml: 'Consejo: antes de analizar, revisa el álbum <strong class="text-text">Eliminados recientemente</strong> o la <strong class="text-text">Papelera</strong> de tu galería y la papelera de tu servicio en la nube. Si el archivo está ahí, puedes devolverlo a su sitio con un toque.',
    },
    faq: {
      title: 'Preguntas frecuentes de Undeleter: recuperar fotos, videos y archivos borrados',
      description: 'Respuestas sobre cómo recuperar fotos y videos borrados en Android con Undeleter: root, tarjetas SD, qué no se puede recuperar, privacidad, permisos, anuncios y Premium.',
      h1: 'Preguntas frecuentes',
      crumb: 'Preguntas frecuentes',
      askPrefix: '¿No encuentras tu respuesta? Escribe a',
    },
    contact: {
      title: 'Contactar con el soporte de Undeleter',
      description: '¿Preguntas, errores o sugerencias sobre la app Undeleter? Escribe al equipo de Undeleter en MobiSaving Technologies.',
      h1: 'Contacto',
      crumb: 'Contacto',
      lede: '¿Tienes una pregunta, has encontrado un error o tienes una idea? Escribe al equipo de Undeleter.',
      email: 'Correo electrónico',
      mailSubject: 'Undeleter',
      publisher: 'Editor',
      refund: 'Para el reembolso o la cancelación de una suscripción, usa Google Play: Pagos y suscripciones y luego Suscripciones. Google gestiona los pagos, así que puede resolverlo más rápido que nosotros.',
      problemH2: '¿Quieres informar de un problema?',
      helps: 'Nos ayuda mucho que incluyas:',
      tips: ['El modelo de tu móvil y la versión de Android', 'Qué pantalla o función estabas usando', 'Qué esperabas que pasara y qué pasó en realidad', 'Una captura de pantalla, si puedes'],
      dontSend: 'Por favor, no nos envíes los archivos que intentas recuperar. Undeleter funciona en tu móvil y nunca necesitamos tus archivos para ayudarte.',
      moreHtml: 'Muchas preguntas tienen respuesta en las <a href="@/faq/">preguntas frecuentes</a> y en <a href="@/how-it-works/">Cómo funciona</a>.',
    },
    features: {
      title: 'Funciones: recuperación de fotos, videos y archivos para Android',
      description: 'Todo lo que hace Undeleter: recuperar fotos y videos, análisis profundo para audios y documentos, Photo Guard, buscador de duplicados, compresor de fotos y videos, Papelera y bloqueo de la app.',
      h1: 'Todo lo que hace Undeleter',
      lede: 'Recupera fotos, videos, audios y documentos borrados, protege las fotos nuevas antes de perderlas y libera espacio sin arriesgar tus originales.',
      recover: 'Recuperar y proteger',
      freeUp: 'Liberar espacio',
      also: 'También en la app',
      fileTypes: 'Tipos de archivo',
    },
    feature: {
      tryIt: (name: string) => `Prueba ${name === 'Photo Guard' ? name : name.toLowerCase()} en tu móvil. Gratis para descargar y analizar.`,
      stepGuides: 'Guías paso a paso',
      commonQ: (name: string) => `${name}: preguntas frecuentes`,
      more: 'Más en Undeleter',
    },
    guides: {
      title: 'Guías de recuperación para Android: fotos, videos y archivos',
      description: 'Guías paso a paso para recuperar fotos, videos, audios y documentos borrados en móviles Android, incluidos los Samsung Galaxy, empezando por los pasos gratuitos.',
      h1: 'Guías de recuperación',
      lede: 'Ayuda honesta y paso a paso para recuperar fotos, videos y archivos borrados en Android. Todas las guías empiezan por los pasos gratuitos, porque el archivo que perdiste puede seguir en una papelera.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Recuperar fotos borradas en Android sin root',
      h1: 'Cómo recuperar fotos borradas en Android sin root',
      description: 'Paso a paso: revisa primero las papeleras y luego analiza tu móvil en busca de fotos borradas, sin root. Qué funciona, qué no y cómo no volver a perder una foto.',
      card: 'Los lugares gratuitos que debes revisar primero y cómo analizar tu móvil en busca de fotos borradas, sin root.',
    },
    'recover-deleted-videos-android': {
      title: 'Cómo recuperar videos borrados en Android',
      h1: 'Cómo recuperar videos borrados en Android',
      description: '¿Has borrado un video de tu móvil Android? Revisa primero estas papeleras y luego busca videos borrados y ocultos. Por qué los videos se sobrescriben rápido y qué hacer ya.',
      card: 'Los videos se sobrescriben antes que las fotos. Qué hacer enseguida y cómo recuperarlos.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Recuperar archivos y documentos borrados en Android',
      h1: 'Cómo recuperar archivos, audios y documentos borrados en Android',
      description: 'Recupera documentos, notas de voz y otros archivos borrados en Android: adónde van los archivos borrados, qué papelera revisar y cómo encontrar archivos guardados con otro nombre.',
      card: 'Documentos, notas de voz, música y otros archivos: adónde van al borrarlos y cómo encontrarlos.',
    },
    'check-recently-deleted-first': {
      title: '¿Has borrado una foto? Revisa estas papeleras de Android',
      h1: '¿Has borrado una foto sin querer? Revisa primero estas papeleras',
      description: 'Antes de instalar nada, revisa las carpetas Eliminados recientemente, Papelera y Papelera de reciclaje de tu móvil Android. Dónde está cada una y cuánto tiempo guarda tus archivos.',
      card: 'La mayoría de las fotos borradas siguen en una papelera. Dónde buscar en Android, en dos minutos.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Recuperar fotos borradas en un Samsung Galaxy',
      h1: 'Cómo recuperar fotos borradas en un móvil Samsung Galaxy',
      description: 'Recupera fotos borradas en un Samsung Galaxy: la Papelera de la Galería, la papelera de Mis Archivos, OneDrive y Google Fotos, y cómo analizar el móvil si las papeleras están vacías.',
      card: 'Papelera de la Galería, Mis Archivos, OneDrive y Google Fotos, y un análisis si las papeleras están vacías.',
    },
  },
};

export default es;
