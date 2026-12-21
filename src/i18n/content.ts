export type Locale = 'pt' | 'en'

export const STEAM_URL = 'https://store.steampowered.com/app/5399860/Arcane_Campus/'
export const STEAM_COMMUNITY_URL = 'https://steamcommunity.com/app/5399860'
export const DISCORD_URL = 'https://discord.gg/cUYSzjbk24'

// The ten classes in the order of the character creation screen (class ids 1 to 10).
export const CLASS_KEYS = [
  'runeguard',
  'chronomancer',
  'alchemist',
  'glyphmancer',
  'primalist',
  'veilblade',
  'animage',
  'gelidar',
  'biohazard',
  'tideflame',
] as const
export type ClassKey = (typeof CLASS_KEYS)[number]
export type Gender = 'f' | 'm'
export type PlatformKey = 'windows' | 'linux'

// Real screenshots from the Steam page, in public/images/campus/<key>-{900,1600}.webp.
export const PLATE_KEYS = ['guide', 'daily', 'battle', 'guild', 'pets', 'mount'] as const
export type PlateKey = (typeof PLATE_KEYS)[number]

type Requirement = { label: string; value: string }

export type GameClass = {
  name: string
  focus: string
  summary: string
}

export type Content = {
  meta: { title: string; description: string; htmlLang: string }
  skip: string
  nav: {
    game: string
    classes: string
    campus: string
    systems: string
    requirements: string
    faq: string
    wishlist: string
    discord: string
    openMenu: string
    closeMenu: string
    language: string
  }
  hero: {
    kicker: string
    title: string
    lead: string
    primary: string
    discord: string
    plate: string
    imageAlt: string
  }
  facts: { label: string; value: string }[]
  game: {
    title: string
    body: string[]
    motto: string
    statusTitle: string
    status: string
  }
  classes: {
    title: string
    lead: string
    listLabel: string
    genderLabel: string
    gender: Record<Gender, string>
    focusLabel: string
    artAlt: (name: string, gender: string) => string
    items: Record<ClassKey, GameClass>
  }
  campus: {
    title: string
    lead: string
    open: string
    plates: Record<PlateKey, { title: string; caption: string; alt: string }>
  }
  systems: {
    title: string
    lead: string
    items: { title: string; body: string }[]
  }
  calendar: {
    title: string
    lead: string
    cadence: { name: string; body: string }[]
  }
  requirements: {
    title: string
    lead: string
    tabsLabel: string
    minimum: string
    tabs: Record<PlatformKey, { name: string; reqs: Requirement[] }>
    langsTitle: string
    langs: string[]
    priceTitle: string
    price: string
    priceNote: string
    steamTitle: string
    steamFeatures: string[]
  }
  faq: {
    title: string
    items: { q: string; a: string }[]
  }
  cta: {
    title: string
    lead: string
    primary: string
    discord: string
  }
  footer: {
    tagline: string
    developer: string
    links: string
    store: string
    community: string
    discord: string
    privacy: string
    terms: string
    disclosure: string
    rights: string
    fanNote: string
  }
}

const reqWin = (pt: boolean): Requirement[] => [
  { label: pt ? 'Sistema' : 'OS', value: pt ? 'Windows 10 (64 bits)' : 'Windows 10 (64-bit)' },
  { label: pt ? 'Processador' : 'Processor', value: 'Intel Core i3-6100' },
  { label: pt ? 'Memória' : 'Memory', value: '4 GB RAM' },
  { label: pt ? 'Vídeo' : 'Graphics', value: 'Intel HD Graphics 530' },
  { label: pt ? 'Armazenamento' : 'Storage', value: pt ? '2 GB disponíveis' : '2 GB available space' },
  { label: pt ? 'Rede' : 'Network', value: pt ? 'Conexão com a internet' : 'Broadband internet connection' },
]

