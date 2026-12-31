export type AtmosphereId = 'sanctuary' | 'gamer' | 'festival';

export type CatId = 'all' | 'luke' | 'anakin' | 'leia';

export type LeiaTransitionType =
  | 'iris'
  | 'starburst'
  | 'curtain'
  | 'diamond'
  | 'kenburns'
  | 'prism'
  | 'constellation';

export type TravelFoodCategory = 'mexico' | 'gastronomia' | 'arte';

export interface AtmosphereConfig {
  id: AtmosphereId;
  label: string;
  shortLabel: string;
  subtitle: string;
  mood: string;
  accentHex: string;
  secondaryHex: string;
  swatch: string;
  badge: string;
}

export interface HeroData {
  eyebrow: string;
  title: string;
  subtitle: string;
  manifesto: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  pills: { href: string; label: string }[];
  chapters: {
    id: string;
    number: string;
    label: string;
  }[];
}

export interface CatPhoto {
  id: string;
  src: string;
  image: string;
  alt: string;
  title: string;
  name: string;
  caption: string;
  note: string;
  cat: 'luke' | 'anakin' | 'leia' | 'duo';
  cats: ('luke' | 'anakin' | 'leia')[];
  badge: string;
  aspect: 'portrait' | 'landscape' | 'square';
  focalPoint?: string;
  inMemoriam?: boolean;
  featured?: boolean;
}

export interface LeiaSlide {
  id: string;
  src: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  caption: string;
  transitionType: LeiaTransitionType;
  transitionLabel: string;
  transitionName: string;
  objectPosition: string;
  scale?: number;
}

export interface HuicholPhoto {
  id: string;
  src: string;
  image: string;
  alt: string;
  title: string;
  caption: string;
}

export interface TattooTribute {
  tattooPhoto?: string;
  title: string;
  subtitle: string;
  story: string;
  names: string[];
  huicholStory: string;
  huicholPhotos: HuicholPhoto[];
}

export interface TravelFoodItem {
  id: string;
  category: TravelFoodCategory;
  title: string;
  location: string;
  stamp: string;
  caption: string;
  withSister?: boolean;
  src: string;
  image: string;
  alt: string;
  rotation: number;
  featured?: boolean;
}

export interface GameRelic {
  id: 'sonic' | 'diablo' | 'witcher' | 'castlevania';
  title: string;
  franchise: string;
  subtitle: string;
  era: string;
  favoriteEntry: string;
  favoriteMemory: string;
  platforms: ('PC' | 'Xbox' | 'PS5')[];
  accent: string;
  secondaryAccent: string;
  glowColor: string;
  tagline: string;
  story: string;
  easterEggHint: string;
  effectClass: string;
}

export interface MyGameHero {
  id: Exclude<CatId, 'all'>;
  name: string;
  role: string;
  strength: string;
  accent: string;
  sprite: string;
  photo: string;
}

