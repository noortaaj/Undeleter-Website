// French ("vous", as in the Play listing). App names match the app's values-fr strings: Photos, Vidéos, Audio,
// Documents, Restaurer, Récupérés, Corbeille, Approfondie (tab) / Analyse approfondie, Protéger (tab),
// Protéger les nouveaux fichiers, Verrouillage de l’appli, Fichiers renommés, Fichiers en double.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const fr: Dict = {
  defaultDescription:
    'Récupérez photos, vidéos, audio et documents supprimés sur Android. Sans root, sans compte, et vos fichiers ne quittent jamais votre téléphone.',

  ui: {
    skip: 'Aller au contenu',
    homeAria: 'Accueil Undeleter',
    menu: 'Menu',
    mainNav: 'Navigation principale',
    darkTheme: 'Thème sombre',
    nav: { features: 'Fonctions', guides: 'Guides', how: 'Fonctionnement', faq: 'FAQ' },
    getOnPlay: 'Disponible sur Google Play',
    install: 'Installer',
    stickyLine: 'Gratuit sur Google Play · Sans root',
    home: 'Accueil',
    learnMore: 'En savoir plus',
    learnMoreAbout: (x: string) => ` sur ${x}`,
    faqHeading: 'Questions fréquentes',
    footerBlurb: 'Récupérez photos, vidéos, audio et documents supprimés sur Android. Sans root, sans compte, et vos fichiers restent sur votre téléphone.',
    explore: 'Découvrir',
    about: 'À propos',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    contact: 'Contact',
    language: 'Langue',
    inEnglish: '(en anglais)',
    trademarks: 'Google Play est une marque de Google LLC. Android est une marque de Google LLC.',
    ctaHeading: 'Vous venez de supprimer quelque chose ? Analysez avant qu’il soit écrasé.',
    ctaText: 'Plus vous analysez tôt, plus vos chances sont bonnes. Undeleter est gratuit à télécharger et à utiliser pour l’analyse, fonctionne sans root et garde vos fichiers sur votre téléphone.',
    guideCtaHeading: 'Analysez votre téléphone avec Undeleter',
    guideCtaText: 'Gratuit à télécharger et pour analyser. Sans root, sans compte, et vos fichiers ne quittent jamais votre téléphone.',
    minRead: (n: number) => `${n} min de lecture`,
    updated: 'Mis à jour le',
    byTeam: `Par l’équipe ${SITE.name}`,
    quickAnswer: 'En bref',
    onThisPage: 'Sur cette page',
    alsoAsk: 'D’autres questions fréquentes',
    relatedGuides: 'Guides associés',
    breadcrumb: 'Fil d’Ariane',
  },

  content: {
    trust: [
      { label: 'Sans root', text: 'Fonctionne sur Android 7 et plus, sans rooter votre téléphone.' },
      { label: 'Fonctionne hors ligne', text: 'L’analyse et la restauration se font sur votre téléphone, même sans internet.' },
      { label: 'Aucun compte', text: 'Aucune inscription. Vos fichiers ne sont jamais envoyés en ligne.' },
      { label: 'Aperçu d’abord', text: 'Regardez chaque fichier avant de le restaurer et ne récupérez que ce que vous voulez.' },
    ],
    how: [
      { title: 'Analyser', text: 'Choisissez Photos, Vidéos, Audio ou Documents, ou lancez une analyse approfondie pour tout chercher en une fois.' },
      { title: 'Prévisualiser', text: 'Regardez ce qu’Undeleter a trouvé. Recherchez, triez et filtrez les résultats, et ouvrez chaque fichier pour le vérifier.' },
      { title: 'Restaurer', text: 'Sélectionnez les fichiers voulus et touchez Restaurer. Ils sont enregistrés à nouveau sur votre téléphone, regroupés dans Récupérés.' },
    ],
    fileTypes: [
      { label: 'Photos', formats: 'JPG, PNG, HEIC, WebP et plus' },
      { label: 'Vidéos', formats: 'MP4, MOV, 3GP, MKV et plus' },
      { label: 'Audio', formats: 'Messages vocaux, enregistrements et musique' },
      { label: 'Documents', formats: 'PDF, Word, Excel, PowerPoint et fichiers texte' },
    ],
    extras: [
      { title: 'Corbeille', text: 'Les fichiers que vous supprimez dans Undeleter restent dans la Corbeille de 3 à 30 jours, selon votre réglage, avant de disparaître.' },
      { title: 'Récupérés', text: 'Tout ce que vous restaurez est regroupé au même endroit.' },
      { title: 'Verrouillage de l’appli', text: 'Protégez Récupérés, la Corbeille et Photo Guard par un code PIN ou votre empreinte.' },
      { title: 'Nettoyage des gros fichiers', text: 'Voyez ce qui occupe votre stockage et supprimez ce dont vous n’avez plus besoin.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Récupération de photos',
        card: 'Retrouvez les photos supprimées dans les corbeilles, les dossiers d’applis et les emplacements cachés, puis remettez-les dans votre galerie.',
        title: 'Récupérer des photos supprimées sur Android sans root',
        description: 'Récupérez des photos supprimées sur Android sans root. Undeleter cherche dans les corbeilles, les dossiers d’applis et les fichiers cachés, affiche un aperçu de chaque photo et restaure celles que vous choisissez.',
        h1: 'Récupérer des photos supprimées sur Android',
        lede: 'Une photo supprimée par erreur ? Undeleter cherche là où les photos supprimées restent souvent, vous montre ce qu’il trouve et ne restaure que les photos que vous choisissez. Sans root et sans compte.',
        shotAlt: 'Récupération de photos dans Undeleter, avec des photos supprimées trouvées dans les corbeilles et les dossiers d’applis, quatre sélectionnées et prêtes à restaurer',
        sections: [
          {
            h: 'Où Undeleter cherche les photos supprimées',
            p: ['Quand vous supprimez une photo, Android et beaucoup d’applis ne l’effacent pas complètement tout de suite. Undeleter vérifie les endroits où des copies restent souvent :'],
            list: [
              'La corbeille du système et celles des applis de galerie et de fichiers',
              'Les dossiers de corbeille et de cache que d’autres applis laissent sur votre stockage',
              'Les fichiers et dossiers cachés que votre galerie n’affiche pas',
              'Les copies plus petites que votre téléphone garde pour les aperçus. Si l’original a disparu, Undeleter trouve souvent encore l’une de ces versions en plus basse résolution',
            ],
          },
          {
            h: 'Prévisualiser avant de restaurer',
            p: [
              'Chaque photo affiche sa résolution et sa taille, pour distinguer un original en pleine taille d’une petite copie d’aperçu. Recherchez par nom de fichier, triez et filtrez les résultats, et ouvrez chaque photo avant de décider.',
              'Les photos restaurées reviennent sur votre téléphone et sont regroupées dans Récupérés, pour les retrouver facilement.',
            ],
          },
          { h: 'Formats de photo', p: ['JPG, PNG, HEIC, WebP et les autres formats d’image courants, y compris les captures d’écran et les photos enregistrées depuis des messageries.'] },
          {
            h: 'Récupérer des photos supprimées avec Undeleter',
            steps: [
              'Installez Undeleter depuis Google Play et autorisez l’accès au stockage dont il a besoin pour analyser votre téléphone.',
              'Touchez Photos. L’analyse vérifie les corbeilles, votre galerie et les médias cachés.',
              'Parcourez les photos trouvées et sélectionnez celles que vous voulez.',
              'Touchez Restaurer. Vos photos sont enregistrées à nouveau sur votre téléphone.',
            ],
          },
          {
            h: 'À quoi s’attendre',
            p: [
              'Undeleter ne peut restaurer que les photos encore présentes quelque part sur votre téléphone ou votre carte SD. Dès qu’Android réutilise l’espace d’une photo, elle est écrasée et aucune appli ne peut la récupérer. C’est pourquoi analyser peu après la suppression donne les meilleures chances.',
              `Pour ne plus jamais perdre une nouvelle photo, activez Photo Guard : il garde une copie privée de chaque nouvelle photo pendant ${FREE} jours (${PREM} jours avec Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Peut-on récupérer des photos supprimées sur Android sans root ?', a: 'Oui. Undeleter n’a pas besoin du root. Il cherche les photos supprimées dans les corbeilles, les dossiers d’applis, les fichiers cachés et les copies d’aperçu qu’une appli normale a le droit de lire.' },
          { q: 'Pourquoi une photo récupérée est-elle plus petite que l’originale ?', a: 'Si l’original a disparu, Undeleter ne trouve parfois que la copie plus petite que votre téléphone a gardée pour les aperçus. Chaque résultat affiche sa résolution et sa taille, pour savoir à l’avance ce que vous obtiendrez.' },
          { q: 'Où sont enregistrées les photos récupérées ?', a: 'Sur votre téléphone, dans un dossier Récupérés que vous pouvez ouvrir dans l’appli et dans votre galerie.' },
        ],
      },
      'video-recovery': {
        name: 'Récupération de vidéos',
        card: 'Retrouvez les vidéos supprimées et cachées, lisez-les en aperçu et restaurez les clips dont vous avez besoin.',
        title: 'Récupérer des vidéos supprimées sur Android',
        description: 'Récupérez des vidéos supprimées sur Android sans root. Undeleter trouve les vidéos MP4, MOV, 3GP et MKV supprimées et cachées, vous permet de les lire en aperçu et restaure celles que vous choisissez.',
        h1: 'Récupérer des vidéos supprimées sur Android',
        lede: 'Undeleter cherche les vidéos supprimées et cachées sur votre téléphone et votre carte SD, vous laisse lire chacune avant de la restaurer et enregistre les clips choisis sur votre téléphone.',
        shotAlt: 'Onglet Fichiers d’Undeleter avec l’historique Récupérés, Corbeille et Optimisés, et des notes : sans root, aucun envoi, hors ligne et restauration depuis la Corbeille',
        sections: [
          {
            h: 'Retrouver les vidéos supprimées et cachées',
            p: ['Les vidéos sont volumineuses, alors les téléphones et les applis les placent souvent dans une corbeille avant de vraiment les supprimer. Undeleter vérifie ces dossiers, la corbeille du système et les dossiers cachés que votre galerie n’affiche pas.'],
            list: [
              'Les vidéos supprimées dans la galerie ou un gestionnaire de fichiers',
              'Les vidéos que des applis rangent dans des dossiers cachés',
              'Les vidéos sur une carte SD ou une clé USB, avec l’analyse approfondie',
            ],
          },
          { h: 'Lire avant de restaurer', p: ['Ouvrez n’importe quelle vidéo des résultats et regardez-la d’abord. Restaurez seulement les clips voulus ; ils sont enregistrés à nouveau sur votre téléphone et regroupés dans Récupérés.'] },
          { h: 'Formats vidéo', p: ['MP4, MOV, 3GP, MKV et les autres formats vidéo courants.'] },
          {
            h: 'Récupérer des vidéos supprimées avec Undeleter',
            steps: [
              'Ouvrez Undeleter et touchez Vidéos.',
              'Attendez la fin de l’analyse. Gardez l’appli ouverte pendant qu’elle parcourt votre stockage.',
              'Lisez les vidéos trouvées et sélectionnez celles que vous voulez.',
              'Touchez Restaurer.',
            ],
          },
          {
            h: 'À quoi s’attendre',
            p: [
              'Une vidéo ne peut être restaurée que tant qu’elle est encore sur votre téléphone. Comme les vidéos sont volumineuses, les nouvelles photos, vidéos et mises à jour d’applis écrasent vite leur espace. Analysez dès que possible et évitez de filmer d’ici là.',
              'Photo Guard peut aussi garder des copies privées des nouvelles vidéos si vous activez l’option vidéo.',
            ],
          },
        ],
        faq: [
          { q: 'Peut-on récupérer une vidéo supprimée sur son téléphone ?', a: 'Souvent, oui, si la vidéo est encore sur votre téléphone. Undeleter vérifie les corbeilles, les dossiers cachés et, avec l’analyse approfondie, votre carte SD. Aucune appli ne peut restaurer une vidéo déjà écrasée.' },
          { q: 'Puis-je regarder une vidéo avant de la restaurer ?', a: 'Oui. Vous pouvez lire n’importe quelle vidéo des résultats, puis ne restaurer que celles que vous voulez.' },
          { q: 'Les vidéos d’une carte SD sont-elles récupérées ?', a: 'Oui. L’analyse approfondie peut inclure une carte SD ou une clé USB en plus du stockage interne, une fois l’unité choisie dans le sélecteur de dossiers d’Android.' },
        ],
      },
      'deep-scan': {
        name: 'Analyse approfondie',
        card: 'Une seule analyse pour les photos, vidéos, audio et documents, y compris les fichiers renommés, les cartes SD et les clés USB.',
        title: 'Analyse approfondie : récupérer fichiers, audio et documents supprimés sur Android',
        description: 'L’analyse approfondie récupère en une passe les photos, vidéos, fichiers audio et documents supprimés sur Android, y compris les fichiers à l’extension erronée ou absente, sur le stockage interne, les cartes SD et les clés USB.',
        h1: 'Analyse approfondie : tous les types de fichiers en une analyse',
        lede: 'Quand une analyse rapide ne suffit pas, l’analyse approfondie va plus loin. Elle vérifie ensemble photos, vidéos, audio et documents, trouve les fichiers enregistrés sous un mauvais nom et peut inclure votre carte SD ou une clé USB.',
        shotAlt: 'Analyse approfondie dans Undeleter : choix entre photos, vidéos, audio et documents, avec les fichiers renommés et l’analyse hebdomadaire activés',
        sections: [
          {
            h: 'Ce que l’analyse approfondie ajoute',
            list: [
              'Photos, vidéos, audio et documents en une seule analyse',
              'Les fichiers sans extension ou avec une mauvaise extension : elle les ouvre pour voir ce qu’ils sont vraiment',
              'Une carte SD ou une clé USB en plus du stockage interne, dans la même analyse',
              'Une analyse hebdomadaire facultative qui vous prévient quand des photos, vidéos ou fichiers audio récemment supprimés apparaissent',
            ],
          },
          { h: 'Récupérer l’audio et les documents', p: ['L’analyse approfondie trouve les messages vocaux, les enregistrements et la musique, ainsi que les documents comme PDF, Word, Excel, PowerPoint et fichiers texte, tant qu’ils sont encore sur votre stockage.'] },
          { h: 'Cartes SD et clés USB', p: ['Choisissez l’unité dans le sélecteur de dossiers d’Android. Undeleter garde alors un accès en lecture et peut l’analyser avec votre stockage interne. Vous pouvez retirer cet accès à tout moment dans les réglages de votre téléphone.'] },
          {
            h: 'Lancer une analyse approfondie',
            steps: [
              'Ouvrez Undeleter et allez dans l’onglet Approfondie.',
              'Dans « Choisissez quoi analyser », sélectionnez photos, vidéos, audio, documents ou tout, et indiquez si les fichiers renommés sont inclus. Ajoutez une carte SD ou une clé USB pour l’analyser aussi.',
              'Touchez Lancer, puis parcourez les résultats classés par type.',
            ],
          },
          { h: 'Analyse gratuite, restauration avec Premium', p: ['L’analyse approfondie est gratuite, pour voir exactement ce qu’elle trouve avant de décider. La restauration des résultats de l’analyse approfondie fait partie de Premium. Les analyses rapides Photos, Vidéos, Audio et Documents peuvent restaurer des fichiers dans la version gratuite.'] },
        ],
        faq: [
          { q: 'Quelle différence entre une analyse rapide et l’analyse approfondie ?', a: 'Une analyse rapide cherche un seul type de fichier, comme les photos ou les vidéos. L’analyse approfondie cherche ensemble photos, vidéos, audio et documents, ouvre les fichiers à l’extension erronée ou absente pour voir ce qu’ils sont, et peut inclure une carte SD ou une clé USB.' },
          { q: 'Puis-je récupérer des fichiers audio et des messages vocaux supprimés ?', a: 'Oui, s’ils sont encore sur votre stockage. L’analyse approfondie trouve les messages vocaux, les enregistrements et les fichiers musicaux.' },
          { q: 'L’analyse approfondie est-elle gratuite ?', a: 'Lancer une analyse approfondie est gratuit, pour voir ce qu’elle trouve. La restauration de ses résultats fait partie de Premium.' },
          { q: 'À quoi sert l’analyse hebdomadaire ?', a: 'Si vous l’activez, Undeleter lance une analyse une fois par semaine et vous envoie une notification quand des photos, vidéos ou fichiers audio récemment supprimés apparaissent. Vous pouvez la désactiver à tout moment.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Une copie de sécurité privée de chaque nouvelle photo pendant ${FREE} jours (${PREM} jours avec Premium), pour qu’une photo supprimée puisse toujours revenir.`,
        title: 'Photo Guard : ne perdez plus jamais une nouvelle photo sur Android',
        description: `Photo Guard garde une copie privée de chaque nouvelle photo de votre téléphone Android pendant ${FREE} jours (${PREM} jours avec Premium), pour pouvoir la restaurer même après sa suppression de la galerie.`,
        h1: 'Photo Guard : ne perdez plus jamais une nouvelle photo',
        lede: 'La récupération marche mieux quand il reste quelque chose à récupérer. Activez Photo Guard et Undeleter garde une copie privée de chaque nouvelle photo. Si elle est ensuite supprimée de la galerie ou d’une autre appli, vous la restaurez en quelques secondes.',
        shotAlt: 'Onglet Protéger d’Undeleter avec « Protéger les nouveaux fichiers » activé, pour que chaque nouvelle photo ait une copie privée à restaurer',
        sections: [
          {
            h: 'Comment fonctionne Photo Guard',
            p: ['Dans l’appli, Photo Guard se trouve dans l’onglet Protéger, sous le nom « Protéger les nouveaux fichiers ».'],
            list: [
              'Choisissez les dossiers à protéger, comme Appareil photo et Captures d’écran',
              'Chaque nouvelle photo de ces dossiers reçoit une copie privée, stockée dans l’appli et masquée dans votre galerie',
              'Activez l’option vidéo pour protéger aussi les nouvelles vidéos (elles prennent bien plus de place)',
              'Si une photo protégée est supprimée, Undeleter l’affiche comme sauvegardée et vous pouvez la restaurer',
            ],
          },
          {
            h: 'Combien de temps les copies sont gardées',
            p: [
              `Les copies sont gardées ${FREE} jours, ou ${PREM} jours avec Premium, puis retirées automatiquement. Premium donne aussi plus d’espace à Photo Guard.`,
              'Photo Guard a une limite d’espace pour ne jamais remplir votre téléphone. Si l’espace manque, il se met en pause, garde les copies existantes et reprend seul dès que de la place se libère.',
            ],
          },
          { h: 'Privé par conception', p: ['Les copies restent sur votre téléphone. Elles ne sont jamais envoyées en ligne, sont invisibles pour votre galerie et les autres applis, et sont exclues des sauvegardes de l’appareil et des transferts vers un nouveau téléphone. Vous pouvez supprimer toutes les copies à tout moment.'] },
          {
            h: 'Essayez',
            steps: [
              'Dans Undeleter, ouvrez l’onglet Protéger, activez « Protéger les nouveaux fichiers » et choisissez vos dossiers.',
              'Faites une capture d’écran et attendez quelques secondes.',
              'Supprimez la capture dans votre galerie, puis revenez dans Undeleter. Elle apparaît comme sauvegardée, prête à être restaurée.',
            ],
          },
        ],
        faq: [
          { q: 'Photo Guard est-il une sauvegarde dans le cloud ?', a: 'Non. Les copies restent sur votre téléphone, invisibles pour la galerie, et ne sont jamais envoyées en ligne. Elles ne vous protègent donc pas si le téléphone lui-même est perdu ou réinitialisé ; gardez une sauvegarde dans le cloud pour cela.' },
          { q: 'Combien de temps Photo Guard garde-t-il les copies ?', a: `${FREE} jours dans la version gratuite et ${PREM} jours avec Premium. Ensuite, les copies sont retirées automatiquement.` },
          { q: 'Photo Guard va-t-il remplir mon stockage ?', a: 'Non. Il a une limite d’espace. Si votre téléphone manque de place, il se met en pause et garde les copies déjà faites.' },
        ],
      },
      'duplicate-finder': {
        name: 'Recherche de doublons',
        card: 'Trouvez les photos, vidéos et fichiers en double, gardez une copie et envoyez le reste à la Corbeille.',
        title: 'Trouver et supprimer les photos et fichiers en double sur Android',
        description: 'Trouvez les photos, vidéos et fichiers en double sur Android d’après leur contenu, gardez la meilleure copie et envoyez le reste dans la Corbeille d’Undeleter, d’où vous pouvez encore les restaurer.',
        h1: 'Trouver et supprimer les photos et fichiers en double',
        lede: 'Photos en double, vidéos transférées et fichiers téléchargés deux fois remplissent votre téléphone sans bruit. Undeleter les trouve en comparant le contenu de chaque fichier, signale la copie à garder et envoie le reste dans sa Corbeille.',
        shotAlt: 'Écran Fichiers en double d’Undeleter regroupant des photos identiques, avec une copie à garder et les autres sélectionnées',
        sections: [
          { h: 'De vrais doublons, pas seulement des noms proches', p: ['Undeleter compare les fichiers d’après leur contenu. Il regroupe d’abord les fichiers de même taille, puis les compare étape par étape jusqu’à ne garder que les vraies copies. Deux photos différentes portant le même nom ne sont donc jamais confondues.'] },
          { h: 'Garder la bonne copie', p: ['Pour chaque groupe, Undeleter choisit la copie à garder, et vous vérifiez chaque groupe avant que quoi que ce soit soit retiré.'] },
          { h: 'Rien n’est perdu par accident', p: ['Les doublons retirés vont d’abord dans la Corbeille d’Undeleter. Ils y restent de 3 à 30 jours, selon votre réglage (7 jours par défaut), pour que vous puissiez tout restaurer si vous changez d’avis.'] },
          {
            h: 'Aussi dans l’appli : photos similaires et gros fichiers',
            list: [
              'Photos similaires : rafales et clichés presque identiques regroupés pour garder le meilleur',
              'Nettoyage des gros fichiers : montre ce qui occupe votre stockage',
            ],
          },
        ],
        faq: [
          { q: 'Comment Undeleter sait-il que deux fichiers sont des doublons ?', a: 'Il compare le contenu des fichiers, pas leurs noms. Les fichiers de même taille sont comparés étape par étape jusqu’à ne garder que les copies exactes.' },
          { q: 'Puis-je annuler la suppression d’un doublon ?', a: 'Oui. Les doublons retirés vont dans la Corbeille d’Undeleter et y restent pendant la durée choisie (7 jours par défaut), vous pouvez donc les restaurer.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Compresser photos et vidéos',
        card: 'Réduisez les grosses photos et vidéos pour libérer de l’espace. Vos originaux ne sont jamais écrasés.',
        title: 'Compresser photos et vidéos sur Android pour libérer de l’espace',
        description: 'Compressez les grosses photos et vidéos sur Android pour libérer du stockage. Undeleter enregistre des copies plus petites, garde les détails des photos et n’écrase jamais vos originaux.',
        h1: 'Compresser photos et vidéos pour libérer de l’espace',
        lede: 'Les grosses photos, les vieilles captures et les longues vidéos occupent l’essentiel du stockage d’un téléphone. Undeleter vous montre combien vous pouvez gagner, crée des copies plus petites et n’écrase jamais vos originaux.',
        shotAlt: 'Écran Fichiers en double d’Undeleter avec les outils Optimiser les photos et Optimiser les vidéos pour réduire les grosses photos et vidéos',
        sections: [
          { h: 'Voyez où part votre stockage', p: ['Undeleter classe vos médias en groupes comme grosses photos, vieilles captures d’écran et images téléchargées, et indique à l’avance combien d’espace chaque groupe pourrait libérer.'] },
          { h: 'Seulement ce qui devient vraiment plus petit', p: ['Les photos déjà bien compressées ne sont pas touchées, pour ne pas perdre de qualité pour rien. Les détails des photos, comme la date de prise de vue, sont conservés dans la nouvelle copie.'] },
          {
            h: 'Vos originaux restent en sécurité',
            list: [
              'Les copies plus petites sont enregistrées dans Pictures/Undeleter/Optimised',
              'Vos originaux ne sont jamais écrasés',
              'Si vous choisissez de remplacer un original, il va d’abord dans la Corbeille d’Undeleter, d’où vous pouvez encore le restaurer',
            ],
          },
          { h: 'Les vidéos en arrière-plan', p: ['La compression vidéo continue même si vous quittez l’appli, avec une notification qui indique la progression.'] },
        ],
        faq: [
          { q: 'Les photos compressées perdent-elles en qualité ?', a: 'Les copies compressées sont plus petites, au prix d’un peu de détail. Undeleter ignore les photos déjà bien compressées et n’écrase jamais vos originaux, vous pouvez donc comparer avant de remplacer quoi que ce soit.' },
          { q: 'Où sont enregistrées les photos et vidéos compressées ?', a: 'Dans Pictures/Undeleter/Optimised sur votre téléphone.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Récupérer des fichiers',
        items: [
          { q: 'Comment récupérer des photos supprimées sur Android sans root ?', a: 'Installez Undeleter, touchez Photos et laissez-le analyser. Il vérifie les corbeilles, les dossiers d’applis, les fichiers cachés et les copies d’aperçu, et rien de tout cela ne demande le root. Parcourez ce qu’il trouve, sélectionnez les photos voulues et touchez Restaurer.' },
          { q: 'Puis-je récupérer des vidéos supprimées sur mon téléphone ?', a: 'Souvent, oui, si la vidéo est encore sur votre téléphone. Touchez Vidéos ou lancez une analyse approfondie, lisez les vidéos trouvées et restaurez celles que vous voulez.' },
          { q: 'Undeleter peut-il récupérer n’importe quel fichier supprimé ?', a: 'Aucune appli ne le peut. Undeleter restaure seulement les fichiers encore présents sur votre téléphone ou votre carte SD. Dès qu’Android réutilise l’espace d’un fichier, il est écrasé et aucune appli ne peut le récupérer. Analyser peu après la suppression donne les meilleures chances.' },
          { q: 'Peut-il récupérer des fichiers d’il y a des années ou après une réinitialisation ?', a: 'C’est très peu probable. Avec le temps et après une réinitialisation, l’espace des anciens fichiers est presque toujours écrasé. Undeleter aide surtout pour les fichiers récemment supprimés, et Photo Guard protège désormais les nouvelles photos.' },
          { q: 'Pourquoi certaines photos récupérées sont-elles en plus basse résolution ?', a: 'Si l’original a disparu, Undeleter trouve parfois encore la copie plus petite que votre téléphone a gardée pour les aperçus. Chaque résultat affiche sa résolution et sa taille, pour le savoir avant de restaurer.' },
          { q: 'Où vont les fichiers récupérés ?', a: 'Sur votre téléphone, regroupés dans Récupérés, que vous pouvez ouvrir dans l’appli.' },
          { q: 'Fonctionne-t-il avec les cartes SD ?', a: 'Oui. L’analyse approfondie peut inclure une carte SD ou une clé USB une fois choisie dans le sélecteur de dossiers d’Android. L’analyse approfondie est gratuite ; la restauration de ses résultats fait partie de Premium.' },
          { q: 'Peut-il récupérer des messages ou des contacts supprimés ?', a: 'Non. Undeleter récupère des fichiers : photos, vidéos, audio et documents. Il ne peut pas restaurer les messages de discussion, les contacts ni le journal d’appels.' },
        ],
      },
      {
        title: 'Confidentialité et sécurité',
        items: [
          { q: 'Mes fichiers quittent-ils mon téléphone ?', a: 'Non. L’analyse, la restauration, Photo Guard et toutes les autres fonctions s’exécutent sur votre téléphone. Vos fichiers ne sont jamais envoyés en ligne et Undeleter ne demande pas de compte.' },
          { q: 'Pourquoi Undeleter demande-t-il l’accès à tous les fichiers ?', a: 'Pour parcourir votre stockage à la recherche de fichiers récupérables, cachés, en double ou volumineux, et pour enregistrer les fichiers restaurés. Android ne propose cette autorisation qu’en tout ou rien. Vous pouvez la retirer à tout moment dans les réglages de votre téléphone.' },
          { q: 'Undeleter fonctionne-t-il sans internet ?', a: 'Oui. Toutes les fonctions marchent hors ligne. Internet ne sert qu’aux publicités et aux abonnements.' },
          { q: 'Puis-je verrouiller l’appli ?', a: 'Oui. Le verrouillage de l’appli protège Récupérés, la Corbeille et Photo Guard par un code PIN ou votre empreinte.' },
        ],
      },
      {
        title: 'Prix, publicités et Premium',
        items: [
          { q: 'Undeleter est-il gratuit ?', a: 'Undeleter est gratuit à télécharger et pour analyser. Vous pouvez restaurer les fichiers des analyses rapides après une courte publicité, ou choisir Premium pour des restaurations illimitées, la restauration des résultats de l’analyse approfondie et aucune publicité.' },
          { q: 'Qu’apporte Premium ?', a: `Des restaurations illimitées, la restauration des résultats de l’analyse approfondie, aucune publicité et des copies Photo Guard gardées ${PREM} jours au lieu de ${FREE}, avec plus d’espace. Premium est un abonnement facultatif hebdomadaire, mensuel ou annuel.` },
          { q: 'Comment annuler Premium ?', a: 'Dans le Google Play Store, sous Paiements et abonnements, puis Abonnements. Premium reste actif jusqu’à la fin de la période payée. Désinstaller l’appli n’annule pas l’abonnement.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter : récupérer photos, vidéos et fichiers supprimés sur Android',
      description: 'Récupérez photos, vidéos, audio et documents supprimés sur Android sans root. Aperçu avant restauration, protection des nouvelles photos avec Photo Guard et espace libéré. Vos fichiers ne quittent jamais votre téléphone.',
      eyebrow: 'Récupération de photos, vidéos et fichiers pour Android',
      h1: 'Récupérez photos, vidéos et fichiers supprimés sur Android',
      lede: 'Supprimé quelque chose par erreur ? Undeleter analyse votre téléphone, vous montre ce qu’il trouve et ne restaure que ce que vous choisissez. Sans root, sans compte, et vos fichiers ne quittent jamais votre téléphone.',
      howLink: 'Comment ça marche',
      highlightsLabel: 'Points forts',
      highlights: ['Sans root', 'Hors ligne', 'Aucun compte', 'Android 7+'],
      heroAlt: 'Écran d’accueil d’Undeleter avec Photos, Vidéos, Audio et Documents à récupérer, et un message indiquant que 12 photos ont été restaurées',
      bannerAlt: 'Undeleter : récupérez vos photos et vidéos supprimées. Plus de 250 000 utilisateurs font confiance à Undeleter ; 4 en 1 pour photos, vidéos, audio et documents ; sans root, rien n’est envoyé, fonctionne hors ligne, restauration depuis la Corbeille',
      howEyebrow: 'Comment ça marche',
      howH2: 'Trois étapes pour retrouver vos fichiers',
      featuresEyebrow: 'Fonctions',
      featuresH2: 'Récupérer, protéger et faire de la place dans une seule appli',
      showcase: [
        {
          eyebrow: 'Analyse approfondie',
          title: 'Elle va plus loin quand une analyse rapide ne suffit pas',
          text: 'L’analyse approfondie vérifie en une passe photos, vidéos, audio et documents, ouvre les fichiers mal nommés et peut inclure une carte SD ou une clé USB. L’analyse est gratuite ; la restauration des résultats fait partie de Premium.',
          points: ['Tous les types de fichiers en une analyse', 'Trouve les fichiers renommés ou sans extension', 'Analyse hebdomadaire facultative des fichiers récemment supprimés'],
          alt: 'Analyse approfondie dans Undeleter : choix entre photos, vidéos, audio et documents, avec les fichiers renommés',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Une copie de sécurité privée de chaque nouvelle photo',
          text: `Activez Photo Guard et chaque nouvelle photo reçoit une copie privée pendant ${FREE} jours (${PREM} jours avec Premium). Si elle est ensuite supprimée, vous la restaurez en quelques secondes.`,
          points: ['Choisissez les dossiers protégés', 'Les copies restent sur votre téléphone, invisibles pour la galerie', 'Se met en pause tout seul quand l’espace manque'],
          alt: 'Onglet Protéger avec « Protéger les nouveaux fichiers » activé, qui garde une copie privée de chaque nouvelle photo',
        },
        {
          eyebrow: 'Libérer de l’espace',
          title: 'Réduisez les grosses photos et vidéos, gardez les originaux',
          text: 'Voyez combien d’espace occupent les grosses photos, les vieilles captures et les téléchargements, créez des copies plus petites et retirez les doublons. Les originaux ne sont jamais écrasés.',
          points: ['Compression des photos et vidéos', 'Recherche de fichiers en double', 'Ce que vous retirez attend dans la Corbeille avant de disparaître'],
          alt: 'Fichiers en double dans Undeleter, avec des photos identiques groupées et les outils Optimiser les photos et Optimiser les vidéos',
        },
      ],
      typesEyebrow: 'Ce qu’il récupère',
      typesH2: 'Photos, vidéos, audio et documents',
      goodToKnow: 'Bon à savoir',
      soonH2: 'Pourquoi analyser vite est important',
      soonP: 'Quand vous supprimez un fichier, Android marque son espace comme libre mais ne l’efface pas tout de suite. Tant que rien de nouveau n’y est écrit, le fichier peut souvent encore être retrouvé. Dès que l’espace est réutilisé, le fichier est écrasé et aucune appli ne peut le récupérer.',
      soonPoints: ['Analysez dès que possible après la suppression', 'Évitez les nouvelles photos et vidéos avant d’avoir analysé', 'Activez Photo Guard pour que les nouvelles photos soient toujours récupérables'],
      soonLink: 'Ce qu’Undeleter peut et ne peut pas récupérer',
      privacyEyebrow: 'Privé par conception',
      privacyH2: 'Vos fichiers restent sur votre téléphone',
      privacyP: 'Undeleter n’a aucun serveur qui reçoit vos fichiers. Tout se passe sur votre appareil.',
      allQuestions: 'Toutes les questions',
    },
    how: {
      title: 'Comment Undeleter récupère les fichiers supprimés (et ses limites)',
      description: 'Comment Undeleter trouve et restaure les photos, vidéos et fichiers supprimés sur Android sans root, pourquoi les fichiers écrasés ne reviennent pas et comment votre vie privée est protégée.',
      h1: 'Comment Undeleter récupère les fichiers supprimés',
      lede: 'Ce qui se passe quand vous supprimez un fichier, où Undeleter cherche, et un regard honnête sur ce qui peut être récupéré ou non.',
      shotAlt: 'Récupération de photos dans Undeleter, avec des photos supprimées trouvées dans les corbeilles et les dossiers d’applis, prêtes à restaurer',
      bodyHtml: `
<h2>Ce qui se passe quand vous supprimez un fichier</h2>
<p>Supprimer un fichier ne l’efface généralement pas tout de suite. Souvent, il va d’abord dans une corbeille, celle d’Android ou celle de l’appli où vous l’avez supprimé. Même ensuite, Android marque seulement son espace comme libre. Les données restent là jusqu’à ce que quelque chose de nouveau soit écrit par-dessus.</p>
<p>C’est pourquoi les fichiers récemment supprimés se récupèrent bien plus facilement que les anciens, et pourquoi il vaut mieux analyser avant de prendre de nouvelles photos ou d’installer des mises à jour.</p>
<h2>Où Undeleter cherche</h2>
<p>Une analyse passe par cinq étapes, que vous pouvez suivre à l’écran :</p>
<ol>
<li><strong>Lecture de la corbeille du système.</strong> Depuis Android 11, les fichiers récemment supprimés restent un temps dans une corbeille du système. Undeleter la lit en premier.</li>
<li><strong>Recherche dans les corbeilles.</strong> Galeries, gestionnaires de fichiers et autres applis gardent souvent leur propre corbeille sur votre stockage.</li>
<li><strong>Indexation de la galerie.</strong> Undeleter compare ce qui se trouve à ces endroits avec ce qui est encore dans votre galerie.</li>
<li><strong>Recherche des médias cachés.</strong> Les fichiers et dossiers cachés, et les petites copies d’aperçu que garde votre téléphone.</li>
<li><strong>Vérification des résultats.</strong> Undeleter vérifie ce qu’il a trouvé avant de vous le montrer.</li>
</ol>
<p>L’analyse approfondie va plus loin : elle cherche aussi l’audio et les documents, ouvre les fichiers à l’extension erronée ou absente pour voir ce qu’ils sont vraiment, et peut inclure une carte SD ou une clé USB.</p>
<h2>Analyser, prévisualiser, restaurer</h2>
<ol>
<li><strong>Analyser.</strong> Choisissez Photos, Vidéos, Audio ou Documents, ou lancez une analyse approfondie pour tout chercher en une fois.</li>
<li><strong>Prévisualiser.</strong> Regardez ce qu’Undeleter a trouvé. Recherchez, triez et filtrez les résultats, et ouvrez chaque fichier pour le vérifier.</li>
<li><strong>Restaurer.</strong> Sélectionnez les fichiers voulus et touchez Restaurer. Ils sont enregistrés à nouveau sur votre téléphone, regroupés dans Récupérés.</li>
</ol>
<h2>Ce qu’Undeleter ne peut pas récupérer</h2>
<p>Nous préférons être honnêtes plutôt que de trop promettre :</p>
<ul>
<li><strong>Les fichiers écrasés.</strong> Dès qu’Android réutilise l’espace d’un fichier, il a disparu pour toutes les applis, la nôtre comprise.</li>
<li><strong>Les fichiers très anciens ou antérieurs à une réinitialisation.</strong> Leur espace a presque toujours été réutilisé depuis longtemps.</li>
<li><strong>Les messages, contacts et journaux d’appels.</strong> Undeleter récupère des fichiers : photos, vidéos, audio et documents.</li>
<li><strong>Les fichiers qui n’existaient que dans le cloud.</strong> Regardez plutôt dans la corbeille de votre service de cloud.</li>
</ul>
<p>Si une analyse ne trouve rien, le fichier a généralement déjà été écrasé. Pour que cela n’arrive plus avec vos nouvelles photos, activez <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>Votre vie privée</h2>
<ul>
<li>Toutes les fonctions s’exécutent sur votre téléphone, hors ligne. Vos fichiers ne sont jamais envoyés en ligne et aucun serveur ne les reçoit.</li>
<li>Undeleter demande l’<strong>accès à tous les fichiers</strong> pour parcourir votre stockage et enregistrer les fichiers restaurés. Android ne propose cette autorisation qu’en tout ou rien ; vous pouvez la retirer à tout moment dans les réglages de votre téléphone.</li>
<li>Aucun compte et aucun root nécessaires.</li>
<li>Internet ne sert qu’aux publicités de la version gratuite et aux abonnements.</li>
</ul>
<p>Tous les détails sont dans la <a href="@/privacy-policy/" hreflang="en">politique de confidentialité</a> (en anglais).</p>
<h2>Gratuit et Premium</h2>
<p>Undeleter est gratuit à télécharger et pour analyser. Vous pouvez restaurer des fichiers après une courte publicité, ou choisir Premium : restaurations illimitées, aucune publicité et copies Photo Guard gardées ${PREM} jours au lieu de ${FREE}. La restauration des résultats de l’analyse approfondie fait aussi partie de Premium ; l’analyse approfondie elle-même est gratuite. Premium est un abonnement facultatif, renouvelé automatiquement et résiliable à tout moment dans Google Play.</p>`,
      tipHtml: 'Astuce : avant d’analyser, regardez dans l’album <strong class="text-text">Supprimés récemment</strong> ou la <strong class="text-text">Corbeille</strong> de votre galerie, ainsi que dans la corbeille de votre service de cloud. Si le fichier y est, vous le récupérez en un toucher.',
    },
    faq: {
      title: 'FAQ Undeleter : récupérer photos, vidéos et fichiers supprimés',
      description: 'Réponses sur la récupération de photos et vidéos supprimées sur Android avec Undeleter : root, cartes SD, limites, confidentialité, autorisations, publicités et Premium.',
      h1: 'Questions fréquentes',
      crumb: 'FAQ',
      askPrefix: 'Vous ne trouvez pas votre réponse ? Écrivez à',
    },
    contact: {
      title: 'Contacter l’assistance Undeleter',
      description: 'Des questions, un bug à signaler ou un avis sur l’appli Undeleter ? Écrivez à l’équipe Undeleter de MobiSaving Technologies.',
      h1: 'Contact',
      crumb: 'Contact',
      lede: 'Une question, un bug ou une idée ? Écrivez à l’équipe Undeleter.',
      email: 'E-mail',
      mailSubject: 'Undeleter',
      publisher: 'Éditeur',
      refund: 'Pour un remboursement ou une résiliation d’abonnement, passez par Google Play : Paiements et abonnements, puis Abonnements. Google gère les paiements, c’est donc plus rapide que de passer par nous.',
      problemH2: 'Signaler un problème ?',
      helps: 'Cela nous aide beaucoup si vous indiquez :',
      tips: ['Le modèle de votre téléphone et la version d’Android', 'L’écran ou la fonction que vous utilisiez', 'Ce que vous attendiez et ce qui s’est passé à la place', 'Une capture d’écran, si possible'],
      dontSend: 'Merci de ne pas nous envoyer les fichiers que vous essayez de récupérer. Undeleter fonctionne sur votre téléphone et nous n’avons jamais besoin de vos fichiers pour vous aider.',
      moreHtml: 'Beaucoup de questions trouvent leur réponse dans la <a href="@/faq/">FAQ</a> et dans <a href="@/how-it-works/">Comment ça marche</a>.',
    },
    features: {
      title: 'Fonctions : récupération de photos, vidéos et fichiers pour Android',
      description: 'Tout ce que fait Undeleter : récupération de photos et vidéos, analyse approfondie de l’audio et des documents, Photo Guard, recherche de doublons, compression de photos et vidéos, Corbeille et verrouillage de l’appli.',
      h1: 'Tout ce que fait Undeleter',
      lede: 'Récupérez photos, vidéos, audio et documents supprimés, protégez les nouvelles photos avant qu’elles se perdent et faites de la place sans risquer vos originaux.',
      recover: 'Récupérer et protéger',
      freeUp: 'Libérer de l’espace',
      also: 'Aussi dans l’appli',
      fileTypes: 'Types de fichiers',
    },
    feature: {
      tryIt: (name: string) => `Essayez « ${name} » sur votre téléphone. Gratuit à télécharger et pour analyser.`,
      stepGuides: 'Guides pas à pas',
      commonQ: (name: string) => `${name} : questions fréquentes`,
      more: 'Plus dans Undeleter',
    },
    guides: {
      title: 'Guides de récupération Android : photos, vidéos et fichiers',
      description: 'Guides pas à pas pour récupérer photos, vidéos, audio et documents supprimés sur les téléphones Android, Samsung Galaxy compris, en commençant par les étapes gratuites.',
      h1: 'Guides de récupération',
      lede: 'Une aide honnête, pas à pas, pour retrouver photos, vidéos et fichiers supprimés sur Android. Chaque guide commence par les étapes gratuites, car le fichier perdu est peut-être encore dans une corbeille.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Récupérer des photos supprimées sur Android sans root',
      h1: 'Comment récupérer des photos supprimées sur Android sans root',
      description: 'Pas à pas : vérifiez d’abord les corbeilles, puis analysez votre téléphone sans root à la recherche des photos supprimées. Ce qui marche, ce qui ne marche pas, et comment ne plus perdre une photo.',
      card: 'Les endroits gratuits à vérifier d’abord, puis comment analyser votre téléphone sans root pour retrouver des photos supprimées.',
    },
    'recover-deleted-videos-android': {
      title: 'Récupérer des vidéos supprimées sur Android',
      h1: 'Comment récupérer des vidéos supprimées sur Android',
      description: 'Une vidéo supprimée sur votre téléphone Android ? Vérifiez d’abord ces corbeilles, puis cherchez les vidéos supprimées et cachées. Pourquoi les vidéos sont vite écrasées et quoi faire maintenant.',
      card: 'Les vidéos sont écrasées plus vite que les photos. Quoi faire tout de suite et comment les récupérer.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Récupérer des fichiers et documents supprimés sur Android',
      h1: 'Comment récupérer des fichiers, de l’audio et des documents supprimés sur Android',
      description: 'Récupérez documents, messages vocaux et autres fichiers supprimés sur Android : où vont les fichiers supprimés, quelle corbeille vérifier et comment trouver les fichiers mal nommés.',
      card: 'Documents, messages vocaux, musique et autres fichiers : où ils vont après suppression et comment les retrouver.',
    },
    'check-recently-deleted-first': {
      title: 'Photo supprimée ? Vérifiez ces corbeilles Android',
      h1: 'Photo supprimée par erreur ? Vérifiez d’abord ces corbeilles',
      description: 'Avant d’installer quoi que ce soit, vérifiez les dossiers Supprimés récemment, Corbeille et Recycle Bin de votre téléphone Android. Où ils se trouvent et combien de temps ils gardent vos fichiers.',
      card: 'La plupart des photos supprimées sont encore dans une corbeille. Où regarder sur Android, en deux minutes.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Récupérer des photos supprimées sur Samsung Galaxy',
      h1: 'Comment récupérer des photos supprimées sur un Samsung Galaxy',
      description: 'Récupérez des photos supprimées sur un Samsung Galaxy : corbeille de la Galerie, corbeille de Mes fichiers, OneDrive et Google Photos, puis l’analyse si tout est vide.',
      card: 'Corbeille de la Galerie, Mes fichiers, OneDrive et Google Photos, puis une analyse si les corbeilles sont vides.',
    },
  },
};

export default fr;
