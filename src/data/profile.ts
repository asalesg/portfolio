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
  diagramNodes: [string, string, string];
  diagramCaption: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  accentMetric?: boolean;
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

export const PROFILE = {
  name: 'André Sales',
  role: 'Software Engineer Full Stack & Especialista em IA',
  company: 'WeVets',
  location: 'São Paulo, SP',
  email: 'asalesg@gmail.com',
  linkedin: 'https://www.linkedin.com/in/asalesg/',
  github: 'https://github.com/asalesg',
  instagram: 'https://www.instagram.com/asalesg/',
  resumePdf: `${BASE_PATH}/download/andre-sales-curriculo.pdf`,
  portrait: `${BASE_PATH}/imagens/about.png`,
  lukeAnakinSprite: `${BASE_PATH}/imagens/pixel-cats-luke-anakin-v2.png`,
  lukeAnakinSleeping: `${BASE_PATH}/imagens/pixel-cats-sleeping-luke-anakin.png`,
};

export const METRICS = [
  {
    value: 'XP · WeVets',
    label: 'ARQUITETURA & REFERÊNCIA EM AGENTES DE IA',
    accent: false,
  },
  {
    value: 'MCP em escala',
    label: '22+ ROTAS COM OAUTH & ACESSO INTELIGENTE A DADOS',
    accent: true,
  },
  {
    value: '-83% storage',
    label: 'ENGENHARIA FULL-STACK, FABRIC & PRODUTIVIDADE COM IA',
    accent: false,
  },
];

export const EDUCATION = [
  {
    period: '01/2025 – 10/2025 · PÓS-GRADUAÇÃO',
    title: 'Desenvolvimento Front-End',
    institution: 'Anhanguera Educacional',
  },
  {
    period: '01/2022 – 12/2023 · TECNÓLOGO',
    title: 'Análise de Sistemas de Computação',
    institution: 'FIAP',
  },
  {
    period: '2015 – 2022 · CARREIRA ANTERIOR',
    title: 'Psicólogo Clínico (Mackenzie / USP)',
    institution: 'Interago, Psicoblue & Equipe AT',
  },
];

export const LIFE_HIGHLIGHTS: LifeHighlightItem[] = [
  {
    title: 'Luke & Anakin Skywalker 🐱',
    description:
      'Meus dois gatos e revisores oficiais de código, sempre por perto do notebook.',
    image: `${BASE_PATH}/imagens/pixel-cats-luke-anakin-v2.png`,
    alt: 'Pixel art dos gatos Luke (laranja escuro) e Anakin (laranja claro), ambos de olhos verdes, sentados atrás de um notebook',
    width: 88,
    height: 67,
  },
  {
    title: 'Música conforme o dia 🎧',
    description:
      'Escuto de tudo. A trilha muda conforme o humor do dia, mas o fone está sempre ligado.',
    image: `${BASE_PATH}/imagens/pixel-music-headphones.png`,
    alt: 'Pixel art de um fone de ouvido retrô com disco de vinil e notas musicais',
    width: 76,
    height: 80,
  },
  {
    title: 'Café, psicologia & bike ☕🧠',
    description:
      'Café logo cedo, boas histórias em séries e games, e trilhas de bike pra recarregar.',
    image: `${BASE_PATH}/imagens/pixel-psi-coffee.png`,
    alt: 'Pixel art de uma xícara de café quente ao lado de um caderno aberto e uma lâmpada',
    width: 76,
    height: 74,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '06/2026 – ATUAL',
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
    level: 'AVANÇADO',
    highlight: true,
  },
  {
    area: 'Dados & Cloud',
    tools: 'Microsoft Fabric (PySpark, Delta Lake), SQL Server, Redis, PostgreSQL, Azure & Docker',
    level: 'AVANÇADO',
    highlight: true,
  },
  {
    area: 'GenAI, MCP & Automação',
    tools: 'MCP Servers (OAuth), AI Agents, Claude Code, n8n, Power Automate & CI/CD',
    level: 'AVANÇADO',
    highlight: true,
  },
  {
    area: 'Observabilidade & Fluxo',
    tools: 'Datadog, Azure Data Explorer (KQL), GCP, Azure Boards, Jira & Scrum',
    level: 'SÓLIDO',
    highlight: false,
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    index: '01 · WEVETS · ATUAL',
    category: 'MCP & DADOS',
    title: 'Servidores MCP & Acesso Inteligente a Dados',
    diagramNodes: ['Usuário / IA', 'MCP OAuth', 'Fabric Gold'],
    diagramCaption: 'FastAPI · Redis versionado por ETL · SQL menor privilégio',
    description:
      'Implementação de servidores MCP nos projetos para que usuários de negócio e assistentes de IA consultem dashboards e informações da empresa com facilidade e segurança.',
    metricValue: '22 rotas',
    metricLabel: 'EM PRODUÇÃO · -83% STORAGE',
    accentMetric: true,
  },
  {
    index: '02 · WEVETS · ATUAL',
    category: 'GENAI & DEVEX',
    title: 'Agentes em Paralelo & Produtividade em Escala',
    diagramNodes: ['Boards', 'Agentes IA', 'CI 80%'],
    diagramCaption: 'Claude Code · Agentes paralelos · n8n + Teams + Cosmos DB',
    description:
      'Referência em IA na empresa: estruturo agentes especializados trabalhando em paralelo em todos os projetos, elevando velocidade de entrega e qualidade técnica do time.',
    metricValue: '64% → 80,8%',
    metricLabel: 'COBERTURA & GATE DE CI',
    accentMetric: true,
  },
  {
    index: '03 · XP INC. · 2025–2026',
    category: 'ARQUITETURA',
    title: 'Catálogo Corporativo de Agentes & Governança',
    diagramNodes: ['Squads XP', 'xp.dev IA', 'ADX / KQL'],
    diagramCaption: 'C# .NET · React · Developer Portal · Governança de IA',
    description:
      'Em um time de especialistas em arquitetura, liderei a criação e governança do catálogo corporativo de agentes de IA e a evolução do Developer Portal (xp.dev).',
    metricValue: 'Governança',
    metricLabel: 'ESCALA ENTRE SQUADS',
    accentMetric: false,
  },
];
