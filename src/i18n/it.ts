// Italian ("tu", as in the Play listing). App names match the app's values-it strings: Foto, Video, Audio,
// Documenti, Ripristina, Recuperati, Cestino, Profonda (tab) / Scansione approfondita, Proteggi (tab),
// Proteggi i nuovi file, Blocco app, File rinominati, File duplicati, Avvia.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const it: Dict = {
  defaultDescription:
    'Recupera foto, video, audio e documenti cancellati su Android. Senza root, senza account, e i tuoi file non lasciano mai il telefono.',

  ui: {
    skip: 'Vai al contenuto',
    homeAria: 'Home di Undeleter',
    menu: 'Menu',
    mainNav: 'Navigazione principale',
    darkTheme: 'Tema scuro',
    nav: { features: 'Funzioni', guides: 'Guide', how: 'Come funziona', faq: 'FAQ' },
    getOnPlay: 'Scarica su Google Play',
    install: 'Installa',
    stickyLine: 'Gratis su Google Play · Senza root',
    home: 'Home',
    learnMore: 'Scopri di più',
    learnMoreAbout: (x: string) => ` su ${x}`,
    faqHeading: 'Domande frequenti',
    footerBlurb: 'Recupera foto, video, audio e documenti cancellati su Android. Senza root, senza account, e i tuoi file restano sul telefono.',
    explore: 'Esplora',
    about: 'Informazioni',
    privacy: 'Informativa sulla privacy',
    terms: 'Termini di servizio',
    contact: 'Contatti',
    language: 'Lingua',
    inEnglish: '(in inglese)',
    trademarks: 'Google Play è un marchio di Google LLC. Android è un marchio di Google LLC.',
    ctaHeading: 'Hai appena cancellato qualcosa? Scansiona prima che venga sovrascritto.',
    ctaText: 'Prima scansioni, migliori sono le possibilità. Undeleter è gratis da scaricare e per la scansione, funziona senza root e tiene i tuoi file sul telefono.',
    guideCtaHeading: 'Scansiona il telefono con Undeleter',
    guideCtaText: 'Gratis da scaricare e per la scansione. Senza root, senza account, e i tuoi file non lasciano mai il telefono.',
    minRead: (n: number) => `${n} min di lettura`,
    updated: 'Aggiornato il',
    byTeam: `Dal team di ${SITE.name}`,
    quickAnswer: 'In breve',
    onThisPage: 'In questa pagina',
    alsoAsk: 'Altre domande frequenti',
    relatedGuides: 'Guide correlate',
    breadcrumb: 'Percorso di navigazione',
  },

  content: {
    trust: [
      { label: 'Senza root', text: 'Funziona su Android 7 e successivi, senza fare il root del telefono.' },
      { label: 'Funziona offline', text: 'Scansione e ripristino avvengono sul telefono, anche senza internet.' },
      { label: 'Nessun account', text: 'Nessuna registrazione. I tuoi file non vengono mai caricati online.' },
      { label: 'Prima l’anteprima', text: 'Guarda ogni file prima di ripristinarlo e recupera solo quello che vuoi.' },
    ],
    how: [
      { title: 'Scansiona', text: 'Scegli Foto, Video, Audio o Documenti, oppure avvia una scansione approfondita per cercare tutto insieme.' },
      { title: 'Anteprima', text: 'Guarda cosa ha trovato Undeleter. Cerca, ordina e filtra i risultati e apri ogni file per controllarlo.' },
      { title: 'Ripristina', text: 'Seleziona i file che vuoi e tocca Ripristina. Vengono salvati di nuovo sul telefono, raccolti in Recuperati.' },
    ],
    fileTypes: [
      { label: 'Foto', formats: 'JPG, PNG, HEIC, WebP e altri' },
      { label: 'Video', formats: 'MP4, MOV, 3GP, MKV e altri' },
      { label: 'Audio', formats: 'Messaggi vocali, registrazioni e musica' },
      { label: 'Documenti', formats: 'PDF, Word, Excel, PowerPoint e file di testo' },
    ],
    extras: [
      { title: 'Cestino', text: 'I file che rimuovi in Undeleter restano nel Cestino da 3 a 30 giorni, come imposti tu, prima di sparire.' },
      { title: 'Recuperati', text: 'Tutto ciò che ripristini è raccolto in un unico posto.' },
      { title: 'Blocco app', text: 'Proteggi Recuperati, il Cestino e Photo Guard con un PIN o la tua impronta.' },
      { title: 'Pulizia file grandi', text: 'Scopri cosa occupa la memoria ed elimina ciò che non ti serve più.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Recupero foto',
        card: 'Trova le foto cancellate nei cestini, nelle cartelle delle app e nei posti nascosti, e rimettile nella galleria.',
        title: 'Recuperare foto cancellate su Android senza root',
        description: 'Recupera foto cancellate su Android senza root. Undeleter cerca nei cestini, nelle cartelle delle app e nei file nascosti, mostra l’anteprima di ogni foto e ripristina quelle che scegli.',
        h1: 'Recupera foto cancellate su Android',
        lede: 'Hai cancellato una foto per sbaglio? Undeleter cerca dove le foto cancellate restano spesso, ti mostra cosa trova e ripristina solo le foto che scegli. Senza root e senza account.',
        shotAlt: 'Recupero foto di Undeleter con foto cancellate trovate nei cestini e nelle cartelle delle app, quattro selezionate e pronte da ripristinare',
        sections: [
          {
            h: 'Dove Undeleter cerca le foto cancellate',
            p: ['Quando cancelli una foto, Android e molte app non la eliminano del tutto subito. Undeleter controlla i posti dove spesso restano delle copie:'],
            list: [
              'Il cestino di sistema e i cestini delle app di galleria e gestione file',
              'Le cartelle di cestino e cache che altre app lasciano nella memoria',
              'File e cartelle nascosti che la galleria non mostra',
              'Le copie più piccole che il telefono conserva per le anteprime. Se l’originale non c’è più, Undeleter spesso trova ancora una di queste versioni a risoluzione più bassa',
            ],
          },
          {
            h: 'Anteprima prima del ripristino',
            p: [
              'Ogni foto mostra risoluzione e dimensione, così distingui un originale a piena risoluzione da una piccola copia di anteprima. Cerca per nome file, ordina e filtra i risultati e apri ogni foto prima di decidere.',
              'Le foto ripristinate tornano sul telefono e sono raccolte in Recuperati, così le ritrovi facilmente.',
            ],
          },
          { h: 'Formati foto', p: ['JPG, PNG, HEIC, WebP e gli altri formati di immagine più diffusi, compresi screenshot e foto salvate dalle app di messaggistica.'] },
          {
            h: 'Come recuperare foto cancellate con Undeleter',
            steps: [
              'Installa Undeleter da Google Play e consenti l’accesso alla memoria che serve per scansionare il telefono.',
              'Tocca Foto. La scansione controlla i cestini, la galleria e i contenuti nascosti.',
              'Sfoglia le foto trovate e seleziona quelle che vuoi.',
              'Tocca Ripristina. Le foto vengono salvate di nuovo sul telefono.',
            ],
          },
          {
            h: 'Cosa aspettarsi',
            p: [
              'Undeleter può ripristinare solo foto che si trovano ancora da qualche parte sul telefono o sulla scheda SD. Quando Android riutilizza lo spazio di una foto, la foto viene sovrascritta e nessuna app può recuperarla. Per questo scansionare subito dopo la cancellazione dà le migliori possibilità.',
              `Per non perdere mai più una nuova foto, attiva Photo Guard: conserva una copia privata di ogni nuova foto per ${FREE} giorni (${PREM} giorni con Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Posso recuperare foto cancellate su Android senza root?', a: 'Sì. Undeleter non richiede il root. Cerca le foto cancellate nei cestini, nelle cartelle delle app, nei file nascosti e nelle copie di anteprima che una normale app può leggere.' },
          { q: 'Perché una foto recuperata è più piccola dell’originale?', a: 'Se l’originale non c’è più, a volte Undeleter trova solo la copia più piccola che il telefono aveva salvato per le anteprime. Ogni risultato mostra risoluzione e dimensione, così sai prima cosa otterrai.' },
          { q: 'Dove vengono salvate le foto recuperate?', a: 'Di nuovo sul telefono, in una cartella Recuperati che puoi aprire nell’app e nella galleria.' },
        ],
      },
      'video-recovery': {
        name: 'Recupero video',
        card: 'Trova i video cancellati e nascosti, guardali in anteprima e ripristina le clip che ti servono.',
        title: 'Recuperare video cancellati su Android',
        description: 'Recupera video cancellati su Android senza root. Undeleter trova video MP4, MOV, 3GP e MKV cancellati e nascosti, te li fa vedere in anteprima e ripristina quelli che scegli.',
        h1: 'Recupera video cancellati su Android',
        lede: 'Undeleter cerca i video cancellati e nascosti sul telefono e sulla scheda SD, ti fa guardare ognuno prima di ripristinarlo e salva le clip scelte sul telefono.',
        shotAlt: 'Scheda File di Undeleter con la cronologia di Recuperati, Cestino e Ottimizzati e le note su nessun root, nessun caricamento, offline e ripristino dal Cestino',
        sections: [
          {
            h: 'Trova i video cancellati e nascosti',
            p: ['I video sono grandi, quindi telefoni e app spesso li spostano in un cestino prima di eliminarli davvero. Undeleter controlla queste cartelle, il cestino di sistema e le cartelle nascoste che la galleria non mostra.'],
            list: [
              'Video cancellati dalla galleria o da un gestore di file',
              'Video che le app tengono in cartelle nascoste',
              'Video su una scheda SD o una chiavetta USB, con la scansione approfondita',
            ],
          },
          { h: 'Guarda prima di ripristinare', p: ['Apri qualsiasi video nei risultati e guardalo prima. Ripristina solo le clip che vuoi: vengono salvate di nuovo sul telefono e raccolte in Recuperati.'] },
          { h: 'Formati video', p: ['MP4, MOV, 3GP, MKV e gli altri formati video più diffusi.'] },
          {
            h: 'Come recuperare video cancellati con Undeleter',
            steps: [
              'Apri Undeleter e tocca Video.',
              'Attendi la fine della scansione. Tieni l’app aperta mentre controlla la memoria.',
              'Guarda i video trovati e seleziona quelli che vuoi.',
              'Tocca Ripristina.',
            ],
          },
          {
            h: 'Cosa aspettarsi',
            p: [
              'Un video si può ripristinare solo finché è ancora sul telefono. Poiché i video sono grandi, nuove foto, video e aggiornamenti delle app ne sovrascrivono presto lo spazio. Scansiona il prima possibile ed evita di registrare nuovi video nel frattempo.',
              'Photo Guard può conservare copie private anche dei nuovi video, se attivi l’opzione video.',
            ],
          },
        ],
        faq: [
          { q: 'Posso recuperare un video cancellato dal telefono?', a: 'Spesso sì, se il video è ancora sul telefono. Undeleter controlla i cestini, le cartelle nascoste e, con la scansione approfondita, la scheda SD. Nessuna app può ripristinare un video già sovrascritto.' },
          { q: 'Posso vedere un video prima di ripristinarlo?', a: 'Sì. Puoi riprodurre qualsiasi video nei risultati, poi ripristinare solo quelli che vuoi.' },
          { q: 'Recupera anche i video dalla scheda SD?', a: 'Sì. La scansione approfondita può includere una scheda SD o una chiavetta USB oltre alla memoria interna, dopo che scegli l’unità nel selettore di cartelle di Android.' },
        ],
      },
      'deep-scan': {
        name: 'Scansione approfondita',
        card: 'Una sola scansione per foto, video, audio e documenti, compresi file rinominati, schede SD e chiavette USB.',
        title: 'Scansione approfondita: recuperare file, audio e documenti cancellati su Android',
        description: 'La scansione approfondita recupera in un solo passaggio foto, video, audio e documenti cancellati su Android, compresi i file con estensione sbagliata o mancante, nella memoria interna, nelle schede SD e nelle chiavette USB.',
        h1: 'Scansione approfondita: ogni tipo di file in una scansione',
        lede: 'Quando una scansione rapida non basta, la scansione approfondita cerca più a fondo. Controlla insieme foto, video, audio e documenti, trova i file salvati con il nome sbagliato e può includere la scheda SD o una chiavetta USB.',
        shotAlt: 'Scansione approfondita di Undeleter: scelta tra foto, video, audio e documenti, con file rinominati e scansione settimanale attivati',
        sections: [
          {
            h: 'Cosa aggiunge la scansione approfondita',
            list: [
              'Foto, video, audio e documenti in un’unica scansione',
              'File senza estensione o con quella sbagliata: li apre per vedere cosa sono davvero',
              'Una scheda SD o una chiavetta USB oltre alla memoria interna, nella stessa scansione',
              'Una scansione settimanale facoltativa che ti avvisa quando compaiono foto, video o audio cancellati di recente',
            ],
          },
          { h: 'Recupera audio e documenti', p: ['La scansione approfondita trova messaggi vocali, registrazioni e musica, oltre a documenti come PDF, Word, Excel, PowerPoint e file di testo, finché sono ancora nella memoria.'] },
          { h: 'Schede SD e chiavette USB', p: ['Scegli l’unità nel selettore di cartelle di Android. Undeleter mantiene l’accesso in lettura e può scansionarla insieme alla memoria interna. Puoi revocare l’accesso quando vuoi nelle impostazioni del telefono.'] },
          {
            h: 'Come avviare una scansione approfondita',
            steps: [
              'Apri Undeleter e vai nella scheda Profonda.',
              'In «Scegli cosa scansionare» seleziona foto, video, audio, documenti o tutto, e decidi se includere i file rinominati. Aggiungi una scheda SD o una chiavetta USB per scansionare anche quelle.',
              'Tocca Avvia e sfoglia i risultati ordinati per tipo.',
            ],
          },
          { h: 'Scansione gratis, ripristino con Premium', p: ['La scansione approfondita è gratuita, così vedi esattamente cosa trova prima di decidere. Il ripristino dei risultati della scansione approfondita fa parte di Premium. Le scansioni rapide di Foto, Video, Audio e Documenti possono ripristinare file anche nella versione gratuita.'] },
        ],
        faq: [
          { q: 'Che differenza c’è tra scansione rapida e scansione approfondita?', a: 'Una scansione rapida cerca un solo tipo di file, come foto o video. La scansione approfondita cerca insieme foto, video, audio e documenti, apre i file con estensione sbagliata o mancante per capire cosa sono e può includere una scheda SD o una chiavetta USB.' },
          { q: 'Posso recuperare file audio e messaggi vocali cancellati?', a: 'Sì, se sono ancora nella memoria. La scansione approfondita trova messaggi vocali, registrazioni e file musicali.' },
          { q: 'La scansione approfondita è gratuita?', a: 'Avviare una scansione approfondita è gratis, così vedi cosa trova. Il ripristino dei risultati fa parte di Premium.' },
          { q: 'A cosa serve la scansione settimanale?', a: 'Se la attivi, Undeleter esegue una scansione una volta a settimana e ti invia una notifica quando compaiono foto, video o audio cancellati di recente. Puoi disattivarla quando vuoi.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Una copia di sicurezza privata di ogni nuova foto per ${FREE} giorni (${PREM} giorni con Premium), così una foto cancellata può sempre tornare.`,
        title: 'Photo Guard: non perdere mai più una nuova foto su Android',
        description: `Photo Guard conserva una copia privata di ogni nuova foto sul tuo telefono Android per ${FREE} giorni (${PREM} giorni con Premium), così puoi ripristinarla anche dopo averla cancellata dalla galleria.`,
        h1: 'Photo Guard: non perdere mai più una nuova foto',
        lede: 'Il recupero funziona meglio quando resta qualcosa da recuperare. Attiva Photo Guard e Undeleter conserva una copia privata di ogni nuova foto. Se poi viene cancellata dalla galleria o da un’altra app, la ripristini in pochi secondi.',
        shotAlt: 'Scheda Proteggi di Undeleter con «Proteggi i nuovi file» attivo, così ogni nuova foto ha una copia privata da ripristinare',
        sections: [
          {
            h: 'Come funziona Photo Guard',
            p: ['Nell’app trovi Photo Guard nella scheda Proteggi, con il nome «Proteggi i nuovi file».'],
            list: [
              'Scegli le cartelle da proteggere, come Fotocamera e Screenshot',
              'Ogni nuova foto in quelle cartelle riceve una copia privata, salvata nell’app e nascosta alla galleria',
              'Attiva l’opzione video per proteggere anche i nuovi video (occupano molto più spazio)',
              'Se una foto protetta viene cancellata, Undeleter la mostra come salvata e puoi ripristinarla',
            ],
          },
          {
            h: 'Per quanto tempo vengono conservate le copie',
            p: [
              `Le copie restano ${FREE} giorni, o ${PREM} giorni con Premium, poi vengono rimosse automaticamente. Premium dà a Photo Guard anche più spazio.`,
              'Photo Guard ha un limite di spazio, così non riempie mai il telefono. Se lo spazio scarseggia, si mette in pausa, conserva le copie che ha e riparte da solo quando torna spazio libero.',
            ],
          },
          { h: 'Privato per scelta', p: ['Le copie restano sul telefono. Non vengono mai caricate online, sono invisibili alla galleria e alle altre app e sono escluse dai backup del dispositivo e dal trasferimento a un nuovo telefono. Puoi eliminare tutte le copie quando vuoi.'] },
          {
            h: 'Provalo',
            steps: [
              'In Undeleter apri la scheda Proteggi, attiva «Proteggi i nuovi file» e scegli le cartelle.',
              'Fai uno screenshot e aspetta qualche secondo.',
              'Cancella lo screenshot dalla galleria e torna in Undeleter. Compare come salvato, pronto da ripristinare.',
            ],
          },
        ],
        faq: [
          { q: 'Photo Guard è un backup nel cloud?', a: 'No. Le copie restano sul telefono, nascoste alla galleria, e non vengono mai caricate. Per questo non ti proteggono se il telefono stesso si perde o viene ripristinato; per quello tieni un backup nel cloud.' },
          { q: 'Per quanto tempo Photo Guard conserva le copie?', a: `${FREE} giorni nella versione gratuita e ${PREM} giorni con Premium. Poi le copie vengono rimosse automaticamente.` },
          { q: 'Photo Guard riempirà la memoria?', a: 'No. Ha un limite di spazio. Se il telefono resta a corto di spazio, si mette in pausa e conserva le copie già fatte.' },
        ],
      },
      'duplicate-finder': {
        name: 'Trova duplicati',
        card: 'Trova foto, video e file duplicati, tieni una copia e sposta il resto nel Cestino.',
        title: 'Trovare ed eliminare foto e file duplicati su Android',
        description: 'Trova foto, video e file duplicati su Android in base al contenuto, tieni la copia migliore e sposta il resto nel Cestino di Undeleter, da dove puoi ancora ripristinarli.',
        h1: 'Trova ed elimina foto e file duplicati',
        lede: 'Foto doppie, video inoltrati e file scaricati due volte riempiono il telefono senza farsi notare. Undeleter li trova confrontando il contenuto di ogni file, indica la copia da tenere e sposta il resto nel suo Cestino.',
        shotAlt: 'Schermata File duplicati di Undeleter che raggruppa foto identiche, con una copia da tenere e le altre selezionate',
        sections: [
          { h: 'Veri duplicati, non solo nomi simili', p: ['Undeleter confronta i file in base al contenuto. Prima raggruppa i file della stessa dimensione, poi li confronta passo dopo passo finché restano solo le copie vere. Così due foto diverse con lo stesso nome non vengono mai confuse.'] },
          { h: 'Tieni la copia giusta', p: ['Per ogni gruppo Undeleter sceglie quale copia tenere, e tu controlli ogni gruppo prima che venga rimosso qualcosa.'] },
          { h: 'Niente va perso per sbaglio', p: ['I duplicati rimossi finiscono prima nel Cestino di Undeleter. Ci restano da 3 a 30 giorni, come imposti nelle impostazioni (7 giorni di default), così puoi ripristinare tutto se cambi idea.'] },
          {
            h: 'Anche nell’app: foto simili e file grandi',
            list: [
              'Foto simili: raffiche e scatti quasi identici raggruppati per tenere il migliore',
              'Pulizia file grandi: mostra cosa occupa la memoria',
            ],
          },
        ],
        faq: [
          { q: 'Come fa Undeleter a sapere che due file sono duplicati?', a: 'Confronta il contenuto dei file, non i nomi. I file della stessa dimensione vengono confrontati passo dopo passo finché restano solo le copie esatte.' },
          { q: 'Posso annullare la rimozione di un duplicato?', a: 'Sì. I duplicati rimossi vanno nel Cestino di Undeleter e ci restano per il periodo impostato (7 giorni di default), quindi puoi ripristinarli.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Comprimi foto e video',
        card: 'Riduci le foto e i video grandi per liberare spazio. I tuoi originali non vengono mai sovrascritti.',
        title: 'Comprimere foto e video su Android per liberare spazio',
        description: 'Comprimi foto e video grandi su Android per liberare memoria. Undeleter salva copie più piccole, conserva i dettagli delle foto e non sovrascrive mai gli originali.',
        h1: 'Comprimi foto e video per liberare spazio',
        lede: 'Foto grandi, vecchi screenshot e video lunghi occupano gran parte della memoria di un telefono. Undeleter ti mostra quanto puoi risparmiare, crea copie più piccole e non sovrascrive mai gli originali.',
        shotAlt: 'Schermata File duplicati di Undeleter con gli strumenti Ottimizza foto e Ottimizza video per ridurre foto e video grandi',
        sections: [
          { h: 'Scopri dove finisce la memoria', p: ['Undeleter ordina i tuoi contenuti in gruppi come foto grandi, vecchi screenshot e immagini scaricate, e mostra in anticipo quanto spazio potrebbe liberare ogni gruppo.'] },
          { h: 'Solo ciò che diventa davvero più piccolo', p: ['Le foto già ben compresse vengono lasciate così, per non perdere qualità inutilmente. I dettagli delle foto, come la data dello scatto, restano nella nuova copia.'] },
          {
            h: 'I tuoi originali restano al sicuro',
            list: [
              'Le copie più piccole vengono salvate in Pictures/Undeleter/Optimised',
              'Gli originali non vengono mai sovrascritti',
              'Se scegli di sostituire un originale, finisce prima nel Cestino di Undeleter, da dove puoi ancora ripristinarlo',
            ],
          },
          { h: 'I video in background', p: ['La compressione dei video continua anche se esci dall’app, con una notifica che mostra l’avanzamento.'] },
        ],
        faq: [
          { q: 'Le foto compresse perdono qualità?', a: 'Le copie compresse sono più piccole, al prezzo di un po’ di dettaglio. Undeleter salta le foto già ben compresse e non sovrascrive mai gli originali, così puoi confrontare prima di sostituire qualcosa.' },
          { q: 'Dove vengono salvate le foto e i video compressi?', a: 'In Pictures/Undeleter/Optimised sul telefono.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Recuperare file',
        items: [
          { q: 'Come recupero le foto cancellate su Android senza root?', a: 'Installa Undeleter, tocca Foto e lascialo scansionare. Controlla cestini, cartelle delle app, file nascosti e copie di anteprima, e niente di tutto questo richiede il root. Sfoglia ciò che trova, seleziona le foto che vuoi e tocca Ripristina.' },
          { q: 'Posso recuperare video cancellati dal telefono?', a: 'Spesso sì, se il video è ancora sul telefono. Tocca Video o avvia una scansione approfondita, guarda i video trovati e ripristina quelli che vuoi.' },
          { q: 'Undeleter può recuperare qualsiasi file cancellato?', a: 'Nessuna app può farlo. Undeleter ripristina solo i file ancora presenti sul telefono o sulla scheda SD. Quando Android riutilizza lo spazio di un file, questo viene sovrascritto e nessuna app può recuperarlo. Scansionare subito dopo la cancellazione dà le migliori possibilità.' },
          { q: 'Può recuperare file di anni fa o dopo un ripristino di fabbrica?', a: 'È molto improbabile. Con il tempo e dopo un ripristino, lo spazio dei vecchi file è quasi sempre sovrascritto. Undeleter aiuta soprattutto con i file cancellati di recente, e Photo Guard protegge le nuove foto da ora in poi.' },
          { q: 'Perché alcune foto recuperate hanno una risoluzione più bassa?', a: 'Se l’originale non c’è più, Undeleter può ancora trovare la copia più piccola che il telefono aveva salvato per le anteprime. Ogni risultato mostra risoluzione e dimensione, così lo sai prima di ripristinare.' },
          { q: 'Dove finiscono i file recuperati?', a: 'Di nuovo sul telefono, raccolti in Recuperati, che puoi aprire nell’app.' },
          { q: 'Funziona con le schede SD?', a: 'Sì. La scansione approfondita può includere una scheda SD o una chiavetta USB dopo che la scegli nel selettore di cartelle di Android. La scansione approfondita è gratuita; il ripristino dei suoi risultati fa parte di Premium.' },
          { q: 'Può recuperare messaggi o contatti cancellati?', a: 'No. Undeleter recupera file: foto, video, audio e documenti. Non può ripristinare messaggi delle chat, contatti o registro chiamate.' },
        ],
      },
      {
        title: 'Privacy e sicurezza',
        items: [
          { q: 'I miei file lasciano il telefono?', a: 'No. Scansione, ripristino, Photo Guard e tutte le altre funzioni girano sul telefono. I tuoi file non vengono mai caricati e Undeleter non richiede un account.' },
          { q: 'Perché Undeleter chiede l’accesso a tutti i file?', a: 'Per cercare nella memoria file recuperabili, nascosti, duplicati e grandi, e per salvare i file ripristinati. Android offre questo permesso solo come tutto o niente. Puoi revocarlo quando vuoi nelle impostazioni del telefono.' },
          { q: 'Undeleter funziona senza internet?', a: 'Sì. Tutte le funzioni lavorano offline. Internet serve solo per la pubblicità e gli abbonamenti.' },
          { q: 'Posso bloccare l’app?', a: 'Sì. Il Blocco app protegge Recuperati, il Cestino e Photo Guard con un PIN o la tua impronta.' },
        ],
      },
      {
        title: 'Prezzi, pubblicità e Premium',
        items: [
          { q: 'Undeleter è gratis?', a: 'Undeleter è gratis da scaricare e per la scansione. Puoi ripristinare i file delle scansioni rapide dopo una breve pubblicità, oppure scegliere Premium per ripristini illimitati, il ripristino dei risultati della scansione approfondita e niente pubblicità.' },
          { q: 'Cosa offre Premium?', a: `Ripristini illimitati, il ripristino dei risultati della scansione approfondita, niente pubblicità e copie di Photo Guard conservate ${PREM} giorni invece di ${FREE}, con più spazio. Premium è un abbonamento facoltativo settimanale, mensile o annuale.` },
          { q: 'Come annullo Premium?', a: 'Nel Google Play Store, in Pagamenti e abbonamenti, poi Abbonamenti. Premium resta attivo fino alla fine del periodo pagato. Disinstallare l’app non annulla l’abbonamento.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: recupera foto, video e file cancellati su Android',
      description: 'Recupera foto, video, audio e documenti cancellati su Android senza root. Anteprima prima del ripristino, protezione delle nuove foto con Photo Guard e spazio liberato. I tuoi file non lasciano mai il telefono.',
      eyebrow: 'Recupero di foto, video e file per Android',
      h1: 'Recupera foto, video e file cancellati su Android',
      lede: 'Hai cancellato qualcosa per sbaglio? Undeleter scansiona il telefono, ti mostra cosa trova e ripristina solo ciò che scegli. Senza root, senza account, e i tuoi file non lasciano mai il telefono.',
      howLink: 'Come funziona',
      highlightsLabel: 'Punti di forza',
      highlights: ['Senza root', 'Offline', 'Nessun account', 'Android 7+'],
      heroAlt: 'Schermata Home di Undeleter con Foto, Video, Audio e Documenti da recuperare e un messaggio che indica 12 foto ripristinate',
      bannerAlt: 'Undeleter: recupera foto e video cancellati. Oltre 250.000 utenti si fidano di Undeleter; 4 in 1 per foto, video, audio e documenti; senza root, nessun caricamento, funziona offline, ripristino dal Cestino',
      howEyebrow: 'Come funziona',
      howH2: 'Tre passaggi per riavere i tuoi file',
      featuresEyebrow: 'Funzioni',
      featuresH2: 'Recupera, proteggi e libera spazio in un’unica app',
      showcase: [
        {
          eyebrow: 'Scansione approfondita',
          title: 'Cerca più a fondo quando una scansione rapida non basta',
          text: 'La scansione approfondita controlla in un solo passaggio foto, video, audio e documenti, apre i file con il nome sbagliato e può includere una scheda SD o una chiavetta USB. La scansione è gratuita; il ripristino dei risultati fa parte di Premium.',
          points: ['Ogni tipo di file in una scansione', 'Trova file rinominati e senza estensione', 'Scansione settimanale facoltativa dei file cancellati di recente'],
          alt: 'Scansione approfondita di Undeleter: scelta tra foto, video, audio e documenti, con i file rinominati',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Una copia di sicurezza privata di ogni nuova foto',
          text: `Attiva Photo Guard e ogni nuova foto riceve una copia privata per ${FREE} giorni (${PREM} giorni con Premium). Se poi viene cancellata, la ripristini in pochi secondi.`,
          points: ['Scegli quali cartelle proteggere', 'Le copie restano sul telefono, nascoste alla galleria', 'Si mette in pausa da solo quando lo spazio scarseggia'],
          alt: 'Scheda Proteggi con «Proteggi i nuovi file» attivo, che conserva una copia privata di ogni nuova foto',
        },
        {
          eyebrow: 'Libera spazio',
          title: 'Riduci foto e video grandi, tieni gli originali',
          text: 'Scopri quanto spazio occupano foto grandi, vecchi screenshot e download, crea copie più piccole ed elimina i duplicati. Gli originali non vengono mai sovrascritti.',
          points: ['Compressione di foto e video', 'Ricerca di file duplicati', 'Ciò che rimuovi aspetta nel Cestino prima di sparire'],
          alt: 'File duplicati di Undeleter con foto identiche raggruppate e gli strumenti Ottimizza foto e Ottimizza video',
        },
      ],
      typesEyebrow: 'Cosa recupera',
      typesH2: 'Foto, video, audio e documenti',
      goodToKnow: 'Buono a sapersi',
      soonH2: 'Perché conviene scansionare presto',
      soonP: 'Quando cancelli un file, Android segna il suo spazio come libero ma non lo cancella subito. Finché non ci viene scritto sopra qualcosa di nuovo, il file spesso si può ancora trovare. Quando lo spazio viene riutilizzato, il file è sovrascritto e nessuna app può recuperarlo.',
      soonPoints: ['Scansiona il prima possibile dopo la cancellazione', 'Evita nuove foto e video finché non hai scansionato', 'Attiva Photo Guard così le nuove foto sono sempre recuperabili'],
      soonLink: 'Cosa Undeleter può e non può recuperare',
      privacyEyebrow: 'Privato per scelta',
      privacyH2: 'I tuoi file restano sul telefono',
      privacyP: 'Undeleter non ha server che ricevono i tuoi file. Tutto avviene sul tuo dispositivo.',
      allQuestions: 'Tutte le domande',
    },
    how: {
      title: 'Come Undeleter recupera i file cancellati (e cosa non può fare)',
      description: 'Come Undeleter trova e ripristina foto, video e file cancellati su Android senza root, perché i file sovrascritti non tornano e come viene protetta la tua privacy.',
      h1: 'Come Undeleter recupera i file cancellati',
      lede: 'Cosa succede quando cancelli un file, dove cerca Undeleter e uno sguardo onesto su cosa si può recuperare e cosa no.',
      shotAlt: 'Recupero foto di Undeleter con foto cancellate trovate nei cestini e nelle cartelle delle app, pronte da ripristinare',
      bodyHtml: `
<h2>Cosa succede quando cancelli un file</h2>
<p>Cancellare un file di solito non lo elimina subito. Spesso finisce prima in un cestino, quello di Android o quello dell’app in cui l’hai cancellato. Anche dopo, Android segna solo il suo spazio come libero. I dati restano lì finché non ci viene scritto sopra qualcosa di nuovo.</p>
<p>Per questo i file cancellati di recente si recuperano molto più facilmente di quelli vecchi, e per questo conviene scansionare prima di scattare nuove foto o installare aggiornamenti.</p>
<h2>Dove cerca Undeleter</h2>
<p>Una scansione passa per cinque fasi, che puoi seguire sullo schermo:</p>
<ol>
<li><strong>Lettura del cestino di sistema.</strong> Da Android 11 i file cancellati di recente restano per un po’ in un cestino di sistema. Undeleter lo legge per primo.</li>
<li><strong>Ricerca nei cestini.</strong> Gallerie, gestori di file e altre app hanno spesso il proprio cestino nella memoria.</li>
<li><strong>Indicizzazione della galleria.</strong> Undeleter confronta ciò che si trova in quei posti con ciò che è ancora nella galleria.</li>
<li><strong>Ricerca dei contenuti nascosti.</strong> File e cartelle nascosti, e le piccole copie di anteprima che il telefono conserva.</li>
<li><strong>Verifica dei risultati.</strong> Undeleter controlla ciò che ha trovato prima di mostrartelo.</li>
</ol>
<p>La scansione approfondita va oltre: cerca anche audio e documenti, apre i file con estensione sbagliata o mancante per capire cosa sono davvero e può includere una scheda SD o una chiavetta USB.</p>
<h2>Scansiona, guarda, ripristina</h2>
<ol>
<li><strong>Scansiona.</strong> Scegli Foto, Video, Audio o Documenti, oppure avvia una scansione approfondita per cercare tutto insieme.</li>
<li><strong>Anteprima.</strong> Guarda cosa ha trovato Undeleter. Cerca, ordina e filtra i risultati e apri ogni file per controllarlo.</li>
<li><strong>Ripristina.</strong> Seleziona i file che vuoi e tocca Ripristina. Vengono salvati di nuovo sul telefono, raccolti in Recuperati.</li>
</ol>
<h2>Cosa Undeleter non può recuperare</h2>
<p>Preferiamo essere onesti piuttosto che promettere troppo:</p>
<ul>
<li><strong>File sovrascritti.</strong> Quando Android riutilizza lo spazio di un file, il file è perso per qualsiasi app, compresa la nostra.</li>
<li><strong>File molto vecchi o precedenti a un ripristino di fabbrica.</strong> Quello spazio è quasi sempre stato riutilizzato da tempo.</li>
<li><strong>Messaggi, contatti e registro chiamate.</strong> Undeleter recupera file: foto, video, audio e documenti.</li>
<li><strong>File che esistevano solo nel cloud.</strong> Controlla invece il cestino del tuo servizio cloud.</li>
</ul>
<p>Se una scansione non trova nulla, di solito il file è già stato sovrascritto. Perché non succeda più con le nuove foto, attiva <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>La tua privacy</h2>
<ul>
<li>Tutte le funzioni girano sul telefono, offline. I tuoi file non vengono mai caricati e non c’è nessun server che li riceve.</li>
<li>Undeleter chiede l’<strong>accesso a tutti i file</strong> per cercare nella memoria e salvare i file ripristinati. Android offre questo permesso solo come tutto o niente; puoi revocarlo quando vuoi nelle impostazioni del telefono.</li>
<li>Nessun account e nessun root necessari.</li>
<li>Internet serve solo per la pubblicità nella versione gratuita e per gli abbonamenti.</li>
</ul>
<p>Tutti i dettagli sono nell’<a href="@/privacy-policy/" hreflang="en">informativa sulla privacy</a> (in inglese).</p>
<h2>Gratis e Premium</h2>
<p>Undeleter è gratis da scaricare e per la scansione. Puoi ripristinare i file dopo una breve pubblicità, oppure scegliere Premium: ripristini illimitati, niente pubblicità e copie di Photo Guard conservate ${PREM} giorni invece di ${FREE}. Anche il ripristino dei risultati della scansione approfondita fa parte di Premium; la scansione approfondita in sé è gratuita. Premium è un abbonamento facoltativo, con rinnovo automatico e annullabile in qualsiasi momento su Google Play.</p>`,
      tipHtml: 'Consiglio: prima di scansionare, controlla l’album <strong class="text-text">Eliminati di recente</strong> o il <strong class="text-text">Cestino</strong> della galleria e il cestino del tuo servizio cloud. Se il file è lì, lo recuperi con un tocco.',
    },
    faq: {
      title: 'FAQ di Undeleter: recuperare foto, video e file cancellati',
      description: 'Risposte sul recupero di foto e video cancellati su Android con Undeleter: root, schede SD, limiti, privacy, permessi, pubblicità e Premium.',
      h1: 'Domande frequenti',
      crumb: 'FAQ',
      askPrefix: 'Non trovi la risposta? Scrivi a',
    },
    contact: {
      title: 'Contatta l’assistenza di Undeleter',
      description: 'Domande, bug da segnalare o un parere sull’app Undeleter? Scrivi al team di Undeleter di MobiSaving Technologies.',
      h1: 'Contatti',
      crumb: 'Contatti',
      lede: 'Hai una domanda, hai trovato un bug o hai un’idea? Scrivi al team di Undeleter.',
      email: 'E-mail',
      mailSubject: 'Undeleter',
      publisher: 'Editore',
      refund: 'Per un rimborso o l’annullamento dell’abbonamento usa Google Play: Pagamenti e abbonamenti, poi Abbonamenti. I pagamenti li gestisce Google, quindi è più veloce che passare da noi.',
      problemH2: 'Vuoi segnalare un problema?',
      helps: 'Ci aiuta molto se indichi:',
      tips: ['Il modello del telefono e la versione di Android', 'La schermata o la funzione che stavi usando', 'Cosa ti aspettavi e cosa è successo invece', 'Uno screenshot, se possibile'],
      dontSend: 'Per favore non inviarci i file che stai cercando di recuperare. Undeleter funziona sul tuo telefono e non abbiamo mai bisogno dei tuoi file per aiutarti.',
      moreHtml: 'Molte domande trovano risposta nelle <a href="@/faq/">FAQ</a> e in <a href="@/how-it-works/">Come funziona</a>.',
    },
    features: {
      title: 'Funzioni: recupero di foto, video e file per Android',
      description: 'Tutto ciò che fa Undeleter: recupero di foto e video, scansione approfondita di audio e documenti, Photo Guard, ricerca dei duplicati, compressione di foto e video, Cestino e Blocco app.',
      h1: 'Tutto ciò che fa Undeleter',
      lede: 'Recupera foto, video, audio e documenti cancellati, proteggi le nuove foto prima che vadano perse e libera spazio senza rischiare gli originali.',
      recover: 'Recupera e proteggi',
      freeUp: 'Libera spazio',
      also: 'Anche nell’app',
      fileTypes: 'Tipi di file',
    },
    feature: {
      tryIt: (name: string) => `Prova «${name}» sul tuo telefono. Gratis da scaricare e per la scansione.`,
      stepGuides: 'Guide passo passo',
      commonQ: (name: string) => `${name}: domande frequenti`,
      more: 'Altro in Undeleter',
    },
    guides: {
      title: 'Guide al recupero su Android: foto, video e file',
      description: 'Guide passo passo per recuperare foto, video, audio e documenti cancellati sui telefoni Android, Samsung Galaxy compresi, partendo dai passaggi gratuiti.',
      h1: 'Guide al recupero',
      lede: 'Un aiuto onesto, passo passo, per riavere foto, video e file cancellati su Android. Ogni guida parte dai passaggi gratuiti, perché il file perso potrebbe essere ancora in un cestino.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Recuperare foto cancellate su Android senza root',
      h1: 'Come recuperare foto cancellate su Android senza root',
      description: 'Passo passo: controlla prima i cestini, poi scansiona il telefono senza root per trovare le foto cancellate. Cosa funziona, cosa no e come non perdere più una foto.',
      card: 'I posti gratuiti da controllare per primi, poi come scansionare il telefono senza root per trovare foto cancellate.',
    },
    'recover-deleted-videos-android': {
      title: 'Recuperare video cancellati su Android',
      h1: 'Come recuperare video cancellati su Android',
      description: 'Hai cancellato un video dal tuo telefono Android? Controlla prima questi cestini, poi cerca i video cancellati e nascosti. Perché i video vengono sovrascritti presto e cosa fare adesso.',
      card: 'I video vengono sovrascritti prima delle foto. Cosa fare subito e come riaverli.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Recuperare file e documenti cancellati su Android',
      h1: 'Come recuperare file, audio e documenti cancellati su Android',
      description: 'Recupera documenti, messaggi vocali e altri file cancellati su Android: dove vanno i file cancellati, quale cestino controllare e come trovare i file con il nome sbagliato.',
      card: 'Documenti, messaggi vocali, musica e altri file: dove vanno quando li cancelli e come ritrovarli.',
    },
    'check-recently-deleted-first': {
      title: 'Foto cancellata? Controlla questi cestini di Android',
      h1: 'Hai cancellato una foto per sbaglio? Controlla prima questi cestini',
      description: 'Prima di installare qualsiasi cosa, controlla le cartelle Eliminati di recente, Cestino e Recycle Bin del tuo telefono Android. Dove si trovano e per quanto tempo conservano i file.',
      card: 'La maggior parte delle foto cancellate è ancora in un cestino. Dove guardare su Android, in due minuti.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Recuperare foto cancellate su Samsung Galaxy',
      h1: 'Come recuperare foto cancellate su un Samsung Galaxy',
      description: 'Recupera foto cancellate su un Samsung Galaxy: Cestino della Galleria, Cestino di Archivio, OneDrive e Google Foto, poi la scansione se sono tutti vuoti.',
      card: 'Cestino della Galleria, Archivio, OneDrive e Google Foto, poi una scansione se i cestini sono vuoti.',
    },
  },
};

export default it;
