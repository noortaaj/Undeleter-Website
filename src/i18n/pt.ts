// Brazilian Portuguese ("você", "celular", as in the Play listing). App names match the app's values-pt
// strings: Fotos, Vídeos, Áudio, Documentos, Restaurar, Recuperados, Lixeira, Profunda (tab) / Busca profunda,
// Proteger (tab), Proteger arquivos novos, Escolha o que verificar, Arquivos renomeados, Bloqueio do app,
// Arquivos duplicados, Iniciar. "Scan" is "verificação"/"verificar", as in the listing.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const pt: Dict = {
  defaultDescription:
    'Recupere fotos, vídeos, áudios e documentos apagados no Android. Sem root, sem conta, e seus arquivos nunca saem do celular.',

  ui: {
    skip: 'Pular para o conteúdo',
    homeAria: 'Início do Undeleter',
    menu: 'Menu',
    mainNav: 'Navegação principal',
    darkTheme: 'Tema escuro',
    nav: { features: 'Recursos', guides: 'Guias', how: 'Como funciona', faq: 'Perguntas' },
    getOnPlay: 'Baixar no Google Play',
    install: 'Instalar',
    stickyLine: 'Grátis no Google Play · Sem root',
    home: 'Início',
    learnMore: 'Saiba mais',
    learnMoreAbout: (x: string) => ` sobre ${x}`,
    faqHeading: 'Perguntas frequentes',
    footerBlurb: 'Recupere fotos, vídeos, áudios e documentos apagados no Android. Sem root, sem conta, e seus arquivos ficam no seu celular.',
    explore: 'Explorar',
    about: 'Sobre',
    privacy: 'Política de privacidade',
    terms: 'Termos de serviço',
    contact: 'Contato',
    language: 'Idioma',
    inEnglish: '(em inglês)',
    trademarks: 'Google Play é uma marca da Google LLC. Android é uma marca da Google LLC.',
    ctaHeading: 'Acabou de apagar algo? Verifique antes que seja substituído.',
    ctaText: 'Quanto antes você verificar, maiores as chances. O Undeleter é grátis para baixar e verificar, funciona sem root e mantém seus arquivos no celular.',
    guideCtaHeading: 'Verifique seu celular com o Undeleter',
    guideCtaText: 'Grátis para baixar e verificar. Sem root, sem conta, e seus arquivos nunca saem do celular.',
    minRead: (n: number) => `${n} min de leitura`,
    updated: 'Atualizado em',
    byTeam: `Pela equipe do ${SITE.name}`,
    quickAnswer: 'Resposta rápida',
    onThisPage: 'Nesta página',
    alsoAsk: 'Outras perguntas comuns',
    relatedGuides: 'Guias relacionados',
    breadcrumb: 'Trilha de navegação',
  },

  content: {
    trust: [
      { label: 'Sem root', text: 'Funciona no Android 7 ou superior, sem fazer root no celular.' },
      { label: 'Funciona offline', text: 'A verificação e a restauração acontecem no celular, mesmo sem internet.' },
      { label: 'Sem conta', text: 'Nenhum cadastro. Seus arquivos nunca são enviados para a internet.' },
      { label: 'Veja antes', text: 'Veja cada arquivo antes de restaurar e recupere só o que quiser.' },
    ],
    how: [
      { title: 'Verificar', text: 'Escolha Fotos, Vídeos, Áudio ou Documentos, ou faça uma busca profunda para procurar tudo de uma vez.' },
      { title: 'Ver', text: 'Veja o que o Undeleter encontrou. Pesquise, ordene e filtre os resultados e abra cada arquivo para conferir.' },
      { title: 'Restaurar', text: 'Selecione os arquivos que quiser e toque em Restaurar. Eles são salvos de novo no celular, reunidos em Recuperados.' },
    ],
    fileTypes: [
      { label: 'Fotos', formats: 'JPG, PNG, HEIC, WebP e outros' },
      { label: 'Vídeos', formats: 'MP4, MOV, 3GP, MKV e outros' },
      { label: 'Áudio', formats: 'Mensagens de voz, gravações e músicas' },
      { label: 'Documentos', formats: 'PDF, Word, Excel, PowerPoint e arquivos de texto' },
    ],
    extras: [
      { title: 'Lixeira', text: 'Os arquivos que você remove no Undeleter ficam na Lixeira de 3 a 30 dias, conforme sua configuração, antes de sumirem.' },
      { title: 'Recuperados', text: 'Tudo o que você restaura fica reunido em um só lugar.' },
      { title: 'Bloqueio do app', text: 'Proteja Recuperados, a Lixeira e o Photo Guard com um PIN ou sua digital.' },
      { title: 'Limpeza de arquivos grandes', text: 'Veja o que ocupa o armazenamento e apague o que não precisa mais.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Recuperação de fotos',
        card: 'Encontre fotos apagadas em lixeiras, pastas de apps e lugares ocultos e devolva-as à sua galeria.',
        title: 'Recuperar fotos apagadas no Android sem root',
        description: 'Recupere fotos apagadas no Android sem root. O Undeleter procura em lixeiras, pastas de apps e arquivos ocultos, mostra a prévia de cada foto e restaura as que você escolher.',
        h1: 'Recupere fotos apagadas no Android',
        lede: 'Apagou uma foto sem querer? O Undeleter procura onde as fotos apagadas costumam ficar, mostra o que encontra e restaura só as fotos que você escolher. Sem root e sem conta.',
        shotAlt: 'Recuperação de fotos do Undeleter com fotos apagadas encontradas em lixeiras e pastas de apps, quatro selecionadas e prontas para restaurar',
        sections: [
          {
            h: 'Onde o Undeleter procura fotos apagadas',
            p: ['Quando você apaga uma foto, o Android e muitos apps não a removem por completo na hora. O Undeleter verifica os lugares onde costumam ficar cópias:'],
            list: [
              'A lixeira do sistema e as lixeiras dos apps de galeria e de arquivos',
              'As pastas de lixeira e cache que outros apps deixam no armazenamento',
              'Arquivos e pastas ocultos que a galeria não mostra',
              'As cópias menores que o celular guarda para as prévias. Se o original sumiu, o Undeleter muitas vezes ainda encontra uma dessas versões de resolução menor',
            ],
          },
          {
            h: 'Veja antes de restaurar',
            p: [
              'Cada foto mostra a resolução e o tamanho, para você diferenciar um original em tamanho real de uma pequena cópia de prévia. Pesquise pelo nome do arquivo, ordene e filtre os resultados e abra qualquer foto antes de decidir.',
              'As fotos restauradas voltam para o celular e ficam reunidas em Recuperados, para você encontrá-las fácil.',
            ],
          },
          { h: 'Formatos de foto', p: ['JPG, PNG, HEIC, WebP e outros formatos de imagem comuns, incluindo capturas de tela e fotos salvas de apps de mensagens.'] },
          {
            h: 'Como recuperar fotos apagadas com o Undeleter',
            steps: [
              'Instale o Undeleter pelo Google Play e permita o acesso ao armazenamento de que ele precisa para verificar o celular.',
              'Toque em Fotos. A verificação confere as lixeiras, sua galeria e as mídias ocultas.',
              'Veja as fotos encontradas e selecione as que quiser.',
              'Toque em Restaurar. Suas fotos são salvas de novo no celular.',
            ],
          },
          {
            h: 'O que esperar',
            p: [
              'O Undeleter só consegue restaurar fotos que ainda estejam em algum lugar do celular ou do cartão SD. Quando o Android reutiliza o espaço de uma foto, ela é substituída e nenhum app consegue recuperá-la. Por isso verificar logo depois de apagar dá as melhores chances.',
              `Para nunca mais perder uma foto nova, ative o Photo Guard: ele guarda uma cópia privada de cada foto nova por ${FREE} dias (${PREM} dias com o Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Dá para recuperar fotos apagadas no Android sem root?', a: 'Sim. O Undeleter não precisa de root. Ele procura fotos apagadas em lixeiras, pastas de apps, arquivos ocultos e cópias de prévia que um app comum pode ler.' },
          { q: 'Por que a foto recuperada é menor que a original?', a: 'Se o original sumiu, às vezes o Undeleter só encontra a cópia menor que o celular guardou para as prévias. Cada resultado mostra a resolução e o tamanho, para você saber antes o que vai receber.' },
          { q: 'Onde ficam as fotos recuperadas?', a: 'De volta no celular, em uma pasta Recuperados que você pode abrir no app e na galeria.' },
        ],
      },
      'video-recovery': {
        name: 'Recuperação de vídeos',
        card: 'Encontre vídeos apagados e ocultos, assista à prévia e restaure os clipes de que precisa.',
        title: 'Recuperar vídeos apagados no Android',
        description: 'Recupere vídeos apagados no Android sem root. O Undeleter encontra vídeos MP4, MOV, 3GP e MKV apagados e ocultos, deixa você assistir antes e restaura os que escolher.',
        h1: 'Recupere vídeos apagados no Android',
        lede: 'O Undeleter procura vídeos apagados e ocultos no celular e no cartão SD, deixa você assistir a cada um antes de restaurar e salva os clipes escolhidos de volta no celular.',
        shotAlt: 'Aba Arquivos do Undeleter com o histórico de Recuperados, Lixeira e Otimizados e notas sobre sem root, sem envio, offline e restauração pela Lixeira',
        sections: [
          {
            h: 'Encontre vídeos apagados e ocultos',
            p: ['Vídeos são grandes, então celulares e apps costumam colocá-los em uma lixeira antes de apagá-los de vez. O Undeleter verifica essas pastas, a lixeira do sistema e as pastas ocultas que a galeria não mostra.'],
            list: [
              'Vídeos apagados na galeria ou em um gerenciador de arquivos',
              'Vídeos que os apps guardam em pastas ocultas',
              'Vídeos em um cartão SD ou pen drive, com a busca profunda',
            ],
          },
          { h: 'Assista antes de restaurar', p: ['Abra qualquer vídeo nos resultados e assista primeiro. Restaure só os clipes que quiser; eles são salvos de novo no celular e reunidos em Recuperados.'] },
          { h: 'Formatos de vídeo', p: ['MP4, MOV, 3GP, MKV e outros formatos de vídeo comuns.'] },
          {
            h: 'Como recuperar vídeos apagados com o Undeleter',
            steps: [
              'Abra o Undeleter e toque em Vídeos.',
              'Espere a verificação terminar. Mantenha o app aberto enquanto ele confere o armazenamento.',
              'Assista aos vídeos encontrados e selecione os que quiser.',
              'Toque em Restaurar.',
            ],
          },
          {
            h: 'O que esperar',
            p: [
              'Um vídeo só pode ser restaurado enquanto ainda estiver no celular. Como vídeos são grandes, novas fotos, vídeos e atualizações de apps substituem o espaço deles rapidamente. Verifique o quanto antes e evite gravar novos vídeos até lá.',
              'O Photo Guard também pode guardar cópias privadas de vídeos novos, se você ativar a opção de vídeos.',
            ],
          },
        ],
        faq: [
          { q: 'Dá para recuperar um vídeo apagado do celular?', a: 'Muitas vezes sim, se o vídeo ainda estiver no celular. O Undeleter verifica lixeiras, pastas ocultas e, com a busca profunda, o cartão SD. Nenhum app consegue restaurar um vídeo que já foi substituído.' },
          { q: 'Posso assistir a um vídeo antes de restaurar?', a: 'Sim. Você pode reproduzir qualquer vídeo nos resultados e depois restaurar só os que quiser.' },
          { q: 'Ele recupera vídeos de um cartão SD?', a: 'Sim. A busca profunda pode incluir um cartão SD ou pen drive além do armazenamento interno, depois que você escolhe a unidade no seletor de pastas do Android.' },
        ],
      },
      'deep-scan': {
        name: 'Busca profunda',
        card: 'Uma só verificação para fotos, vídeos, áudios e documentos, incluindo arquivos renomeados, cartões SD e pen drives.',
        title: 'Busca profunda: recuperar arquivos, áudios e documentos apagados no Android',
        description: 'A busca profunda recupera de uma vez fotos, vídeos, áudios e documentos apagados no Android, incluindo arquivos com extensão errada ou sem extensão, no armazenamento interno, em cartões SD e pen drives.',
        h1: 'Busca profunda: todos os tipos de arquivo em uma verificação',
        lede: 'Quando uma verificação rápida não basta, a busca profunda vai mais fundo. Ela confere fotos, vídeos, áudios e documentos juntos, encontra arquivos salvos com o nome errado e pode incluir seu cartão SD ou um pen drive.',
        shotAlt: 'Busca profunda do Undeleter: escolha entre fotos, vídeos, áudio e documentos, com arquivos renomeados e verificação semanal ativados',
        sections: [
          {
            h: 'O que a busca profunda acrescenta',
            list: [
              'Fotos, vídeos, áudios e documentos em uma única verificação',
              'Arquivos sem extensão ou com extensão errada: ela os abre para ver o que realmente são',
              'Um cartão SD ou pen drive além do armazenamento interno, na mesma verificação',
              'Uma verificação semanal opcional que avisa quando aparecem fotos, vídeos ou áudios apagados recentemente',
            ],
          },
          { h: 'Recupere áudios e documentos', p: ['A busca profunda encontra mensagens de voz, gravações e músicas, além de documentos como PDF, Word, Excel, PowerPoint e arquivos de texto, enquanto ainda estiverem no armazenamento.'] },
          { h: 'Cartões SD e pen drives', p: ['Escolha a unidade no seletor de pastas do Android. O Undeleter mantém acesso de leitura e pode verificá-la junto com o armazenamento interno. Você pode remover esse acesso quando quiser nas configurações do celular.'] },
          {
            h: 'Como fazer uma busca profunda',
            steps: [
              'Abra o Undeleter e vá para a aba Profunda.',
              'Em “Escolha o que verificar”, selecione fotos, vídeos, áudio, documentos ou tudo, e defina se os arquivos renomeados entram. Adicione um cartão SD ou pen drive para verificá-lo também.',
              'Toque em Iniciar e veja os resultados separados por tipo.',
            ],
          },
          { h: 'Verificação grátis, restauração no Premium', p: ['A busca profunda é grátis, para você ver exatamente o que ela encontra antes de decidir. Restaurar os resultados da busca profunda faz parte do Premium. As verificações rápidas de Fotos, Vídeos, Áudio e Documentos podem restaurar arquivos na versão grátis.'] },
        ],
        faq: [
          { q: 'Qual a diferença entre a verificação rápida e a busca profunda?', a: 'A verificação rápida procura um tipo de arquivo, como fotos ou vídeos. A busca profunda procura fotos, vídeos, áudios e documentos juntos, abre arquivos com extensão errada ou sem extensão para ver o que são e pode incluir um cartão SD ou pen drive.' },
          { q: 'Dá para recuperar áudios e mensagens de voz apagados?', a: 'Sim, se ainda estiverem no armazenamento. A busca profunda encontra mensagens de voz, gravações e arquivos de música.' },
          { q: 'A busca profunda é grátis?', a: 'Fazer uma busca profunda é grátis, para você ver o que ela encontra. Restaurar os resultados faz parte do Premium.' },
          { q: 'O que faz a verificação semanal?', a: 'Se você ativar, o Undeleter faz uma verificação por semana e envia uma notificação quando aparecem fotos, vídeos ou áudios apagados recentemente. Você pode desativar quando quiser.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Uma cópia de segurança privada de cada foto nova por ${FREE} dias (${PREM} dias com o Premium), para que uma foto apagada sempre possa voltar.`,
        title: 'Photo Guard: nunca mais perca uma foto nova no Android',
        description: `O Photo Guard guarda uma cópia privada de cada foto nova do seu celular Android por ${FREE} dias (${PREM} dias com o Premium), para você restaurá-la mesmo depois de apagada da galeria.`,
        h1: 'Photo Guard: nunca mais perca uma foto nova',
        lede: 'A recuperação funciona melhor quando ainda há algo para recuperar. Ative o Photo Guard e o Undeleter guarda uma cópia privada de cada foto nova. Se depois ela for apagada da galeria ou de outro app, você a restaura em segundos.',
        shotAlt: 'Aba Proteger do Undeleter com “Proteger arquivos novos” ativado, para que cada foto nova tenha uma cópia privada para restaurar',
        sections: [
          {
            h: 'Como o Photo Guard funciona',
            p: ['No app, o Photo Guard fica na aba Proteger, com o nome “Proteger arquivos novos”.'],
            list: [
              'Escolha as pastas a proteger, como Câmera e Capturas de tela',
              'Cada foto nova nessas pastas ganha uma cópia privada, guardada dentro do app e escondida da galeria',
              'Ative a opção de vídeos para proteger também os vídeos novos (eles ocupam muito mais espaço)',
              'Se uma foto protegida for apagada, o Undeleter mostra que ela está salva e você pode restaurá-la',
            ],
          },
          {
            h: 'Por quanto tempo as cópias ficam guardadas',
            p: [
              `As cópias ficam ${FREE} dias, ou ${PREM} dias com o Premium, e depois são removidas automaticamente. O Premium também dá mais espaço ao Photo Guard.`,
              'O Photo Guard tem um limite de espaço para nunca encher o celular. Se o espaço acabar, ele pausa, mantém as cópias que já tem e volta sozinho quando houver espaço livre.',
            ],
          },
          { h: 'Privado de verdade', p: ['As cópias ficam no seu celular. Nunca são enviadas para a internet, são invisíveis para a galeria e outros apps e ficam fora dos backups do aparelho e da transferência para um celular novo. Você pode apagar todas as cópias quando quiser.'] },
          {
            h: 'Experimente',
            steps: [
              'No Undeleter, abra a aba Proteger, ative “Proteger arquivos novos” e escolha suas pastas.',
              'Faça uma captura de tela e espere alguns segundos.',
              'Apague a captura na galeria e volte ao Undeleter. Ela aparece como salva, pronta para restaurar.',
            ],
          },
        ],
        faq: [
          { q: 'O Photo Guard é um backup na nuvem?', a: 'Não. As cópias ficam no seu celular, escondidas da galeria, e nunca são enviadas. Por isso não protegem você se o próprio celular for perdido ou restaurado; para isso, mantenha um backup na nuvem.' },
          { q: 'Por quanto tempo o Photo Guard guarda as cópias?', a: `${FREE} dias na versão grátis e ${PREM} dias com o Premium. Depois disso, as cópias são removidas automaticamente.` },
          { q: 'O Photo Guard vai encher meu armazenamento?', a: 'Não. Ele tem um limite de espaço. Se o celular ficar sem espaço, ele pausa e mantém as cópias que já fez.' },
        ],
      },
      'duplicate-finder': {
        name: 'Localizador de duplicados',
        card: 'Encontre fotos, vídeos e arquivos duplicados, fique com uma cópia e mande o resto para a Lixeira.',
        title: 'Encontrar e remover fotos e arquivos duplicados no Android',
        description: 'Encontre fotos, vídeos e arquivos duplicados no Android pelo conteúdo, fique com a melhor cópia e mande o resto para a Lixeira do Undeleter, de onde ainda dá para restaurar.',
        h1: 'Encontre e remova fotos e arquivos duplicados',
        lede: 'Fotos repetidas, vídeos encaminhados e arquivos baixados duas vezes enchem o celular sem você perceber. O Undeleter encontra todos comparando o conteúdo de cada arquivo, indica a cópia a manter e manda o resto para a Lixeira dele.',
        shotAlt: 'Tela Arquivos duplicados do Undeleter agrupando fotos idênticas, com uma cópia marcada para manter e as outras selecionadas',
        sections: [
          { h: 'Duplicados de verdade, não só nomes parecidos', p: ['O Undeleter compara os arquivos pelo conteúdo. Primeiro agrupa arquivos do mesmo tamanho, depois compara passo a passo até sobrarem só as cópias verdadeiras. Assim, duas fotos diferentes com o mesmo nome nunca são confundidas.'] },
          { h: 'Fique com a cópia certa', p: ['Em cada grupo, o Undeleter escolhe qual cópia fica, e você confere cada grupo antes de qualquer coisa ser removida.'] },
          { h: 'Nada se perde por acidente', p: ['Os duplicados removidos vão primeiro para a Lixeira do Undeleter. Ficam lá de 3 a 30 dias, conforme sua configuração (7 dias por padrão), para você restaurar qualquer coisa se mudar de ideia.'] },
          {
            h: 'Também no app: fotos parecidas e arquivos grandes',
            list: [
              'Fotos parecidas: sequências e fotos quase iguais agrupadas para você ficar com a melhor',
              'Limpeza de arquivos grandes: mostra o que ocupa o armazenamento',
            ],
          },
        ],
        faq: [
          { q: 'Como o Undeleter sabe que dois arquivos são duplicados?', a: 'Ele compara o conteúdo dos arquivos, não os nomes. Arquivos do mesmo tamanho são comparados passo a passo até sobrarem só as cópias exatas.' },
          { q: 'Posso desfazer a remoção de um duplicado?', a: 'Sim. Os duplicados removidos vão para a Lixeira do Undeleter e ficam lá pelo período configurado (7 dias por padrão), então você pode restaurá-los.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Comprimir fotos e vídeos',
        card: 'Diminua fotos e vídeos grandes para liberar espaço. Seus originais nunca são substituídos.',
        title: 'Comprimir fotos e vídeos no Android para liberar espaço',
        description: 'Comprima fotos e vídeos grandes no Android para liberar armazenamento. O Undeleter salva cópias menores, mantém os detalhes das fotos e nunca substitui seus originais.',
        h1: 'Comprima fotos e vídeos para liberar espaço',
        lede: 'Fotos grandes, capturas antigas e vídeos longos ocupam a maior parte do armazenamento de um celular. O Undeleter mostra quanto você pode economizar, cria cópias menores e nunca substitui seus originais.',
        shotAlt: 'Tela Arquivos duplicados do Undeleter com as ferramentas Otimizar fotos e Otimizar vídeos para diminuir fotos e vídeos grandes',
        sections: [
          { h: 'Veja para onde vai o armazenamento', p: ['O Undeleter separa suas mídias em grupos como fotos grandes, capturas de tela antigas e imagens baixadas, e mostra antes quanto espaço cada grupo pode liberar.'] },
          { h: 'Só o que realmente fica menor', p: ['Fotos que já estão bem comprimidas ficam como estão, para você não perder qualidade à toa. Os detalhes das fotos, como a data em que foram tiradas, continuam na cópia nova.'] },
          {
            h: 'Seus originais ficam seguros',
            list: [
              'As cópias menores são salvas em Pictures/Undeleter/Optimised',
              'Seus originais nunca são substituídos',
              'Se você decidir trocar um original, ele vai primeiro para a Lixeira do Undeleter, de onde ainda dá para restaurá-lo',
            ],
          },
          { h: 'Vídeos em segundo plano', p: ['A compressão de vídeos continua mesmo se você sair do app, com uma notificação que mostra o progresso.'] },
        ],
        faq: [
          { q: 'As fotos comprimidas perdem qualidade?', a: 'As cópias comprimidas são menores e perdem um pouco de detalhe. O Undeleter pula fotos que já estão bem comprimidas e nunca substitui seus originais, então você pode comparar antes de trocar qualquer coisa.' },
          { q: 'Onde ficam as fotos e vídeos comprimidos?', a: 'Em Pictures/Undeleter/Optimised no seu celular.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Recuperar arquivos',
        items: [
          { q: 'Como recupero fotos apagadas no Android sem root?', a: 'Instale o Undeleter, toque em Fotos e deixe ele verificar. Ele confere lixeiras, pastas de apps, arquivos ocultos e cópias de prévia, e nada disso precisa de root. Veja o que ele encontrar, selecione as fotos que quiser e toque em Restaurar.' },
          { q: 'Dá para recuperar vídeos apagados do celular?', a: 'Muitas vezes sim, se o vídeo ainda estiver no celular. Toque em Vídeos ou faça uma busca profunda, assista aos vídeos encontrados e restaure os que quiser.' },
          { q: 'O Undeleter recupera qualquer arquivo apagado?', a: 'Nenhum app consegue. O Undeleter só restaura arquivos que ainda estejam no celular ou no cartão SD. Quando o Android reutiliza o espaço de um arquivo, ele é substituído e nenhum app consegue recuperá-lo. Verificar logo depois de apagar dá as melhores chances.' },
          { q: 'Ele recupera arquivos de anos atrás ou depois de uma redefinição?', a: 'É muito improvável. Com o tempo e depois de uma redefinição de fábrica, o espaço de arquivos antigos quase sempre já foi substituído. O Undeleter ajuda mais com arquivos apagados recentemente, e o Photo Guard protege as fotos novas daqui para frente.' },
          { q: 'Por que algumas fotos recuperadas têm resolução menor?', a: 'Se o original sumiu, o Undeleter ainda pode encontrar a cópia menor que o celular guardou para as prévias. Cada resultado mostra a resolução e o tamanho, para você saber antes de restaurar.' },
          { q: 'Para onde vão os arquivos recuperados?', a: 'De volta para o celular, reunidos em Recuperados, que você pode abrir no app.' },
          { q: 'Funciona com cartão SD?', a: 'Sim. A busca profunda pode incluir um cartão SD ou pen drive depois que você o escolhe no seletor de pastas do Android. A busca profunda é grátis; restaurar os resultados faz parte do Premium.' },
          { q: 'Ele recupera mensagens ou contatos apagados?', a: 'Não. O Undeleter recupera arquivos: fotos, vídeos, áudios e documentos. Ele não restaura mensagens de conversas, contatos nem o histórico de chamadas.' },
        ],
      },
      {
        title: 'Privacidade e segurança',
        items: [
          { q: 'Meus arquivos saem do celular?', a: 'Não. A verificação, a restauração, o Photo Guard e todos os outros recursos rodam no celular. Seus arquivos nunca são enviados e o Undeleter não pede conta.' },
          { q: 'Por que o Undeleter pede acesso a todos os arquivos?', a: 'Para procurar no armazenamento arquivos recuperáveis, ocultos, duplicados e grandes, e para salvar os arquivos restaurados. O Android só oferece essa permissão como tudo ou nada. Você pode revogá-la quando quiser nas configurações do celular.' },
          { q: 'O Undeleter funciona sem internet?', a: 'Sim. Todos os recursos funcionam offline. A internet só é usada para anúncios e assinaturas.' },
          { q: 'Posso bloquear o app?', a: 'Sim. O Bloqueio do app protege Recuperados, a Lixeira e o Photo Guard com um PIN ou sua digital.' },
        ],
      },
      {
        title: 'Preço, anúncios e Premium',
        items: [
          { q: 'O Undeleter é grátis?', a: 'O Undeleter é grátis para baixar e verificar. Você pode restaurar os arquivos das verificações rápidas depois de um anúncio curto, ou escolher o Premium para restaurações ilimitadas, restauração dos resultados da busca profunda e nenhum anúncio.' },
          { q: 'O que o Premium oferece?', a: `Restaurações ilimitadas, restauração dos resultados da busca profunda, nenhum anúncio e cópias do Photo Guard guardadas por ${PREM} dias em vez de ${FREE}, com mais espaço. O Premium é uma assinatura opcional semanal, mensal ou anual.` },
          { q: 'Como cancelo o Premium?', a: 'Na Google Play Store, em Pagamentos e assinaturas, depois Assinaturas. O Premium continua ativo até o fim do período pago. Desinstalar o app não cancela a assinatura.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: recupere fotos, vídeos e arquivos apagados no Android',
      description: 'Recupere fotos, vídeos, áudios e documentos apagados no Android sem root. Veja antes de restaurar, proteja fotos novas com o Photo Guard e libere espaço. Seus arquivos nunca saem do celular.',
      eyebrow: 'Recuperação de fotos, vídeos e arquivos para Android',
      h1: 'Recupere fotos, vídeos e arquivos apagados no Android',
      lede: 'Apagou algo sem querer? O Undeleter verifica o celular, mostra o que encontra e restaura só o que você escolher. Sem root, sem conta, e seus arquivos nunca saem do celular.',
      howLink: 'Como funciona',
      highlightsLabel: 'Destaques',
      highlights: ['Sem root', 'Offline', 'Sem conta', 'Android 7+'],
      heroAlt: 'Tela inicial do Undeleter com Fotos, Vídeos, Áudio e Documentos para recuperar e um aviso de que 12 fotos foram restauradas',
      bannerAlt: 'Undeleter: recupere fotos e vídeos apagados. Mais de 250.000 usuários confiam no Undeleter; 4 em 1 para fotos, vídeos, áudio e documentos; sem root, nada é enviado, funciona offline, restauração pela Lixeira',
      howEyebrow: 'Como funciona',
      howH2: 'Três passos para recuperar seus arquivos',
      featuresEyebrow: 'Recursos',
      featuresH2: 'Recupere, proteja e libere espaço em um só app',
      showcase: [
        {
          eyebrow: 'Busca profunda',
          title: 'Vai mais fundo quando a verificação rápida não basta',
          text: 'A busca profunda confere fotos, vídeos, áudios e documentos de uma vez, abre arquivos com nome errado e pode incluir um cartão SD ou pen drive. A verificação é grátis; restaurar os resultados faz parte do Premium.',
          points: ['Todos os tipos de arquivo em uma verificação', 'Encontra arquivos renomeados e sem extensão', 'Verificação semanal opcional de arquivos apagados recentemente'],
          alt: 'Busca profunda do Undeleter: escolha entre fotos, vídeos, áudio e documentos, com arquivos renomeados',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Uma cópia de segurança privada de cada foto nova',
          text: `Ative o Photo Guard e cada foto nova ganha uma cópia privada por ${FREE} dias (${PREM} dias com o Premium). Se depois ela for apagada, você a restaura em segundos.`,
          points: ['Escolha quais pastas proteger', 'As cópias ficam no celular, escondidas da galeria', 'Pausa sozinho quando o espaço acaba'],
          alt: 'Aba Proteger com “Proteger arquivos novos” ativado, guardando uma cópia privada de cada foto nova',
        },
        {
          eyebrow: 'Liberar espaço',
          title: 'Diminua fotos e vídeos grandes, mantenha os originais',
          text: 'Veja quanto espaço ocupam fotos grandes, capturas antigas e downloads, crie cópias menores e remova duplicados. Os originais nunca são substituídos.',
          points: ['Compressão de fotos e vídeos', 'Localizador de arquivos duplicados', 'O que você remove espera na Lixeira antes de sumir'],
          alt: 'Arquivos duplicados do Undeleter com fotos idênticas agrupadas e as ferramentas Otimizar fotos e Otimizar vídeos',
        },
      ],
      typesEyebrow: 'O que ele recupera',
      typesH2: 'Fotos, vídeos, áudios e documentos',
      goodToKnow: 'Bom saber',
      soonH2: 'Por que verificar logo faz diferença',
      soonP: 'Quando você apaga um arquivo, o Android marca o espaço dele como livre, mas não o apaga na hora. Até que algo novo seja gravado ali, o arquivo muitas vezes ainda pode ser encontrado. Quando o espaço é reutilizado, o arquivo é substituído e nenhum app consegue recuperá-lo.',
      soonPoints: ['Verifique o quanto antes depois de apagar', 'Evite fotos e vídeos novos até verificar', 'Ative o Photo Guard para que as fotos novas sempre possam ser recuperadas'],
      soonLink: 'O que o Undeleter consegue e não consegue recuperar',
      privacyEyebrow: 'Privado de verdade',
      privacyH2: 'Seus arquivos ficam no seu celular',
      privacyP: 'O Undeleter não tem servidores que recebam seus arquivos. Tudo acontece no seu aparelho.',
      allQuestions: 'Todas as perguntas',
    },
    how: {
      title: 'Como o Undeleter recupera arquivos apagados (e o que ele não consegue)',
      description: 'Como o Undeleter encontra e restaura fotos, vídeos e arquivos apagados no Android sem root, por que arquivos substituídos não voltam e como sua privacidade é protegida.',
      h1: 'Como o Undeleter recupera arquivos apagados',
      lede: 'O que acontece quando você apaga um arquivo, onde o Undeleter procura e uma visão honesta do que dá e do que não dá para recuperar.',
      shotAlt: 'Recuperação de fotos do Undeleter com fotos apagadas encontradas em lixeiras e pastas de apps, prontas para restaurar',
      bodyHtml: `
<h2>O que acontece quando você apaga um arquivo</h2>
<p>Apagar um arquivo normalmente não o remove na hora. Muitas vezes ele vai primeiro para uma lixeira, a do Android ou a do app onde você o apagou. Mesmo depois, o Android só marca o espaço dele como livre. Os dados continuam ali até que algo novo seja gravado por cima.</p>
<p>Por isso arquivos apagados recentemente são muito mais fáceis de recuperar do que os antigos, e por isso vale verificar antes de tirar fotos novas ou instalar atualizações.</p>
<h2>Onde o Undeleter procura</h2>
<p>Uma verificação passa por cinco etapas, que você acompanha na tela:</p>
<ol>
<li><strong>Leitura da lixeira do sistema.</strong> A partir do Android 11, arquivos apagados recentemente ficam um tempo em uma lixeira do sistema. O Undeleter lê essa lixeira primeiro.</li>
<li><strong>Busca nas lixeiras.</strong> Galerias, gerenciadores de arquivos e outros apps costumam ter suas próprias lixeiras no armazenamento.</li>
<li><strong>Indexação da galeria.</strong> O Undeleter compara o que está nesses lugares com o que ainda está na galeria.</li>
<li><strong>Busca de mídias ocultas.</strong> Arquivos e pastas ocultos, e as pequenas cópias de prévia que o celular guarda.</li>
<li><strong>Conferência dos resultados.</strong> O Undeleter confere o que encontrou antes de mostrar para você.</li>
</ol>
<p>A busca profunda vai além: procura também áudios e documentos, abre arquivos com extensão errada ou sem extensão para ver o que realmente são e pode incluir um cartão SD ou pen drive.</p>
<h2>Verificar, ver, restaurar</h2>
<ol>
<li><strong>Verificar.</strong> Escolha Fotos, Vídeos, Áudio ou Documentos, ou faça uma busca profunda para procurar tudo de uma vez.</li>
<li><strong>Ver.</strong> Veja o que o Undeleter encontrou. Pesquise, ordene e filtre os resultados e abra cada arquivo para conferir.</li>
<li><strong>Restaurar.</strong> Selecione os arquivos que quiser e toque em Restaurar. Eles são salvos de novo no celular, reunidos em Recuperados.</li>
</ol>
<h2>O que o Undeleter não consegue recuperar</h2>
<p>Preferimos ser honestos a prometer demais:</p>
<ul>
<li><strong>Arquivos substituídos.</strong> Quando o Android reutiliza o espaço de um arquivo, ele se perde para qualquer app, inclusive o nosso.</li>
<li><strong>Arquivos muito antigos ou de antes de uma redefinição de fábrica.</strong> Esse espaço quase sempre já foi reutilizado há muito tempo.</li>
<li><strong>Mensagens, contatos e histórico de chamadas.</strong> O Undeleter recupera arquivos: fotos, vídeos, áudios e documentos.</li>
<li><strong>Arquivos que só existiam na nuvem.</strong> Confira a lixeira do seu serviço de nuvem.</li>
</ul>
<p>Se uma verificação não encontra nada, normalmente o arquivo já foi substituído. Para que isso não aconteça mais com fotos novas, ative o <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>Sua privacidade</h2>
<ul>
<li>Todos os recursos rodam no celular, offline. Seus arquivos nunca são enviados e não existe servidor que os receba.</li>
<li>O Undeleter pede <strong>acesso a todos os arquivos</strong> para procurar no armazenamento e salvar os arquivos restaurados. O Android só oferece essa permissão como tudo ou nada; você pode revogá-la quando quiser nas configurações do celular.</li>
<li>Não precisa de conta nem de root.</li>
<li>A internet só é usada para anúncios na versão grátis e para assinaturas.</li>
</ul>
<p>Todos os detalhes estão na <a href="@/privacy-policy/" hreflang="en">Política de privacidade</a> (em inglês).</p>
<h2>Grátis e Premium</h2>
<p>O Undeleter é grátis para baixar e verificar. Você pode restaurar arquivos depois de um anúncio curto ou escolher o Premium: restaurações ilimitadas, nenhum anúncio e cópias do Photo Guard guardadas por ${PREM} dias em vez de ${FREE}. Restaurar os resultados da busca profunda também faz parte do Premium; a busca profunda em si é grátis. O Premium é uma assinatura opcional, renovada automaticamente e que pode ser cancelada a qualquer momento no Google Play.</p>`,
      tipHtml: 'Dica: antes de verificar, olhe o álbum <strong class="text-text">Excluídos recentemente</strong> ou a <strong class="text-text">Lixeira</strong> da galeria e a lixeira do seu serviço de nuvem. Se o arquivo estiver lá, você o recupera com um toque.',
    },
    faq: {
      title: 'Perguntas sobre o Undeleter: recuperar fotos, vídeos e arquivos apagados',
      description: 'Respostas sobre como recuperar fotos e vídeos apagados no Android com o Undeleter: root, cartões SD, limites, privacidade, permissões, anúncios e Premium.',
      h1: 'Perguntas frequentes',
      crumb: 'Perguntas',
      askPrefix: 'Não encontrou sua resposta? Escreva para',
    },
    contact: {
      title: 'Fale com o suporte do Undeleter',
      description: 'Dúvidas, bugs ou sugestões sobre o app Undeleter? Escreva para a equipe do Undeleter na MobiSaving Technologies.',
      h1: 'Contato',
      crumb: 'Contato',
      lede: 'Tem uma dúvida, encontrou um bug ou tem uma ideia? Escreva para a equipe do Undeleter.',
      email: 'E-mail',
      mailSubject: 'Undeleter',
      publisher: 'Desenvolvedor',
      refund: 'Para reembolso ou cancelamento de assinatura, use o Google Play: Pagamentos e assinaturas, depois Assinaturas. Quem cuida dos pagamentos é o Google, então é mais rápido do que falar com a gente.',
      problemH2: 'Quer relatar um problema?',
      helps: 'Ajuda muito se você informar:',
      tips: ['O modelo do celular e a versão do Android', 'Qual tela ou recurso você estava usando', 'O que você esperava e o que aconteceu', 'Uma captura de tela, se possível'],
      dontSend: 'Por favor, não envie os arquivos que você está tentando recuperar. O Undeleter funciona no seu celular e nunca precisamos dos seus arquivos para ajudar.',
      moreHtml: 'Muitas dúvidas já têm resposta nas <a href="@/faq/">Perguntas frequentes</a> e em <a href="@/how-it-works/">Como funciona</a>.',
    },
    features: {
      title: 'Recursos: recuperação de fotos, vídeos e arquivos para Android',
      description: 'Tudo o que o Undeleter faz: recuperação de fotos e vídeos, busca profunda de áudios e documentos, Photo Guard, localizador de duplicados, compressão de fotos e vídeos, Lixeira e Bloqueio do app.',
      h1: 'Tudo o que o Undeleter faz',
      lede: 'Recupere fotos, vídeos, áudios e documentos apagados, proteja fotos novas antes que se percam e libere espaço sem arriscar seus originais.',
      recover: 'Recuperar e proteger',
      freeUp: 'Liberar espaço',
      also: 'Também no app',
      fileTypes: 'Tipos de arquivo',
    },
    feature: {
      tryIt: (name: string) => `Experimente “${name}” no seu celular. Grátis para baixar e verificar.`,
      stepGuides: 'Guias passo a passo',
      commonQ: (name: string) => `${name}: perguntas comuns`,
      more: 'Mais no Undeleter',
    },
    guides: {
      title: 'Guias de recuperação no Android: fotos, vídeos e arquivos',
      description: 'Guias passo a passo para recuperar fotos, vídeos, áudios e documentos apagados em celulares Android, incluindo Samsung Galaxy, começando pelos passos grátis.',
      h1: 'Guias de recuperação',
      lede: 'Ajuda honesta, passo a passo, para recuperar fotos, vídeos e arquivos apagados no Android. Cada guia começa pelos passos grátis, porque o arquivo perdido pode ainda estar em uma lixeira.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Recuperar fotos apagadas no Android sem root',
      h1: 'Como recuperar fotos apagadas no Android sem root',
      description: 'Passo a passo: confira primeiro as lixeiras, depois verifique o celular sem root em busca de fotos apagadas. O que funciona, o que não funciona e como nunca mais perder uma foto.',
      card: 'Os lugares grátis para conferir primeiro e como verificar o celular sem root em busca de fotos apagadas.',
    },
    'recover-deleted-videos-android': {
      title: 'Recuperar vídeos apagados no Android',
      h1: 'Como recuperar vídeos apagados no Android',
      description: 'Apagou um vídeo do celular Android? Confira primeiro estas lixeiras e depois procure vídeos apagados e ocultos. Por que vídeos são substituídos rápido e o que fazer agora.',
      card: 'Vídeos são substituídos mais rápido que fotos. O que fazer agora e como recuperá-los.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Recuperar arquivos e documentos apagados no Android',
      h1: 'Como recuperar arquivos, áudios e documentos apagados no Android',
      description: 'Recupere documentos, mensagens de voz e outros arquivos apagados no Android: para onde vão os arquivos apagados, qual lixeira conferir e como achar arquivos com nome errado.',
      card: 'Documentos, mensagens de voz, músicas e outros arquivos: para onde vão quando apagados e como encontrá-los.',
    },
    'check-recently-deleted-first': {
      title: 'Apagou uma foto? Confira estas lixeiras do Android',
      h1: 'Apagou uma foto sem querer? Confira primeiro estas lixeiras',
      description: 'Antes de instalar qualquer coisa, confira as pastas Excluídos recentemente, Lixeira e Recycle Bin do seu celular Android. Onde ficam e por quanto tempo guardam seus arquivos.',
      card: 'A maioria das fotos apagadas ainda está em uma lixeira. Onde procurar no Android, em dois minutos.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Recuperar fotos apagadas no Samsung Galaxy',
      h1: 'Como recuperar fotos apagadas em um Samsung Galaxy',
      description: 'Recupere fotos apagadas em um Samsung Galaxy: Lixeira da Galeria, Lixeira do Meus Arquivos, OneDrive e Google Fotos, e a verificação se tudo estiver vazio.',
      card: 'Lixeira da Galeria, Meus Arquivos, OneDrive e Google Fotos, e uma verificação se as lixeiras estiverem vazias.',
    },
  },
};

export default pt;
