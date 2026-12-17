// German ("du", as in the Play listing). App names match the app's values-de strings: Bilder, Videos, Audio,
// Dokumente, Wiederherstellen, Wiederhergestellt, Papierkorb, Tiefenscan (tab and feature), Schutz (tab),
// Neue Dateien schützen, App-Sperre, Umbenannte Dateien, Doppelte Dateien.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const de: Dict = {
  defaultDescription:
    'Gelöschte Fotos, Videos, Audiodateien und Dokumente auf Android wiederherstellen. Ohne Root, ohne Konto, und deine Dateien verlassen nie dein Handy.',

  ui: {
    skip: 'Zum Inhalt springen',
    homeAria: 'Undeleter Startseite',
    menu: 'Menü',
    mainNav: 'Hauptmenü',
    darkTheme: 'Dunkles Design',
    nav: { features: 'Funktionen', guides: 'Anleitungen', how: 'So funktioniert’s', faq: 'FAQ' },
    getOnPlay: 'Bei Google Play laden',
    install: 'Installieren',
    stickyLine: 'Kostenlos bei Google Play · Ohne Root',
    home: 'Start',
    learnMore: 'Mehr erfahren',
    learnMoreAbout: (x: string) => ` über ${x}`,
    faqHeading: 'Häufige Fragen',
    footerBlurb: 'Gelöschte Fotos, Videos, Audiodateien und Dokumente auf Android wiederherstellen. Ohne Root, ohne Konto, und deine Dateien bleiben auf deinem Handy.',
    explore: 'Entdecken',
    about: 'Über uns',
    privacy: 'Datenschutzerklärung',
    terms: 'Nutzungsbedingungen',
    contact: 'Kontakt',
    language: 'Sprache',
    inEnglish: '(auf Englisch)',
    trademarks: 'Google Play ist eine Marke von Google LLC. Android ist eine Marke von Google LLC.',
    ctaHeading: 'Gerade etwas gelöscht? Scanne, bevor es überschrieben wird.',
    ctaText: 'Je früher du scannst, desto besser die Chancen. Undeleter ist kostenlos zum Herunterladen und Scannen, funktioniert ohne Root und lässt deine Dateien auf deinem Handy.',
    guideCtaHeading: 'Scanne dein Handy mit Undeleter',
    guideCtaText: 'Kostenlos herunterladen und scannen. Ohne Root, ohne Konto, und deine Dateien verlassen nie dein Handy.',
    minRead: (n: number) => `${n} Min. Lesezeit`,
    updated: 'Aktualisiert am',
    byTeam: `Vom ${SITE.name}-Team`,
    quickAnswer: 'Kurz gesagt',
    onThisPage: 'Auf dieser Seite',
    alsoAsk: 'Weitere häufige Fragen',
    relatedGuides: 'Ähnliche Anleitungen',
    breadcrumb: 'Brotkrümelnavigation',
  },

  content: {
    trust: [
      { label: 'Ohne Root', text: 'Läuft ab Android 7, ohne dass du dein Handy rooten musst.' },
      { label: 'Funktioniert offline', text: 'Scan und Wiederherstellung laufen auf deinem Handy, auch ohne Internet.' },
      { label: 'Kein Konto', text: 'Keine Anmeldung nötig. Deine Dateien werden nie hochgeladen.' },
      { label: 'Erst ansehen', text: 'Sieh dir jede Datei vor dem Wiederherstellen an und stelle nur wieder her, was du willst.' },
    ],
    how: [
      { title: 'Scannen', text: 'Wähle Bilder, Videos, Audio oder Dokumente oder starte einen Tiefenscan für alles auf einmal.' },
      { title: 'Ansehen', text: 'Sieh dir an, was Undeleter gefunden hat. Suche, sortiere und filtere die Ergebnisse und öffne jede Datei zur Kontrolle.' },
      { title: 'Wiederherstellen', text: 'Wähle die gewünschten Dateien aus und tippe auf Wiederherstellen. Sie werden wieder auf deinem Handy gespeichert, gesammelt unter Wiederhergestellt.' },
    ],
    fileTypes: [
      { label: 'Fotos', formats: 'JPG, PNG, HEIC, WebP und mehr' },
      { label: 'Videos', formats: 'MP4, MOV, 3GP, MKV und mehr' },
      { label: 'Audio', formats: 'Sprachnachrichten, Aufnahmen und Musik' },
      { label: 'Dokumente', formats: 'PDF, Word, Excel, PowerPoint und Textdateien' },
    ],
    extras: [
      { title: 'Papierkorb', text: 'Dateien, die du in Undeleter entfernst, bleiben je nach Einstellung 3 bis 30 Tage im Papierkorb, bevor sie weg sind.' },
      { title: 'Wiederhergestellt', text: 'Alles, was du wiederherstellst, liegt gesammelt an einem Ort.' },
      { title: 'App-Sperre', text: 'Schütze Wiederhergestellt, den Papierkorb und Photo Guard mit einer PIN oder deinem Fingerabdruck.' },
      { title: 'Große Dateien aufräumen', text: 'Sieh, was deinen Speicher belegt, und lösche, was du nicht mehr brauchst.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Fotos wiederherstellen',
        card: 'Finde gelöschte Fotos in Papierkörben, App-Ordnern und versteckten Orten und hole sie zurück in deine Galerie.',
        title: 'Gelöschte Fotos auf Android ohne Root wiederherstellen',
        description: 'Gelöschte Fotos auf Android ohne Root wiederherstellen. Undeleter durchsucht Papierkörbe, App-Ordner und versteckte Dateien, zeigt dir jedes Foto vorab und stellt die gewählten wieder her.',
        h1: 'Gelöschte Fotos auf Android wiederherstellen',
        lede: 'Versehentlich ein Foto gelöscht? Undeleter sucht dort, wo gelöschte Fotos oft zurückbleiben, zeigt dir, was es findet, und stellt nur die Fotos wieder her, die du auswählst. Ohne Root und ohne Konto.',
        shotAlt: 'Fotowiederherstellung in Undeleter mit gelöschten Fotos aus Papierkörben und App-Ordnern, vier davon ausgewählt und bereit zum Wiederherstellen',
        sections: [
          {
            h: 'Wo Undeleter nach gelöschten Fotos sucht',
            p: ['Wenn du ein Foto löschst, entfernen Android und viele Apps es nicht sofort vollständig. Undeleter prüft die Orte, an denen oft noch Kopien liegen:'],
            list: [
              'Den Papierkorb des Systems und die Papierkörbe von Galerie- und Datei-Apps',
              'Papierkorb- und Cache-Ordner, die andere Apps auf deinem Speicher hinterlassen',
              'Versteckte Dateien und Ordner, die deine Galerie nicht anzeigt',
              'Die kleineren Kopien, die dein Handy für Vorschauen speichert. Ist das Original weg, findet Undeleter oft noch eine dieser Versionen mit geringerer Auflösung',
            ],
          },
          {
            h: 'Vor dem Wiederherstellen ansehen',
            p: [
              'Jedes Foto zeigt Auflösung und Dateigröße, damit du ein Original in voller Größe von einer kleinen Vorschaukopie unterscheiden kannst. Suche nach Dateinamen, sortiere und filtere die Ergebnisse und öffne jedes Foto, bevor du dich entscheidest.',
              'Wiederhergestellte Fotos kommen zurück auf dein Handy und liegen gesammelt unter Wiederhergestellt, damit du sie leicht findest.',
            ],
          },
          { h: 'Fotoformate', p: ['JPG, PNG, HEIC, WebP und andere gängige Bildformate, auch Screenshots und Fotos, die aus Messenger-Apps gespeichert wurden.'] },
          {
            h: 'So stellst du gelöschte Fotos mit Undeleter wieder her',
            steps: [
              'Installiere Undeleter über Google Play und erlaube den Speicherzugriff, den die App zum Durchsuchen deines Handys braucht.',
              'Tippe auf Bilder. Der Scan prüft Papierkörbe, deine Galerie und versteckte Medien.',
              'Sieh dir die gefundenen Fotos an und wähle die gewünschten aus.',
              'Tippe auf Wiederherstellen. Deine Fotos werden wieder auf deinem Handy gespeichert.',
            ],
          },
          {
            h: 'Was du erwarten kannst',
            p: [
              'Undeleter kann nur Fotos wiederherstellen, die noch irgendwo auf deinem Handy oder deiner SD-Karte liegen. Sobald Android den Platz eines Fotos neu belegt, ist das Foto überschrieben und keine App kann es zurückholen. Deshalb hast du die besten Chancen, wenn du kurz nach dem Löschen scannst.',
              `Damit du nie wieder ein neues Foto verlierst, schalte Photo Guard ein: Es behält von jedem neuen Foto ${FREE} Tage lang eine private Kopie (${PREM} Tage mit Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Kann ich gelöschte Fotos auf Android ohne Root wiederherstellen?', a: 'Ja. Undeleter braucht kein Root. Es sucht gelöschte Fotos in Papierkörben, App-Ordnern, versteckten Dateien und Vorschaukopien, die eine normale App lesen darf.' },
          { q: 'Warum ist ein wiederhergestelltes Foto kleiner als das Original?', a: 'Ist das Original weg, findet Undeleter manchmal nur die kleinere Kopie, die dein Handy für Vorschauen gespeichert hat. Jedes Ergebnis zeigt Auflösung und Größe, damit du vorher siehst, was du bekommst.' },
          { q: 'Wo werden wiederhergestellte Fotos gespeichert?', a: 'Wieder auf deinem Handy, in einem Ordner Wiederhergestellt, den du in der App und in deiner Galerie öffnen kannst.' },
        ],
      },
      'video-recovery': {
        name: 'Videos wiederherstellen',
        card: 'Finde gelöschte und versteckte Videos, spiele sie vorab ab und stelle die Clips wieder her, die du brauchst.',
        title: 'Gelöschte Videos auf Android wiederherstellen',
        description: 'Gelöschte Videos auf Android ohne Root wiederherstellen. Undeleter findet gelöschte und versteckte MP4-, MOV-, 3GP- und MKV-Videos, spielt sie vorab ab und stellt die gewählten wieder her.',
        h1: 'Gelöschte Videos auf Android wiederherstellen',
        lede: 'Undeleter sucht nach gelöschten und versteckten Videos auf deinem Handy und deiner SD-Karte, lässt dich jedes vor dem Wiederherstellen abspielen und speichert die gewählten Clips wieder auf deinem Handy.',
        shotAlt: 'Undeleter-Tab Dateien mit dem Verlauf von Wiederhergestellt, Papierkorb und Optimiert sowie Hinweisen auf kein Root nötig, kein Upload, offline und Wiederherstellen aus dem Papierkorb',
        sections: [
          {
            h: 'Gelöschte und versteckte Videos finden',
            p: ['Videos sind groß, deshalb verschieben Handys und Apps sie oft erst in einen Papierkorb, bevor sie wirklich entfernt werden. Undeleter prüft diese Ordner, den Papierkorb des Systems und versteckte Ordner, die deine Galerie nicht anzeigt.'],
            list: [
              'Videos, die du in der Galerie oder einem Dateimanager gelöscht hast',
              'Videos, die Apps in versteckten Ordnern ablegen',
              'Videos auf einer SD-Karte oder einem USB-Stick, mit dem Tiefenscan',
            ],
          },
          { h: 'Vor dem Wiederherstellen abspielen', p: ['Öffne jedes Video in den Ergebnissen und sieh es dir zuerst an. Stelle nur die Clips wieder her, die du willst; sie werden wieder auf deinem Handy gespeichert und gesammelt unter Wiederhergestellt abgelegt.'] },
          { h: 'Videoformate', p: ['MP4, MOV, 3GP, MKV und andere gängige Videoformate.'] },
          {
            h: 'So stellst du gelöschte Videos mit Undeleter wieder her',
            steps: [
              'Öffne Undeleter und tippe auf Videos.',
              'Warte, bis der Scan fertig ist. Lass die App geöffnet, während sie deinen Speicher durchsucht.',
              'Spiele die gefundenen Videos ab und wähle die gewünschten aus.',
              'Tippe auf Wiederherstellen.',
            ],
          },
          {
            h: 'Was du erwarten kannst',
            p: [
              'Ein Video lässt sich nur wiederherstellen, solange es noch auf deinem Handy liegt. Weil Videos groß sind, überschreiben neue Fotos, Videos und App-Updates ihren Platz schnell. Scanne also so bald wie möglich und nimm bis dahin keine neuen Videos auf.',
              'Photo Guard kann auch von neuen Videos private Kopien behalten, wenn du die Option für Videos einschaltest.',
            ],
          },
        ],
        faq: [
          { q: 'Kann ich ein gelöschtes Video auf meinem Handy wiederherstellen?', a: 'Oft ja, wenn das Video noch auf deinem Handy liegt. Undeleter prüft Papierkörbe, versteckte Ordner und mit dem Tiefenscan auch deine SD-Karte. Bereits überschriebene Videos kann keine App wiederherstellen.' },
          { q: 'Kann ich ein Video vor dem Wiederherstellen ansehen?', a: 'Ja. Du kannst jedes Video in den Ergebnissen zuerst abspielen und dann nur die gewünschten wiederherstellen.' },
          { q: 'Werden auch Videos von einer SD-Karte wiederhergestellt?', a: 'Ja. Der Tiefenscan kann neben dem internen Speicher auch eine SD-Karte oder einen USB-Stick durchsuchen, sobald du das Laufwerk in der Ordnerauswahl von Android auswählst.' },
        ],
      },
      'deep-scan': {
        name: 'Tiefenscan',
        card: 'Ein Scan für Fotos, Videos, Audio und Dokumente, auch umbenannte Dateien, SD-Karten und USB-Sticks.',
        title: 'Tiefenscan: gelöschte Dateien, Audio und Dokumente auf Android wiederherstellen',
        description: 'Der Tiefenscan stellt gelöschte Fotos, Videos, Audiodateien und Dokumente auf Android in einem Durchgang wieder her, auch Dateien mit falscher oder fehlender Endung, im internen Speicher, auf SD-Karten und USB-Sticks.',
        h1: 'Tiefenscan: alle Dateitypen in einem Scan',
        lede: 'Wenn ein schneller Scan nicht reicht, sucht der Tiefenscan weiter. Er prüft Fotos, Videos, Audio und Dokumente gemeinsam, findet Dateien, die unter falschem Namen gespeichert wurden, und kann deine SD-Karte oder einen USB-Stick einbeziehen.',
        shotAlt: 'Tiefenscan in Undeleter: Fotos, Videos, Audio und Dokumente auswählen, mit umbenannten Dateien und eingeschaltetem wöchentlichem Scan',
        sections: [
          {
            h: 'Was der Tiefenscan zusätzlich kann',
            list: [
              'Fotos, Videos, Audio und Dokumente in einem einzigen Scan',
              'Dateien mit fehlender oder falscher Endung: Der Tiefenscan öffnet sie, um zu sehen, was sie wirklich sind',
              'Eine SD-Karte oder einen USB-Stick zusätzlich zum internen Speicher, im selben Scan',
              'Einen optionalen wöchentlichen Scan, der dich benachrichtigt, wenn neu gelöschte Fotos, Videos oder Audiodateien auftauchen',
            ],
          },
          { h: 'Audio und Dokumente wiederherstellen', p: ['Der Tiefenscan findet Sprachnachrichten, Aufnahmen und Musik sowie Dokumente wie PDF, Word, Excel, PowerPoint und Textdateien, solange sie noch auf deinem Speicher liegen.'] },
          { h: 'SD-Karten und USB-Sticks', p: ['Wähle das Laufwerk in der Ordnerauswahl von Android aus. Undeleter behält dann Lesezugriff darauf und kann es zusammen mit deinem internen Speicher scannen. Diesen Zugriff kannst du jederzeit in den Einstellungen deines Handys entfernen.'] },
          {
            h: 'So startest du einen Tiefenscan',
            steps: [
              'Öffne Undeleter und wechsle zum Tab Tiefenscan.',
              'Wähle unter „Wähle, was gescannt wird“ Fotos, Videos, Audio, Dokumente oder alles aus und lege fest, ob umbenannte Dateien einbezogen werden. Füge eine SD-Karte oder einen USB-Stick hinzu, wenn sie mitgescannt werden sollen.',
              'Tippe auf Starten und sieh dir die Funde nach Typ sortiert an.',
            ],
          },
          { h: 'Scannen kostenlos, Wiederherstellen mit Premium', p: ['Der Tiefenscan ist kostenlos, damit du genau siehst, was er findet, bevor du dich entscheidest. Das Wiederherstellen von Tiefenscan-Ergebnissen gehört zu Premium. Die schnellen Scans für Bilder, Videos, Audio und Dokumente können auch in der kostenlosen Version Dateien wiederherstellen.'] },
        ],
        faq: [
          { q: 'Was ist der Unterschied zwischen einem schnellen Scan und dem Tiefenscan?', a: 'Ein schneller Scan sucht nach einer Dateiart, etwa Bilder oder Videos. Der Tiefenscan sucht Fotos, Videos, Audio und Dokumente gemeinsam, öffnet Dateien mit falscher oder fehlender Endung, um zu sehen, was sie sind, und kann eine SD-Karte oder einen USB-Stick einbeziehen.' },
          { q: 'Kann ich gelöschte Audiodateien und Sprachnachrichten wiederherstellen?', a: 'Ja, wenn sie noch auf deinem Speicher liegen. Der Tiefenscan findet Sprachnachrichten, Aufnahmen und Musikdateien.' },
          { q: 'Ist der Tiefenscan kostenlos?', a: 'Einen Tiefenscan auszuführen ist kostenlos, damit du siehst, was er findet. Das Wiederherstellen der Ergebnisse gehört zu Premium.' },
          { q: 'Was macht der wöchentliche Scan?', a: 'Wenn du ihn einschaltest, scannt Undeleter einmal pro Woche und schickt dir eine Benachrichtigung, wenn neu gelöschte Fotos, Videos oder Audiodateien auftauchen. Du kannst ihn jederzeit ausschalten.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Eine private Sicherheitskopie jedes neuen Fotos für ${FREE} Tage (${PREM} Tage mit Premium), damit ein gelöschtes Foto immer zurückkommen kann.`,
        title: 'Photo Guard: Nie wieder ein neues Foto auf Android verlieren',
        description: `Photo Guard behält von jedem neuen Foto auf deinem Android-Handy ${FREE} Tage lang eine private Kopie (${PREM} Tage mit Premium), damit du es auch nach dem Löschen aus der Galerie wiederherstellen kannst.`,
        h1: 'Photo Guard: nie wieder ein neues Foto verlieren',
        lede: 'Wiederherstellung klappt am besten, wenn noch etwas übrig ist. Schalte Photo Guard ein und Undeleter behält von jedem neuen Foto eine private Kopie. Wird es später aus der Galerie oder einer anderen App gelöscht, stellst du es in Sekunden wieder her.',
        shotAlt: 'Der Tab Schutz in Undeleter mit eingeschaltetem „Neue Dateien schützen“, damit jedes neue Foto eine private Kopie zum Wiederherstellen bekommt',
        sections: [
          {
            h: 'So funktioniert Photo Guard',
            p: ['In der App findest du Photo Guard im Tab Schutz, dort heißt es „Neue Dateien schützen“.'],
            list: [
              'Wähle die Ordner aus, die geschützt werden sollen, etwa Kamera und Screenshots',
              'Jedes neue Foto in diesen Ordnern bekommt eine private Kopie, die in der App gespeichert und in deiner Galerie ausgeblendet ist',
              'Schalte die Option für Videos ein, um auch neue Videos zu schützen (Videos brauchen viel mehr Platz)',
              'Wird ein geschütztes Foto gelöscht, zeigt Undeleter es als sicher an und du kannst es wiederherstellen',
            ],
          },
          {
            h: 'Wie lange Kopien aufbewahrt werden',
            p: [
              `Kopien werden ${FREE} Tage aufbewahrt, mit Premium ${PREM} Tage, und dann automatisch entfernt. Mit Premium bekommt Photo Guard außerdem mehr Speicherplatz.`,
              'Photo Guard hat ein Speicherlimit, damit es dein Handy nie vollmacht. Wird der Platz knapp, pausiert es, behält die vorhandenen Kopien und startet von selbst wieder, sobald Platz da ist.',
            ],
          },
          { h: 'Privat von Grund auf', p: ['Die Kopien bleiben auf deinem Handy. Sie werden nicht hochgeladen, sind für deine Galerie und andere Apps unsichtbar und werden bei Gerätesicherungen und Handywechseln ausgelassen. Du kannst alle Kopien jederzeit löschen.'] },
          {
            h: 'Probier es aus',
            steps: [
              'Öffne in Undeleter den Tab Schutz, schalte „Neue Dateien schützen“ ein und wähle die Ordner aus.',
              'Mach einen Screenshot und warte ein paar Sekunden.',
              'Lösche den Screenshot in deiner Galerie und geh zurück zu Undeleter. Er wird als sicher angezeigt und ist bereit zum Wiederherstellen.',
            ],
          },
        ],
        faq: [
          { q: 'Ist Photo Guard ein Cloud-Backup?', a: 'Nein. Die Kopien bleiben auf deinem Handy, unsichtbar für die Galerie, und werden nie hochgeladen. Deshalb schützen sie dich auch nicht, wenn das Handy selbst verloren geht oder zurückgesetzt wird. Behalte dafür ein Cloud-Backup.' },
          { q: 'Wie lange behält Photo Guard die Kopien?', a: `${FREE} Tage in der kostenlosen Version und ${PREM} Tage mit Premium. Danach werden die Kopien automatisch entfernt.` },
          { q: 'Füllt Photo Guard meinen Speicher?', a: 'Nein. Es hat ein Speicherlimit. Wird der Platz auf deinem Handy knapp, pausiert es und behält die Kopien, die es schon hat.' },
        ],
      },
      'duplicate-finder': {
        name: 'Duplikate finden',
        card: 'Finde doppelte Fotos, Videos und Dateien, behalte eine Kopie und verschiebe den Rest in den Papierkorb.',
        title: 'Doppelte Fotos und Dateien auf Android finden und entfernen',
        description: 'Finde doppelte Fotos, Videos und Dateien auf Android anhand ihres Inhalts, behalte die beste Kopie und verschiebe den Rest in den Papierkorb von Undeleter, wo du sie noch wiederherstellen kannst.',
        h1: 'Doppelte Fotos und Dateien finden und entfernen',
        lede: 'Doppelte Fotos, weitergeleitete Videos und zweimal heruntergeladene Dateien füllen still dein Handy. Undeleter findet sie, indem es den Inhalt jeder Datei vergleicht, markiert die Kopie, die du behalten solltest, und verschiebt den Rest in seinen Papierkorb.',
        shotAlt: 'Undeleter-Bildschirm Doppelte Dateien, der identische Fotos gruppiert, eine Kopie zum Behalten markiert und die übrigen auswählt',
        sections: [
          { h: 'Echte Duplikate, nicht nur ähnliche Namen', p: ['Undeleter vergleicht Dateien anhand ihres Inhalts. Zuerst gruppiert es Dateien gleicher Größe, dann vergleicht es sie Schritt für Schritt, bis nur echte Kopien übrig sind. So werden zwei verschiedene Fotos mit gleichem Namen nie verwechselt.'] },
          { h: 'Die richtige Kopie behalten', p: ['Für jede Gruppe wählt Undeleter aus, welche Kopie bleibt, und du prüfst jede Gruppe, bevor etwas entfernt wird.'] },
          { h: 'Nichts geht aus Versehen verloren', p: ['Entfernte Duplikate landen zuerst im Papierkorb von Undeleter. Dort bleiben sie 3 bis 30 Tage, wie du es in den Einstellungen festlegst (standardmäßig 7 Tage), damit du alles wiederherstellen kannst, falls du es dir anders überlegst.'] },
          {
            h: 'Außerdem in der App: ähnliche Fotos und große Dateien',
            list: [
              'Ähnliche Fotos: Serienbilder und fast identische Aufnahmen gruppiert, damit du die beste behältst',
              'Große Dateien aufräumen: zeigt, was deinen Speicher belegt',
            ],
          },
        ],
        faq: [
          { q: 'Woher weiß Undeleter, dass zwei Dateien Duplikate sind?', a: 'Es vergleicht den Inhalt der Dateien, nicht ihre Namen. Dateien gleicher Größe werden Schritt für Schritt verglichen, bis nur exakte Kopien übrig sind.' },
          { q: 'Kann ich das Entfernen eines Duplikats rückgängig machen?', a: 'Ja. Entfernte Duplikate landen im Papierkorb von Undeleter und bleiben dort für den eingestellten Zeitraum (standardmäßig 7 Tage), sodass du sie wiederherstellen kannst.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Fotos & Videos komprimieren',
        card: 'Verkleinere große Fotos und Videos, um Platz zu schaffen. Deine Originale werden nie überschrieben.',
        title: 'Fotos und Videos auf Android komprimieren und Speicher freigeben',
        description: 'Komprimiere große Fotos und Videos auf Android, um Speicher freizugeben. Undeleter speichert kleinere Kopien, behält die Fotodetails und überschreibt nie deine Originale.',
        h1: 'Fotos und Videos komprimieren und Platz schaffen',
        lede: 'Große Fotos, alte Screenshots und lange Videos belegen den meisten Speicher auf einem Handy. Undeleter zeigt dir, wie viel du sparen kannst, erstellt kleinere Kopien und überschreibt nie deine Originale.',
        shotAlt: 'Undeleter-Bildschirm Doppelte Dateien mit den Werkzeugen Fotos optimieren und Videos optimieren zum Verkleinern großer Fotos und Videos',
        sections: [
          { h: 'Sieh, wo der Speicher bleibt', p: ['Undeleter sortiert deine Medien in Gruppen wie große Fotos, alte Screenshots und heruntergeladene Bilder und zeigt vorab, wie viel Platz jede Gruppe freigeben könnte.'] },
          { h: 'Nur was wirklich kleiner wird', p: ['Fotos, die schon gut komprimiert sind, bleiben unverändert, damit du nicht umsonst Qualität verlierst. Fotodetails wie das Aufnahmedatum bleiben in der neuen Kopie erhalten.'] },
          {
            h: 'Deine Originale bleiben sicher',
            list: [
              'Kleinere Kopien werden unter Pictures/Undeleter/Optimised gespeichert',
              'Deine Originale werden nie überschrieben',
              'Wenn du ein Original ersetzen willst, landet es zuerst im Papierkorb von Undeleter, wo du es noch wiederherstellen kannst',
            ],
          },
          { h: 'Videos im Hintergrund', p: ['Die Videokomprimierung läuft weiter, auch wenn du die App verlässt, mit einer Benachrichtigung, die den Fortschritt zeigt.'] },
        ],
        faq: [
          { q: 'Verlieren komprimierte Fotos an Qualität?', a: 'Komprimierte Kopien sind kleiner, dafür geht etwas Detail verloren. Undeleter überspringt Fotos, die schon gut komprimiert sind, und überschreibt nie deine Originale, sodass du vergleichen kannst, bevor du etwas ersetzt.' },
          { q: 'Wo werden komprimierte Fotos und Videos gespeichert?', a: 'Unter Pictures/Undeleter/Optimised auf deinem Handy.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Dateien wiederherstellen',
        items: [
          { q: 'Wie stelle ich gelöschte Fotos auf Android ohne Root wieder her?', a: 'Installiere Undeleter, tippe auf Bilder und lass die App scannen. Sie prüft Papierkörbe, App-Ordner, versteckte Dateien und Vorschaukopien, und nichts davon braucht Root. Sieh dir die Funde an, wähle die gewünschten Fotos aus und tippe auf Wiederherstellen.' },
          { q: 'Kann ich gelöschte Videos auf meinem Handy wiederherstellen?', a: 'Oft ja, wenn das Video noch auf deinem Handy liegt. Tippe auf Videos oder starte einen Tiefenscan, spiele die gefundenen Videos ab und stelle die gewünschten wieder her.' },
          { q: 'Kann Undeleter jede gelöschte Datei wiederherstellen?', a: 'Das kann keine App. Undeleter stellt nur Dateien wieder her, die noch auf deinem Handy oder deiner SD-Karte liegen. Sobald Android den Platz einer Datei neu belegt, ist sie überschrieben und keine App kann sie zurückholen. Kurz nach dem Löschen zu scannen gibt die besten Chancen.' },
          { q: 'Kann es Dateien von vor Jahren oder nach einem Zurücksetzen wiederherstellen?', a: 'Sehr unwahrscheinlich. Mit der Zeit und nach einem Zurücksetzen ist der Platz alter Dateien fast immer überschrieben. Undeleter hilft vor allem bei kürzlich gelöschten Dateien, und Photo Guard schützt ab jetzt neue Fotos.' },
          { q: 'Warum haben manche wiederhergestellte Fotos eine geringere Auflösung?', a: 'Ist das Original weg, findet Undeleter vielleicht noch die kleinere Kopie, die dein Handy für Vorschauen gespeichert hat. Jedes Ergebnis zeigt Auflösung und Größe, damit du es vor dem Wiederherstellen weißt.' },
          { q: 'Wo landen wiederhergestellte Dateien?', a: 'Wieder auf deinem Handy, gesammelt unter Wiederhergestellt, das du in der App öffnen kannst.' },
          { q: 'Funktioniert es mit SD-Karten?', a: 'Ja. Der Tiefenscan kann eine SD-Karte oder einen USB-Stick einbeziehen, sobald du sie in der Ordnerauswahl von Android auswählst. Der Tiefenscan ist kostenlos; das Wiederherstellen seiner Ergebnisse gehört zu Premium.' },
          { q: 'Kann es gelöschte Nachrichten oder Kontakte wiederherstellen?', a: 'Nein. Undeleter stellt Dateien wieder her: Fotos, Videos, Audio und Dokumente. Chatnachrichten, Kontakte und Anruflisten kann es nicht wiederherstellen.' },
        ],
      },
      {
        title: 'Datenschutz und Sicherheit',
        items: [
          { q: 'Verlassen meine Dateien mein Handy?', a: 'Nein. Scan, Wiederherstellung, Photo Guard und alle anderen Funktionen laufen auf deinem Handy. Deine Dateien werden nie hochgeladen, und Undeleter braucht kein Konto.' },
          { q: 'Warum braucht Undeleter Zugriff auf alle Dateien?', a: 'Um deinen Speicher nach wiederherstellbaren, versteckten, doppelten und großen Dateien zu durchsuchen und die wiederhergestellten Dateien zu speichern. Android bietet diese Berechtigung nur ganz oder gar nicht an. Du kannst sie jederzeit in den Einstellungen deines Handys entziehen.' },
          { q: 'Funktioniert Undeleter ohne Internet?', a: 'Ja. Alle Funktionen laufen offline. Das Internet wird nur für Werbung und Abos genutzt.' },
          { q: 'Kann ich die App sperren?', a: 'Ja. Die App-Sperre schützt Wiederhergestellt, den Papierkorb und Photo Guard mit einer PIN oder deinem Fingerabdruck.' },
        ],
      },
      {
        title: 'Preis, Werbung und Premium',
        items: [
          { q: 'Ist Undeleter kostenlos?', a: 'Undeleter ist kostenlos zum Herunterladen und Scannen. Dateien aus den schnellen Scans kannst du nach einer kurzen Werbung wiederherstellen, oder du wählst Premium für unbegrenzte Wiederherstellungen, das Wiederherstellen von Tiefenscan-Ergebnissen und keine Werbung.' },
          { q: 'Was bringt Premium?', a: `Unbegrenzte Wiederherstellungen, das Wiederherstellen von Tiefenscan-Ergebnissen, keine Werbung und Photo-Guard-Kopien für ${PREM} statt ${FREE} Tage, mit mehr Speicherplatz. Premium ist ein optionales Wochen-, Monats- oder Jahresabo.` },
          { q: 'Wie kündige ich Premium?', a: 'Im Google Play Store unter Zahlungen und Abos, dann Abos. Premium bleibt bis zum Ende des bezahlten Zeitraums aktiv. Das Deinstallieren der App kündigt kein Abo.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: Gelöschte Fotos, Videos & Dateien auf Android wiederherstellen',
      description: 'Gelöschte Fotos, Videos, Audiodateien und Dokumente auf Android ohne Root wiederherstellen. Vorher ansehen, neue Fotos mit Photo Guard schützen und Speicher freigeben. Deine Dateien verlassen nie dein Handy.',
      eyebrow: 'Foto-, Video- und Dateirettung für Android',
      h1: 'Gelöschte Fotos, Videos und Dateien auf Android wiederherstellen',
      lede: 'Versehentlich etwas gelöscht? Undeleter scannt dein Handy, zeigt dir, was es findet, und stellt nur wieder her, was du auswählst. Ohne Root, ohne Konto, und deine Dateien verlassen nie dein Handy.',
      howLink: 'So funktioniert’s',
      highlightsLabel: 'Vorteile',
      highlights: ['Ohne Root', 'Offline', 'Kein Konto', 'Android 7+'],
      heroAlt: 'Startbildschirm von Undeleter mit Bilder, Videos, Audio und Dokumente zum Wiederherstellen und der Meldung, dass 12 Fotos wiederhergestellt wurden',
      bannerAlt: 'Undeleter: gelöschte Fotos und Videos wiederherstellen. Über 250.000 Nutzer vertrauen Undeleter; 4 in 1 für Fotos, Videos, Audio und Dokumente; ohne Root, kein Upload, funktioniert offline, Wiederherstellen aus dem Papierkorb',
      howEyebrow: 'So funktioniert’s',
      howH2: 'In drei Schritten zurück zu deinen Dateien',
      featuresEyebrow: 'Funktionen',
      featuresH2: 'Wiederherstellen, schützen und aufräumen in einer App',
      showcase: [
        {
          eyebrow: 'Tiefenscan',
          title: 'Sucht weiter, wenn ein schneller Scan nicht reicht',
          text: 'Der Tiefenscan prüft Fotos, Videos, Audio und Dokumente in einem Durchgang, öffnet Dateien mit falschem Namen und kann eine SD-Karte oder einen USB-Stick einbeziehen. Scannen ist kostenlos; das Wiederherstellen der Ergebnisse gehört zu Premium.',
          points: ['Alle Dateitypen in einem Scan', 'Findet umbenannte Dateien und Dateien ohne Endung', 'Optionaler wöchentlicher Scan nach neu gelöschten Dateien'],
          alt: 'Tiefenscan in Undeleter: Fotos, Videos, Audio und Dokumente auswählen, mit umbenannten Dateien',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Eine private Sicherheitskopie jedes neuen Fotos',
          text: `Schalte Photo Guard ein und jedes neue Foto bekommt für ${FREE} Tage eine private Kopie (${PREM} Tage mit Premium). Wird es später gelöscht, stellst du es in Sekunden wieder her.`,
          points: ['Wähle die Ordner, die geschützt werden', 'Kopien bleiben auf deinem Handy, unsichtbar für die Galerie', 'Pausiert von selbst, wenn der Platz knapp wird'],
          alt: 'Der Tab Schutz mit eingeschaltetem „Neue Dateien schützen“, der von jedem neuen Foto eine private Kopie behält',
        },
        {
          eyebrow: 'Speicher freigeben',
          title: 'Große Fotos und Videos verkleinern, Originale behalten',
          text: 'Sieh, wie viel Platz große Fotos, alte Screenshots und Downloads belegen, erstelle kleinere Kopien und entferne Duplikate. Originale werden nie überschrieben.',
          points: ['Fotos und Videos komprimieren', 'Doppelte Dateien finden', 'Entferntes wartet im Papierkorb, bevor es weg ist'],
          alt: 'Doppelte Dateien in Undeleter mit identischen Fotos in Gruppen und den Werkzeugen Fotos optimieren und Videos optimieren',
        },
      ],
      typesEyebrow: 'Was es wiederherstellt',
      typesH2: 'Fotos, Videos, Audio und Dokumente',
      goodToKnow: 'Gut zu wissen',
      soonH2: 'Warum schnelles Scannen wichtig ist',
      soonP: 'Wenn du eine Datei löschst, markiert Android ihren Platz als frei, löscht sie aber nicht sofort. Bis dort etwas Neues gespeichert wird, lässt sich die Datei oft noch finden. Sobald der Platz neu belegt ist, ist die Datei überschrieben und keine App kann sie wiederherstellen.',
      soonPoints: ['Scanne so schnell wie möglich nach dem Löschen', 'Mach keine neuen Fotos oder Videos, bis du gescannt hast', 'Schalte Photo Guard ein, damit neue Fotos immer wiederherstellbar sind'],
      soonLink: 'Was Undeleter wiederherstellen kann und was nicht',
      privacyEyebrow: 'Privat von Grund auf',
      privacyH2: 'Deine Dateien bleiben auf deinem Handy',
      privacyP: 'Undeleter hat keine Server, die deine Dateien empfangen. Alles passiert auf deinem Gerät.',
      allQuestions: 'Alle Fragen',
    },
    how: {
      title: 'So stellt Undeleter gelöschte Dateien wieder her (und was nicht geht)',
      description: 'Wie Undeleter gelöschte Fotos, Videos und Dateien auf Android ohne Root findet und wiederherstellt, warum überschriebene Dateien nicht zurückkommen und wie deine Privatsphäre geschützt wird.',
      h1: 'So stellt Undeleter gelöschte Dateien wieder her',
      lede: 'Was beim Löschen einer Datei passiert, wo Undeleter sucht und ein ehrlicher Blick darauf, was sich wiederherstellen lässt und was nicht.',
      shotAlt: 'Fotowiederherstellung in Undeleter mit gelöschten Fotos aus Papierkörben und App-Ordnern, bereit zum Wiederherstellen',
      bodyHtml: `
<h2>Was beim Löschen einer Datei passiert</h2>
<p>Eine Datei zu löschen entfernt sie meist nicht sofort. Oft landet sie zuerst in einem Papierkorb, dem von Android oder dem der App, in der du sie gelöscht hast. Selbst danach markiert Android den Platz nur als frei. Die Daten bleiben dort, bis etwas Neues darüber geschrieben wird.</p>
<p>Deshalb lassen sich kürzlich gelöschte Dateien viel leichter wiederherstellen als alte, und deshalb hilft es, zu scannen, bevor du neue Fotos machst oder Updates installierst.</p>
<h2>Wo Undeleter sucht</h2>
<p>Ein Scan durchläuft fünf Phasen, die du auf dem Bildschirm verfolgen kannst:</p>
<ol>
<li><strong>System-Papierkorb lesen.</strong> Ab Android 11 bleiben kürzlich gelöschte Dateien eine Zeit lang in einem System-Papierkorb. Undeleter liest ihn zuerst.</li>
<li><strong>Papierkörbe durchsuchen.</strong> Galerie, Dateimanager und andere Apps haben oft eigene Papierkörbe auf deinem Speicher.</li>
<li><strong>Galerie erfassen.</strong> Undeleter vergleicht, was an diesen Orten liegt, mit dem, was noch in deiner Galerie ist.</li>
<li><strong>Versteckte Medien suchen.</strong> Versteckte Dateien und Ordner sowie die kleineren Vorschaukopien, die dein Handy speichert.</li>
<li><strong>Funde prüfen.</strong> Undeleter prüft die Ergebnisse, bevor es sie dir zeigt.</li>
</ol>
<p>Der Tiefenscan geht weiter: Er sucht auch Audio und Dokumente, öffnet Dateien mit falscher oder fehlender Endung, um zu sehen, was sie wirklich sind, und kann eine SD-Karte oder einen USB-Stick einbeziehen.</p>
<h2>Scannen, ansehen, wiederherstellen</h2>
<ol>
<li><strong>Scannen.</strong> Wähle Bilder, Videos, Audio oder Dokumente oder starte einen Tiefenscan für alles auf einmal.</li>
<li><strong>Ansehen.</strong> Sieh dir an, was Undeleter gefunden hat. Suche, sortiere und filtere die Ergebnisse und öffne jede Datei zur Kontrolle.</li>
<li><strong>Wiederherstellen.</strong> Wähle die gewünschten Dateien aus und tippe auf Wiederherstellen. Sie werden wieder auf deinem Handy gespeichert, gesammelt unter Wiederhergestellt.</li>
</ol>
<h2>Was Undeleter nicht wiederherstellen kann</h2>
<p>Wir sind hier lieber ehrlich, als zu viel zu versprechen:</p>
<ul>
<li><strong>Überschriebene Dateien.</strong> Sobald Android den Platz einer Datei neu belegt, ist sie für jede App weg, auch für unsere.</li>
<li><strong>Sehr alte Dateien oder Dateien nach einem Zurücksetzen.</strong> Fast immer ist dieser Platz längst neu belegt.</li>
<li><strong>Nachrichten, Kontakte und Anruflisten.</strong> Undeleter stellt Dateien wieder her: Fotos, Videos, Audio und Dokumente.</li>
<li><strong>Dateien, die nur in der Cloud lagen.</strong> Sieh dafür im Papierkorb deines Cloud-Dienstes nach.</li>
</ul>
<p>Findet ein Scan nichts, ist die Datei meist schon überschrieben. Damit das mit neuen Fotos nie wieder passiert, schalte <a href="@/features/photo-guard/">Photo Guard</a> ein.</p>
<h2>Deine Privatsphäre</h2>
<ul>
<li>Alle Funktionen laufen auf deinem Handy und offline. Deine Dateien werden nie hochgeladen, und es gibt keine Server, die sie empfangen.</li>
<li>Undeleter fragt nach <strong>Zugriff auf alle Dateien</strong>, um deinen Speicher zu durchsuchen und wiederhergestellte Dateien zu speichern. Android bietet diese Berechtigung nur ganz oder gar nicht an; du kannst sie jederzeit in den Einstellungen deines Handys entziehen.</li>
<li>Kein Konto und kein Root nötig.</li>
<li>Das Internet wird nur für Werbung in der kostenlosen Version und für Abos genutzt.</li>
</ul>
<p>Alle Details findest du in der <a href="@/privacy-policy/" hreflang="en">Datenschutzerklärung</a> (auf Englisch).</p>
<h2>Kostenlos und Premium</h2>
<p>Undeleter ist kostenlos zum Herunterladen und Scannen. Du kannst Dateien nach einer kurzen Werbung wiederherstellen oder Premium wählen: unbegrenzte Wiederherstellungen, keine Werbung und Photo-Guard-Kopien für ${PREM} statt ${FREE} Tage. Auch das Wiederherstellen von Tiefenscan-Ergebnissen gehört zu Premium; der Tiefenscan selbst ist kostenlos. Premium ist ein optionales Abo, das sich automatisch verlängert und jederzeit in Google Play gekündigt werden kann.</p>`,
      tipHtml: 'Tipp: Sieh vor dem Scan im Album <strong class="text-text">Zuletzt gelöscht</strong> oder im <strong class="text-text">Papierkorb</strong> deiner Galerie und im Papierkorb deines Cloud-Dienstes nach. Liegt die Datei dort, holst du sie mit einem Tippen zurück.',
    },
    faq: {
      title: 'Undeleter FAQ: Gelöschte Fotos, Videos und Dateien wiederherstellen',
      description: 'Antworten zum Wiederherstellen gelöschter Fotos und Videos auf Android mit Undeleter: Root, SD-Karten, was nicht geht, Datenschutz, Berechtigungen, Werbung und Premium.',
      h1: 'Häufige Fragen',
      crumb: 'FAQ',
      askPrefix: 'Keine Antwort gefunden? Schreib an',
    },
    contact: {
      title: 'Undeleter-Support kontaktieren',
      description: 'Fragen, Fehlermeldungen oder Feedback zur Undeleter-App? Schreib dem Undeleter-Team bei MobiSaving Technologies.',
      h1: 'Kontakt',
      crumb: 'Kontakt',
      lede: 'Fragen, einen Fehler gefunden oder eine Idee? Schreib dem Undeleter-Team.',
      email: 'E-Mail',
      mailSubject: 'Undeleter',
      publisher: 'Anbieter',
      refund: 'Für eine Abo-Erstattung oder -Kündigung nutze Google Play: Zahlungen und Abos, dann Abos. Zahlungen wickelt Google ab, deshalb geht es dort schneller als bei uns.',
      problemH2: 'Ein Problem melden?',
      helps: 'Es hilft sehr, wenn du Folgendes angibst:',
      tips: ['Dein Handymodell und die Android-Version', 'Welchen Bildschirm oder welche Funktion du genutzt hast', 'Was du erwartet hast und was stattdessen passiert ist', 'Einen Screenshot, wenn möglich'],
      dontSend: 'Bitte schick uns nicht die Dateien, die du wiederherstellen willst. Undeleter läuft auf deinem Handy, und wir brauchen deine Dateien nie, um dir zu helfen.',
      moreHtml: 'Viele Fragen werden in den <a href="@/faq/">FAQ</a> und unter <a href="@/how-it-works/">So funktioniert’s</a> beantwortet.',
    },
    features: {
      title: 'Funktionen: Foto-, Video- und Dateirettung für Android',
      description: 'Alles in Undeleter: Foto- und Videowiederherstellung, Tiefenscan für Audio und Dokumente, Photo Guard, Duplikatsuche, Foto- und Videokomprimierung, Papierkorb und App-Sperre.',
      h1: 'Alles, was Undeleter kann',
      lede: 'Stelle gelöschte Fotos, Videos, Audiodateien und Dokumente wieder her, schütze neue Fotos, bevor sie verloren gehen, und schaffe Platz, ohne deine Originale zu gefährden.',
      recover: 'Wiederherstellen und schützen',
      freeUp: 'Speicher freigeben',
      also: 'Außerdem in der App',
      fileTypes: 'Dateitypen',
    },
    feature: {
      tryIt: (name: string) => `Teste „${name}“ auf deinem Handy. Kostenlos herunterladen und scannen.`,
      stepGuides: 'Schritt-für-Schritt-Anleitungen',
      commonQ: (name: string) => `${name}: häufige Fragen`,
      more: 'Mehr in Undeleter',
    },
    guides: {
      title: 'Anleitungen zur Datenrettung auf Android: Fotos, Videos und Dateien',
      description: 'Schritt-für-Schritt-Anleitungen zum Wiederherstellen gelöschter Fotos, Videos, Audiodateien und Dokumente auf Android-Handys, auch Samsung Galaxy, mit den kostenlosen Schritten zuerst.',
      h1: 'Anleitungen zur Wiederherstellung',
      lede: 'Ehrliche Schritt-für-Schritt-Hilfe, um gelöschte Fotos, Videos und Dateien auf Android zurückzuholen. Jede Anleitung beginnt mit den kostenlosen Schritten, denn die verlorene Datei liegt vielleicht noch in einem Papierkorb.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Gelöschte Fotos auf Android ohne Root wiederherstellen',
      h1: 'So stellst du gelöschte Fotos auf Android ohne Root wieder her',
      description: 'Schritt für Schritt: erst die Papierkörbe prüfen, dann das Handy ohne Root nach gelöschten Fotos scannen. Was funktioniert, was nicht und wie du nie wieder ein Foto verlierst.',
      card: 'Die kostenlosen Orte, die du zuerst prüfen solltest, und wie du dein Handy ohne Root nach gelöschten Fotos scannst.',
    },
    'recover-deleted-videos-android': {
      title: 'Gelöschte Videos auf Android wiederherstellen',
      h1: 'So stellst du gelöschte Videos auf Android wieder her',
      description: 'Ein Video auf deinem Android-Handy gelöscht? Prüfe zuerst diese Papierkörbe und scanne dann nach gelöschten und versteckten Videos. Warum Videos schnell überschrieben werden und was du jetzt tun solltest.',
      card: 'Videos werden schneller überschrieben als Fotos. Was du sofort tun solltest und wie du sie zurückholst.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Gelöschte Dateien und Dokumente auf Android wiederherstellen',
      h1: 'So stellst du gelöschte Dateien, Audio und Dokumente auf Android wieder her',
      description: 'Gelöschte Dokumente, Sprachnachrichten und andere Dateien auf Android wiederherstellen: wohin gelöschte Dateien gehen, welchen Papierkorb du prüfen solltest und wie du falsch benannte Dateien findest.',
      card: 'Dokumente, Sprachnachrichten, Musik und andere Dateien: wohin sie beim Löschen gehen und wie du sie findest.',
    },
    'check-recently-deleted-first': {
      title: 'Foto gelöscht? Prüfe diese Android-Papierkörbe',
      h1: 'Versehentlich ein Foto gelöscht? Prüfe zuerst diese Papierkörbe',
      description: 'Bevor du etwas installierst: Prüfe die Ordner „Zuletzt gelöscht“, „Papierkorb“ und „Recycle Bin“ auf deinem Android-Handy. Wo sie sind und wie lange sie deine Dateien behalten.',
      card: 'Die meisten gelöschten Fotos liegen noch in einem Papierkorb. Wo du auf Android suchen solltest, in zwei Minuten.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Gelöschte Fotos auf dem Samsung Galaxy wiederherstellen',
      h1: 'So stellst du gelöschte Fotos auf einem Samsung Galaxy wieder her',
      description: 'Gelöschte Fotos auf dem Samsung Galaxy wiederherstellen: Papierkorb der Galerie, Papierkorb in Eigene Dateien, OneDrive und Google Fotos, dann der Scan, wenn alles leer ist.',
      card: 'Papierkorb der Galerie, Eigene Dateien, OneDrive und Google Fotos, dann ein Scan, wenn die Papierkörbe leer sind.',
    },
  },
};

export default de;
