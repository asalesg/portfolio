export interface ExperienceItem {
  period: string;
  company: string;
  location: string;
  role: string;
  summary: string;
  highlights?: string[];
  current?: boolean;
}

export interface StackRow {
  area: string;
  tools: string;
  level: string;
  highlight?: boolean;
}

export interface CaseStudyItem {
  index: string;
  category: string;
  title: string;
  diagramNodes: { label: string; detail: string }[];
  diagramCaption: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  accentMetric?: boolean;
  featured?: boolean;
}

export interface LifeHighlightItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Endereço público do site: base das URLs canônicas, do sitemap e das prévias de compartilhamento. */
export const SITE_URL = 'https://asalesg.vercel.app';

/** Imagem que aparece na prévia quando o link do site é compartilhado (LinkedIn, WhatsApp etc.). */
export const SHARE_IMAGE = {
  url: `${BASE_PATH}/imagens/og-andre-sales.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'André Sales, Software Engineer Full Stack e Especialista em IA, com os gatos Luke e Anakin em pixel art',
};

export const PROFILE = {
  name: 'André Sales',
  role: 'Software Engineer Full Stack & Especialista em IA',
  company: 'WeVets',
  location: 'São Paulo, SP',
  locationShort: 'SP',
  email: 'asalesg@gmail.com',
  linkedin: 'https://www.linkedin.com/in/asalesg/',
  github: 'https://github.com/asalesg',
  resumePdf: `${BASE_PATH}/download/andre-sales-curriculo.pdf`,
  portrait: `${BASE_PATH}/imagens/about.webp`,
  lukeAnakinSprite: `${BASE_PATH}/imagens/pixel-cats-luke-anakin-v2.webp`,
  lukeAnakinSleeping: `${BASE_PATH}/imagens/pixel-cats-sleeping-luke-anakin.webp`,
};

export const METRICS = [
  {
    value: 'XP · WeVets',
    label: 'Arquitetura e referência em agentes de IA',
    accent: false,
  },
  {
    value: 'MCP em escala',
    label: '22+ rotas com OAuth e acesso inteligente a dados',
    accent: true,
  },
  {
    value: '-83% storage',
    label: 'Engenharia full-stack, Fabric e produtividade com IA',
    accent: false,
  },
];

export const EDUCATION = [
  {
    period: '01/2025 – 10/2025 · Pós-graduação',
    title: 'Desenvolvimento Front-End',
    institution: 'Anhanguera Educacional',
  },
  {
    period: '01/2022 – 12/2023 · Tecnólogo',
    title: 'Análise de Sistemas de Computação',
    institution: 'FIAP',
  },
  {
    period: '2015 – 2022 · Carreira anterior',
    title: 'Psicólogo Clínico (Mackenzie / USP)',
    institution: 'Interago, Psicoblue & Equipe AT',
  },
];

export const LIFE_HIGHLIGHTS: LifeHighlightItem[] = [
  {
    title: 'Luke & Anakin Skywalker 🐱',
    description:
      'Meus dois gatos e revisores oficiais de código, sempre por perto do notebook.',
    image: `${BASE_PATH}/imagens/pixel-cats-luke-anakin-v2.webp`,
    alt: 'Pixel art dos gatos Luke (laranja escuro) e Anakin (laranja claro), ambos de olhos verdes, sentados atrás de um notebook',
    width: 88,
    height: 67,
  },
  {
    title: 'Música conforme o dia 🎧',
    description:
      'Escuto de tudo. A trilha muda conforme o humor do dia, mas o fone está sempre ligado.',
    image: `${BASE_PATH}/imagens/pixel-music-headphones.webp`,
    alt: 'Pixel art de um fone de ouvido retrô com disco de vinil e notas musicais',
    width: 76,
    height: 80,
  },
  {
    title: 'Café, psicologia & bike ☕🧠',
    description:
      'Café logo cedo, boas histórias em séries e games, e trilhas de bike pra recarregar.',
    image: `${BASE_PATH}/imagens/pixel-psi-coffee.webp`,
    alt: 'Pixel art de uma xícara de café quente ao lado de um caderno aberto e uma lâmpada',
    width: 76,
    height: 74,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '06/2026 – Atual',
    company: 'WeVets',
    location: 'São Paulo, Brasil',
    role: 'Software Engineer Full Stack',
    current: true,
    summary:
      'Especialista e referência em IA na empresa, atuando na plataforma interna de dados e analytics (ingestão, lakehouse Microsoft Fabric, FastAPI, React) e levando agentes + MCP aos projetos.',
    highlights: [
      'Implementação de agentes em paralelo e servidores MCP em projetos (22 rotas em produção, OAuth, SQL menor privilégio e cache Redis versionado por ETL), facilitando o acesso a informações para toda a empresa.',
      'Dashboards ponta a ponta (PySpark Gold, FastAPI, React/TS), regras configuráveis sem deploy, ingestão Zendesk (~20M eventos) e redução de 83% em tabelas de histórico (27,6 → 4,8 GiB).',
      'Fluxo de engenharia assistida por IA no Claude Code integrado ao Azure Boards, cobertura front-end de 64% → 80,8% (CI gate 80%) e automações n8n no Teams com Cosmos DB.',
    ],
  },
  {
    period: '11/2025 – 06/2026',
    company: 'XP Inc.',
    location: 'São Paulo, Brasil',
    role: 'Tech Architecture',
    summary:
      'Atuação em um time de especialistas em arquitetura focado em Inteligência Artificial e Engenharia de Plataforma, consolidando visão arquitetural em escala corporativa.',
    highlights: [
      'Responsável pela criação e governança do catálogo corporativo de agentes de IA e pela evolução do Developer Portal (xp.dev).',
      'Padronização arquitetural entre múltiplas squads, desenvolvimento back-end C# (.NET) e front-end React, e análise de dados com Azure Data Explorer (KQL).',
    ],
  },
  {
    period: '05/2025 – 11/2025',
    company: 'idwall',
    location: 'São Paulo, Brasil',
    role: 'Xpert - Technical Support Analyst PL',
    summary:
      'Aplicações internas em TypeScript, Node.js, Express, Prisma (PostgreSQL/MongoDB), React + Tailwind; integrações mobile (Android/iOS, React Native, Flutter), Datadog e GCP.',
  },
  {
    period: '06/2023 – 05/2025',
    company: 'Softtek',
    location: 'São Paulo · Projeto Hypera',
    role: 'Software Engineer',
    summary:
      'Desenvolvimento em C#, .NET, React, TypeScript e SQL Server (T-SQL); automações Power Automate (Teams, Outlook, ServiceNow) reduzindo ~120 chamados/mês, Power Apps, Dynamics 365 e SharePoint.',
  },
  {
    period: '02/2020 – 06/2023',
    company: 'Traive & Freelance',
    location: 'São Paulo, Brasil',
    role: 'Estagiário de TI, Tech People & Culture e Front-End',
    summary:
      'Integrações JS/TS/Node/Go, automações n8n, chatbot Botpress, pipelines ETL em Python (Pandas, Plotly) e sites responsivos para negócios locais.',
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    area: 'Full-Stack & APIs',
    tools: 'Python, FastAPI, React, TypeScript, Next.js, Node.js, C# .NET & Express',
    level: 'Avançado',
    highlight: true,
  },
  {
    area: 'Dados & Cloud',
    tools: 'Microsoft Fabric (PySpark, Delta Lake), SQL Server, Redis, PostgreSQL, Azure & Docker',
    level: 'Avançado',
    highlight: true,
  },
  {
    area: 'GenAI, MCP & Automação',
    tools: 'MCP Servers (OAuth), AI Agents, Claude Code, n8n, Power Automate & CI/CD',
    level: 'Avançado',
    highlight: true,
  },
  {
    area: 'Observabilidade & Fluxo',
    tools: 'Datadog, Azure Data Explorer (KQL), GCP, Azure Boards, Jira & Scrum',
    level: 'Sólido',
    highlight: false,
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    index: 'WeVets · Atual',
    category: 'MCP & Dados',
    title: 'Servidores MCP & Acesso Inteligente a Dados',
    diagramNodes: [
      {
        label: 'Usuário / IA',
        detail:
          'Equipes de Operações, Comercial e Financeiro consultam métricas e forecasts diretamente via assistentes de IA ou interface React.',
      },
      {
        label: 'MCP OAuth',
        detail:
          '22 rotas em produção com autenticação OAuth e login SQL de menor privilégio, garantindo governança sem abrir acesso direto ao banco.',
      },
      {
        label: 'FastAPI + Redis',
        detail:
          'API assíncrona em FastAPI com cache Redis versionado por execução de ETL, entregando respostas rápidas e sempre consistentes.',
      },
      {
        label: 'Fabric Gold',
        detail:
          'Notebooks PySpark e tabelas Delta Lake na camada Gold, com redução de 83% no espaço de histórico (27,6 para 4,8 GiB).',
      },
    ],
    diagramCaption: 'Clique em uma etapa para inspecionar a camada',
    description:
      'Implementação de servidores MCP nos projetos para que usuários de negócio e assistentes de IA consultem dashboards e informações da empresa com segurança e autonomia, reduzindo fricção operacional e evitando gargalos no banco.',
    metricValue: '22 rotas',
    metricLabel: 'Em produção · -83% storage',
    accentMetric: true,
    featured: true,
  },
  {
    index: 'WeVets · Atual',
    category: 'GenAI & DevEx',
    title: 'Agentes em Paralelo & Produtividade em Escala',
    diagramNodes: [
      {
        label: 'Boards',
        detail:
          'Demandas no Azure Boards conectadas diretamente ao fluxo de planejamento, revisão técnica e entrega assistida.',
      },
      {
        label: 'Agentes IA',
        detail:
          'Agentes especializados e skills customizadas rodando em paralelo no Claude Code, multiplicando a vazão nos projetos.',
      },
      {
        label: 'CI 80%',
        detail:
          'Cobertura de testes front-end elevada de 64% para 80,8% com gate automático de 80% nos serviços de CI/CD.',
      },
    ],
    diagramCaption: 'Claude Code · Agentes paralelos · n8n + Teams + Cosmos DB',
    description:
      'Referência em IA na empresa: estruturo agentes especializados trabalhando em paralelo em todos os projetos, elevando velocidade de entrega e qualidade técnica do time.',
    metricValue: '64% → 80,8%',
    metricLabel: 'Cobertura e gate de CI',
    accentMetric: true,
  },
  {
    index: 'XP Inc. · 2025–2026',
    category: 'Arquitetura',
    title: 'Catálogo Corporativo de Agentes & Governança',
    diagramNodes: [
      {
        label: 'Squads XP',
        detail:
          'Padronização arquitetural entre múltiplas squads de engenharia em um time de especialistas de plataforma.',
      },
      {
        label: 'xp.dev IA',
        detail:
          'Criação e governança do catálogo corporativo de agentes de IA integrado ao Developer Portal interno (xp.dev).',
      },
      {
        label: 'ADX / KQL',
        detail:
          'Análise de dados operacionais e telemetria com Azure Data Explorer (KQL), back-end C# .NET e front-end React.',
      },
    ],
    diagramCaption: 'C# .NET · React · Developer Portal · Governança de IA',
    description:
      'Em um time de especialistas em arquitetura, liderei a criação e governança do catálogo corporativo de agentes de IA e a evolução do Developer Portal (xp.dev).',
    metricValue: 'Governança',
    metricLabel: 'Escala entre squads',
    accentMetric: false,
  },
];