export interface MyGameFeature {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MyGameData {
  title: string;
  url: string;
  accent: string;
  description: string;
  heroesNote: string;
  /** Why the legendary trio is so strong, in André's own voice. */
  heroesMeaning: { title: string; text: string; closing: string };
  highlights: string[];
  stack: string[];
  heroes: MyGameHero[];
  screenshots: { home: string; gameplay: string };
  featuresIntro: string;
  /** Main systems, each illustrated with a real in-game screen. */
  features: MyGameFeature[];
  /** Everything else worth mentioning, shown as a compact list. */
  extras: { title: string; description: string }[];
}

export interface AnimeItem {
  id: string;
  anilistId: number;
  title: string;
  ptTitle: string;
  titlePt: string;
  titleOriginal: string;
  cover: string;
  color: string;
  accentColor: string;
  score: number | null;
  year: number | null;
  genres: string[];
  vibe: string;
  note: string;
  /** Onde assisto. Sem valor, vale Crunchyroll. */
  platform?: 'Crunchyroll' | 'Netflix';
  easterEggImage?: string;
  easterEggQuote?: string;
}

export interface RomComItem {
  id: string;
  title: string;
  titlePt: string;
  originalTitle: string;
  titleOriginal: string;
  artwork: string;
  year: string;
  type: 'Série' | 'Filme';
  accent: string;
  secondaryAccent?: string;
  tagline?: string;
  vibe: string;
  note: string;
  quote?: string;
  url: string | null;
}

export interface YouTubeChannel {
  id: string;
  name: string;
  category: 'Tech & Hardware' | 'Economia & Finanças';
  handle: string;
  url: string;
  description: string;
  /** Foto de perfil pública do canal. */
  avatar: string;
  whyIWatch: string;
  accent: string;
}

export interface VinylAlbum {
  id: string;
  trackName: string;
  collectionName: string;
  artistName: string;
  artist: string;
  displayTitle: string;
  album: string;
  artwork: string;
  previewUrl: string | null;
  trackViewUrl: string | null;
  externalUrl: string | null;
  genre: string;
  year: string;
  mood: string;
  vibeTag: string;
  note: string;
  story: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  vinylLabel: string;
  palette: {
    bg: string;
    glow: string;
    accent: string;
    vinylLabel: string;
  };
}

export interface FestivalHighlight {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  vibe: string;
  artists: string[];
  description: string;
  story: string;
  accent: string;
}

const IMG = '/imagens/alem-do-codigo';

export const ATMOSPHERES: AtmosphereConfig[] = [
  {
    id: 'sanctuary',
    label: 'Santuário',
    shortLabel: 'Santuário',
    subtitle: 'Âmbar editorial, papel quente e memórias de casa',
    mood: 'Quente · Afetivo · Solar',
    accentHex: '#D97706',
    secondaryHex: '#0F766E',
    swatch: '#D97706',
    badge: 'Modo Dia / Memória',
  },
  {
    id: 'gamer',
    label: 'Madrugada Gamer',
    shortLabel: 'Gamer',
    subtitle: 'CRT neon, obsidian profundo e trilhas de 16-bit até PS5',
    mood: 'Noturno · Elétrico · Nostálgico',
    accentHex: '#22D3EE',
    secondaryHex: '#F43F5E',
    swatch: '#22D3EE',
    badge: 'Modo 02:00 AM',
  },
  {
    id: 'festival',
    label: 'Noite de Festival',
    shortLabel: 'Festival',
    subtitle: 'Magenta elétrico, dourado de bloco e grave no peito',
    mood: 'Vibrante · Musical · Carioca',
    accentHex: '#EC4899',
    secondaryHex: '#F59E0B',
    swatch: '#EC4899',
    badge: 'Modo Palco & Bloco',
  },
];

export const HERO_DATA: HeroData = {
  eyebrow: 'FORA DO TERMINAL · LADO B OFICIAL',
  title: 'O André além do código.',
  subtitle:
    'Entre um deploy e outro existem três gatos com nomes de Star Wars, voos de balão no México com a minha irmã mais velha, madrugadas de Diablo e Castlevania, animes que marcam a alma e um Carnaval no Rio com tamborzão estourando.',
  manifesto:
    'Código é o que eu construo. Tudo o que está nesta página é o que me mantém vivo, curioso e humano.',
  image: `${IMG}/hero-cat-division.webp`,
  imageAlt: 'André vestindo camiseta Cat Division fora do ambiente corporativo',
  imageCaption: 'Cat Division · Lado B oficial fora do terminal',
  pills: [
    { href: '#santuario', label: 'Santuário Felino' },
    { href: '#viagens', label: 'México & Mesa' },
    { href: '#games', label: 'Relíquias Gamer' },
    { href: '#meu-jogo', label: 'Meu Jogo' },
    { href: '#estante', label: 'Animes & Telas' },
    { href: '#vitrola', label: 'Vitrola & Festivais' },
  ],
  chapters: [
    { id: 'familia-felina', number: '01', label: 'Família Felina' },
    { id: 'memorial-leia', number: '02', label: 'Memorial Léia' },
    { id: 'mexico-e-arte', number: '03', label: 'México, Arte & Mesa' },
    { id: 'universo-gamer', number: '04', label: 'Relíquias Gamer' },
    { id: 'animes-e-telas', number: '05', label: 'Animes, Rom-Coms & YouTube' },
    { id: 'trilha-sonora', number: '06', label: 'Vitrola & Festivais' },
  ],
};

export const CAT_PHOTOS: CatPhoto[] = [
  {
    id: 'leia-portrait',
    src: `${IMG}/leia-portrait.webp`,
    image: `${IMG}/leia-portrait.webp`,
    alt: 'Léia, gatinha branca com rajado escuro e olhos azuis intensos olhando para a câmera',
    title: 'Princesa Léia',
    name: 'Princesa Léia',
    caption:
      'Branquinha, rajado escuro e dois olhos azuis que paravam qualquer sala. Minha princesa eterna.',
    note: 'Minha princesa eterna. Bastava olhar para aqueles olhos azuis para o dia inteiro ficar mais calmo. Sempre na memória e tatuada no meu braço.',
    cat: 'leia',
    cats: ['leia'],
    badge: 'Léia',
    aspect: 'portrait',
    focalPoint: '50% 35%',
    inMemoriam: true,
    featured: true,
  },
  {
    id: 'leia-luke-hug',
    src: `${IMG}/leia-luke-hug.webp`,
    image: `${IMG}/leia-luke-hug.webp`,
    alt: 'Léia e Luke abraçadinhos tirando soneca juntos',
    title: 'O Abraço da Aliança Rebelde',
    name: 'Léia & Luke',
    caption:
      'Os dois juntos do jeito que sempre foram: parceria pura e soneca sincronizada.',
    note: 'Léia e Luke tirando aquela soneca sincronizada que deixava a casa inteira mais leve.',
    cat: 'duo',
    cats: ['leia', 'luke'],
    badge: 'Léia & Luke',
    aspect: 'square',
    focalPoint: '50% 45%',
    inMemoriam: true,
    featured: true,
  },
  {
    id: 'luke-anakin-sofa',
    src: `${IMG}/luke-anakin-sofa.webp`,
    image: `${IMG}/luke-anakin-sofa.webp`,
    alt: 'Luke e Anakin descansando juntos no sofá',
    title: 'Os Dois Laranjas no Sofá',
    name: 'Luke & Anakin no Sofá',
    caption:
      'Um sereno, o outro ligado no 220v. O equilíbrio da Força na sala de casa.',
    note: 'Luke e Anakin dividindo o sofá no raro segundo em que os dois pararam quietos para a foto.',
    cat: 'duo',
    cats: ['luke', 'anakin'],
    badge: 'Luke & Anakin',
    aspect: 'landscape',
    focalPoint: '50% 45%',
  },
  {
    id: 'luke-cat-tree',
    src: `${IMG}/luke-cat-tree.webp`,
    image: `${IMG}/luke-cat-tree.webp`,
    alt: 'Luke observando o ambiente do alto do arranhador',
    title: 'Luke no Trono Alto',
    name: 'Mestre Luke no Arranhador',
    caption:
      'Mestre Luke fiscalizando o perímetro do alto do arranhador, com pose de guardião Jedi.',
    note: 'Tranquilo, observador e dono absoluto do ponto mais alto da sala.',
    cat: 'luke',
    cats: ['luke'],
    badge: 'Luke',
    aspect: 'portrait',
    focalPoint: '50% 30%',
  },
  {
    id: 'anakin-lap',
    src: `${IMG}/anakin-lap.webp`,
    image: `${IMG}/anakin-lap.webp`,
    alt: 'Anakin aconchegado no colo',
    title: 'Colo Oficial do Anakin',
    name: 'Anakin no Colo',
    caption:
      'O gato mais carente do universo: se existe um colo livre, ele já fez deploy nele.',
    note: 'Carente, elétrico e especialista em exigir pausa obrigatória para carinho.',
    cat: 'anakin',
    cats: ['anakin'],
    badge: 'Anakin',
    aspect: 'portrait',
    focalPoint: '50% 40%',
  },
  {
    id: 'anakin-setup',
    src: `${IMG}/anakin-setup.webp`,
    image: `${IMG}/anakin-setup.webp`,
    alt: 'Anakin deitado perto do setup de trabalho acompanhando o código',
    title: 'Pair Programming Felino',
    name: 'Anakin no Setup',
    caption:
      'Code review silencioso direto do setup. Ele garante que nenhum PR suba sem uma pausa para carinho.',
    note: 'Nenhum pull request sobe sem passar pela inspeção dele do lado do teclado.',
    cat: 'anakin',
    cats: ['anakin'],
    badge: 'Anakin · Dev',
    aspect: 'landscape',
    focalPoint: '50% 45%',
  },
  {
    id: 'anakin-kitten',
    src: `${IMG}/anakin-kitten.webp`,
    image: `${IMG}/anakin-kitten.webp`,
    alt: 'Anakin ainda filhotinho com olhar curioso',
    title: 'Episódio I: O Pequeno Anakin',
    name: 'Episódio I: Pequeno Anakin',
    caption:
      'Quando ele ainda cabia na palma da mão e já tinha cara de quem ia dominar a casa inteira.',
    note: 'Primeiros dias em casa, com cara de inocente, mas já planejando dominar cada prateleira do apartamento.',
    cat: 'anakin',
    cats: ['anakin'],
    badge: 'Anakin · Filhote',
    aspect: 'portrait',
    focalPoint: '50% 35%',
  },
];

export const LEIA_MEMORIAL_SLIDES: LeiaSlide[] = [
  {
    id: 'leia-slide-1',
    src: `${IMG}/leia-portrait.webp`,
    image: `${IMG}/leia-portrait.webp`,
    alt: 'Retrato da Léia com olhos azuis brilhando',
    title: 'Princesa Léia',
    subtitle: 'Para Sempre',
    caption:
      'Esses olhos azuis deixavam a casa inteira em paz. Sinto muita falta dela todos os dias.',
    transitionType: 'curtain',
    transitionLabel: 'Retrato da Léia',
    transitionName: 'Retrato da Léia',
    objectPosition: '50% 32%',
  },
  {
    id: 'leia-slide-2',
    src: `${IMG}/leia-luke-hug.webp`,
    image: `${IMG}/leia-luke-hug.webp`,
    alt: 'Léia abraçada com o irmão Luke',
    title: 'Léia & Luke',
    subtitle: 'Soneca Juntos',
    caption:
      'Os dois dormindo abraçadinhos no cobertor, do jeito que sempre gostaram. Hoje levo ela, o Luke e o Anakin tatuados no meu braço.',
    transitionType: 'iris',
    transitionLabel: 'Abraço no Luke',
    transitionName: 'Abraço no Luke',
    objectPosition: '50% 45%',
  },
];

export const TATTOO_TRIBUTE: TattooTribute = {
  tattooPhoto: `${IMG}/tattoo-three-cats.webp`,
  title: 'Os Três no Meu Braço',
  subtitle: 'Minha tatuagem',
  story:
    'Meus três gatos ganharam nomes de Star Wars. Fiz a tatuagem com os três no meu braço para carregar essa homenagem comigo para sempre.',
  names: ['Luke', 'Anakin', 'Léia'],
  huicholStory:
    'No México encontrei essas esculturas em arte Huichol do Darth Vader e do Boba Fett, juntando a saga com o artesanato mexicano.',
  huicholPhotos: [
    {
      id: 'huichol-vader',
      src: `${IMG}/huichol-vader.webp`,
      image: `${IMG}/huichol-vader.webp`,
      alt: 'Escultura do Darth Vader revestida em miçangas coloridas de arte Huichol mexicana',
      title: 'Darth Vader Huichol',
      caption: 'O lado sombrio em milhares de miçangas mexicanas aplicadas à mão.',
    },
    {
      id: 'huichol-boba',
      src: `${IMG}/huichol-boba.webp`,
      image: `${IMG}/huichol-boba.webp`,
      alt: 'Escultura do Boba Fett revestida em miçangas coloridas de arte Huichol mexicana',
      title: 'Boba Fett Huichol',
      caption: 'Caçador de recompensas com alma psicodélica e artesanato tradicional do México.',
    },
  ],
};

export const TRAVEL_FOOD_ITEMS: TravelFoodItem[] = [
  {
    id: 'mexico-balloon-solo',
    category: 'mexico',
    title: 'Amanhecer em Teotihuacán',
    location: 'Teotihuacán, México',
    stamp: 'CDMX · 06:15',
    caption: 'Flutuando de balão sobre as pirâmides enquanto o sol dourava todo o vale.',
    withSister: false,
    src: `${IMG}/mexico-balloon-solo.webp`,
    image: `${IMG}/mexico-balloon-solo.webp`,
    alt: 'André sorrindo durante voo de balão ao amanhecer sobre Teotihuacán',
    rotation: -2.2,
    featured: true,
  },
  {
    id: 'mexico-balloon-sister',
    category: 'mexico',
    title: 'Nas Nuvens com a Irmã',
    location: 'Teotihuacán, México',
    stamp: 'COM A IRMÃ',
    caption:
      'Viajar já é incrível; dividir o nascer do sol no balão com a minha irmã mais velha não tem preço.',
    withSister: true,
    src: `${IMG}/mexico-balloon-sister.webp`,
    image: `${IMG}/mexico-balloon-sister.webp`,
    alt: 'André e sua irmã sorrindo no cesto do balão em Teotihuacán',
    rotation: 1.8,
    featured: true,
  },
  {
    id: 'mexico-teotihuacan-walk',
    category: 'mexico',
    title: 'Calçada dos Mortos',
    location: 'Teotihuacán, México',
    stamp: 'HISTÓRIA',
    caption: 'Sentir a escala da história milenar caminhando rumo à Pirâmide do Sol.',
    withSister: false,
    src: `${IMG}/mexico-teotihuacan-walk.webp`,
    image: `${IMG}/mexico-teotihuacan-walk.webp`,
    alt: 'Caminhada pela Calçada dos Mortos em Teotihuacán',
    rotation: -1.4,
  },
  {
    id: 'mexico-pyramid-selfie',
    category: 'mexico',
    title: 'Pirâmide no Retrovisor',
    location: 'Teotihuacán, México',
    stamp: 'SOL & PEDRA',
    caption: 'Sol forte, sorriso largo e a energia surreal de um dos lugares mais mágicos do mundo.',
    withSister: false,
    src: `${IMG}/mexico-pyramid-selfie.webp`,
    image: `${IMG}/mexico-pyramid-selfie.webp`,
    alt: 'Selfie com as pirâmides de Teotihuacán ao fundo',
    rotation: 2.3,
  },
  {
    id: 'mexico-zocalo-muertos',
    category: 'mexico',
    title: 'Zócalo em Día de los Muertos',
    location: 'Cidade do México',
    stamp: 'DÍA DE MUERTOS',
    caption:
      'Caveiras gigantes, flores de cempasúchil e a celebração mais bonita da vida e da memória.',
    withSister: false,
    src: `${IMG}/mexico-zocalo-muertos.webp`,
    image: `${IMG}/mexico-zocalo-muertos.webp`,
    alt: 'Zócalo na Cidade do México decorado para o Día de los Muertos',
    rotation: -2.0,
    featured: true,
  },
  {
    id: 'xcaret-infinity-pool',
    category: 'mexico',
    title: 'Borda Infinita no Caribe',
    location: 'Riviera Maya · Xcaret',
    stamp: 'CARIBE',
    caption: 'Onde o azul da piscina se funde com o mar turquesa do Caribe mexicano.',
    withSister: false,
    src: `${IMG}/xcaret-infinity-pool.webp`,
    image: `${IMG}/xcaret-infinity-pool.webp`,
    alt: 'Piscina de borda infinita no Xcaret com o mar do Caribe ao fundo',
    rotation: 1.5,
  },
  {
    id: 'xcaret-glass-balcony',
    category: 'mexico',
    title: 'Mirante de Vidro',
    location: 'Riviera Maya · Xcaret',
    stamp: 'MIRANTE',
    caption: 'Selva verde de um lado e o mar do Caribe do outro. Vista surreal para desacelerar.',
    withSister: false,
    src: `${IMG}/xcaret-glass-balcony.webp`,
    image: `${IMG}/xcaret-glass-balcony.webp`,
    alt: 'Varanda de vidro com vista panorâmica da selva e mar em Xcaret',
    rotation: -1.6,
  },
  {
    id: 'xplor-buggy-sister',
    category: 'mexico',
    title: 'Buggy Anfíbio no Xplor',
    location: 'Parque Xplor, México',
    stamp: 'AVENTURA',
    caption:
      'Capacete na cabeça, pé no acelerador e muita risada atravessando cavernas com a minha irmã.',
    withSister: true,
    src: `${IMG}/xplor-buggy-sister.webp`,
    image: `${IMG}/xplor-buggy-sister.webp`,
    alt: 'André e sua irmã de capacete em buggy anfíbio no parque Xplor',
    rotation: 2.1,
  },
  {
    id: 'mexico-cathedral-terrace',
    category: 'mexico',
    title: 'Terraço da Catedral',
    location: 'Centro Histórico, CDMX',
    stamp: 'CDMX ROOFTOP',
    caption: 'Fim de tarde olhando a Catedral Metropolitana do alto do Centro Histórico.',
    withSister: false,
    src: `${IMG}/mexico-cathedral-terrace.webp`,
    image: `${IMG}/mexico-cathedral-terrace.webp`,
    alt: 'Terraço com vista para a Catedral Metropolitana da Cidade do México',
    rotation: -1.2,
  },
  {
    id: 'mexico-pool-drinks-sister',
    category: 'mexico',
    title: 'Brinde na Piscina',
    location: 'Riviera Maya, México',
    stamp: 'BRINDE',
    caption: 'Sol quente, drinks gelados e a melhor parceira de viagem que eu poderia pedir.',
    withSister: true,
    src: `${IMG}/mexico-pool-drinks-sister.webp`,
    image: `${IMG}/mexico-pool-drinks-sister.webp`,
    alt: 'André e sua irmã brindando com drinks na piscina no México',
    rotation: 1.9,
  },
  {
    id: 'mexico-night-bar-sister',
    category: 'mexico',
    title: 'Noite Mexicana',
    location: 'México',
    stamp: 'NOITE',
    caption: 'Luz baixa, música boa e conversa que só termina quando o bar fecha.',
    withSister: true,
    src: `${IMG}/mexico-night-bar-sister.webp`,
    image: `${IMG}/mexico-night-bar-sister.webp`,
    alt: 'André e sua irmã curtindo a noite em bar iluminado no México',
    rotation: -2.3,
  },
  {
    id: 'mexico-pool-cabron',
    category: 'mexico',
    title: 'Modo Férias Ativado',
    location: 'México',
    stamp: 'OFFLINE',
    caption: 'Zero Slack, zero Jira, 100% sol mexicano e paz de espírito.',
    withSister: false,
    src: `${IMG}/mexico-pool-cabron.webp`,
    image: `${IMG}/mexico-pool-cabron.webp`,
    alt: 'Momento descontraído na piscina no México',
    rotation: 1.3,
  },
  {
    id: 'sunset-golden-hour',
    category: 'mexico',
    title: 'Golden Hour Perfeita',
    location: 'Hora Dourada',
    stamp: 'GOLDEN HOUR',
    caption: 'Aquele instante em que o céu vira gradiente de cinema e o tempo desacelera.',
    withSister: false,
    src: `${IMG}/sunset-golden-hour.webp`,
    image: `${IMG}/sunset-golden-hour.webp`,
    alt: 'Pôr do sol dourado na hora mágica',
    rotation: -1.8,
  },
  {
    id: 'art-sistine-wings',
    category: 'arte',
    title: 'Capela Sistina Imersiva',
    location: 'Exposição Imersiva',
    stamp: 'ARTE',
    caption: 'Arte renascentista em escala gigante. Impossível sair sem ficar impressionado.',
    withSister: false,
    src: `${IMG}/art-sistine-wings.webp`,
    image: `${IMG}/art-sistine-wings.webp`,
    alt: 'André em exposição imersiva da Capela Sistina diante de asas iluminadas',
    rotation: 1.6,
    featured: true,
  },
  {
    id: 'art-van-gogh',
    category: 'arte',
    title: 'Noite Estrelada em 360°',
    location: 'Exposição Van Gogh',
    stamp: 'IMERSIVA',
    caption: 'Entrar literalmente dentro das pinceladas e cores de Van Gogh.',
    withSister: false,
    src: `${IMG}/art-van-gogh.webp`,
    image: `${IMG}/art-van-gogh.webp`,
    alt: 'André mergulhado nas projeções da exposição imersiva de Van Gogh',
    rotation: -2.1,
  },
  {
    id: 'art-led-lights-sister',
    category: 'arte',
    title: 'Floresta de LED',
    location: 'Instalação de Luz',
    stamp: 'LUZ',
    caption:
      'Milhares de pontos de luz suspensos curtidos com a minha irmã. Parecia cenário de anime.',
    withSister: true,
    src: `${IMG}/art-led-lights-sister.webp`,
    image: `${IMG}/art-led-lights-sister.webp`,
    alt: 'André e sua irmã em instalação artística de luzes LED suspensas',
    rotation: 2.0,
  },
  {
    id: 'art-wood-wings',
    category: 'arte',
    title: 'Asas Esculpidas',
    location: 'Galeria & Arte',
    stamp: 'ESCULTURA',
    caption: 'Textura orgânica, arte urbana e aquele registro clássico de viagem.',
    withSister: false,
    src: `${IMG}/art-wood-wings.webp`,
    image: `${IMG}/art-wood-wings.webp`,
    alt: 'André posando em frente a escultura de asas de madeira',
    rotation: -1.5,
  },
  {
    id: 'food-mexico-pizza',
    category: 'gastronomia',
    title: 'Pizza Artesanal na Estrada',
    location: 'México · Mesa',
    stamp: 'GASTRONOMIA',
    caption: 'Massa fermentada, borda tostada e recompensa pós-maratona de caminhada.',
    withSister: false,
    src: `${IMG}/food-mexico-pizza.webp`,
    image: `${IMG}/food-mexico-pizza.webp`,
    alt: 'Pizza artesanal servida na mesa durante viagem ao México',
    rotation: 1.7,
    featured: true,
  },
  {
    id: 'food-tropical-breakfast',
    category: 'gastronomia',
    title: 'Café da Manhã Tropical',
    location: 'Riviera Maya · Café',
    stamp: 'TROPICAL',
    caption: 'Começar o dia com cor, fruta fresca e ritmo de férias.',
    withSister: false,
    src: `${IMG}/food-tropical-breakfast.webp`,
    image: `${IMG}/food-tropical-breakfast.webp`,
    alt: 'Café da manhã tropical colorido cheio de frutas e sabores',
    rotation: -1.9,
  },
  {
    id: 'food-shake-shack',
    category: 'gastronomia',
    title: 'Parada Oficial: Shake Shack',
    location: 'CDMX · Burger',
    stamp: 'COMFORT FOOD',
    caption: 'Burger suculento e batata crinkle: parada obrigatória em qualquer roteiro.',
    withSister: false,
    src: `${IMG}/food-shake-shack.webp`,
    image: `${IMG}/food-shake-shack.webp`,
    alt: 'Hambúrguer e batatas crinkle do Shake Shack',
    rotation: 2.2,
  },
  {
    id: 'food-amorino-cdmx',
    category: 'gastronomia',
    title: 'Gelato em Flor · Amorino',
    location: 'Cidade do México',
    stamp: 'GELATO',
    caption: 'Gelato em formato de flor na Cidade do México. Bom demais.',
    withSister: false,
    src: `${IMG}/food-amorino-cdmx.webp`,
    image: `${IMG}/food-amorino-cdmx.webp`,
    alt: 'Gelato em formato de rosa da Amorino na Cidade do México',
    rotation: -1.3,
  },
];

export const GAME_RELICS: GameRelic[] = [
  {
    id: 'sonic',
    title: 'Sonic the Hedgehog',
    franchise: 'SEGA · 16-Bit & Velocidade',
    subtitle: 'Green Hill Zone na memória muscular',
    era: 'Infância -> Sempre',
    favoriteEntry: 'Sonic 2 & Sonic Mania',
    favoriteMemory: 'Coletar todas as Esmeraldas do Caos e ouvir o jingle de Super Sonic.',
    platforms: ['PC', 'Xbox', 'PS5'],
    accent: '#2563EB',
    secondaryAccent: '#FACC15',
    glowColor: 'rgba(37, 99, 235, 0.45)',
    tagline: 'Green Hill Zone gravada na memória muscular.',
    story:
      'Onde a paixão por games começou. Rasgar loopings em alta velocidade com a trilha sonora batendo forte foi meu primeiro contato real com estado de flow.',
    easterEggHint: 'Clique nos anéis dourados flutuantes para colecionar e girar o odômetro!',
    effectClass: 'sonic-speedlines',
  },
  {
    id: 'diablo',
    title: 'Diablo',
    franchise: 'Santuário · Action RPG',
    subtitle: 'Loot dourado, masmorras e madrugadas infinitas',
    era: 'Tristram -> Santuário',
    favoriteEntry: 'Diablo II: Resurrected & Diablo IV',
    favoriteMemory: 'O som inconfundível de um item lendário caindo no chão no meio do caos.',
    platforms: ['PC', 'Xbox', 'PS5'],
    accent: '#DC2626',
    secondaryAccent: '#F97316',
    glowColor: 'rgba(220, 38, 38, 0.5)',
    tagline: '“Stay awhile and listen.” Loot lendário às 3h da manhã.',
    story:
      'Diablo me ensinou a arte de otimizar builds, caçar itens lendários madrugada adentro e mergulhar na atmosfera gótica mais icônica dos RPGs.',
    easterEggHint: 'Ative o Selo Rúnico incandescente para liberar uma onda de fogo infernal.',
    effectClass: 'diablo-embers',
  },
  {
    id: 'witcher',
    title: 'The Witcher 3: Wild Hunt',
    franchise: 'O Continente · RPG Narrativo',
    subtitle: 'Espada de prata, escolhas cinzentas e Gwent',
    era: 'Velen · Novigrad · Toussaint',
    favoriteEntry: 'Wild Hunt + Blood and Wine',
    favoriteMemory: 'Chegar em Toussaint ao pôr do sol depois de centenas de horas no Continente.',
    platforms: ['PC', 'Xbox', 'PS5'],
    accent: '#EAB308',
    secondaryAccent: '#94A3B8',
    glowColor: 'rgba(234, 179, 8, 0.45)',
    tagline: 'Espada de prata, escolhas cinzentas e mais uma de Gwent.',
    story:
      'Escrita adulta, consequências reais e um mundo vivo como poucos. Cada sidequest parece filme, e chegar em Toussaint ao pôr do sol é inesquecível.',
    easterEggHint: 'Clique no Medalhão do Lobo e lance os 5 Sinais (Igni, Quen, Aard, Yrden, Axii)!',
    effectClass: 'witcher-vibrate',
  },
  {
    id: 'castlevania',
    title: 'Castlevania',
    franchise: 'Symphony of the Night · Metroidvania',
    subtitle: 'Castelo invertido, lua de sangue e órgão barroco',
    era: 'Alucard · Belmont Legacy',
    favoriteEntry: 'Symphony of the Night',
    favoriteMemory: 'Descobrir o Castelo Invertido pela primeira vez e perceber que o jogo mal tinha começado.',
    platforms: ['PC', 'Xbox', 'PS5'],
    accent: '#9333EA',
    secondaryAccent: '#E11D48',
    glowColor: 'rgba(225, 29, 72, 0.48)',
    tagline: 'Castelo invertido, lua de sangue e órgão barroco.',
    story:
      'Arte gótica impecável, trilha épica e o choque genial de descobrir que o castelo inteiro vira de cabeça para baixo. Design de jogos no estado mais puro.',
    easterEggHint: 'Use o chicote Vampire Killer para rasgar a tela e coletar corações no HUD!',
    effectClass: 'castlevania-bloodmoon',
  },
];

export const MY_GAME: MyGameData = {
  title: 'Jornada dos Gatinhos',
  url: 'https://jogogatinhos.vercel.app/',
  accent: '#34D399',
  description:
    'Fiz um roguelite de sobrevivência em pixel art 16-bit: hordas chegando de todo lado, poderes que se combinam a cada nível e chefes únicos para dar uma gameplay muito louca. Roda no navegador, pensei nele para o celular e ele não para de crescer.',
  heroesNote:
    'Luke, Anakin e Léia viraram os heróis lendários do jogo. Para liberar o trio, só zerando a campanha.',
  heroesMeaning: {
    title: 'Por que o trio é tão forte?',
    text: 'Jogar com o trio lendário deixa qualquer modo ultra fácil, e é de propósito: é uma representação direta da minha vida. Mesmo quando ela está difícil, quem me acalma, me acolhe e me dá forças são Luke, Anakin e Léia.',
    closing: 'Os três. Até a Léia, que já partiu.',
  },
  // No counts here on purpose: the game keeps growing.
  highlights: [
    'Diversos heróis, e sempre chegando mais',
    'Diversas fases viciantes',
    'Chefes únicos',
  ],
  stack: ['Phaser 3', 'React', 'TypeScript', 'PWA'],
  heroes: [
    {
      id: 'luke',
      name: 'Luke',
      role: 'Paladino Solar',
      strength: 'Mais vida',
      accent: '#22C55E',
      sprite: `${IMG}/jogo/hero-luke.webp`,
      photo: `${IMG}/thumbs/luke-cat-tree.webp`,
    },
    {
      id: 'anakin',
      name: 'Anakin',
      role: 'Cavaleiro Estelar',
      strength: 'Mais ataque',
      accent: '#38BDF8',
      sprite: `${IMG}/jogo/hero-anakin.webp`,
      photo: `${IMG}/thumbs/anakin-lap.webp`,
    },
    {
      id: 'leia',
      name: 'Léia',
      role: 'Princesa Astral',
      strength: 'Mais velocidade',
      accent: '#7DD3FC',
      sprite: `${IMG}/jogo/hero-leia.webp`,
      photo: `${IMG}/thumbs/leia-portrait.webp`,
    },
  ],
  screenshots: {
    home: `${IMG}/jogo/tela-inicial.webp`,
    gameplay: `${IMG}/jogo/gameplay-luke.webp`,
  },
  featuresIntro:
    'A campanha é só o começo. Coloquei um modo mais difícil, uma lojinha e vários motivos para você voltar todo dia.',
  features: [
    {
      id: 'hard',
      title: 'Modo Hard',
      description:
        'Zerou a campanha? Agora encara tudo de novo, com hordas maiores, inimigos mais resistentes e mini-chefes em dupla. Dá para somar até 4 maldições: cada uma complica a partida e aumenta o prêmio.',
      image: `${IMG}/jogo/modo-hard.webp`,
      imageAlt: 'Tela do Modo Hard, com a fase escolhida e os quatro pactos de maldição',
    },
    {
      id: 'shop',
      title: 'Lojinha de petiscos',
      description:
        'Os petiscos ganhos nas partidas compram melhorias permanentes, baús e bônus para a próxima rodada. A Forja Real abre no meio da campanha e tem até Nove Vidas, que revive o gatinho.',
      image: `${IMG}/jogo/loja.webp`,
      imageAlt: 'Loja de Petiscos aberta na Forja Real, com melhorias permanentes e preços',
    },
    {
      id: 'gear',
      title: 'Equipamentos e fusão',
      description:
        'Tem coleira, armadura, anel e chapéu, do comum ao lendário. Juntou três peças iguais, elas viram uma mais rara.',
      image: `${IMG}/jogo/equipamentos.webp`,
      imageAlt: 'Inventário com peças equipadas, bônus ativos e o botão de fundir três peças iguais',
    },
    {
      id: 'patrol',
      title: 'Patrulha Felina',
      description:
        'Com o jogo fechado, os gatinhos continuam juntando petiscos por até 12 horas e trazem uma peça de equipamento a cada 3. Quanto mais fases vencidas, mais eles rendem.',
      image: `${IMG}/jogo/patrulha.webp`,
      imageAlt: 'Patrulha Felina com o tempo acumulado e os petiscos prontos para recolher',
    },
  ],
  extras: [
    {
      title: 'Desafio diário',
      description:
        'Uma partida de 3 minutos com fase e regra que mudam com a data, e prêmio uma vez por dia.',
    },
    {
      title: 'Álbum Real',
      description:
        'Uma coleção de cartas com heróis, monstros e armas evoluídas. Cada descoberta tem sua história e vale petiscos.',
    },
    {
      title: 'Modo infinito',
      description:
        'Depois de vencer o chefe, dá para continuar na mesma partida enquanto a horda só cresce.',
    },
    {
      title: 'Armas que evoluem',
      description:
        'No nível 5 elas mudam de forma: o Peixe-Bumerangue, por exemplo, vira Tubarão Astral.',
    },
    {
      title: 'Guardiões',
      description:
        'Trovão, Sombra, Solar e Astral. Combinar poderes do mesmo guardião libera bônus extras.',
    },
    {
      title: 'Dash e caixotes',
      description:
        'Uma arrancada para escapar do cerco e caixotes com ímã, cura e um sino que limpa a tela.',
    },
  ],
};

export const ANIME_LIST: AnimeItem[] = [
  {
    id: 'naruto',
    anilistId: 1735,
    title: 'Naruto: Shippuden',
    ptTitle: 'Naruto Shippuden',
    titlePt: 'Naruto Shippuden',
    titleOriginal: 'Naruto: Shippuden',
    cover: '/imagens/alem-do-codigo/posters/anime-naruto.webp',
    color: '#e4865d',
    accentColor: '#e4865d',
    score: 83,
    year: 2007,
    genres: ['Ação', 'Aventura', 'Shonen'],
    vibe: 'Legado & Emoção',
    note: 'A obra que moldou minha régua de trilha sonora, sacrifício e redenção. O arco do Itachi mora de graça na minha cabeça.',
    easterEggImage: `${IMG}/anime-naruto-itachi.webp`,
    easterEggQuote:
      '“Você não tem que me perdoar... Não importa o que você decida fazer a partir de agora, eu sempre vou te amar.”',
  },
  {
    id: 'frieren',
    anilistId: 154587,
    title: 'Frieren: Beyond Journey’s End',
    ptTitle: 'Frieren e a Jornada para o Além',
    titlePt: 'Frieren e a Jornada para o Além',
    titleOriginal: 'Frieren: Beyond Journey’s End',
    cover: '/imagens/alem-do-codigo/posters/anime-frieren.webp',
    color: '#bbf1a1',
    accentColor: '#bbf1a1',
    score: 90,
    year: 2023,
    genres: ['Aventura', 'Drama', 'Fantasia'],
    vibe: 'Poesia sobre o Tempo',
    note: 'Uma obra-prima serena sobre memória, saudade e o valor das pequenas viagens depois que o “chefão final” já ficou para trás.',
  },
  {
    id: 'apotecaria',
    anilistId: 161645,
    title: 'The Apothecary Diaries',
    ptTitle: 'Diários de uma Apotecária',
    titlePt: 'Diários de uma Apotecária',
    titleOriginal: 'The Apothecary Diaries',
    cover: '/imagens/alem-do-codigo/posters/anime-apotecaria.webp',
    color: '#f1865d',
    accentColor: '#f1865d',
    score: 87,
    year: 2023,
    genres: ['Drama', 'Mistério'],
    vibe: 'Intelecto & Intriga',
    note: 'Maomao resolvendo intrigas da corte com veneno, sarcasmo e rigor científico. Viciante do começo ao fim.',
  },
  {
    id: 'solo-leveling',
    anilistId: 151807,
    title: 'Solo Leveling',
    ptTitle: 'Solo Leveling',
    titlePt: 'Solo Leveling',
    titleOriginal: 'Solo Leveling',
    cover: '/imagens/alem-do-codigo/posters/anime-solo-leveling.webp',
    color: '#35bbf1',
    accentColor: '#35bbf1',
    score: 80,
    year: 2024,
    genres: ['Ação', 'Aventura', 'Fantasia'],
    vibe: 'Adrenalina & Hype',
    note: '“Arise.” Evolução absurda, animação de cinema e pura dopamina de RPG.',
  },
  {
    id: 'blue-box',
    anilistId: 170942,
    title: 'Blue Box',
    ptTitle: 'Blue Box',
    titlePt: 'Blue Box',
    titleOriginal: 'Ao no Hako',
    cover: '/imagens/alem-do-codigo/posters/anime-blue-box.webp',
    color: '#5daee4',
    accentColor: '#5daee4',
    score: 81,
    year: 2024,
    genres: ['Romance', 'Slice of Life', 'Esportes'],
    vibe: 'Leveza & Torcida',
    note: 'Esporte escolar, carinho genuíno e aquela torcida sincera para os personagens darem certo.',
  },
  {
    id: 'black-clover',
    anilistId: 97940,
    title: 'Black Clover',
    ptTitle: 'Black Clover',
    titlePt: 'Black Clover',
    titleOriginal: 'Black Clover',
    cover: '/imagens/alem-do-codigo/posters/anime-black-clover.webp',
    color: '#d6c96b',
    accentColor: '#d6c96b',
    score: 79,
    year: 2017,
    genres: ['Ação', 'Aventura', 'Comédia'],
    vibe: 'Superação Pura',
    note: 'Asta provando na raça que não desistir é a magia mais forte que existe.',
  },
  {
    id: 'hells-paradise',
    anilistId: 128893,
    title: 'Hell’s Paradise',
    ptTitle: "Hell's Paradise",
    titlePt: "Hell's Paradise",
    titleOriginal: 'Jigokuraku',
    cover: '/imagens/alem-do-codigo/posters/anime-hells-paradise.webp',
    color: '#e4bb35',
    accentColor: '#e4bb35',
    score: 80,
    year: 2023,
    genres: ['Ação', 'Aventura', 'Mistério'],
    vibe: 'Beleza Letal',
    note: 'Estética hipnotizante onde o paraíso florido e o terror coexistem na mesma ilha.',
  },
  {
    id: 'dandadan',
    anilistId: 171018,
    title: 'DAN DA DAN',
    ptTitle: 'DanDaDan',
    titlePt: 'DanDaDan',
    titleOriginal: 'DAN DA DAN',
    cover: '/imagens/alem-do-codigo/posters/anime-dandadan.webp',
    color: '#e47850',
    accentColor: '#e47850',
    score: 83,
    year: 2024,
    genres: ['Ação', 'Comédia', 'Sci-Fi'],
    vibe: 'Caos Criativo',
    note: 'Alienígenas, espíritos, comédia absurda e uma direção de arte que não tem medo de ousar.',
  },
  {
    id: 'fumando-mercado',
    anilistId: 147149,
    title: 'Smoking Behind the Supermarket with You',
    ptTitle: 'Fumando Atrás do Mercado com Você',
    titlePt: 'Fumando Atrás do Mercado com Você',
    titleOriginal: 'Smoking Behind the Supermarket with You',
    cover: '/imagens/alem-do-codigo/posters/anime-fumando-mercado.webp',
    color: '#f16b50',
    accentColor: '#f16b50',
    score: 81,
    year: null,
    genres: ['Comédia', 'Romance', 'Slice of Life'],
    vibe: 'Conforto Adulto',
    note: 'Conversas despretensiosas no fim do expediente que transformam o cansaço em respiro.',
  },
  {
    id: 'demon-slayer',
    anilistId: 101922,
    title: 'Demon Slayer: Kimetsu no Yaiba',
    ptTitle: 'Demon Slayer',
    titlePt: 'Demon Slayer',
    titleOriginal: 'Kimetsu no Yaiba',
    cover: '/imagens/alem-do-codigo/posters/anime-demon-slayer.webp',
    color: '#f1c9ae',
    accentColor: '#f1c9ae',
    score: 82,
    year: 2019,
    genres: ['Ação', 'Aventura', 'Drama'],
    vibe: 'Espetáculo Visual',
    note: 'Ufotable elevando cada respiração e golpe de katana ao nível de pintura em movimento.',
  },
  {
    id: 'mushoku-tensei',
    anilistId: 108465,
    title: 'Mushoku Tensei: Jobless Reincarnation',
    ptTitle: 'Mushoku Tensei',
    titlePt: 'Mushoku Tensei',
    titleOriginal: 'Mushoku Tensei: Isekai Ittara Honki Dasu',
    cover: '/imagens/alem-do-codigo/posters/anime-mushoku-tensei.webp',
    color: '#43a1e4',
    accentColor: '#43a1e4',
    score: 81,
    year: 2021,
    genres: ['Aventura', 'Drama', 'Fantasia'],
    vibe: 'Recomeço & Mundo Vivo',
    note: 'Um isekai que leva o recomeço a sério: um mundo enorme, magia bem construída e um protagonista que cresce errando.',
  },
  {
    id: 'haikyu',
    anilistId: 20464,
    title: 'HAIKYU!!',
    ptTitle: 'Haikyu!!',
    titlePt: 'Haikyu!!',
    titleOriginal: 'Haikyuu!!',
    cover: '/imagens/alem-do-codigo/posters/anime-haikyu.webp',
    color: '#e48635',
    accentColor: '#e48635',
    score: 83,
    year: 2014,
    genres: ['Comédia', 'Drama', 'Esportes'],
    vibe: 'Time & Superação',
    note: 'Vôlei colegial que faz qualquer um torcer de pé. Cada ponto parece final de campeonato.',
  },
  {
    id: 'witch-love-potion',
    anilistId: 207191,
    title: 'Hello, I am a Witch and my Crush Wants me to Make a Love Potion!',
    ptTitle: 'Hello, I am a Witch and My Crush Wants Me to Make a Love Potion',
    titlePt: 'Hello, I am a Witch and My Crush Wants Me to Make a Love Potion',
    titleOriginal: 'Doumo, Suki na Hito ni Horegusuri wo Irai Sareta Majo desu.',
    cover: '/imagens/alem-do-codigo/posters/anime-witch-love-potion.webp',
    color: '#aed6e4',
    accentColor: '#aed6e4',
    score: 79,
    year: 2026,
    genres: ['Fantasia', 'Romance'],
    vibe: 'Romance & Feitiço',
    note: 'Uma bruxa tímida recebe do próprio crush a encomenda de uma poção do amor. Romance fofo, do tipo que dá vontade de ver mais um episódio.',
  },
  {
    id: 'chainsaw-man',
    anilistId: 127230,
    title: 'Chainsaw Man',
    ptTitle: 'Chainsaw Man',
    titlePt: 'Chainsaw Man',
    titleOriginal: 'Chainsaw Man',
    cover: '/imagens/alem-do-codigo/posters/anime-chainsaw-man.webp',
    color: '#e4605a',
    accentColor: '#e4605a',
    score: 83,
    year: 2022,
    genres: ['Ação', 'Drama', 'Terror', 'Sobrenatural'],
    vibe: 'Caos & Motosserra',
    note: 'Denji, Pochita e uma motosserra no peito. Violento, estranho, engraçado e com uma direção que parece cinema.',
  },
  {
    id: 'parede-de-gelo',
    anilistId: 186497,
    title: 'The Ramparts of Ice',
    ptTitle: 'Parede de Gelo',
    titlePt: 'Parede de Gelo',
    titleOriginal: 'Koori no Jouheki',
    cover: '/imagens/alem-do-codigo/posters/anime-parede-de-gelo.webp',
    color: '#e49343',
    accentColor: '#e49343',
    score: 83,
    year: 2026,
    genres: ['Comédia', 'Drama', 'Romance', 'Slice of Life'],
    vibe: 'Romance Escolar',
    note: 'Quatro colegas de escola e as paredes que cada um levanta para se proteger. Romance escolar calmo, sobre aprender a deixar alguém entrar.',
    platform: 'Netflix',
  },
  {
    id: 'fragrant-flower',
    anilistId: 181444,
    title: 'The Fragrant Flower Blooms With Dignity',
    ptTitle: 'The Fragrant Flower Blooms With Dignity',
    titlePt: 'The Fragrant Flower Blooms With Dignity',
    titleOriginal: 'Kaoru Hana wa Rin to Saku',
    cover: '/imagens/alem-do-codigo/posters/anime-fragrant-flower.webp',
    color: '#6baed6',
    accentColor: '#6baed6',
    score: 84,
    year: 2025,
    genres: ['Comédia', 'Drama', 'Romance'],
    vibe: 'Delicadeza & Coragem',
    note: 'Duas escolas vizinhas que não se misturam e um casal que decide ignorar a regra. Romance gentil do começo ao fim.',
    platform: 'Netflix',
  },
];

export const ROMCOM_LIST: RomComItem[] = [
  {
    id: '10-things',
    title: '10 Coisas que Eu Odeio em Você',
    titlePt: '10 Coisas que Eu Odeio em Você',
    originalTitle: '10 Things I Hate About You',
    titleOriginal: '10 Things I Hate About You',
    artwork: '/imagens/alem-do-codigo/posters/romcom-10-things.webp',
    year: '1999',
    type: 'Filme',
    accent: '#8B5CF6',
    secondaryAccent: '#EC4899',
    tagline: 'Clássico absoluto dos anos 90',
    vibe: 'Clássico Anos 90',
    note: 'Heath Ledger cantando na arquibancada, trilha impecável e o poema final que nunca envelhece.',
    quote: '“Mas o que eu mais odeio é não conseguir te odiar nem um pouco.”',
    url: null,
  },
  {
    id: 'notting-hill',
    title: 'Um Lugar Chamado Notting Hill',
    titlePt: 'Um Lugar Chamado Notting Hill',
    originalTitle: 'Notting Hill',
    titleOriginal: 'Notting Hill',
    artwork: '/imagens/alem-do-codigo/posters/romcom-notting-hill.webp',
    year: '1999',
    type: 'Filme',
    accent: '#0EA5E9',
    secondaryAccent: '#6366F1',
    tagline: 'Uma livraria em Londres e um encontro improvável',
    vibe: 'Charme Britânico',
    note: 'Uma livraria em Londres, trilha atemporal e um dos diálogos mais icônicos do cinema romântico.',
    quote: '“Sou apenas uma garota diante de um garoto, pedindo que ele a ame.”',
    url: null,
  },
  {
    id: 'about-time',
    title: 'Questão de Tempo',
    titlePt: 'Questão de Tempo',
    originalTitle: 'About Time',
    titleOriginal: 'About Time',
    artwork: '/imagens/alem-do-codigo/posters/romcom-about-time.webp',
    year: '2013',
    type: 'Filme',
    accent: '#F87171',
    vibe: 'Tempo & Afeto',
    note: 'Viagem no tempo a serviço de uma história sensível sobre amor, família e cotidiano.',
    url: null,
  },
  {
    id: 'love-actually',
    title: 'Simplesmente Amor',
    titlePt: 'Simplesmente Amor',
    originalTitle: 'Love Actually',
    titleOriginal: 'Love Actually',
    artwork: '/imagens/alem-do-codigo/posters/romcom-love-actually.webp',
    year: '2003',
    type: 'Filme',
    accent: '#EF4444',
    secondaryAccent: '#F59E0B',
    tagline: 'Histórias cruzadas em Londres sob luzes de Natal',
    vibe: 'Aconchego Londrino',
    note: 'Histórias cruzadas em Londres perto do Natal. Clássico reconfortante que sempre vale rever.',
    quote: '“Se você olhar com atenção, vai ver que o amor está em toda parte.”',
    url: null,
  },
  {
    id: 'four-weddings',
    title: 'Quatro Casamentos e um Funeral',
    titlePt: 'Quatro Casamentos e um Funeral',
    originalTitle: 'Four Weddings and a Funeral',
    titleOriginal: 'Four Weddings and a Funeral',
    artwork: '/imagens/alem-do-codigo/posters/romcom-four-weddings.webp',
    year: '1994',
    type: 'Filme',
    accent: '#A78BFA',
    vibe: 'Humor Britânico',
    note: 'Comédia britânica ágil sobre medo de compromisso e timing afetivo.',
    url: null,
  },
  {
    id: 'the-proposal',
    title: 'A Proposta',
    titlePt: 'A Proposta',
    originalTitle: 'The Proposal',
    titleOriginal: 'The Proposal',
    artwork: '/imagens/alem-do-codigo/posters/romcom-the-proposal.webp',
    year: '2009',
    type: 'Filme',
    accent: '#FB7185',
    vibe: 'Namoro de Fachada',
    note: 'Namoro de fachada entre chefe exigente e assistente em situações extremas.',
    url: null,
  },
  {
    id: '10-days',
    title: 'Como Perder um Homem em 10 Dias',
    titlePt: 'Como Perder um Homem em 10 Dias',
    originalTitle: 'How to Lose a Guy in 10 Days',
    titleOriginal: 'How to Lose a Guy in 10 Days',
    artwork: '/imagens/alem-do-codigo/posters/romcom-10-days.webp',
    year: '2003',
    type: 'Filme',
    accent: '#FACC15',
    vibe: 'Aposta Cruzada',
    note: 'Aposta cruzada que vira um dos romances mais citados dos anos 2000.',
    url: null,
  },
  {
    id: '13-going-on-30',
    title: 'De Repente 30',
    titlePt: 'De Repente 30',
    originalTitle: '13 Going on 30',
    titleOriginal: '13 Going on 30',
    artwork: '/imagens/alem-do-codigo/posters/romcom-13-going-on-30.webp',
    year: '2004',
    type: 'Filme',
    accent: '#F472B6',
    vibe: 'Fantasia & Nostalgia',
    note: 'Fantasia e nostalgia quando uma adolescente acorda adulta no mundo da moda.',
    url: null,
  },
  {
    id: 'friends-with-benefits',
    title: 'Amizade Colorida',
    titlePt: 'Amizade Colorida',
    originalTitle: 'Friends with Benefits',
    titleOriginal: 'Friends with Benefits',
    artwork: '/imagens/alem-do-codigo/posters/romcom-friends-with-benefits.webp',
    year: '2011',
    type: 'Filme',
    accent: '#38BDF8',
    vibe: 'Sem Compromisso?',
    note: 'Tentativa de manter apenas sexo sem envolvimento que sai do controle.',
    url: null,
  },
  {
    id: 'no-strings-attached',
    title: 'Sexo Sem Compromisso',
    titlePt: 'Sexo Sem Compromisso',
    originalTitle: 'No Strings Attached',
    titleOriginal: 'No Strings Attached',
    artwork: '/imagens/alem-do-codigo/posters/romcom-no-strings-attached.webp',
    year: '2011',
    type: 'Filme',
    accent: '#FB923C',
    vibe: 'Tiradas Rápidas',
    note: 'Par romântico com tiradas rápidas tentando ignorar sentimentos.',
    url: null,
  },
  {
    id: '500-days',
    title: '(500) Dias com Ela',
    titlePt: '(500) Dias com Ela',
    originalTitle: '(500) Days of Summer',
    titleOriginal: '(500) Days of Summer',
    artwork: '/imagens/alem-do-codigo/posters/romcom-500-days.webp',
    year: '2009',
    type: 'Filme',
    accent: '#60A5FA',
    vibe: 'Expectativa × Realidade',
    note: 'Desconstrução não linear de uma paixão e das expectativas criadas.',
    url: null,
  },
  {
    id: '50-first-dates',
    title: 'Como Se Fosse a Primeira Vez',
    titlePt: 'Como Se Fosse a Primeira Vez',
    originalTitle: '50 First Dates',
    titleOriginal: '50 First Dates',
    artwork: '/imagens/alem-do-codigo/posters/romcom-50-first-dates.webp',
    year: '2004',
    type: 'Filme',
    accent: '#2DD4BF',
    vibe: 'Todo Dia de Novo',
    note: 'Conquistar o mesmo amor todos os dias com leveza e emoção.',
    url: null,
  },
  {
    id: 'girl-next-door',
    title: 'Show de Vizinha',
    titlePt: 'Show de Vizinha',
    originalTitle: 'The Girl Next Door',
    titleOriginal: 'The Girl Next Door',
    artwork: '/imagens/alem-do-codigo/posters/romcom-girl-next-door.webp',
    year: '2004',
    type: 'Filme',
    accent: '#F43F5E',
    vibe: 'Reviravoltas',
    note: 'Comédia universitária cheia de reviravoltas.',
    url: null,
  },
  {
    id: 'friends',
    title: 'Friends',
    titlePt: 'Friends',
    originalTitle: 'Friends',
    titleOriginal: 'Friends',
    artwork: '/imagens/alem-do-codigo/posters/romcom-friends.webp',
    year: '1994–2004',
    type: 'Série',
    accent: '#FBBF24',
    vibe: 'Sitcom de Referência',
    note: 'Sitcom de referência em casais icônicos e convivência em Nova York.',
    url: null,
  },
  {
    id: 'himym',
    title: 'Como Eu Conheci Sua Mãe',
    titlePt: 'Como Eu Conheci Sua Mãe',
    originalTitle: 'How I Met Your Mother',
    titleOriginal: 'How I Met Your Mother',
    artwork: '/imagens/alem-do-codigo/posters/romcom-himym.webp',
    year: '2005–2014',
    type: 'Série',
    accent: '#FDE047',
    vibe: 'Flashbacks & Destino',
    note: 'Narrativa em flashbacks sobre encontros, piadas recorrentes e destino.',
    url: null,
  },
  {
    id: 'nobody-wants-this',
    title: 'Ninguém Quer',
    titlePt: 'Ninguém Quer',
    originalTitle: 'Nobody Wants This',
    titleOriginal: 'Nobody Wants This',
    artwork: '/imagens/alem-do-codigo/posters/romcom-nobody-wants-this.webp',
    year: '2024–',
    type: 'Série',
    accent: '#F59E0B',
    secondaryAccent: '#EA580C',
    tagline: 'Química absurda, humor afiado e romance adulto',
    vibe: 'Química & Humor Afiado',
    note: 'Diálogos rápidos, romance adulto bem escrito e zero enrolação. Impossível parar no primeiro episódio.',
    quote: '“Quando a química funciona, até os mundos opostos encontram ritmo.”',
    url: null,
  },
  {
    id: 'crash-landing',
    title: 'Pousando no Amor',
    titlePt: 'Pousando no Amor',
    originalTitle: 'Crash Landing on You',
    titleOriginal: 'Crash Landing on You',
    artwork: '/imagens/alem-do-codigo/posters/romcom-crash-landing.webp',
    year: '2019–2020',
    type: 'Série',
    accent: '#34D399',
    vibe: 'K-drama & Carisma',
    note: 'K-drama campeão de carisma sobre um pouso forçado na fronteira.',
    url: null,
  },
  {
    id: 'emily-in-paris',
    title: 'Emily em Paris',
    titlePt: 'Emily em Paris',
    originalTitle: 'Emily in Paris',
    titleOriginal: 'Emily in Paris',
    artwork: '/imagens/alem-do-codigo/posters/romcom-emily-in-paris.webp',
    year: '2020–2026',
    type: 'Série',
    accent: '#EC4899',
    secondaryAccent: '#F43F5E',
    tagline: 'Croissants, caos criativo e escapismo parisiense',
    vibe: 'Croissants & Escapismo',
    note: 'O contraste perfeito depois de um dia pesado de arquitetura de software: leve, colorido e zero estresse.',
    quote: '“Paris é sempre uma boa ideia, principalmente sem reuniões de alinhamento.”',
    url: null,
  },
  {
    id: 'modern-family',
    title: 'Família Moderna',
    titlePt: 'Família Moderna',
    originalTitle: 'Modern Family',
    titleOriginal: 'Modern Family',
    artwork: '/imagens/alem-do-codigo/posters/romcom-modern-family.webp',
    year: '2009–2020',
    type: 'Série',
    accent: '#F97316',
    vibe: 'Comédia Familiar',
    note: 'Comédia familiar com casais e dinâmicas bem construídas.',
    url: null,
  },
  {
    id: 'summer-pretty',
    title: 'O Verão que Mudou Minha Vida',
    titlePt: 'O Verão que Mudou Minha Vida',
    originalTitle: 'The Summer I Turned Pretty',
    titleOriginal: 'The Summer I Turned Pretty',
    artwork: '/imagens/alem-do-codigo/posters/romcom-summer-pretty.webp',
    year: '2022–2025',
    type: 'Série',
    accent: '#7DD3FC',
    vibe: 'Triângulo de Verão',
    note: 'Triângulo amoroso e amadurecimento de verão.',
    url: null,
  },
  {
    id: 'new-girl',
    title: 'New Girl',
    titlePt: 'New Girl',
    originalTitle: 'New Girl',
    titleOriginal: 'New Girl',
    artwork: '/imagens/alem-do-codigo/posters/romcom-new-girl.webp',
    year: '2011–2018',
    type: 'Série',
    accent: '#22D3EE',
    vibe: 'Slow Burn',
    note: 'Convivência caótica entre colegas de quarto com um dos melhores slow burns da TV.',
    url: null,
  },
  {
    id: 'master-of-none',
    title: 'Master of None',
    titlePt: 'Master of None',
    originalTitle: 'Master of None',
    titleOriginal: 'Master of None',
    artwork: '/imagens/alem-do-codigo/posters/romcom-master-of-none.webp',
    year: '2015–2021',
    type: 'Série',
    accent: '#D6A75C',
    vibe: 'Sensível & Moderno',
    note: 'Retrato sensível e moderno de relacionamentos e identidade.',
    url: null,
  },
  {
    id: 'modern-love',
    title: 'Modern Love',
    titlePt: 'Modern Love',
    originalTitle: 'Modern Love',
    titleOriginal: 'Modern Love',
    artwork: '/imagens/alem-do-codigo/posters/romcom-modern-love.webp',
    year: '2019–2021',
    type: 'Série',
    accent: '#14B8A6',
    vibe: 'Antologia de Afetos',
    note: 'Antologia inspirada em colunas reais sobre afeto em várias formas.',
    url: null,
  },
];

export const YOUTUBE_CHANNELS: YouTubeChannel[] = [
  {
    id: 'adrenaline',
    avatar: `${IMG}/canais/adrenaline.webp`,
    name: 'Adrenaline',
    category: 'Tech & Hardware',
    handle: '@Adrenaline',
    url: 'https://www.youtube.com/@Adrenaline',
    description: 'Benchmarks sérios, GPUs, CPUs e o melhor jornalismo de PC gaming do Brasil.',
    whyIWatch: 'Para acompanhar cada nova geração de hardware antes de qualquer upgrade no setup.',
    accent: '#EF4444',
  },
  {
    id: 'mw-informatica',
    avatar: `${IMG}/canais/mw-informatica.webp`,
    name: 'MW Informática',
    category: 'Tech & Hardware',
    handle: '@MWInformatica',
    url: 'https://www.youtube.com/@MWInformatica',
    description: 'Montagens, garimpos de hardware, testes reais e papo reto de bancada.',
    whyIWatch: 'Curiosidade técnica com humor leve, parecendo papo de oficina entre amigos.',
    accent: '#F59E0B',
  },
  {
    id: 'diolinux',
    avatar: `${IMG}/canais/diolinux.webp`,
    name: 'Diolinux',
    category: 'Tech & Hardware',
    handle: '@Diolinux',
    url: 'https://www.youtube.com/@Diolinux',
    description: 'Ecossistema Linux, open source, produtividade e tecnologia sem filtro.',
    whyIWatch: 'Referência obrigatória para ficar por dentro de ferramentas abertas e sistemas.',
    accent: '#3B82F6',
  },
  {
    id: 'jose-kobori',
    avatar: `${IMG}/canais/jose-kobori.webp`,
    name: 'José Kobori',
    category: 'Economia & Finanças',
    handle: '@JoseKoboriOficial',
    url: 'https://www.youtube.com/@JoseKoboriOficial',
    description: 'Macroeconomia, valuation, ciclos de mercado e pensamento crítico de longo prazo.',
    whyIWatch: 'Clareza didática para entender macroeconomia além das manchetes do dia.',
    accent: '#10B981',
  },
  {
    id: 'clube-dos-dividendos',
    avatar: `${IMG}/canais/clube-dos-dividendos.webp`,
    name: 'Clube dos Dividendos',
    category: 'Economia & Finanças',
    handle: '@ClubedosDividendos',
    url: 'https://www.youtube.com/@ClubedosDividendos',
    description: 'Análise de ações, dividendos, leitura gráfica e disciplina de carteira.',
    whyIWatch: 'Acompanhamento constante de mercado com pé no chão e visão prática.',
    accent: '#14B8A6',
  },
  {
    id: 'investidor-sardinha',
    avatar: `${IMG}/canais/investidor-sardinha.webp`,
    name: 'Investidor Sardinha',
    category: 'Economia & Finanças',
    handle: '@investidorsardinha',
    url: 'https://www.youtube.com/@investidorsardinha',
    description: 'Raul Sena explicando ações, fundos imobiliários e carteira de longo prazo sem economês.',
    whyIWatch: 'Didática direta para quem investe aos poucos, todo mês, pensando no longo prazo.',
    accent: '#0EA5E9',
  },
];

export const VINYL_ALBUMS: VinylAlbum[] = [
  {
    id: 'am',
    artistName: 'Arctic Monkeys',
    artist: 'Arctic Monkeys',
    collectionName: 'AM (Live EP Bonus Edition)',
    displayTitle: 'AM',
    album: 'AM',
    trackName: 'Do I Wanna Know?',
    genre: 'Indie Rock',
    year: '2013',
    mood: 'Riff noturno & estrada',
    vibeTag: 'Indie Rock · 2013',
    note: 'A linha de guitarra que abre qualquer noite com estilo imediato.',
    story:
      'A linha de guitarra que abre qualquer noite com estilo e tem presença garantida na minha trilha de Lollapalooza.',
    artwork: '/imagens/alem-do-codigo/posters/album-am.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b1/b8/e7/b1b8e7fe-98e2-0e2e-bc75-71054ffb1724/mzaf_17095925692603332202.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/do-i-wanna-know/775998173?i=776001036&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/do-i-wanna-know/775998173?i=776001036&uo=4',
    accent: '#E2E8F0',
    bgFrom: '#0F172A',
    bgTo: '#1E293B',
    vinylLabel: '#334155',
    palette: {
      bg: '#10141C',
      glow: 'rgba(226, 232, 240, 0.28)',
      accent: '#E2E8F0',
      vinylLabel: '#334155',
    },
  },
  {
    id: 'bluesman',
    artistName: 'Baco Exu do Blues',
    artist: 'Baco Exu do Blues',
    collectionName: 'Bluesman',
    displayTitle: 'Bluesman',
    album: 'Bluesman',
    trackName: 'Bluesman',
    genre: 'Rap / Blues BR',
    year: '2018',
    mood: 'Intenso & Visceral',
    vibeTag: 'Rap & Blues BR · 2018',
    note: 'Um disco inteiro para ouvir sem pular uma faixa, cheio de peso e identidade.',
    story:
      'Um disco inteiro para ouvir sem pular uma faixa, com letras afiadas, peso emocional e identidade pura.',
    artwork: '/imagens/alem-do-codigo/posters/album-bluesman.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a0/58/95/a05895f0-1d91-12f9-0bb3-552372aab18d/mzaf_6681004989244565243.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/bluesman/1442356085?i=1442356365&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/bluesman/1442356085?i=1442356365&uo=4',
    accent: '#38BDF8',
    bgFrom: '#082F49',
    bgTo: '#1E1B4B',
    vinylLabel: '#0284C7',
    palette: {
      bg: '#091B2C',
      glow: 'rgba(56, 189, 248, 0.35)',
      accent: '#38BDF8',
      vinylLabel: '#0284C7',
    },
  },
  {
    id: 'racionais',
    artistName: "Racionais MC's",
    artist: "Racionais MC's",
    collectionName: 'Sobrevivendo no Inferno',
    displayTitle: 'Sobrevivendo no Inferno',
    album: 'Sobrevivendo no Inferno',
    trackName: 'Diário de um Detento',
    genre: 'Rap Nacional',
    year: '1997',
    mood: 'Clássico Imortal',
    vibeTag: 'Rap Nacional · 1997',
    note: 'Literatura brasileira em forma de batida. Cada verso atravessa gerações.',
    story:
      'Literatura brasileira em forma de batida. Cada verso atravessa gerações com a mesma força.',
    artwork: '/imagens/alem-do-codigo/posters/album-racionais.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6d/c5/d7/6dc5d7d5-d21e-a725-e5f8-350e0e6a65db/mzaf_12061586221025548849.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/di%C3%A1rio-de-um-detento/1198315004?i=1198315014&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/di%C3%A1rio-de-um-detento/1198315004?i=1198315014&uo=4',
    accent: '#F59E0B',
    bgFrom: '#1C1917',
    bgTo: '#451A03',
    vinylLabel: '#B45309',
    palette: {
      bg: '#1C140E',
      glow: 'rgba(245, 158, 11, 0.34)',
      accent: '#F59E0B',
      vinylLabel: '#B45309',
    },
  },
  {
    id: 'ariana',
    artistName: 'Ariana Grande',
    artist: 'Ariana Grande',
    collectionName: 'thank u, next',
    displayTitle: 'thank u, next',
    album: 'thank u, next',
    trackName: 'thank u, next',
    genre: 'Pop / R&B',
    year: '2019',
    mood: 'Vocal & Alto Astral',
    vibeTag: 'Pop & R&B · 2019',
    note: 'Produção pop impecável e vocais absurdos. Sem culpa, sempre no repeat.',
    story: 'Produção pop impecável e vocais absurdos. Sem culpa nenhuma, sempre no repeat no fone.',
    artwork: '/imagens/alem-do-codigo/posters/album-ariana.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/89/96/16/8996169e-2309-a298-f6f0-e7c52fe8e176/mzaf_590631660224715451.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/us/album/thank-u-next/1450333975?i=1450334169&uo=4',
    externalUrl:
      'https://music.apple.com/us/album/thank-u-next/1450333975?i=1450334169&uo=4',
    accent: '#F472B6',
    bgFrom: '#4A044E',
    bgTo: '#831843',
    vinylLabel: '#DB2777',
    palette: {
      bg: '#240B26',
      glow: 'rgba(244, 114, 182, 0.36)',
      accent: '#F472B6',
      vinylLabel: '#DB2777',
    },
  },
  {
    id: 'badbunny',
    artistName: 'Bad Bunny & Bomba Estéreo',
    artist: 'Bad Bunny & Bomba Estéreo',
    collectionName: 'Un Verano Sin Ti',
    displayTitle: 'Un Verano Sin Ti',
    album: 'Un Verano Sin Ti',
    trackName: 'Ojitos Lindos',
    genre: 'Reggaeton / Latino',
    year: '2022',
    mood: 'Verão & Sol Latino',
    vibeTag: 'Mais ouvidas do ano · #29',
    note: 'Trilha instantânea de viagem, calor e nostalgia boa de fim de tarde.',
    story: 'Trilha instantânea de viagem, calor e nostalgia boa de fim de tarde no Caribe.',
    artwork: '/imagens/alem-do-codigo/posters/album-badbunny.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/72/ae/81/72ae81c2-4ef3-b998-40b6-563c0609509f/mzaf_12868850384306577273.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/ojitos-lindos/1622045624?i=1622045962&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/ojitos-lindos/1622045624?i=1622045962&uo=4',
    accent: '#FB923C',
    bgFrom: '#7C2D12',
    bgTo: '#9A3412',
    vinylLabel: '#EA580C',
    palette: {
      bg: '#2A120A',
      glow: 'rgba(251, 146, 60, 0.36)',
      accent: '#FB923C',
      vinylLabel: '#EA580C',
    },
  },
  {
    id: 'vivaldi',
    artistName: 'Antonio Vivaldi',
    artist: 'Antonio Vivaldi',
    collectionName: 'The Four Seasons',
    displayTitle: 'The Four Seasons',
    album: 'The Four Seasons',
    trackName: 'Winter (Allegro non molto)',
    genre: 'Clássica / Barroco',
    year: '1725',
    mood: 'Foco Profundo & Dramático',
    vibeTag: 'Clássica · Barroco',
    note: 'Do funk carioca ao barroco italiano sem piscar: o Inverno de Vivaldi é tensão e precisão pura em cordas.',
    story:
      'Do funk carioca ao barroco italiano sem piscar: o Inverno de Vivaldi é tensão e precisão pura em cordas.',
    artwork: '/imagens/alem-do-codigo/posters/album-vivaldi.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/64/4e/67/644e67b3-0dcd-6587-4c30-b603bcd7a802/mzaf_10395733417719782768.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/concerto-no-4-in-f-minor-op-8-rv-297-winter-allegro-non-molto/6814585976?i=6814586266&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/concerto-no-4-in-f-minor-op-8-rv-297-winter-allegro-non-molto/6814585976?i=6814586266&uo=4',
    accent: '#FACC15',
    bgFrom: '#1E293B',
    bgTo: '#3F3F46',
    vinylLabel: '#A16207',
    palette: {
      bg: '#1A1A14',
      glow: 'rgba(250, 204, 21, 0.3)',
      accent: '#FACC15',
      vinylLabel: '#A16207',
    },
  },
  {
    id: 'funk-rj',
    artistName: 'MC Kevin O Chris',
    artist: 'MC Kevin O Chris',
    collectionName: 'Dentro Do Carro',
    displayTitle: 'Tamborzão & Carnaval RJ',
    album: 'Tamborzão & Carnaval RJ',
    trackName: 'Evoluiu',
    genre: 'Funk 150 BPM · RJ',
    year: 'Carnaval',
    mood: 'Grave no Peito & Rua',
    vibeTag: 'Funk 150 BPM · Carnaval RJ',
    note: 'Quando o tamborzão entra no Carnaval do Rio, não tem algoritmo que segure a energia.',
    story:
      'Quando o tamborzão entra no Carnaval do Rio, não tem algoritmo que segure a energia da multidão.',
    artwork: '/imagens/alem-do-codigo/posters/album-funk-rj.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ee/84/48/ee8448c3-f76f-959b-eb8e-9b110fb678c1/mzaf_6571859779542652132.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/evoluiu/1628942152?i=1628942158&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/evoluiu/1628942152?i=1628942158&uo=4',
    accent: '#C084FC',
    bgFrom: '#3B0764',
    bgTo: '#701A75',
    vinylLabel: '#9333EA',
    palette: {
      bg: '#230A2E',
      glow: 'rgba(192, 132, 252, 0.38)',
      accent: '#C084FC',
      vinylLabel: '#9333EA',
    },
  },
  {
    id: 'caramel',
    artistName: 'Sleep Token',
    artist: 'Sleep Token',
    collectionName: 'Even In Arcadia',
    displayTitle: 'Caramel',
    album: 'Even In Arcadia',
    trackName: 'Caramel',
    genre: 'Metal alternativo',
    year: '2025',
    mood: 'Doce & Pesado',
    vibeTag: 'Mais ouvidas do ano · #1',
    note: 'A mais ouvida do meu ano: começa suave, quase pop, e termina em peso absoluto.',
    story: 'A mais ouvida do meu ano: começa suave, quase pop, e termina em peso absoluto.',
    artwork: '/imagens/alem-do-codigo/posters/album-even-in-arcadia.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/fc/7c/86fc7c5b-e832-702a-5d1b-1a07799622c5/mzaf_18181368167098586974.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/caramel/1800532611?i=1800533447&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/caramel/1800532611?i=1800533447&uo=4',
    accent: '#F4A3B8',
    bgFrom: '#24121A',
    bgTo: '#BE5A78',
    vinylLabel: '#BE5A78',
    palette: {
      bg: '#24121A',
      glow: 'rgba(244, 163, 184, 0.32)',
      accent: '#F4A3B8',
      vinylLabel: '#BE5A78',
    },
  },
  {
    id: 'por-ai',
    artistName: 'DJ TOPO & MC Livinho',
    artist: 'DJ TOPO & MC Livinho',
    collectionName: 'POR AÍ - Single',
    displayTitle: 'POR AÍ',
    album: 'POR AÍ',
    trackName: 'POR AÍ',
    genre: 'Funk',
    year: '2026',
    mood: 'Batida de Rolê',
    vibeTag: 'Mais ouvidas do ano · #2',
    note: 'Funk com cara de rolê sem destino. Tocou tanto que virou trilha fixa do ano.',
    story: 'Funk com cara de rolê sem destino. Tocou tanto que virou trilha fixa do ano.',
    artwork: '/imagens/alem-do-codigo/posters/album-por-ai.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/01/ca/a201ca57-b781-c793-8858-2ea825d5d054/mzaf_13924200231134366678.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/por-a%C3%AD/6766382685?i=6766382686&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/por-a%C3%AD/6766382685?i=6766382686&uo=4',
    accent: '#CBD5E1',
    bgFrom: '#111316',
    bgTo: '#475569',
    vinylLabel: '#475569',
    palette: {
      bg: '#111316',
      glow: 'rgba(203, 213, 225, 0.32)',
      accent: '#CBD5E1',
      vinylLabel: '#475569',
    },
  },
  {
    id: 'baile-inolvidable',
    artistName: 'Bad Bunny',
    artist: 'Bad Bunny',
    collectionName: 'DeBÍ TiRAR MáS FOToS',
    displayTitle: 'BAILE INoLVIDABLE',
    album: 'DeBÍ TiRAR MáS FOToS',
    trackName: 'BAILE INoLVIDABLE',
    genre: 'Salsa / Latino',
    year: '2025',
    mood: 'Salsa & Saudade',
    vibeTag: 'Mais ouvidas do ano · #3',
    note: 'Salsa com saudade dentro. Impossível ouvir parado e impossível ouvir só uma vez.',
    story: 'Salsa com saudade dentro. Impossível ouvir parado e impossível ouvir só uma vez.',
    artwork: '/imagens/alem-do-codigo/posters/album-debi-tirar.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/ea/38/3aea38e3-106b-db96-7beb-5d2bc02bdf70/mzaf_17568275540135957611.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/baile-inolvidable/1787022393?i=1787022842&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/baile-inolvidable/1787022393?i=1787022842&uo=4',
    accent: '#86EFAC',
    bgFrom: '#0F1F14',
    bgTo: '#15803D',
    vinylLabel: '#15803D',
    palette: {
      bg: '#0F1F14',
      glow: 'rgba(134, 239, 172, 0.32)',
      accent: '#86EFAC',
      vinylLabel: '#15803D',
    },
  },
  {
    id: 'kloufrens',
    artistName: 'Bad Bunny',
    artist: 'Bad Bunny',
    collectionName: 'DeBÍ TiRAR MáS FOToS',
    displayTitle: 'KLOuFRENS',
    album: 'DeBÍ TiRAR MáS FOToS',
    trackName: 'KLOuFRENS',
    genre: 'Reggaeton',
    year: '2025',
    mood: 'Reggaeton Melancólico',
    vibeTag: 'Mais ouvidas do ano · #4',
    note: 'Reggaeton de quem ainda olha os stories de alguém. Viciante do primeiro segundo.',
    story: 'Reggaeton de quem ainda olha os stories de alguém. Viciante do primeiro segundo.',
    artwork: '/imagens/alem-do-codigo/posters/album-debi-tirar.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/7f/0e/157f0e07-bf0c-9b20-a280-934068e7e194/mzaf_17726143982854325993.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/kloufrens/1787022393?i=1787023297&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/kloufrens/1787022393?i=1787023297&uo=4',
    accent: '#A3E635',
    bgFrom: '#141F0D',
    bgTo: '#4D7C0F',
    vinylLabel: '#4D7C0F',
    palette: {
      bg: '#141F0D',
      glow: 'rgba(163, 230, 53, 0.32)',
      accent: '#A3E635',
      vinylLabel: '#4D7C0F',
    },
  },
  {
    id: 'talvez-voce-precise',
    artistName: 'Veigh',
    artist: 'Veigh',
    collectionName: 'Eu Venci o Mundo',
    displayTitle: 'Talvez você precise de mim',
    album: 'Eu Venci o Mundo',
    trackName: 'Talvez você precise de mim',
    genre: 'Trap BR',
    year: '2025',
    mood: 'Trap Sentimental',
    vibeTag: 'Mais ouvidas do ano · #5',
    note: 'Trap brasileiro no modo sentimental, daqueles para ouvir de madrugada.',
    story: 'Trap brasileiro no modo sentimental, daqueles para ouvir de madrugada.',
    artwork: '/imagens/alem-do-codigo/posters/album-talvez-voce-precise.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6d/6f/f0/6d6ff05e-0fb1-23b7-32a3-92d3d97219ac/mzaf_699677604786240244.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/talvez-voc%C3%AA-precise-de-mim/1819857663?i=1819857850&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/talvez-voc%C3%AA-precise-de-mim/1819857663?i=1819857850&uo=4',
    accent: '#FCD34D',
    bgFrom: '#1F1808',
    bgTo: '#B45309',
    vinylLabel: '#B45309',
    palette: {
      bg: '#1F1808',
      glow: 'rgba(252, 211, 77, 0.32)',
      accent: '#FCD34D',
      vinylLabel: '#B45309',
    },
  },
  {
    id: 'just-pretend',
    artistName: 'Bad Omens',
    artist: 'Bad Omens',
    collectionName: 'THE DEATH OF PEACE OF MIND',
    displayTitle: 'Just Pretend',
    album: 'THE DEATH OF PEACE OF MIND',
    trackName: 'Just Pretend',
    genre: 'Metalcore',
    year: '2022',
    mood: 'Refrão no Peito',
    vibeTag: 'Mais ouvidas do ano · #6',
    note: 'Refrão gigante para cantar gritando. Foi a porta de entrada para a banda inteira.',
    story: 'Refrão gigante para cantar gritando. Foi a porta de entrada para a banda inteira.',
    artwork: '/imagens/alem-do-codigo/posters/album-just-pretend.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/21/d6/3b/21d63b1b-bfeb-f39c-9803-1ba666e754f3/mzaf_3699449070022114648.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/just-pretend/1817382334?i=1817382450&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/just-pretend/1817382334?i=1817382450&uo=4',
    accent: '#5EEAD4',
    bgFrom: '#0A1A1C',
    bgTo: '#0F766E',
    vinylLabel: '#0F766E',
    palette: {
      bg: '#0A1A1C',
      glow: 'rgba(94, 234, 212, 0.32)',
      accent: '#5EEAD4',
      vinylLabel: '#0F766E',
    },
  },
  {
    id: 'raindance',
    artistName: 'Dave & Tems',
    artist: 'Dave & Tems',
    collectionName: 'The Boy Who Played the Harp',
    displayTitle: 'Raindance',
    album: 'The Boy Who Played the Harp',
    trackName: 'Raindance',
    genre: 'Rap UK / Afrobeats',
    year: '2025',
    mood: 'Rap & Afrobeats',
    vibeTag: 'Mais ouvidas do ano · #7',
    note: 'Rap britânico com a voz da Tems por cima. Suave, elegante e sempre no repeat.',
    story: 'Rap britânico com a voz da Tems por cima. Suave, elegante e sempre no repeat.',
    artwork: '/imagens/alem-do-codigo/posters/album-raindance.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/f4/71/d6f47137-43b6-8dce-4b2c-0827045c68ae/mzaf_15227156188895023873.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/raindance/1847992481?i=1847992612&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/raindance/1847992481?i=1847992612&uo=4',
    accent: '#F87171',
    bgFrom: '#260C0C',
    bgTo: '#B91C1C',
    vinylLabel: '#B91C1C',
    palette: {
      bg: '#260C0C',
      glow: 'rgba(248, 113, 113, 0.32)',
      accent: '#F87171',
      vinylLabel: '#B91C1C',
    },
  },
  {
    id: 'algo-sencillito',
    artistName: 'Marta Santos',
    artist: 'Marta Santos',
    collectionName: 'Algo Sencillito - Single',
    displayTitle: 'Algo Sencillito',
    album: 'Algo Sencillito',
    trackName: 'Algo Sencillito',
    genre: 'Pop flamenco',
    year: '2023',
    mood: 'Violão & Leveza',
    vibeTag: 'Mais ouvidas do ano · #8',
    note: 'Violão, voz e nada além do necessário. Simples do jeito que o nome promete.',
    story: 'Violão, voz e nada além do necessário. Simples do jeito que o nome promete.',
    artwork: '/imagens/alem-do-codigo/posters/album-algo-sencillito.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ab/b6/00/abb600e0-2f85-2225-782b-d48a3a90c734/mzaf_7909602815220812499.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/algo-sencillito/6783533666?i=6783533668&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/algo-sencillito/6783533666?i=6783533668&uo=4',
    accent: '#FDBA74',
    bgFrom: '#23140C',
    bgTo: '#C2410C',
    vinylLabel: '#C2410C',
    palette: {
      bg: '#23140C',
      glow: 'rgba(253, 186, 116, 0.32)',
      accent: '#FDBA74',
      vinylLabel: '#C2410C',
    },
  },
  {
    id: 'gethsemane',
    artistName: 'Sleep Token',
    artist: 'Sleep Token',
    collectionName: 'Even In Arcadia',
    displayTitle: 'Gethsemane',
    album: 'Even In Arcadia',
    trackName: 'Gethsemane',
    genre: 'Metal alternativo',
    year: '2025',
    mood: 'Catarse',
    vibeTag: 'Mais ouvidas do ano · #9',
    note: 'Seis minutos que passam por tudo: calma, groove e uma explosão no final.',
    story: 'Seis minutos que passam por tudo: calma, groove e uma explosão no final.',
    artwork: '/imagens/alem-do-codigo/posters/album-even-in-arcadia.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/20/8b/cd/208bcd76-0fc3-b835-416b-41eb2036530f/mzaf_11488395963711920817.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/gethsemane/1800532611?i=1800534038&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/gethsemane/1800532611?i=1800534038&uo=4',
    accent: '#F9A8D4',
    bgFrom: '#22101C',
    bgTo: '#BE185D',
    vinylLabel: '#BE185D',
    palette: {
      bg: '#22101C',
      glow: 'rgba(249, 168, 212, 0.32)',
      accent: '#F9A8D4',
      vinylLabel: '#BE185D',
    },
  },
  {
    id: 'la-cancion',
    artistName: 'J Balvin & Bad Bunny',
    artist: 'J Balvin & Bad Bunny',
    collectionName: 'OASIS',
    displayTitle: 'LA CANCIÓN',
    album: 'OASIS',
    trackName: 'LA CANCIÓN',
    genre: 'Reggaeton',
    year: '2019',
    mood: 'Trompete & Nostalgia',
    vibeTag: 'Mais ouvidas do ano · #10',
    note: 'Aquele trompete do começo já entrega tudo. Nostalgia pura em forma de reggaeton.',
    story: 'Aquele trompete do começo já entrega tudo. Nostalgia pura em forma de reggaeton.',
    artwork: '/imagens/alem-do-codigo/posters/album-la-cancion.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cf/5f/ef/cf5fef49-8ab0-0d0b-f17a-d820cdca1d88/mzaf_3693019759359818051.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/la-canci%C3%B3n/1470146332?i=1470146813&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/la-canci%C3%B3n/1470146332?i=1470146813&uo=4',
    accent: '#7DD3FC',
    bgFrom: '#0B1A26',
    bgTo: '#0369A1',
    vinylLabel: '#0369A1',
    palette: {
      bg: '#0B1A26',
      glow: 'rgba(125, 211, 252, 0.32)',
      accent: '#7DD3FC',
      vinylLabel: '#0369A1',
    },
  },
  {
    id: 'folded',
    artistName: 'Kehlani',
    artist: 'Kehlani',
    collectionName: 'Kehlani',
    displayTitle: 'Folded',
    album: 'Kehlani',
    trackName: 'Folded',
    genre: 'R&B',
    year: '2025',
    mood: 'R&B de Fim de Noite',
    vibeTag: 'Mais ouvidas do ano · #11',
    note: 'R&B sem pressa, para o fim da noite. Voz impecável da primeira à última nota.',
    story: 'R&B sem pressa, para o fim da noite. Voz impecável da primeira à última nota.',
    artwork: '/imagens/alem-do-codigo/posters/album-folded.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/04/12/0e041222-09a2-1e8a-a0d5-513721bf8e71/mzaf_13958734421753567020.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/folded/1885055310?i=1885055409&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/folded/1885055310?i=1885055409&uo=4',
    accent: '#E8B48A',
    bgFrom: '#22140E',
    bgTo: '#9A5B2E',
    vinylLabel: '#9A5B2E',
    palette: {
      bg: '#22140E',
      glow: 'rgba(232, 180, 138, 0.32)',
      accent: '#E8B48A',
      vinylLabel: '#9A5B2E',
    },
  },
  {
    id: 'otra-noche-sin-ti',
    artistName: 'J Balvin & Khalid',
    artist: 'J Balvin & Khalid',
    collectionName: 'JOSE',
    displayTitle: 'Otra Noche Sin Ti',
    album: 'JOSE',
    trackName: 'Otra Noche Sin Ti',
    genre: 'Latino / R&B',
    year: '2021',
    mood: 'Saudade Bilíngue',
    vibeTag: 'Mais ouvidas do ano · #12',
    note: 'Reggaeton manso com a voz do Khalid no meio. Saudade em dois idiomas.',
    story: 'Reggaeton manso com a voz do Khalid no meio. Saudade em dois idiomas.',
    artwork: '/imagens/alem-do-codigo/posters/album-otra-noche-sin-ti.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/86/35/c4863590-483c-8091-c412-7fb71d15281e/mzaf_13657325311957389986.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/otra-noche-sin-ti/1581021903?i=1581023432&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/otra-noche-sin-ti/1581021903?i=1581023432&uo=4',
    accent: '#88DDF2',
    bgFrom: '#0D1B1E',
    bgTo: '#257D93',
    vinylLabel: '#257D93',
    palette: {
      bg: '#0D1B1E',
      glow: 'rgba(136, 221, 242, 0.32)',
      accent: '#88DDF2',
      vinylLabel: '#257D93',
    },
  },
  {
    id: 'si-me-dices-que-si',
    artistName: 'Reik, Farruko & Camilo',
    artist: 'Reik, Farruko & Camilo',
    collectionName: 'Si Me Dices Que Sí - Single',
    displayTitle: 'Si Me Dices Que Sí',
    album: 'Si Me Dices Que Sí',
    trackName: 'Si Me Dices Que Sí',
    genre: 'Pop latino',
    year: '2020',
    mood: 'Refrão Chiclete',
    vibeTag: 'Mais ouvidas do ano · #13',
    note: 'Pop latino de refrão chiclete. Basta ouvir uma vez para ficar o dia inteiro na cabeça.',
    story: 'Pop latino de refrão chiclete. Basta ouvir uma vez para ficar o dia inteiro na cabeça.',
    artwork: '/imagens/alem-do-codigo/posters/album-si-me-dices-que-si.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/34/bb/91/34bb91fa-29f6-6aba-c4ca-3cc3f644bf4e/mzaf_14696445656420734591.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/si-me-dices-que-s%C3%AD/1497411640?i=1497411641&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/si-me-dices-que-s%C3%AD/1497411640?i=1497411641&uo=4',
    accent: '#F29388',
    bgFrom: '#1E0F0D',
    bgTo: '#933025',
    vinylLabel: '#933025',
    palette: {
      bg: '#1E0F0D',
      glow: 'rgba(242, 147, 136, 0.32)',
      accent: '#F29388',
      vinylLabel: '#933025',
    },
  },
  {
    id: 'raptame',
    artistName: 'Reik',
    artist: 'Reik',
    collectionName: 'Ahora',
    displayTitle: 'Ráptame',
    album: 'Ahora',
    trackName: 'Ráptame',
    genre: 'Pop latino',
    year: '2018',
    mood: 'Romântico sem Vergonha',
    vibeTag: 'Mais ouvidas do ano · #14',
    note: 'Reik no modo mais romântico possível. Brega na medida certa e eu adoro.',
    story: 'Reik no modo mais romântico possível. Brega na medida certa e eu adoro.',
    artwork: '/imagens/alem-do-codigo/posters/album-raptame.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a8/88/fe/a888fe3f-2053-6256-9c68-0c649b5b81b3/mzaf_11175972752233979104.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/r%C3%A1ptame/1464573897?i=1464573902&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/r%C3%A1ptame/1464573897?i=1464573902&uo=4',
    accent: '#F2E188',
    bgFrom: '#1E1C0D',
    bgTo: '#938125',
    vinylLabel: '#938125',
    palette: {
      bg: '#1E1C0D',
      glow: 'rgba(242, 225, 136, 0.32)',
      accent: '#F2E188',
      vinylLabel: '#938125',
    },
  },
  {
    id: 'orion',
    artistName: 'Boza & ELENA ROSE',
    artist: 'Boza & ELENA ROSE',
    collectionName: 'SAN BLAS',
    displayTitle: 'orióN',
    album: 'SAN BLAS',
    trackName: 'orióN',
    genre: 'Latino urbano',
    year: '2024',
    mood: 'Noite Estrelada',
    vibeTag: 'Mais ouvidas do ano · #15',
    note: 'Batida leve, duas vozes que se encaixam e clima de noite estrelada na praia.',
    story: 'Batida leve, duas vozes que se encaixam e clima de noite estrelada na praia.',
    artwork: '/imagens/alem-do-codigo/posters/album-orion.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/41/2c/b3/412cb3e9-52b4-f943-4f1c-06d8b96db645/mzaf_16322046059044072987.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/ori%C3%B3n/1808065924?i=1808065928&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/ori%C3%B3n/1808065924?i=1808065928&uo=4',
    accent: '#F2BD88',
    bgFrom: '#1E160D',
    bgTo: '#935C25',
    vinylLabel: '#935C25',
    palette: {
      bg: '#1E160D',
      glow: 'rgba(242, 189, 136, 0.32)',
      accent: '#F2BD88',
      vinylLabel: '#935C25',
    },
  },
  {
    id: 'love-me-not',
    artistName: 'Ravyn Lenae',
    artist: 'Ravyn Lenae',
    collectionName: 'Bird\'s Eye',
    displayTitle: 'Love Me Not',
    album: 'Bird\'s Eye',
    trackName: 'Love Me Not',
    genre: 'R&B / Indie',
    year: '2024',
    mood: 'Bem-me-quer',
    vibeTag: 'Mais ouvidas do ano · #16',
    note: 'R&B com cara de indie, daquelas que grudam logo no primeiro refrão.',
    story: 'R&B com cara de indie, daquelas que grudam logo no primeiro refrão.',
    artwork: '/imagens/alem-do-codigo/posters/album-love-me-not.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/56/cd/e456cd7c-d289-553a-9c39-98ca08ca0b4b/mzaf_14810478461288819548.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/love-me-not/1743852410?i=1743852427&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/love-me-not/1743852410?i=1743852427&uo=4',
    accent: '#F2B288',
    bgFrom: '#1E140D',
    bgTo: '#935025',
    vinylLabel: '#935025',
    palette: {
      bg: '#1E140D',
      glow: 'rgba(242, 178, 136, 0.32)',
      accent: '#F2B288',
      vinylLabel: '#935025',
    },
  },
  {
    id: 'un-x100to',
    artistName: 'Grupo Frontera & Bad Bunny',
    artist: 'Grupo Frontera & Bad Bunny',
    collectionName: 'un x100to - Single',
    displayTitle: 'un x100to',
    album: 'un x100to',
    trackName: 'un x100to',
    genre: 'Regional mexicano',
    year: '2023',
    mood: '1% de Bateria',
    vibeTag: 'Mais ouvidas do ano · #17',
    note: 'Cumbia norteña com Bad Bunny. Um por cento de bateria e cem por cento de saudade.',
    story: 'Cumbia norteña com Bad Bunny. Um por cento de bateria e cem por cento de saudade.',
    artwork: '/imagens/alem-do-codigo/posters/album-un-x100to.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/44/ac/af44ac2f-9dbe-a956-f529-8311b618074e/mzaf_892284930014907127.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/un-x100to/1682499518?i=1682500319&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/un-x100to/1682499518?i=1682500319&uo=4',
    accent: '#F2AB88',
    bgFrom: '#1E130D',
    bgTo: '#934925',
    vinylLabel: '#934925',
    palette: {
      bg: '#1E130D',
      glow: 'rgba(242, 171, 136, 0.32)',
      accent: '#F2AB88',
      vinylLabel: '#934925',
    },
  },
  {
    id: 'self-aware',
    artistName: 'Temper City',
    artist: 'Temper City',
    collectionName: 'Self Aware - Single',
    displayTitle: 'Self Aware',
    album: 'Self Aware',
    trackName: 'Self Aware',
    genre: 'Alternativo',
    year: '2026',
    mood: 'Descoberta do Ano',
    vibeTag: 'Mais ouvidas do ano · #18',
    note: 'Uma das descobertas do ano. Alternativo com refrão para ouvir no volume máximo.',
    story: 'Uma das descobertas do ano. Alternativo com refrão para ouvir no volume máximo.',
    artwork: '/imagens/alem-do-codigo/posters/album-self-aware.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/48/89/4d/48894def-36b6-0085-9184-b28a200cf47a/mzaf_6109765307626823795.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/self-aware/1877803357?i=1877803360&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/self-aware/1877803357?i=1877803360&uo=4',
    accent: '#F2888B',
    bgFrom: '#1E0D0E',
    bgTo: '#932528',
    vinylLabel: '#932528',
    palette: {
      bg: '#1E0D0E',
      glow: 'rgba(242, 136, 139, 0.32)',
      accent: '#F2888B',
      vinylLabel: '#932528',
    },
  },
  {
    id: 'i-think-im-addicted',
    artistName: 'oskar med k & Haley Joelle',
    artist: 'oskar med k & Haley Joelle',
    collectionName: 'i think i\'m addicted - Single',
    displayTitle: 'i think i\'m addicted',
    album: 'i think i\'m addicted',
    trackName: 'i think i\'m addicted',
    genre: 'House',
    year: '2025',
    mood: 'House Leve',
    vibeTag: 'Mais ouvidas do ano · #19',
    note: 'House leve para trabalhar, correr ou só deixar o dia mais rápido.',
    story: 'House leve para trabalhar, correr ou só deixar o dia mais rápido.',
    artwork: '/imagens/alem-do-codigo/posters/album-i-think-im-addicted.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/96/37/f6/9637f674-1b69-7922-c5f7-1ae737ad58cf/mzaf_11537300934161413187.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/i-think-im-addicted/6781394834?i=6781394835&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/i-think-im-addicted/6781394834?i=6781394835&uo=4',
    accent: '#88DAF2',
    bgFrom: '#0D1A1E',
    bgTo: '#257A93',
    vinylLabel: '#257A93',
    palette: {
      bg: '#0D1A1E',
      glow: 'rgba(136, 218, 242, 0.32)',
      accent: '#88DAF2',
      vinylLabel: '#257A93',
    },
  },
  {
    id: 'se-saudade-sentir',
    artistName: 'MC Livinho, Mc Pedrinho & Perera DJ',
    artist: 'MC Livinho, Mc Pedrinho & Perera DJ',
    collectionName: 'Se Saudade Sentir (Se Prepara 3) - Single',
    displayTitle: 'Se Saudade Sentir (Se Prepara 3)',
    album: 'Se Saudade Sentir (Se Prepara 3)',
    trackName: 'Se Saudade Sentir (Se Prepara 3)',
    genre: 'Funk',
    year: '2026',
    mood: 'Funk Romântico',
    vibeTag: 'Mais ouvidas do ano · #20',
    note: 'Livinho e Pedrinho juntos de novo. Funk romântico com gosto de 2016 e som de agora.',
    story: 'Livinho e Pedrinho juntos de novo. Funk romântico com gosto de 2016 e som de agora.',
    artwork: '/imagens/alem-do-codigo/posters/album-se-saudade-sentir.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/28/8c/4d/288c4d98-06f5-d9ce-3a47-766614807058/mzaf_11962344405533982876.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/se-saudade-sentir-se-prepara-3/1891173680?i=1891173683&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/se-saudade-sentir-se-prepara-3/1891173680?i=1891173683&uo=4',
    accent: '#F2A188',
    bgFrom: '#1E110D',
    bgTo: '#933F25',
    vinylLabel: '#933F25',
    palette: {
      bg: '#1E110D',
      glow: 'rgba(242, 161, 136, 0.32)',
      accent: '#F2A188',
      vinylLabel: '#933F25',
    },
  },
  {
    id: 'yonaguni',
    artistName: 'Bad Bunny',
    artist: 'Bad Bunny',
    collectionName: 'Yonaguni - Single',
    displayTitle: 'Yonaguni',
    album: 'Yonaguni',
    trackName: 'Yonaguni',
    genre: 'Reggaeton',
    year: '2021',
    mood: 'Até o Japão',
    vibeTag: 'Mais ouvidas do ano · #21',
    note: 'Bad Bunny melancólico, com direito a verso em japonês no final. Clássico recente.',
    story: 'Bad Bunny melancólico, com direito a verso em japonês no final. Clássico recente.',
    artwork: '/imagens/alem-do-codigo/posters/album-yonaguni.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/49/b9/6b/49b96b1c-aeee-7e22-ce0a-be17bab4a864/mzaf_5470366028981689473.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/yonaguni/1570323047?i=1570323056&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/yonaguni/1570323047?i=1570323056&uo=4',
    accent: '#F2CD88',
    bgFrom: '#1E180D',
    bgTo: '#936D25',
    vinylLabel: '#936D25',
    palette: {
      bg: '#1E180D',
      glow: 'rgba(242, 205, 136, 0.32)',
      accent: '#F2CD88',
      vinylLabel: '#936D25',
    },
  },
  {
    id: 'si-estuviesemos-juntos',
    artistName: 'Bad Bunny',
    artist: 'Bad Bunny',
    collectionName: 'X 100PRE',
    displayTitle: 'Si Estuviésemos Juntos',
    album: 'X 100PRE',
    trackName: 'Si Estuviésemos Juntos',
    genre: 'Latino',
    year: '2018',
    mood: 'Bad Bunny Raiz',
    vibeTag: 'Mais ouvidas do ano · #23',
    note: 'Do primeiro álbum, quando o Bad Bunny já sabia transformar dor de cotovelo em hino.',
    story: 'Do primeiro álbum, quando o Bad Bunny já sabia transformar dor de cotovelo em hino.',
    artwork: '/imagens/alem-do-codigo/posters/album-si-estuviesemos-juntos.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/79/54/b9/7954b9c3-9015-47b4-4921-edf5b5da9871/mzaf_1677484927020451272.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/si-estuvi%C3%A9semos-juntos/1447554595?i=1447554981&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/si-estuvi%C3%A9semos-juntos/1447554595?i=1447554981&uo=4',
    accent: '#E2E8F0',
    bgFrom: '#111316',
    bgTo: '#475569',
    vinylLabel: '#475569',
    palette: {
      bg: '#111316',
      glow: 'rgba(226, 232, 240, 0.32)',
      accent: '#E2E8F0',
      vinylLabel: '#475569',
    },
  },
  {
    id: 'lo-siento-bb',
    artistName: 'Tainy, Bad Bunny & Julieta Venegas',
    artist: 'Tainy, Bad Bunny & Julieta Venegas',
    collectionName: 'Lo Siento BB:/ - Single',
    displayTitle: 'Lo Siento BB:/',
    album: 'Lo Siento BB:/',
    trackName: 'Lo Siento BB:/',
    genre: 'Latino urbano',
    year: '2021',
    mood: 'Piano & Desculpa',
    vibeTag: 'Mais ouvidas do ano · #24',
    note: 'A Julieta Venegas abre no piano e o Bad Bunny chega depois. Combinação improvável que funciona demais.',
    story: 'A Julieta Venegas abre no piano e o Bad Bunny chega depois. Combinação improvável que funciona demais.',
    artwork: '/imagens/alem-do-codigo/posters/album-lo-siento-bb.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8b/d8/6f/8bd86fba-a872-6f5b-0580-6ab8a2fcdab3/mzaf_17568360462674085748.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/lo-siento-bb/1586673102?i=1586673104&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/lo-siento-bb/1586673102?i=1586673104&uo=4',
    accent: '#F28889',
    bgFrom: '#1E0D0D',
    bgTo: '#932526',
    vinylLabel: '#932526',
    palette: {
      bg: '#1E0D0D',
      glow: 'rgba(242, 136, 137, 0.32)',
      accent: '#F28889',
      vinylLabel: '#932526',
    },
  },
  {
    id: 'gata-only',
    artistName: 'FloyyMenor & Cris MJ',
    artist: 'FloyyMenor & Cris MJ',
    collectionName: 'Gata Only - Single',
    displayTitle: 'Gata Only',
    album: 'Gata Only',
    trackName: 'Gata Only',
    genre: 'Reggaeton chileno',
    year: '2024',
    mood: 'Viral do Chile',
    vibeTag: 'Mais ouvidas do ano · #25',
    note: 'Reggaeton chileno que tomou conta de tudo. Simples, direto e impossível de tirar da cabeça.',
    story: 'Reggaeton chileno que tomou conta de tudo. Simples, direto e impossível de tirar da cabeça.',
    artwork: '/imagens/alem-do-codigo/posters/album-gata-only.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/f5/81/b8f58194-8999-b820-7241-83c712fd809a/mzaf_4525526646274644962.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/gata-only/1727813560?i=1727813561&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/gata-only/1727813560?i=1727813561&uo=4',
    accent: '#F28888',
    bgFrom: '#1E0D0D',
    bgTo: '#932525',
    vinylLabel: '#932525',
    palette: {
      bg: '#1E0D0D',
      glow: 'rgba(242, 136, 136, 0.32)',
      accent: '#F28888',
      vinylLabel: '#932525',
    },
  },
  {
    id: 'luna',
    artistName: 'Feid & ATL Jacob',
    artist: 'Feid & ATL Jacob',
    collectionName: 'FERXXOCALIPSIS',
    displayTitle: 'LUNA',
    album: 'FERXXOCALIPSIS',
    trackName: 'LUNA',
    genre: 'Reggaeton',
    year: '2023',
    mood: 'Ferxxo Noturno',
    vibeTag: 'Mais ouvidas do ano · #26',
    note: 'Feid no modo madrugada, com batida arrastada para ouvir olhando o teto.',
    story: 'Feid no modo madrugada, com batida arrastada para ouvir olhando o teto.',
    artwork: '/imagens/alem-do-codigo/posters/album-luna.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/15/cd/72/15cd7293-b305-36de-0a92-aa1f1d6f01a7/mzaf_17344613567981298000.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/luna/1719169996?i=1719170507&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/luna/1719169996?i=1719170507&uo=4',
    accent: '#F2AE88',
    bgFrom: '#1E130D',
    bgTo: '#934C25',
    vinylLabel: '#934C25',
    palette: {
      bg: '#1E130D',
      glow: 'rgba(242, 174, 136, 0.32)',
      accent: '#F2AE88',
      vinylLabel: '#934C25',
    },
  },
  {
    id: 'bokete',
    artistName: 'Bad Bunny',
    artist: 'Bad Bunny',
    collectionName: 'DeBÍ TiRAR MáS FOToS',
    displayTitle: 'BOKeTE',
    album: 'DeBÍ TiRAR MáS FOToS',
    trackName: 'BOKeTE',
    genre: 'Latino',
    year: '2025',
    mood: 'Buraco na Estrada',
    vibeTag: 'Mais ouvidas do ano · #27',
    note: 'Mais uma do DeBÍ TiRAR MáS FOToS, o álbum que não saiu do meu fone o ano inteiro.',
    story: 'Mais uma do DeBÍ TiRAR MáS FOToS, o álbum que não saiu do meu fone o ano inteiro.',
    artwork: '/imagens/alem-do-codigo/posters/album-debi-tirar.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4f/d2/1a/4fd21ae4-6814-6ca2-ef56-4b8fc87cc319/mzaf_4710589038482095505.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/bokete/1787022393?i=1787023288&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/bokete/1787022393?i=1787023288&uo=4',
    accent: '#BEF264',
    bgFrom: '#141F0D',
    bgTo: '#4D7C0F',
    vinylLabel: '#4D7C0F',
    palette: {
      bg: '#141F0D',
      glow: 'rgba(190, 242, 100, 0.32)',
      accent: '#BEF264',
      vinylLabel: '#4D7C0F',
    },
  },
  {
    id: 'saudade',
    artistName: 'Luiz Lins, Konai & Mazili',
    artist: 'Luiz Lins, Konai & Mazili',
    collectionName: 'Saudade (feat. Konai & Mazili) - Single',
    displayTitle: 'Saudade',
    album: 'Saudade',
    trackName: 'Saudade',
    genre: 'Rap / R&B BR',
    year: '2017',
    mood: 'Saudade Brasileira',
    vibeTag: 'Mais ouvidas do ano · #28',
    note: 'R&B brasileiro de 2017 que eu nunca larguei. O nome já diz tudo.',
    story: 'R&B brasileiro de 2017 que eu nunca larguei. O nome já diz tudo.',
    artwork: '/imagens/alem-do-codigo/posters/album-saudade.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/b8/c6/3db8c67f-f927-2575-042c-eccbcbe21bd8/mzaf_12943842877690763730.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/saudade-feat-konai-mazili/1328331526?i=1328331531&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/saudade-feat-konai-mazili/1328331526?i=1328331531&uo=4',
    accent: '#B788F2',
    bgFrom: '#150D1E',
    bgTo: '#552593',
    vinylLabel: '#552593',
    palette: {
      bg: '#150D1E',
      glow: 'rgba(183, 136, 242, 0.32)',
      accent: '#B788F2',
      vinylLabel: '#552593',
    },
  },
  {
    id: 'never-be-like-you',
    artistName: 'Flume & Kai',
    artist: 'Flume & Kai',
    collectionName: 'Skin',
    displayTitle: 'Never Be Like You',
    album: 'Skin',
    trackName: 'Never Be Like You',
    genre: 'Eletrônica',
    year: '2016',
    mood: 'Synth & Arrepio',
    vibeTag: 'Mais ouvidas do ano · #30',
    note: 'Eletrônica de arrepiar, com aquele synth do Flume que parece derreter.',
    story: 'Eletrônica de arrepiar, com aquele synth do Flume que parece derreter.',
    artwork: '/imagens/alem-do-codigo/posters/album-never-be-like-you.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ca/cd/3d/cacd3dbc-708f-1ab7-5c80-40094c3ea450/mzaf_6386299403905021603.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/never-be-like-you-feat-kai/1694807143?i=1694807888&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/never-be-like-you-feat-kai/1694807143?i=1694807888&uo=4',
    accent: '#F288F0',
    bgFrom: '#1E0D1E',
    bgTo: '#932591',
    vinylLabel: '#932591',
    palette: {
      bg: '#1E0D1E',
      glow: 'rgba(242, 136, 240, 0.32)',
      accent: '#F288F0',
      vinylLabel: '#932591',
    },
  },
  {
    id: 'la-bachata',
    artistName: 'Manuel Turizo',
    artist: 'Manuel Turizo',
    collectionName: '2000',
    displayTitle: 'La Bachata',
    album: '2000',
    trackName: 'La Bachata',
    genre: 'Bachata pop',
    year: '2022',
    mood: 'Bachata de Bloqueio',
    vibeTag: 'Mais ouvidas do ano · #31',
    note: 'Bachata moderna sobre bloquear alguém e continuar pensando na pessoa. Quem nunca.',
    story: 'Bachata moderna sobre bloquear alguém e continuar pensando na pessoa. Quem nunca.',
    artwork: '/imagens/alem-do-codigo/posters/album-la-bachata.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ed/78/6c/ed786c82-66fa-c152-76da-be838570ee04/mzaf_10282706662785676936.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/la-bachata/1674688983?i=1674688995&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/la-bachata/1674688983?i=1674688995&uo=4',
    accent: '#F2A388',
    bgFrom: '#1E110D',
    bgTo: '#934125',
    vinylLabel: '#934125',
    palette: {
      bg: '#1E110D',
      glow: 'rgba(242, 163, 136, 0.32)',
      accent: '#F2A388',
      vinylLabel: '#934125',
    },
  },
  {
    id: 'hoy-aqui',
    artistName: 'Rauw Alejandro',
    artist: 'Rauw Alejandro',
    collectionName: 'PLAYA SATURNO',
    displayTitle: 'HOY AQUÍ',
    album: 'PLAYA SATURNO',
    trackName: 'HOY AQUÍ',
    genre: 'Latino / Dance',
    year: '2023',
    mood: 'Hoje & Agora',
    vibeTag: 'Mais ouvidas do ano · #32',
    note: 'Rauw Alejandro dançante, do jeito que ele faz melhor. Para viver o agora.',
    story: 'Rauw Alejandro dançante, do jeito que ele faz melhor. Para viver o agora.',
    artwork: '/imagens/alem-do-codigo/posters/album-hoy-aqui.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1b/ac/5a/1bac5a97-94e0-4709-529e-b7125a832df8/mzaf_7554717236115953440.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/hoy-aqu%C3%AD/1695650934?i=1695651420&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/hoy-aqu%C3%AD/1695650934?i=1695651420&uo=4',
    accent: '#E2E8F0',
    bgFrom: '#111316',
    bgTo: '#475569',
    vinylLabel: '#475569',
    palette: {
      bg: '#111316',
      glow: 'rgba(226, 232, 240, 0.32)',
      accent: '#E2E8F0',
      vinylLabel: '#475569',
    },
  },
  {
    id: 'cliche',
    artistName: 'FERNANDA',
    artist: 'FERNANDA',
    collectionName: 'Cliché - Single',
    displayTitle: 'Cliché',
    album: 'Cliché',
    trackName: 'Cliché',
    genre: 'Pop',
    year: '2026',
    mood: 'Pop Novo',
    vibeTag: 'Mais ouvidas do ano · #33',
    note: 'Pop novo que entrou na playlist e não saiu mais. Clichê do jeito bom.',
    story: 'Pop novo que entrou na playlist e não saiu mais. Clichê do jeito bom.',
    artwork: '/imagens/alem-do-codigo/posters/album-cliche.webp',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bd/33/47/bd33471c-994e-6bbd-eb41-ea6cf5f2907c/mzaf_5054994211425270241.plus.aac.p.m4a',
    trackViewUrl:
      'https://music.apple.com/br/album/clich%C3%A9/6767384254?i=6767384318&uo=4',
    externalUrl:
      'https://music.apple.com/br/album/clich%C3%A9/6767384254?i=6767384318&uo=4',
    accent: '#F2A088',
    bgFrom: '#1E110D',
    bgTo: '#933E25',
    vinylLabel: '#933E25',
    palette: {
      bg: '#1E110D',
      glow: 'rgba(242, 160, 136, 0.32)',
      accent: '#F2A088',
      vinylLabel: '#933E25',
    },
  },
];

export const CARNAVAL_FUNK_HIGHLIGHTS: FestivalHighlight = {
  id: 'carnaval-rj-funk',
  title: 'Carnaval & Shows de Funk no RJ',
  subtitle: 'Rio de Janeiro · 150 BPM, calor e chão tremendo',
  location: 'Rio de Janeiro · RJ',
  vibe: 'Energia no Máximo · 150 BPM',
  artists: ['Kevin o Chris', 'Ludmilla', 'Lexa', 'e vários outros shows no RJ'],
  description:
    'Do bloco na rua até os palcos lotados: já vivi shows absurdos de Kevin o Chris, Ludmilla, Lexa e vários outros artistas no Carnaval do Rio de Janeiro. Energia ao vivo que recarrega a alma.',
  story:
    'Do bloco na rua até os palcos lotados: já vivi shows absurdos de Kevin o Chris, Ludmilla, Lexa e vários outros artistas no Carnaval do Rio de Janeiro. Energia ao vivo que recarrega a alma.',
  accent: '#EC4899',
};

export const LOLLA_HIGHLIGHTS: FestivalHighlight = {
  id: 'lollapalooza-sp',
  title: 'Lollapalooza Brasil',
  subtitle: 'Autódromo de Interlagos · Indie, Rock & Multidão',
  location: 'Autódromo de Interlagos · SP',
  vibe: 'Guitarras, Luzes & Multidão',
  artists: ['Indie & Rock', 'Pop', 'Rap', 'Eletrônica'],
  description:
    'Maratona de palcos em Interlagos, quilômetros caminhados no sol e na chuva, guitarras no talo e aquela sensação única de cantar em coro com dezenas de milhares de pessoas.',
  story:
    'Maratona de palcos em Interlagos, quilômetros caminhados no sol e na chuva, guitarras no talo e aquela sensação única de cantar em coro com dezenas de milhares de pessoas.',
  accent: '#F59E0B',
};