const reqLinux = (pt: boolean): Requirement[] => [
  { label: pt ? 'Sistema' : 'OS', value: pt ? 'Ubuntu 22.04 LTS (64 bits)' : 'Ubuntu 22.04 LTS (64-bit)' },
  { label: pt ? 'Processador' : 'Processor', value: 'Intel Core i3-6100' },
  { label: pt ? 'Memória' : 'Memory', value: '4 GB RAM' },
  { label: pt ? 'Vídeo' : 'Graphics', value: 'Intel HD Graphics 530' },
  { label: pt ? 'Armazenamento' : 'Storage', value: pt ? '2 GB disponíveis' : '2 GB available space' },
  { label: pt ? 'Rede' : 'Network', value: pt ? 'Conexão com a internet' : 'Broadband internet connection' },
]

export const content: Record<Locale, Content> = {
  pt: {
    meta: {
      title: 'Arcane Campus — MMORPG 2D gratuito | Em breve na Steam',
      description:
        'Arcane Campus é um MMORPG 2D gratuito de evolução constante: dez classes, academias, professores e alunos, guildas, mascotes e eventos. Em breve na Steam.',
      htmlLang: 'pt-BR',
    },
    skip: 'Pular para o conteúdo',
    nav: {
      game: 'O jogo',
      classes: 'Classes',
      campus: 'No campus',
      systems: 'Sistemas',
      requirements: 'Requisitos',
      faq: 'Dúvidas',
      wishlist: 'Lista de desejos',
      discord: 'Discord',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      language: 'Idioma',
    },
    hero: {
      kicker: 'MMORPG 2D · gratuito · em breve na Steam',
      title: 'Um campus inteiro para estudar, lutar e evoluir junto.',
      lead: 'Escolha uma das dez classes, entre na academia dela e cresça entre batalhas, atividades e eventos, sozinho ou em grupos de até cinco. Aprenda com professores, guie alunos e encontre a sua guilda.',
      primary: 'Adicionar à lista de desejos',
      discord: 'Entrar no Discord',
      plate: 'O campus no inverno, versão atual do jogo.',
      imageAlt: 'Captura do jogo: o campus coberto de neve, com lagos, palmeiras e decoração de Natal',
    },
    facts: [
      { label: 'Gênero', value: 'MMORPG 2D' },
      { label: 'Preço', value: 'Gratuito' },
      { label: 'Lançamento', value: 'Em breve na Steam' },
      { label: 'Sistemas', value: 'Windows · Linux' },
      { label: 'Idiomas', value: 'Português · Inglês' },
      { label: 'Grupo', value: 'Até 5 jogadores' },
    ],
    game: {
      title: 'Um MMORPG sobre aprender com os outros',
      body: [
        'Em Arcane Campus, cada classe tem a sua academia. É lá que você aprende as habilidades, faz as missões de classe e encontra quem segue o mesmo caminho. A evolução é constante: sempre existe um próximo objetivo, seja um chefe, uma atividade do dia ou um evento da estação.',
        'O sistema de professores e alunos coloca jogadores experientes ao lado de quem está começando. Grupos de até cinco, guildas e um calendário de eventos fazem o resto: o campus é feito para ser jogado com outras pessoas.',
      ],
      motto: 'Aprenda. Evolua. Compartilhe.',
      statusTitle: 'Estado atual',
      status:
        'Em desenvolvimento. Na versão atual você já pode explorar o mundo, lutar em grupo e se tornar professor ou aluno. O Campeonato por Equipes e as apostas estão desativados.',
    },
    classes: {
      title: 'Catálogo de classes',
      lead: 'Dez classes, cada uma com a sua academia e o seu jeito de lutar. Todas podem ser jogadas com personagem feminino ou masculino.',
      listLabel: 'Classes',
      genderLabel: 'Personagem',
      gender: { f: 'Feminino', m: 'Masculino' },
      focusLabel: 'Foco',
      artAlt: (name, gender) => `${name}, personagem ${gender.toLowerCase()}`,
      items: {
        runeguard: {
          name: 'Runeguard',
          focus: 'Defesa, provocação e escudos rúnicos',
          summary:
            'Atrai os golpes do inimigo, transforma o dano recebido em Cargas Rúnicas e as gasta em escudos, correntes e contragolpes. Ninguém passa enquanto o Runeguard estiver de pé.',
        },
        chronomancer: {
          name: 'Chronomancer',
          focus: 'Suporte, velocidade e controle do tempo',
          summary:
            'Acelera aliados, atrasa e suspende inimigos, faz habilidades ecoarem e devolve o grupo a instantes melhores.',
        },
        alchemist: {
          name: 'Alchemist',
          focus: 'Cura, purificação e elixires',
          summary:
            'Cura com elixires, transmuta efeitos ruins em força, traz aliados de volta e junta Reagentes para a Grande Obra.',
        },
        glyphmancer: {
          name: 'Glyphmancer',
          focus: 'Dano mágico em área e reações elementais',
          summary:
            'Uma pena de tinta viva escreve fogo, água, vento e terra no campo. Combina glifos e usa marcas elementais para multiplicar o dano da próxima magia.',
        },
        primalist: {
          name: 'Primalist',
          focus: 'Caça com o mascote, marcas e precisão',
          summary:
            'Marca a presa com o arpão e dá ordens ao mascote: os dois caçam juntos e atacam no mesmo instante.',
        },
        veilblade: {
          name: 'Veilblade',
          focus: 'Furtividade, golpes letais e venenos',
          summary:
            'Some nas sombras, golpeia qualquer fileira, envenena e acumula Pontos Vitais até a Sentença Velada.',
        },
        animage: {
          name: 'Animage',
          focus: 'Maldição, almas e controle de velocidade',
          summary:
            'O mago tático da maldição: espalha a Marca da Ruína, faz explodir as marcas acumuladas e chama almas para lutar ao seu lado, inclusive as de aliados que caíram.',
        },
        gelidar: {
          name: 'Gelidar',
          focus: 'Congelamento, esquiva e golpes seguidos',
          summary:
            'O lutador físico do gelo: fura linhas inteiras com a lança, congela o alvo por um turno e transforma cada esquiva num contra-ataque.',
        },
        biohazard: {
          name: 'Biohazard',
          focus: 'Ácido, radiação e controle do campo',
          summary: 'Controla posições com poças de ácido e detona marcas de Radiação com Ataque Mágico.',
        },
        tideflame: {
          name: 'Tideflame',
          focus: 'Cura e proteção com fogo e água',
          summary: 'Alterna leques de fogo e água para curar com Ataque Físico, proteger e ressuscitar aliados.',
        },
      },
    },
    campus: {
      title: 'Um dia no campus',
      lead: 'Capturas da versão atual do jogo, do jeito que aparecem na sua tela.',
      open: 'Abrir a imagem em tamanho maior',
      plates: {
        guide: {
          title: 'O primeiro passo',
          caption: 'O Guia de Iniciantes abre a jornada e aponta o próximo objetivo.',
          alt: 'Captura do jogo: janela do Guia de Iniciantes ao lado de uma fonte no campus nevado',
        },
        daily: {
          title: 'Atividades do dia',
          caption: 'Cada atividade concluída soma pontos para os prêmios do dia.',
          alt: 'Captura do jogo: painel de atividades diárias com a lista de tarefas e os prêmios por pontos',
        },
        battle: {
          title: 'Batalha em grupo',
          caption: 'Turnos táticos com até cinco jogadores contra os monstros do mapa.',
          alt: 'Captura do jogo: grupo de personagens enfrentando uma fileira de monstros vermelhos',
        },
        guild: {
          title: 'Guildas',
          caption: 'Membros, cargos, pedidos de entrada e a vida da guilda num só lugar.',
          alt: 'Captura do jogo: janela da guilda Eclipse com a lista de membros e cargos',
        },
        pets: {
          title: 'Mascotes',
          caption: 'Atributos, habilidades e equipamento de cada mascote.',
          alt: 'Captura do jogo: janela de mascotes com o gráfico de atributos e as habilidades',
        },
        mount: {
          title: 'Montarias',
          caption: 'Atravesse o mapa montado, entre lanternas e neve.',
          alt: 'Captura do jogo: personagem montado andando pelo campus à noite',
        },
      },
    },
    systems: {
      title: 'O que já existe no jogo',
      lead: 'Uma lista direta do que você encontra na versão atual.',
      items: [
        { title: 'Academias e missões de classe', body: 'Cada classe aprende as suas habilidades na própria academia.' },
        { title: 'Professores e alunos', body: 'Ensine quem está começando ou aprenda com quem já chegou longe.' },
        { title: 'Grupos de até cinco', body: 'Mapas, masmorras e chefes feitos para jogar junto.' },
        { title: 'Guildas e Guerra de Guildas', body: 'Arena de três rotas com um dragão no centro.' },
        { title: 'Mascotes', body: 'Evolução, talentos e uma arena só para eles.' },
        { title: 'Asas, voo e montarias', body: 'Voe por cima do mapa ou atravesse o campus montado.' },
        { title: 'Profissões', body: 'Mineração, coleta e o concurso de pesca.' },
        { title: 'PvP e rankings', body: 'Eventos contra outros jogadores e classificações para acompanhar.' },
        { title: 'Batalha automática', body: 'Deixe a batalha seguir sozinha enquanto cuida do resto.' },
      ],
    },
    calendar: {
      title: 'Calendário',
      lead: 'Sempre tem alguma coisa acontecendo no campus.',
      cadence: [
        { name: 'Diário', body: 'Atividades rápidas e prêmios por pontos.' },
        { name: 'Semanal', body: 'Desafios maiores para o grupo e a guilda.' },
        { name: 'Mensal', body: 'Metas longas e recompensas especiais.' },
        { name: 'Sazonal', body: 'O campus muda com a estação, como a neve de agora.' },
        { name: 'Anual', body: 'As grandes datas do campus.' },
      ],
    },
    requirements: {
      title: 'Requisitos',
      lead: 'Roda em computadores modestos, com multiplayer entre plataformas.',
      tabsLabel: 'Requisitos por sistema',
      minimum: 'Mínimos',
      tabs: {
        windows: { name: 'Windows', reqs: reqWin(true) },
        linux: { name: 'Linux', reqs: reqLinux(true) },
      },
      langsTitle: 'Idiomas',
      langs: ['Português (Brasil): interface e legendas', 'Inglês: interface e legendas'],
      priceTitle: 'Preço',
      price: 'Gratuito',
      priceNote: 'Free to Play na Steam, com compras opcionais dentro do jogo.',
      steamTitle: 'Na Steam',
      steamFeatures: [
        'MMO',
        'PvP on-line',
        'Cooperativo on-line',
        'Multijogador entre plataformas',
        'Conquistas Steam',
        'Compartilhamento em família',
        'Opção apenas com mouse',
        'Texto de tamanho ajustável',
      ],
    },
    faq: {
      title: 'Dúvidas',
      items: [
        {
          q: 'Quanto custa?',
          a: 'Nada. Arcane Campus é Free to Play na Steam. Há compras opcionais dentro do jogo.',
        },
        {
          q: 'Quando o jogo será lançado?',
          a: 'A página da Steam está como “Em breve” e o jogo segue em desenvolvimento. Adicione à lista de desejos para ser avisado no lançamento.',
        },
        {
          q: 'Quantas classes existem?',
          a: 'Dez: Runeguard, Chronomancer, Alchemist, Glyphmancer, Primalist, Veilblade, Animage, Gelidar, Biohazard e Tideflame. Cada uma tem personagem feminino e masculino.',
        },
        {
          q: 'Posso jogar sozinho?',
          a: 'Sim. Dá para jogar sozinho ou montar grupos de até cinco jogadores para mapas, masmorras e eventos.',
        },
        {
          q: 'Em quais sistemas posso jogar?',
          a: 'Windows 10 (64 bits) e Ubuntu 22.04 LTS (64 bits), com multiplayer entre plataformas. É preciso estar conectado à internet.',
        },
        {
          q: 'O jogo está em português?',
          a: 'Sim. A interface e as legendas estão em português do Brasil e em inglês.',
        },
        {
          q: 'Onde converso com a equipe e com outros jogadores?',
          a: 'No Discord oficial do Arcane Campus, onde saem as novidades do desenvolvimento.',
        },
      ],
    },
    cta: {
      title: 'As matrículas abrem no lançamento.',
      lead: 'Adicione Arcane Campus à sua lista de desejos na Steam e entre no Discord para acompanhar o desenvolvimento.',
      primary: 'Adicionar à lista de desejos',
      discord: 'Entrar no Discord',
    },
    footer: {
      tagline: 'Aprenda. Evolua. Compartilhe.',
      developer: 'Desenvolvido e publicado por Szolun',
      links: 'Links',
      store: 'Página na Steam',
      community: 'Comunidade Steam',
      discord: 'Discord',
      privacy: 'Política de privacidade',
      terms: 'Termos de serviço',
      disclosure:
        'Divulgação de IA da Steam: alguns recursos visuais, incluindo ilustrações de personagens e elementos de interface das telas de criação e seleção, foram feitos com ferramentas de IA generativa.',
      rights: 'Arcane Campus © Szolun. Todos os direitos reservados.',
      fanNote: 'Steam e o logotipo Steam são marcas registradas da Valve Corporation.',
    },
  },
  en: {
    meta: {
      title: 'Arcane Campus — Free-to-play 2D MMORPG | Coming soon on Steam',
      description:
        'Arcane Campus is a free-to-play 2D MMORPG built around constant progression: ten classes, academies, teachers and students, guilds, pets and events. Coming soon on Steam.',
      htmlLang: 'en',
    },
    skip: 'Skip to content',
    nav: {
      game: 'The game',
      classes: 'Classes',
      campus: 'On campus',
      systems: 'Systems',
      requirements: 'Requirements',
      faq: 'FAQ',
      wishlist: 'Wishlist',
      discord: 'Discord',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
    },
    hero: {
      kicker: '2D MMORPG · free to play · coming soon on Steam',
      title: 'A whole campus to study, fight and grow together.',
      lead: 'Pick one of ten classes, join its academy and grow through battles, activities and events, solo or in parties of up to five. Learn from teachers, guide students and find your guild.',
      primary: 'Add to wishlist',
      discord: 'Join the Discord',
      plate: 'The campus in winter, current build of the game.',
      imageAlt: 'Game screenshot: the campus covered in snow, with ponds, palm trees and Christmas decorations',
    },
    facts: [
      { label: 'Genre', value: '2D MMORPG' },
      { label: 'Price', value: 'Free' },
      { label: 'Release', value: 'Coming soon on Steam' },
      { label: 'Systems', value: 'Windows · Linux' },
      { label: 'Languages', value: 'Portuguese · English' },
      { label: 'Party', value: 'Up to 5 players' },
    ],
    game: {
      title: 'An MMORPG about learning from each other',
      body: [
        'In Arcane Campus every class has its own academy. That is where you learn your skills, take your class quests and meet the players who walk the same path. Progress never stops: there is always a next goal, whether a boss, a daily activity or a seasonal event.',
        'The teacher and student system puts experienced players next to the ones who are starting out. Parties of up to five, guilds and an events calendar do the rest: the campus is made to be played with other people.',
      ],
      motto: 'Learn. Grow. Share.',
      statusTitle: 'Current state',
      status:
        'In development. In the current build you can already explore the world, fight alongside your party and become a teacher or a student. The Team Championship and betting are disabled.',
    },
    classes: {
      title: 'Class catalog',
      lead: 'Ten classes, each with its own academy and its own way to fight. All of them can be played as a female or male character.',
      listLabel: 'Classes',
      genderLabel: 'Character',
      gender: { f: 'Female', m: 'Male' },
      focusLabel: 'Focus',
      artAlt: (name, gender) => `${name}, ${gender.toLowerCase()} character`,
      items: {
        runeguard: {
          name: 'Runeguard',
          focus: 'Defense, taunts and rune shields',
          summary:
            'Draws enemy blows, turns damage taken into Rune Charges and spends them on shields, chains and counterblows. No one gets past while the Runeguard stands.',
        },
        chronomancer: {
          name: 'Chronomancer',
          focus: 'Support, speed and time control',
          summary: 'Speeds up allies, slows and suspends enemies, echoes skills and rewinds the party to better moments.',
        },
        alchemist: {
          name: 'Alchemist',
          focus: 'Healing, cleansing and elixirs',
          summary:
            'Heals with elixirs, transmutes harmful effects into strength, brings allies back and gathers Reagents for the Great Work.',
        },
        glyphmancer: {
          name: 'Glyphmancer',
          focus: 'Area magic damage and elemental reactions',
          summary:
            'A quill of living ink writes fire, water, wind and earth across the field. Combines glyphs and uses elemental marks to multiply the damage of the next spell.',
        },
        primalist: {
          name: 'Primalist',
          focus: 'Hunting with the pet, marks and precision',
          summary: 'Marks the prey with the harpoon and gives orders to the pet: both hunt together and strike at the same moment.',
        },
        veilblade: {
          name: 'Veilblade',
          focus: 'Stealth, lethal strikes and poisons',
          summary: 'Vanishes into the shadows, strikes any row, poisons and stacks Vital Points until the Veiled Sentence.',
        },
        animage: {
          name: 'Animage',
          focus: 'Curses, souls and speed control',
          summary:
            'The tactical curse mage: spreads the Mark of Ruin, detonates the stacked marks and calls souls to fight at their side, including those of fallen allies.',
        },
        gelidar: {
          name: 'Gelidar',
          focus: 'Freezing, dodges and chained strikes',
          summary:
            'The physical ice fighter: pierces whole lines with the lance, freezes the target for a turn and turns every dodge into a counterattack.',
        },
        biohazard: {
          name: 'Biohazard',
          focus: 'Acid, radiation and field control',
          summary: 'Controls positions with acid pools and detonates Radiation marks using Magic Attack.',
        },
        tideflame: {
          name: 'Tideflame',
          focus: 'Healing and protection with fire and water',
          summary: 'Alternates fans of fire and water to heal with Physical Attack, shield and revive allies.',
        },
      },
    },
    campus: {
      title: 'A day on campus',
      lead: 'Screenshots from the current build, the way they look on your screen.',
      open: 'Open the image at a larger size',
      plates: {
        guide: {
          title: 'The first step',
          caption: 'The Beginners’ Guide opens the journey and points to the next goal.',
          alt: 'Game screenshot: the Beginners’ Guide window next to a fountain on the snowy campus',
        },
        daily: {
          title: 'Daily activities',
          caption: 'Every finished activity adds points toward the day’s rewards.',
          alt: 'Game screenshot: the daily activities panel with the task list and the point rewards',
        },
        battle: {
          title: 'Party battle',
          caption: 'Tactical turns with up to five players against the monsters of the map.',
          alt: 'Game screenshot: a party of characters facing a row of red monsters',
        },
        guild: {
          title: 'Guilds',
          caption: 'Members, ranks, applications and guild life in one place.',
          alt: 'Game screenshot: the Eclipse guild window with its member list and ranks',
        },
        pets: {
          title: 'Pets',
          caption: 'Stats, skills and gear for every pet.',
          alt: 'Game screenshot: the pets window with the stats chart and skills',
        },
        mount: {
          title: 'Mounts',
          caption: 'Cross the map on a mount, between lanterns and snow.',
          alt: 'Game screenshot: a character riding a mount across the campus at night',
        },
      },
    },
    systems: {
      title: 'What is already in the game',
      lead: 'A plain list of what you find in the current build.',
      items: [
        { title: 'Academies and class quests', body: 'Every class learns its skills at its own academy.' },
        { title: 'Teachers and students', body: 'Teach the newcomers or learn from those who went far.' },
        { title: 'Parties of up to five', body: 'Maps, dungeons and bosses made to play together.' },
        { title: 'Guilds and Guild War', body: 'A three-lane arena with a dragon in the middle.' },
        { title: 'Pets', body: 'Evolution, talents and an arena of their own.' },
        { title: 'Wings, flight and mounts', body: 'Fly over the map or ride across the campus.' },
        { title: 'Professions', body: 'Mining, gathering and the fishing contest.' },
        { title: 'PvP and rankings', body: 'Events against other players and leaderboards to follow.' },
        { title: 'Auto battle', body: 'Let the battle run on its own while you handle the rest.' },
      ],
    },
    calendar: {
      title: 'Calendar',
      lead: 'There is always something going on at the campus.',
      cadence: [
        { name: 'Daily', body: 'Quick activities and point rewards.' },
        { name: 'Weekly', body: 'Bigger challenges for your party and guild.' },
        { name: 'Monthly', body: 'Long goals and special rewards.' },
        { name: 'Seasonal', body: 'The campus changes with the season, like the snow right now.' },
        { name: 'Yearly', body: 'The big dates of the campus.' },
      ],
    },
    requirements: {
      title: 'Requirements',
      lead: 'Runs on modest computers, with cross-platform multiplayer.',
      tabsLabel: 'Requirements by system',
      minimum: 'Minimum',
      tabs: {
        windows: { name: 'Windows', reqs: reqWin(false) },
        linux: { name: 'Linux', reqs: reqLinux(false) },
      },
      langsTitle: 'Languages',
      langs: ['Portuguese (Brazil): interface and subtitles', 'English: interface and subtitles'],
      priceTitle: 'Price',
      price: 'Free',
      priceNote: 'Free to Play on Steam, with optional in-game purchases.',
      steamTitle: 'On Steam',
      steamFeatures: [
        'MMO',
        'Online PvP',
        'Online co-op',
        'Cross-platform multiplayer',
        'Steam Achievements',
        'Family Sharing',
        'Mouse-only option',
        'Adjustable text size',
      ],
    },
    faq: {
      title: 'FAQ',
      items: [
        {
          q: 'How much does it cost?',
          a: 'Nothing. Arcane Campus is Free to Play on Steam. There are optional in-game purchases.',
        },
        {
          q: 'When does the game come out?',
          a: 'The Steam page says “Coming soon” and the game is still in development. Add it to your wishlist to be told on launch day.',
        },
        {
          q: 'How many classes are there?',
          a: 'Ten: Runeguard, Chronomancer, Alchemist, Glyphmancer, Primalist, Veilblade, Animage, Gelidar, Biohazard and Tideflame. Each one has a female and a male character.',
        },
        {
          q: 'Can I play solo?',
          a: 'Yes. You can play on your own or form parties of up to five players for maps, dungeons and events.',
        },
        {
          q: 'Which systems can I play on?',
          a: 'Windows 10 (64-bit) and Ubuntu 22.04 LTS (64-bit), with cross-platform multiplayer. An internet connection is required.',
        },
        {
          q: 'Is the game in Portuguese?',
          a: 'Yes. The interface and subtitles are available in Brazilian Portuguese and in English.',
        },
        {
          q: 'Where can I talk to the team and other players?',
          a: 'On the official Arcane Campus Discord, where the development news comes out.',
        },
      ],
    },
    cta: {
      title: 'Enrollment opens at launch.',
      lead: 'Add Arcane Campus to your Steam wishlist and join the Discord to follow the development.',
      primary: 'Add to wishlist',
      discord: 'Join the Discord',
    },
    footer: {
      tagline: 'Learn. Grow. Share.',
      developer: 'Developed and published by Szolun',
      links: 'Links',
      store: 'Steam store page',
      community: 'Steam community',
      discord: 'Discord',
      privacy: 'Privacy policy',
      terms: 'Terms of service',
      disclosure:
        'Steam AI disclosure: some visual assets, including character illustrations and interface elements of the creation and selection screens, were made with generative AI tools.',
      rights: 'Arcane Campus © Szolun. All rights reserved.',
      fanNote: 'Steam and the Steam logo are trademarks of Valve Corporation.',
    },
  },
}
