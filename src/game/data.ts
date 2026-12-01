import type {
  AchievementDef,
  AllChaptersSave,
  ChapterConfig,
  ChapterId,
  GameSaveState,
  HistoricalMission,
  MissionId,
  ObstacleRect,
} from './types';

export const WORLD_W = 1280;
export const WORLD_H = 880;

export const PIX_CONFIG = {
  chave: 'a8321436-8ed9-4617-a399-c7897455a260',
  recebedor: 'Prof. Danny Bustamante — Missão História',
  mensagemApoio:
    'Contribuição voluntária para apoiar a criação de novos capítulos gratuitos de História do Brasil.',
} as const;

// ============================================================================
// CAPÍTULO 1 — VILA COLONIAL AÇUCAREIRA (SÉCULOS XVI–XVII) [100% PRESERVADO]
// ============================================================================
export function getPointsForErrors(errorCount: number): number {
  if (errorCount <= 0) return 100;
  if (errorCount === 1) return 70;
  return 50;
}

export const DEFAULT_SAVE_STATE: GameSaveState = {
  score: 0,
  completedMissions: [],
  collectedDocs: [],
  firstTryWins: [],
  missionScores: {},
  achievements: [],
  playerX: 640,
  playerY: 468,
};

export const FOUNTAIN = {
  x: 640,
  y: 416,
  radius: 22,
};

export const MISSIONS: HistoricalMission[] = [
  {
    id: 'mercado',
    chapter: 'cap1',
    siteName: 'Mercado da Vila',
    shortLabel: 'Mercado',
    x: 205,
    y: 170,
    w: 175,
    h: 124,
    doorX: 292,
    doorY: 294,
    npc: {
      name: 'Bento',
      role: 'Mercador da Vila',
      x: 344,
      y: 326,
      coatColor: '#8d5324',
      accentColor: '#e6c280',
      hatColor: '#4c2c14',
      skinTone: '#e6bb8f',
      speech:
        'Saudações, viajante! Sou Bento, mercador desta praça no século XVII. Os navios vindos de Lisboa acabaram de descarregar tecidos e ferramentas caríssimas — e, pelas ordens régias, não podemos fabricá-los aqui. Observe este registro comercial antes de enfrentar o desafio!',
    },
    context:
      'Nos séculos XVI e XVII, o comércio das vilas da América Portuguesa era regulado pelo Pacto Colonial (exclusivo comercial metropolitano), pilar do mercantilismo europeu. A colônia fornecia gêneros tropicais à Metrópole e ficava obrigada a comprar manufaturados exclusivamente por intermédio de Portugal.',
    sourceTitle: 'Carta Régia e Regimento de Comércio (adaptado de ordenações do século XVII)',
    sourceQuote:
      '“Proíbe-se que nestas terras do Brasil se levantem manufaturas de panos finos ou oficinas que concorram com as do Reino; e manda Sua Majestade que toda mercadoria venha somente em navios portugueses e pague os direitos da Alfândega, para que o proveito da conquista se conserve na Coroa.”',
    historicalHint:
      'Observe como a produção local de alimentos sustentava o cotidiano da vila sem substituir o foco exportador da colônia — e note na fonte por que a Coroa proibia oficinas concorrentes e restringia o transporte a navios portugueses.',
    question:
      'Com base na fonte histórica e na lógica mercantilista do século XVII, por que a Coroa Portuguesa restringia manufaturas na colônia e centralizava o comércio em navios do Reino?',
    options: [
      'Para assegurar o exclusivo comercial metropolitano, mantendo a colônia como fornecedora de matérias-primas e mercado consumidor dependente de Portugal.',
      'Para incentivar a industrialização autônoma das vilas coloniais e permitir o livre-comércio direto com qualquer reino europeu.',
      'Para eliminar os impostos alfandegários e substituir todo o trabalho escravizado por trabalho assalariado urbano.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'Atenção ao texto da fonte: a ordem régia proíbe expressamente manufaturas locais concorrentes e restringe o transporte a navios portugueses — o oposto de autonomia industrial ou livre-comércio. Releia a fonte e tente novamente!',
      'A fonte reforça a cobrança de direitos alfandegários e não trata da abolição da escravidão. No mercantilismo colonial, a Metrópole buscava maximizar tributos e lucros comerciais. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente interpretação! O Pacto Colonial garantia à Metrópole o monopólio sobre o comércio da colônia, assegurando balança comercial favorável e acúmulo de riquezas em Portugal por meio de tributos e da venda exclusiva de manufaturados.',
    conceptTitle: 'Pacto Colonial e Mercantilismo',
    conceptSummary:
      'No Brasil Colonial, o Pacto Colonial submetia o comércio ao exclusivo metropolitano: a colônia exportava produtos primários (sobretudo açúcar) e importava manufaturados via Portugal, com restrições a indústrias locais para proteger os interesses econômicos e fiscais da Coroa.',
  },
  {
    id: 'engenho',
    chapter: 'cap1',
    siteName: 'Engenho de Açúcar',
    shortLabel: 'Engenho',
    x: 845,
    y: 165,
    w: 192,
    h: 128,
    doorX: 941,
    doorY: 293,
    npc: {
      name: 'Mestre João',
      role: 'Mestre de Açúcar',
      x: 896,
      y: 326,
      coatColor: '#c9a66b',
      accentColor: '#6b4520',
      hatColor: '#694423',
      skinTone: '#deb082',
      speech:
        'Sou Mestre João, encarregado do ponto do mel nas caldeiras deste engenho no século XVII. A moenda trabalha dia e noite sobre a força de dezenas de africanos escravizados, submetidos a violência extrema e jornadas exaustivas. Analise este inventário colonial.',
    },
    context:
      'O engenho açucareiro foi o centro da economia colonial nos séculos XVI e XVII, organizado no modelo de plantation: grandes latifúndios monocultores voltados à exportação para a Europa e sustentados pelo trabalho compulsório de pessoas africanas traficadas e escravizadas, tratadas juridicamente como bens de propriedade.',
    sourceTitle: 'Inventário de Engenho da Bahia (adaptado de registro notarial do século XVII)',
    sourceQuote:
      '“Bens do Engenho Real: duas léguas de terras de massapê plantadas de cana; casa de moenda com cobres e fornalhas; sessenta e oito escravos africanos vindos de Angola e da Costa da Mina, avaliados entre as posses da fazenda, além de bois de carro e caixas de açúcar branco para embarque.”',
    historicalHint:
      'Relacione os três elementos centrais descritos no inventário: as grandes extensões de terra (léguas de massapê), o cultivo único voltado para o embarque externo e o uso intensivo e violento da mão de obra escravizada.',
    question:
      'A partir da análise do inventário colonial, quais elementos definem a estrutura produtiva da plantation açucareira no Brasil Colonial?',
    options: [
      'Pequenas propriedades familiares policultoras voltadas apenas ao consumo interno com mão de obra assalariada.',
      'Latifúndio monocultor de cana-de-açúcar voltado à exportação, estruturado sobre a exploração violenta do trabalho de africanos escravizados.',
      'Associação igualitária entre senhores de engenho e trabalhadores escravizados, com divisão proporcional dos lucros do açúcar.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O inventário descreve "duas léguas de terras" plantadas de cana para "embarque" e dezenas de africanos escravizados — características opostas às de pequenas propriedades assalariadas. Releia e tente novamente!',
      '',
      'Na sociedade escravista colonial, não havia igualdade nem divisão de lucros: o próprio documento registra seres humanos escravizados como "posses da fazenda", evidenciando a violência e a desumanização do sistema. Tente novamente!',
    ],
    successFeedback:
      'Muito bem! O inventário sintetiza o tripé da plantation açucareira: latifúndio (extensas terras de massapê), monocultura exportadora (cana-de-açúcar) e trabalho escravizado de africanos — pilar econômico e humano sobre o qual a violência colonial se sustentou.',
    conceptTitle: 'Economia Açucareira, Plantation e Escravidão',
    conceptSummary:
      'Nos séculos XVI e XVII, a produção de açúcar baseou-se no latifúndio monocultor exportador e no trabalho forçado de milhões de africanos escravizados. A escravidão implicava violência física, jurídica e cultural contínua, convertendo seres humanos em propriedade nos inventários coloniais.',
  },
  {
    id: 'porto',
    chapter: 'cap1',
    siteName: 'Porto Colonial',
    shortLabel: 'Porto',
    x: 875,
    y: 492,
    w: 168,
    h: 114,
    doorX: 959,
    doorY: 606,
    npc: {
      name: 'Capitão Afonso',
      role: 'Fiscal do Porto',
      x: 902,
      y: 642,
      coatColor: '#213d5e',
      accentColor: '#eab338',
      hatColor: '#142438',
      skinTone: '#e2b68a',
      speech:
        'Alto lá! Sou o Capitão Afonso, fiscal dos trapiches deste porto no século XVII. Por estes cais passam as caixas de açúcar rumo a Lisboa e aportam os navios negreiros vindos da África. Examine o livro de registros portuários!',
    },
    context:
      'Os portos da América Portuguesa articulavam o comércio transatlântico do Império Português. Enquanto frotas embarcavam toneladas de açúcar para os mercados europeus, navios tumbeiros desembarcavam africanos sequestrados na África Central e Ocidental para repor violentamente a força de trabalho dos engenhos.',
    sourceTitle: 'Livro de Entradas e Saídas do Porto (adaptado de registro fiscal do século XVII)',
    sourceQuote:
      '“Embarcaram na frota do Reino 420 caixas de açúcar branco e mascavo, taxadas pelo dízimo real. Na mesma lua, deu entrada o patacho vindo de Luanda com 190 cativos sobreviventes à travessia atlântica, remetidos aos engenhos do termo desta vila.”',
    historicalHint:
      'Verifique no registro quem tinha o direito exclusivo de comprar e vender mercadorias com a colônia segundo as regras mercantilistas — e como o embarque do açúcar para o Reino se conectava diretamente à chegada de africanos vindos de Luanda.',
    question:
      'Que relação histórica estrutural do século XVII o registro portuário evidencia?',
    options: [
      'A interdependência entre a agroexportação açucareira para a Europa e o tráfico transatlântico de africanos escravizados.',
      'A completa autossuficiência das vilas brasileiras, que realizavam apenas trocas locais sem contato com a África ou a Europa.',
      'A substituição imediata do açúcar pelo ouro como único item de exportação dos portos nordestinos no início do século XVII.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'O documento cita expressamente a "frota do Reino" (Europa) e um patacho vindo de "Luanda" (África), mostrando uma rede comercial atlântica intensa. Releia o trecho e tente outra vez!',
      'Cuidado com o recorte temporal e temático: o documento trata exclusivamente de caixas de açúcar e do tráfico atlântico no século XVII, antes do ciclo minerador. Tente novamente!',
    ],
    successFeedback:
      'Análise precisa! O porto colonial demonstra que o açúcar brasileiro e o tráfico transatlântico de africanos escravizados formavam engrenagens inseparáveis do capitalismo comercial europeu e do Império Atlântico Português.',
    conceptTitle: 'Portos Coloniais e Tráfico Transatlântico',
    conceptSummary:
      'Os portos conectavam o Brasil Colonial às rotas atlânticas: exportavam o açúcar tributado pela Coroa e recebiam navios negreiros vindos da África. O tráfico de africanos escravizados era parte estrutural da economia açucareira e gerava altos lucros para mercadores e para o fisco régio.',
  },
  {
    id: 'camara',
    chapter: 'cap1',
    siteName: 'Câmara Municipal',
    shortLabel: 'Câmara',
    x: 545,
    y: 552,
    w: 190,
    h: 124,
    doorX: 640,
    doorY: 676,
    npc: {
      name: 'Escrivão Mateus',
      role: 'Escrivão da Câmara',
      x: 684,
      y: 706,
      coatColor: '#3a2d3b',
      accentColor: '#f2dfb8',
      hatColor: '#1f1720',
      skinTone: '#e8c199',
      speech:
        'Bom dia! Sou Mateus, escrivão da Câmara Municipal no século XVII. Aqui registro as leis locais decididas pelos "homens bons" — os senhores de terras e escravos — que administram a vila em diálogo e tensão com a Coroa Portuguesa. Leia a ata da sessão!',
    },
    context:
      'Nas vilas coloniais, o poder político local concentrava-se nas Câmaras Municipais, responsáveis por impostos locais, abastecimento, obras e policiamento. Contudo, o acesso aos cargos era restrito aos chamados "homens bons": homens brancos, católicos e proprietários de terras e pessoas escravizadas.',
    sourceTitle: 'Ata de Vereança da Câmara Municipal (adaptado de livro de atas do século XVII)',
    sourceQuote:
      '“Aos dez dias de março, reuniram-se os vereadores e juízes ordinários eleitos dentre os homens bons, moradores principais e senhores de engenho desta freguesia, para fixar as posturas sobre o preço da farinha, a guarda dos caminhos e os tributos devidos à Fazenda Real.”',
    historicalHint:
      'Atente para os critérios sociais e econômicos indicados na ata que definiam quem podia participar das decisões políticas locais — e observe também a relação da Câmara com os tributos devidos à Fazenda Real.',
    question:
      'Com base na ata analisada, como se organizava o poder político local nas vilas do Brasil Colonial?',
    options: [
      'Por voto universal de toda a população da vila, garantindo participação direta de escravizados, indígenas e trabalhadores livres.',
      'Pelo controle de uma elite agrária e escravista ("homens bons") sobre as decisões municipais, subordinada às leis gerais e interesses fiscais da Coroa.',
      'Pela nomeação exclusiva de lideranças indígenas e quilombolas para mediar os tributos cobrados pela Fazenda Real.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'A sociedade colonial era profundamente excludente: a ata restringe os eleitos aos "homens bons, moradores principais e senhores de engenho", excluindo a maioria da população. Tente novamente!',
      '',
      'Povos indígenas e comunidades quilombolas eram excluídos dos cargos das Câmaras Municipais, dominadas pelos grandes proprietários coloniais. Releia a fonte e tente outra alternativa!',
    ],
    successFeedback:
      'Correto! As Câmaras Municipais expressavam o poder local dos "homens bons" — a aristocracia açucareira — que defendia seus interesses econômicos na vila, ao mesmo tempo em que devia obediência e tributos à Coroa Portuguesa.',
    conceptTitle: 'Administração Colonial e "Homens Bons"',
    conceptSummary:
      'As Câmaras Municipais comandavam a administração cotidiana das vilas coloniais (posturas, abastecimento e justiça local), mas eram monopólio dos "homens bons" (grandes proprietários brancos e escravistas), mantendo exclusão social e articulação fiscal com a Coroa.',
  },
  {
    id: 'quilombo',
    chapter: 'cap1',
    siteName: 'Trilha da Mata (Caminho do Quilombo)',
    shortLabel: 'Trilha da Mata',
    x: 155,
    y: 525,
    w: 122,
    h: 96,
    doorX: 216,
    doorY: 621,
    npc: {
      name: 'Dandara',
      role: 'Guia Quilombola (Guardiã da Trilha)',
      x: 292,
      y: 652,
      coatColor: '#1f543b',
      accentColor: '#eab338',
      hatColor: '#c77f2b',
      skinTone: '#7a4b2a',
      speech:
        'Caminhe com respeito. Sou Dandara, guardiã desta trilha escondida na mata no século XVII. Contra o terror dos engenhos e o aldeamento forçado, africanos escravizados e povos indígenas forjaram fugas, alianças e comunidades livres chamadas quilombos. Leia este relato.',
    },
    context:
      'A escravidão e a colonização enfrentaram resistência constante. Além de fugas, revoltas e negociações cotidianas, africanos escravizados construíram quilombos (ou mocambos) em áreas de mata — como o célebre Quilombo dos Palmares — desenvolvendo agricultura diversificada, organização política própria, defesa e alianças com povos indígenas.',
    sourceTitle: 'Relato de Expedição Colonial às Matas (adaptado de crônica seiscentista)',
    sourceQuote:
      '“Adentrando a serra, soubemos que os negros fugidos dos engenhos levantaram mocambos cercados por estacadas de madeira, onde cultivam mandioca, milho e feijão, mantêm trocas com aldeias indígenas vizinhas e resistem com vigor às tropas enviadas para capturá-los.”',
    historicalHint:
      'Identifique na crônica como africanos escravizados e povos indígenas reagiam ativamente à violência colonial: repare na organização defensiva, no cultivo próprio de alimentos e nas alianças que sustentavam esses espaços de liberdade.',
    question:
      'Segundo o relato de época, qual era o significado histórico dos quilombos na sociedade colonial brasileira?',
    options: [
      'Eram acampamentos temporários autorizados pelos senhores de engenho para o descanso sazonal dos trabalhadores.',
      'Eram espaços organizados de resistência ao escravismo e reconstrução da liberdade, com produção autônoma, defesa e alianças, inclusive com indígenas.',
      'Eram feitorias portuguesas criadas para exportar cana-de-açúcar diretamente para a Holanda fora do controle da Câmara.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O relato mostra que os mocambos eram erguidos por "negros fugidos" que resistiam às "tropas enviadas para capturá-los", jamais acampamentos autorizados pelos senhores. Tente novamente!',
      '',
      'Os quilombos não eram feitorias exportadoras de cana, mas comunidades de resistência que plantavam alimentos variados (mandioca, milho, feijão) para sua autonomia. Tente outra vez!',
    ],
    successFeedback:
      'Excelente! Os quilombos comprovam o protagonismo histórico de africanos escravizados e povos indígenas, que enfrentaram a violência colonial construindo comunidades livres, autossustentáveis e politicamente organizadas.',
    conceptTitle: 'Resistência Negra e Indígena: Quilombos',
    conceptSummary:
      'Longe de aceitarem passivamente o cativeiro, africanos escravizados e indígenas resistiram por meio de fugas, levantes e da criação de quilombos (mocambos), como Palmares. Essas comunidades combinavam policultura alimentar, defesa armada, organização social própria e alianças interétnicas.',
  },
  {
    id: 'igreja_matriz',
    chapter: 'cap1',
    siteName: 'Igreja Matriz',
    shortLabel: 'Igreja Matriz',
    x: 565,
    y: 150,
    w: 150,
    h: 126,
    doorX: 640,
    doorY: 276,
    npc: {
      name: 'Padre Vicente',
      role: 'Pároco da Vila Colonial',
      x: 690,
      y: 306,
      coatColor: '#231f24',
      accentColor: '#f3ebd8',
      hatColor: '#171418',
      skinTone: '#e4bc93',
      speech:
        'A paz esteja convosco, viajante! Sou Padre Vicente, pároco desta Igreja Matriz no século XVII. Na América Portuguesa, Coroa e Igreja caminham juntas sob o Padroado Régio: aqui registramos batismos, casamentos e óbitos da vila, enquanto os missionários atuam nos aldeamentos indígenas. Examine este documento paroquial!',
    },
    context:
      'Na América Portuguesa, a Igreja Católica e a Coroa atuavam de forma integrada por meio do regime do Padroado Régio: o rei de Portugal financiava igrejas e nomeava autoridades eclesiásticas, enquanto a Igreja legitimava a colonização, organizava a vida cotidiana nas paróquias (registros civis de batismo, casamento e óbito) e promovia a catequese nos aldeamentos indígenas.',
    sourceTitle: 'Provisão do Padroado Régio e Livro Paroquial da Vila (adaptado de registros do século XVII)',
    sourceQuote:
      '“Por graça do Padroado concedido à Coroa de Portugal, provê El-Rei o sustento desta Igreja Matriz e dos missionários enviados aos aldeamentos indígenas para a conversão à fé católica; e nesta paróquia se assentam nos livros os batismos, casamentos e falecimentos de todos os moradores da freguesia.”',
    historicalHint:
      'Observe no documento como a religião e a administração portuguesa atuavam de forma integrada na colonização: note quem financiava a Igreja e os missionários nos aldeamentos indígenas e quais funções sociais a paróquia cumpria na vila.',
    question:
      'Com base na fonte histórica, qual era o papel da Igreja Católica e do regime do Padroado Régio na sociedade colonial brasileira do século XVII?',
    options: [
      'A Igreja atuava de forma totalmente separada do Estado português, garantindo liberdade religiosa plena para cultos africanos e indígenas nas vilas.',
      'Havia forte aliança entre a Coroa Portuguesa e a Igreja Católica (Padroado Régio), que legitimava a colonização, atuava na catequese em aldeamentos indígenas e organizava a vida social e os registros da paróquia.',
      'As paróquias tinham função exclusivamente militar, substituindo os engenhos de açúcar como principal atividade econômica da colônia.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Não havia separação entre Estado e Igreja nem liberdade religiosa: pelo Padroado Régio, o rei financiava a Igreja Católica como religião oficial e promovia a catequese nos aldeamentos indígenas. Releia a fonte e tente novamente!',
      '',
      'A paróquia não substituía a economia açucareira nem tinha função exclusivamente militar; o documento destaca o financiamento régio, a ação missionária e os registros de batismos, casamentos e falecimentos. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente interpretação! Pelo Padroado Régio, a Coroa Portuguesa e a Igreja Católica atuavam em estreita aliança: a religião católica era oficial, conduzia a catequese nos aldeamentos indígenas e estruturava o cotidiano e os registros civis da colônia.',
    conceptTitle: 'Padroado Régio, Igreja e Vida Colonial',
    conceptSummary:
      'Pelo regime do Padroado Régio, a Coroa Portuguesa e a Igreja Católica mantinham aliança direta na colonização: o rei financiava o clero e nomeava autoridades eclesiásticas, enquanto a Igreja realizava a catequese em aldeamentos indígenas e centralizava a vida social e os registros paroquiais (batismos, casamentos e óbitos).',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'explorador',
    title: 'Explorador da Vila',
    desc: 'Completou a 1ª missão histórica na vila colonial.',
  },
  {
    id: 'olhar_critico',
    title: 'Olhar Crítico',
    desc: 'Acertou uma questão interpretativa de primeira.',
  },
  {
    id: 'historiador',
    title: 'Historiador de Campo',
    desc: 'Coletou todas as 6 fontes históricas do capítulo.',
  },
  {
    id: 'mestre_colonial',
    title: 'Mestre do Brasil Colonial',
    desc: 'Concluiu todas as 6 missões do Capítulo 1.',
  },
];

export const OBSTACLES: ObstacleRect[] = [
  ...MISSIONS.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
  {
    x: FOUNTAIN.x - FOUNTAIN.radius,
    y: FOUNTAIN.y - FOUNTAIN.radius,
    w: FOUNTAIN.radius * 2,
    h: FOUNTAIN.radius * 2,
  },
  { x: 1052, y: 105, w: 54, h: 205 },
  { x: 1060, y: 332, w: 105, h: 132 },
  { x: 825, y: 690, w: 125, h: 190 },
  { x: 1022, y: 690, w: 258, h: 190 },
  { x: 950, y: 774, w: 72, h: 106 },
  { x: 0, y: 0, w: WORLD_W, h: 96 },
  { x: 0, y: 0, w: 90, h: WORLD_H },
  { x: WORLD_W - 90, y: 0, w: 90, h: WORLD_H },
  { x: 0, y: WORLD_H - 92, w: 825, h: 92 },
];

export const TREES: Array<[number, number, number]> = [
  [124, 120, 1.05],
  [172, 114, 0.92],
  [432, 122, 1.0],
  [490, 126, 0.88],
  [765, 120, 1.05],
  [815, 118, 0.9],
  [1138, 134, 1.1],
  [118, 228, 0.96],
  [120, 326, 1.04],
  [122, 434, 1.12],
  [118, 698, 1.05],
  [162, 742, 0.95],
  [335, 748, 1.0],
  [435, 756, 0.92],
  [1138, 495, 1.0],
  [1135, 585, 0.95],
  [345, 520, 0.94],
  [800, 405, 0.96],
  [800, 260, 0.9],
  [455, 245, 0.9],
  [185, 456, 0.92],
  [310, 468, 0.88],
];

export const LANTERNS: Array<[number, number]> = [
  [520, 344],
  [760, 344],
  [520, 492],
  [760, 492],
  [388, 302],
  [836, 300],
  [866, 616],
];

// ============================================================================
// CAPÍTULO 2 — ARRAIAL MINERADOR NAS MINAS GERAIS (SÉCULO XVIII)
// ============================================================================
export const CAP2_DEFAULT_SAVE_STATE: GameSaveState = {
  score: 0,
  completedMissions: [],
  collectedDocs: [],
  firstTryWins: [],
  missionScores: {},
  achievements: [],
  playerX: 704,
  playerY: 454,
};

export const CAP2_FOUNTAIN = {
  x: 704,
  y: 400,
  radius: 21,
};

export const CAP2_RIVER = {
  x: 396,
  w: 68,
  bridgeTopY: 416,
  bridgeBottomY: 500,
};

export const CAP2_MISSIONS: HistoricalMission[] = [
  {
    id: 'lavra',
    chapter: 'cap3',
    siteName: 'Lavra do Ribeirão',
    shortLabel: 'Lavra do Ribeirão',
    x: 165,
    y: 175,
    w: 164,
    h: 112,
    doorX: 247,
    doorY: 287,
    npc: {
      name: 'Mestre Antônio',
      role: 'Faiscador do Ribeirão',
      x: 300,
      y: 320,
      coatColor: '#7a512a',
      accentColor: '#eab338',
      hatColor: '#4c3118',
      skinTone: '#d9a97c',
      speech:
        'Bons ventos, viajante! Sou Mestre Antônio, faiscador deste ribeirão no século XVIII. Desde que expedições paulistas acharam ouro de aluvião nestes córregos, multidões subiram a serra e o coração econômico da colônia deslocou-se do litoral açucareiro para o Centro-Sul. Leia este relato!',
    },
    context:
      'No final do século XVII e início do século XVIII, expedições bandeirantes vindas de São Paulo encontraram ricas jazidas de ouro de aluvião nos rios das futuras Minas Gerais. A corrida do ouro promoveu rápida interiorização da colonização e deslocou o eixo econômico do Nordeste açucareiro para o Centro-Sul, fortalecendo o porto do Rio de Janeiro — elevado a capital colonial em 1763.',
    sourceTitle: 'Relato de Viagem às Minas Gerais (adaptado de crônica do início do século XVIII)',
    sourceQuote:
      '“De toda parte acorrem gentes do Reino, da Bahia e de São Paulo às margens destes ribeirões onde brilha o ouro de aluvião nas bateias; já se abrem caminhos novos rumo ao porto do Rio de Janeiro, por onde entram mantimentos e saem as cargas preciosas, mudando o eixo das riquezas do Brasil.”',
    historicalHint:
      'Observe na crônica como a descoberta do ouro nos rios do interior atraiu migrantes de várias regiões e alterou qual região e qual porto passaram a concentrar o dinamismo econômico da América Portuguesa.',
    question:
      'Com base no relato setecentista, qual transformação territorial e econômica resultou diretamente da descoberta do ouro de aluvião nas Minas Gerais?',
    options: [
      'A interiorização da colonização e o deslocamento do eixo econômico do Nordeste açucareiro para o Centro-Sul, valorizando o porto do Rio de Janeiro.',
      'O abandono completo das estradas do interior e a concentração exclusiva da população nos engenhos do litoral pernambucano.',
      'O encerramento do comércio com Portugal, pois as Minas passaram a exportar ouro apenas por rotas terrestres para a América Espanhola.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A fonte mostra justamente o movimento inverso: multidões deslocaram-se para o interior minerador e abriram novos caminhos até o Rio de Janeiro. Releia o trecho e tente novamente!',
      'A mineração não rompeu o vínculo com Portugal; ao contrário, fortaleceu o porto do Rio de Janeiro como escoadouro da riqueza aurífera rumo à Metrópole. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente análise! A descoberta do ouro de aluvião por expedições bandeirantes impulsionou a interiorização do povoamento e transferiu o centro dinâmico da economia colonial do Nordeste açucareiro para o Centro-Sul, culminando na elevação do Rio de Janeiro a capital em 1763.',
    conceptTitle: 'Interiorização e Deslocamento do Eixo Econômico',
    conceptSummary:
      'A descoberta do ouro de aluvião em Minas Gerais, no final do século XVII e início do XVIII, acelerou a interiorização da colonização, promoveu grande fluxo migratório e deslocou o eixo econômico do Nordeste açucareiro para o Centro-Sul, integrando a região ao porto do Rio de Janeiro.',
  },
  {
    id: 'fundicao',
    chapter: 'cap3',
    siteName: 'Casa de Fundição',
    shortLabel: 'Casa de Fundição',
    x: 920,
    y: 168,
    w: 192,
    h: 126,
    doorX: 1016,
    doorY: 294,
    npc: {
      name: 'Intendente Barros',
      role: 'Oficial da Intendência das Minas',
      x: 966,
      y: 326,
      coatColor: '#23364f',
      accentColor: '#eab338',
      hatColor: '#1a2536',
      skinTone: '#e5bc92',
      speech:
        'Aproxime-se com ordem! Sou o Intendente Barros, representante da Intendência das Minas no século XVIII. Todo ouro extraído deve passar por estas fornalhas para recolher o quinto de Sua Majestade e receber o selo real — ou a Coroa decretará a temida derrama. Examine este alvará!',
    },
    context:
      'Para conter o contrabando e maximizar a arrecadação, a Coroa Portuguesa montou um rígido aparelho fiscal nas Minas por meio da Intendência das Minas. Além do imposto do quinto (20% sobre todo o ouro), criou as Casas de Fundição para proibir a circulação de ouro em pó e instituiu a ameaça da derrama caso a capitania não atingisse a cota anual de 100 arrobas.',
    sourceTitle: 'Alvará Régio sobre as Casas de Fundição (adaptado de legislação do século XVIII)',
    sourceQuote:
      '“Ordena Sua Majestade que nenhum ouro em pó circule nas Minas sem antes ser apresentado às Casas de Fundição, onde se deduzirá a quinta parte para a Fazenda Real e se fundirá o restante em barras marcadas com as armas do Reino; e, faltando a cota anual das cem arrobas, cobrar-se-á a derrama sobre a população.”',
    historicalHint:
      'Repare nos três instrumentos de fiscalização descritos no alvará: o órgão régio encarregado das Minas, a porcentagem retida na fundição das barras seladas e o mecanismo de cobrança forçada quando a meta anual não era cumprida.',
    question:
      'De acordo com o alvará setecentista, qual era o objetivo principal da Coroa Portuguesa ao criar a Intendência das Minas, as Casas de Fundição e a ameaça da derrama?',
    options: [
      'Isentar os mineradores de impostos régios para estimular a livre circulação de ouro em pó sem qualquer fiscalização.',
      'Exercer rigoroso controle fiscal sobre a extração aurífera, garantindo a cobrança do quinto (20%) em barras seladas e assegurando a arrecadação mínima da Coroa.',
      'Transferir a administração das jazidas e dos tributos auríferos diretamente para assembleias populares eleitas pelos arraiais.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O alvará determina o oposto: proíbe expressamente a circulação do ouro em pó sem passar pela Casa de Fundição e impõe a cobrança da quinta parte. Releia a fonte e tente novamente!',
      '',
      'As Casas de Fundição e a Intendência das Minas respondiam diretamente à Coroa Portuguesa, sem autonomia fiscal de assembleias populares. Tente outra alternativa!',
    ],
    successFeedback:
      'Muito bem! A Intendência das Minas, a fundição obrigatória com retenção do quinto (20%) e a ameaça da derrama demonstram o rígido centralismo fiscal português para combater desvios e drenar o ouro colonial para a Metrópole.',
    conceptTitle: 'Controle Fiscal: Quinto, Fundição e Derrama',
    conceptSummary:
      'A Coroa Portuguesa controlava rigidamente a mineração pela Intendência das Minas e pelas Casas de Fundição, que proibiam o ouro em pó e retinham o quinto (20%) ao fundir barras seladas. Caso não se atingissem 100 arrobas anuais, a Coroa podia decretar a derrama, cobrando a diferença à força da população.',
  },
  {
    id: 'praca_arraial',
    chapter: 'cap3',
    siteName: 'Praça do Arraial',
    shortLabel: 'Praça do Arraial',
    x: 616,
    y: 540,
    w: 184,
    h: 118,
    doorX: 708,
    doorY: 658,
    npc: {
      name: 'Clara',
      role: 'Comerciante e Artífice do Arraial',
      x: 758,
      y: 690,
      coatColor: '#7a2e3a',
      accentColor: '#f5cf6b',
      hatColor: '#4c1d24',
      skinTone: '#c68e5e',
      speech:
        'Seja bem-vindo à praça! Sou Clara, comerciante e bordadeira deste arraial no século XVIII. Aqui chegam tropas de mulas trazendo alimentos e tecidos, trabalham artesãos e músicos, e nossas irmandades erguem igrejas do Barroco Mineiro. Veja esta crônica de nossa vida urbana!',
    },
    context:
      'Diferentemente da sociedade açucareira rural e polarizada, a economia mineradora impulsionou vilas e arraiais urbanos dinâmicos. O abastecimento dependia das tropas de mulas conduzidas pelos tropeiros, que integraram o Sul ao Sudeste, enquanto cresciam camadas médias (comerciantes, artesãos, artistas) e irmandades religiosas patrocinavam a arte do Barroco Mineiro.',
    sourceTitle: 'Crônica do Comércio e das Irmandades de Vila Rica (adaptado de relato do século XVIII)',
    sourceQuote:
      '“Pelas calçadas de pedra cruzam-se tropas de mulas vindas do Sul com toucinho, farinha e tecidos; nas oficinas trabalham ourives, alfaiates, escultores e músicos, enquanto as irmandades religiosas — tanto de brancos quanto de negros e pardos — erguem altares talhados em ouro e pedra-sabão.”',
    historicalHint:
      'Compare essa descrição urbana com a sociedade rural dos engenhos: note quem abastecia os arraiais (tropeiros), quais novos ofícios compunham as camadas médias e como as irmandades impulsionavam o Barroco Mineiro.',
    question:
      'O que a crônica setecentista revela sobre a sociedade formada nos arraiais e vilas da região mineradora?',
    options: [
      'A formação de uma sociedade urbana mais diversificada e dinâmica, abastecida por tropeiros, com camadas médias ativas e expressiva produção cultural no Barroco Mineiro.',
      'Uma sociedade estritamente rural, autossuficiente em alimentos e sem presença de comerciantes, artesãos ou manifestações artísticas.',
      'A eliminação completa das desigualdades sociais e da escravidão nas vilas mineiras graças ao comércio das tropas de mulas.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A fonte destaca justamente calçadas urbanas, oficinas de artesãos, músicos, escultores e o abastecimento externo trazido pelas tropas de mulas. Releia o trecho e tente novamente!',
      'Embora mais diversificada e com alguma mobilidade social, a sociedade mineradora continuava profundamente desigual e estruturada na escravidão — as próprias irmandades refletiam separações sociais e raciais. Tente novamente!',
    ],
    successFeedback:
      'Interpretação exemplar! A sociedade mineradora era predominantemente urbana e complexa: integrada ao mercado interno pelos tropeiros, marcada pela presença de camadas médias (artesãos, comerciantes, artistas) e pela originalidade do Barroco Mineiro financiado pelas irmandades.',
    conceptTitle: 'Sociedade Mineradora, Tropeiros e Barroco Mineiro',
    conceptSummary:
      'A mineração gerou centros urbanos dinâmicos e mercado interno integrado pelos tropeiros (transporte em mulas de alimentos e mercadorias). Surgiram camadas médias urbanas (artesãos, comerciantes, artistas) e o Barroco Mineiro floresceu nas igrejas financiadas por irmandades religiosas.',
  },
  {
    id: 'encosta_serra',
    chapter: 'cap3',
    siteName: 'Encosta da Serra',
    shortLabel: 'Encosta da Serra',
    x: 154,
    y: 544,
    w: 142,
    h: 102,
    doorX: 225,
    doorY: 646,
    npc: {
      name: 'Benedito',
      role: 'Guardião da Serra',
      x: 298,
      y: 678,
      coatColor: '#36563c',
      accentColor: '#d9a441',
      hatColor: '#5c3a21',
      skinTone: '#754626',
      speech:
        'Escute com atenção, viajante. Sou Benedito, morador desta encosta no século XVIII. Nas lavras frias e galerias escuras, o trabalho escravizado consome vidas rapidamente — mas nunca nos faltou resistência: construímos quilombos nas serras e muitos lutaram pela alforria por meio da coartação. Leia este registro.',
    },
    context:
      'A extração aurífera apoiava-se na exploração brutal de africanos escravizados, expostos a água gelada, doenças pulmonares e desabamentos em galerias subterrâneas. Ainda assim, a resistência foi intensa: multiplicaram-se fugas e quilombos nas Minas (como o Quilombo do Ambrósio) e desenvolveu-se a coartação, acordo pelo qual o escravizado podia comprar a alforria em parcelas.',
    sourceTitle: 'Termo de Coartação e Devassa sobre Quilombos nas Minas (adaptado de registros do século XVIII)',
    sourceQuote:
      '“Pelas serras erguem-se quilombos de negros fugidos às duras lidas das galerias e ribeirões, onde muitos adoecem cedo; outros cativos, lavrando faisqueiras nos dias santos, firmam termos de coartação para pagar em parcelas o preço de sua alforria junto ao senhor.”',
    historicalHint:
      'Observe os dois lados descritos no documento: a extrema insalubridade do trabalho escravizado nas lavras e galerias e as diferentes estratégias de luta pela liberdade — tanto coletivas (fugas e quilombos) quanto negociações parceladas pela alforria (coartação).',
    question:
      'A partir do documento, como se caracterizavam o trabalho escravizado e a luta por liberdade na região das Minas no século XVIII?',
    options: [
      'O trabalho nas minas era leve e seguro, razão pela qual não houve fugas nem formação de quilombos na capitania.',
      'A exploração nas lavras e galerias era brutal e insalubre, mas enfrentou resistência ativa por meio de fugas, quilombos nas serras e acordos parcelados de alforria como a coartação.',
      'A Coroa Portuguesa decretou a abolição geral da escravidão nas Minas Gerais logo após a abertura das primeiras galerias.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O registro destaca as "duras lidas das galerias e ribeirões, onde muitos adoecem cedo" e menciona expressamente quilombos de pessoas que fugiram dessa violência. Releia e tente novamente!',
      '',
      'Não houve abolição no século XVIII: a alforria via coartação exigia pagamento parcelado ao senhor e convivia com um sistema escravista extremamente violento. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente leitura! A mineração impôs condições mortais aos africanos escravizados, que responderam com múltiplas estratégias de resistência e sobrevivência — dos quilombos organizados nas serras mineiras até a negociação parcelada da alforria pela coartação.',
    conceptTitle: 'Escravidão nas Minas, Quilombos e Coartação',
    conceptSummary:
      'O trabalho escravizado nas lavras e galerias subterrâneas era extremamente brutal e insalubre. Os escravizados resistiram ativamente por meio de fugas, formação de quilombos nas Minas (como o do Ambrósio) e, em alguns contextos urbanos e mineradores, pela coartação — pagamento parcelado da alforria.',
  },
  {
    id: 'taberna',
    chapter: 'cap3',
    siteName: 'Taberna da Vila',
    shortLabel: 'Taberna da Vila',
    x: 924,
    y: 518,
    w: 176,
    h: 116,
    doorX: 1012,
    doorY: 634,
    npc: {
      name: 'Poeta Tomás',
      role: 'Letrado da Vila',
      x: 958,
      y: 666,
      coatColor: '#3d2838',
      accentColor: '#f3dfb6',
      hatColor: '#1f151d',
      skinTone: '#e6be96',
      speech:
        'Sente-se à mesa, mas fale baixo! Sou Tomás, letrado desta vila no final do século XVIII. O ouro das lavras escasseia, mas Lisboa insiste na derrama. Ainda lembramos da Revolta de Vila Rica de 1720 — e agora, lendo livros iluministas e notícias da independência americana, conspiramos por mudança. Analise este caderno!',
    },
    context:
      'Na segunda metade do século XVIII, o esgotamento das jazidas auríferas contrastava com a cobrança implacável da Coroa. Já em 1720 eclodira a Revolta de Vila Rica (liderada por Filipe dos Santos contra as Casas de Fundição); em 1789, sob ameaça da derrama e inspirados pelo Iluminismo e pela independência dos EUA, membros da elite mineira articularam a Inconfidência Mineira.',
    sourceTitle: 'Autos e Cadernos de Leitura em Vila Rica (adaptado de escritos do final do século XVIII)',
    sourceQuote:
      '“Já minguam as lavras, mas o fisco exige cem arrobas sob ameaça de derrama, como no tempo do levante de 1720 contra as Casas de Fundição; nestes encontros circulam obras iluministas e a Constituição dos Estados Unidos, sonhando-se com uma república livre nas Minas.”',
    historicalHint:
      'Relacione os fatores internos (queda na produção de ouro, pressão tributária da Coroa e memória de 1720) com as ideias externas citadas no caderno (Iluminismo e independência dos EUA) para entender o sentido da Inconfidência Mineira.',
    question:
      'Com base no documento, quais fatores históricos explicam a eclosão de contestações como a Revolta de Vila Rica (1720) e, sobretudo, a Inconfidência Mineira (1789)?',
    options: [
      'A combinação entre declínio das jazidas auríferas, forte pressão tributária da Coroa (como as Casas de Fundição e a ameaça da derrama) e, em 1789, a influência do Iluminismo e da independência dos EUA.',
      'O apoio direto do rei de Portugal aos inconfidentes para transformar imediatamente todo o Império Português em uma república.',
      'A descoberta súbita de novas minas inesgotáveis de ouro que eliminou todos os conflitos fiscais com Lisboa no final do século XVIII.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A Coroa Portuguesa reprimiu severamente tanto a Revolta de Vila Rica (1720) quanto a Inconfidência Mineira (1789), condenando líderes como Filipe dos Santos e Tiradentes. Releia a fonte e tente novamente!',
      'O trecho afirma claramente que "já minguam as lavras" enquanto o fisco mantinha a cobrança das cem arrobas sob ameaça da derrama. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente síntese histórica! O choque entre a queda da extração aurífera e a rígida cobrança fiscal portuguesa alimentou tensões contínuas — da Revolta de Vila Rica (1720) à Inconfidência Mineira (1789), esta última marcada por ideais iluministas e pelo exemplo da independência norte-americana.',
    conceptTitle: 'Crise da Mineração, Vila Rica (1720) e Inconfidência Mineira (1789)',
    conceptSummary:
      'O esgotamento das jazidas na segunda metade do século XVIII agravou o conflito diante da pressão fiscal portuguesa. Após a Revolta de Vila Rica (1720) contra as Casas de Fundição, a ameaça da derrama, somada ao Iluminismo e à independência dos EUA, impulsionou a Inconfidência Mineira (1789), projeto emancipacionista reprimido pela Coroa.',
  },
  {
    id: 'igreja_barroca',
    chapter: 'cap3',
    siteName: 'Igreja Barroca',
    shortLabel: 'Igreja Barroca',
    x: 622,
    y: 138,
    w: 164,
    h: 132,
    doorX: 704,
    doorY: 270,
    npc: {
      name: 'Mestre Aleixo',
      role: 'Entalhador e Artesão de Arte Sacra',
      x: 754,
      y: 300,
      coatColor: '#6d4726',
      accentColor: '#eab338',
      hatColor: '#432a15',
      skinTone: '#b67c4e',
      speech:
        'Veja o pó de pedra-sabão e o brilho da folha de ouro em minhas mãos! Sou Mestre Aleixo, entalhador desta Igreja Barroca no século XVIII. Como a Coroa proibiu as ordens religiosas tradicionais nas Minas, foram as irmandades leigas — incluindo irmandades de negros e pardos — que ergueram estes templos e deram vida ao Barroco Mineiro. Leia este compromisso!',
    },
    context:
      'Para evitar desvios de ouro e manter o controle fiscal, a Coroa Portuguesa proibiu a instalação de ordens religiosas tradicionais (como jesuítas, franciscanos e beneditinos) em Minas Gerais. Assim, a vida religiosa e cultural passou a ser organizada pelas irmandades leigas — associações de fiéis, inclusive de negros e pardos — que financiavam igrejas e impulsionaram o Barroco Mineiro com forte protagonismo de artistas mestiços e negros.',
    sourceTitle: 'Compromisso de Irmandade e Relato sobre as Igrejas das Minas (adaptado do século XVIII)',
    sourceQuote:
      '“Estando vedada por ordem régia a entrada de ordens conventuais nestas Minas, reúnem-se os moradores em irmandades leigas — tanto as de brancos quanto as de homens pardos e pretos do Rosário — para amparar seus irmãos na doença, celebrar festas e contratar mestres entalhadores, pintores e escultores mestiços e negros na feitura dos altares barrocos.”',
    historicalHint:
      'Relacione a arte barroca mineira com o papel social das irmandades leigas na sociedade mineradora: note por que não havia conventos tradicionais nas Minas, quem financiava e cuidava dos templos e quem criava essas obras sacras.',
    question:
      'A partir do documento setecentista, o que explica o florescimento das irmandades leigas e a originalidade do Barroco Mineiro no século XVIII?',
    options: [
      'Com a proibição das ordens religiosas tradicionais pela Coroa, as irmandades leigas — inclusive de negros e pardos — organizaram a assistência mútua e patrocinaram igrejas, abrindo espaço para o protagonismo de artistas mestiços e negros no Barroco Mineiro.',
      'A arte barroca nas Minas foi produzida exclusivamente por monges europeus vindos de conventos instalados pela Coroa nos arraiais.',
      'As irmandades leigas eram proibidas de aceitar pessoas negras ou pardas e não participavam da construção nem da decoração das igrejas.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A fonte informa justamente o contrário: a entrada de ordens conventuais estava proibida por ordem régia nas Minas, e os altares destacavam o trabalho de mestres mestiços e negros contratados pelas irmandades. Releia o trecho e tente novamente!',
      'O compromisso cita expressamente as irmandades de homens pardos e pretos (como a do Rosário), que promoviam solidariedade e financiavam a construção e a decoração barroca dos templos. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente leitura! Diante da proibição das ordens religiosas tradicionais pela Coroa, as irmandades leigas — inclusive de negros e pardos — tornaram-se centros de assistência social e patrocínio artístico, consagrando artistas mestiços e negros no Barroco Mineiro.',
    conceptTitle: 'Irmandades Leigas e Barroco Mineiro',
    conceptSummary:
      'Com a proibição de ordens religiosas tradicionais pela Coroa em Minas Gerais, as irmandades leigas (incluindo irmandades de negros e pardos) organizaram a vida religiosa, a assistência mútua e o patrocínio das igrejas, impulsionando o Barroco Mineiro com forte protagonismo de artistas mestiços e negros.',
  },
];

export const CAP2_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'desbravador_minas',
    title: 'Desbravador das Minas',
    desc: 'Completou a 1ª missão histórica no arraial minerador.',
  },
  {
    id: 'olhar_critico_gerais',
    title: 'Olhar Crítico das Gerais',
    desc: 'Acertou de primeira uma análise documental do século XVIII.',
  },
  {
    id: 'arquivista_xviii',
    title: 'Arquivista do Século XVIII',
    desc: 'Coletou todas as 6 fontes históricas do Capítulo 3.',
  },
  {
    id: 'mestre_ouro_revoltas',
    title: 'Mestre do Ouro e das Revoltas',
    desc: 'Concluiu todas as 6 missões do Capítulo 3.',
  },
];

export const CAP2_OBSTACLES: ObstacleRect[] = [
  // 6 construções históricas do Capítulo 2 (incluindo a Igreja Barroca)
  ...CAP2_MISSIONS.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
  // Chafariz da Praça do Arraial
  {
    x: CAP2_FOUNTAIN.x - CAP2_FOUNTAIN.radius,
    y: CAP2_FOUNTAIN.y - CAP2_FOUNTAIN.radius,
    w: CAP2_FOUNTAIN.radius * 2,
    h: CAP2_FOUNTAIN.radius * 2,
  },
  // Rio Aurífero (segmento norte e segmento sul, deixando a ponte em y:416..500 caminhável!)
  { x: CAP2_RIVER.x, y: 0, w: CAP2_RIVER.w, h: CAP2_RIVER.bridgeTopY },
  {
    x: CAP2_RIVER.x,
    y: CAP2_RIVER.bridgeBottomY,
    w: CAP2_RIVER.w,
    h: WORLD_H - CAP2_RIVER.bridgeBottomY,
  },
  // Guardas laterais da ponte (evita cair da ponte para o rio)
  { x: CAP2_RIVER.x - 4, y: CAP2_RIVER.bridgeTopY - 6, w: CAP2_RIVER.w + 8, h: 10 },
  { x: CAP2_RIVER.x - 4, y: CAP2_RIVER.bridgeBottomY - 4, w: CAP2_RIVER.w + 8, h: 10 },
  // Serras rochosas ao redor do arraial
  { x: 0, y: 0, w: WORLD_W, h: 98 },
  { x: 0, y: 0, w: 94, h: WORLD_H },
  { x: WORLD_W - 94, y: 0, w: 94, h: WORLD_H },
  { x: 0, y: WORLD_H - 94, w: WORLD_W, h: 94 },
];

export const CAP2_ROCKS: Array<[number, number, number]> = [
  [124, 128, 1.0],
  [340, 124, 0.85],
  [520, 126, 0.92],
  [855, 126, 0.96],
  [1146, 134, 1.05],
  [118, 360, 0.92],
  [124, 466, 1.0],
  [120, 725, 1.05],
  [335, 742, 0.9],
  [530, 748, 0.88],
  [862, 742, 0.94],
  [1142, 435, 1.0],
  [1140, 688, 1.05],
  [515, 250, 0.78],
  [860, 265, 0.82],
  [338, 520, 0.84],
];

export const CAP2_SHRUBS: Array<[number, number, number]> = [
  [162, 118, 0.9],
  [565, 122, 0.85],
  [825, 118, 0.88],
  [1140, 295, 0.95],
  [118, 295, 0.88],
  [124, 670, 0.95],
  [318, 488, 0.82],
  [532, 620, 0.85],
  [875, 425, 0.84],
  [1138, 570, 0.9],
];

export const CAP2_LANTERNS: Array<[number, number]> = [
  [580, 342],
  [832, 342],
  [580, 486],
  [832, 486],
  [482, 412],
  [482, 504],
  [902, 304],
  [904, 628],
];

// ============================================================================
// CAPÍTULO 3 — RIO DE JANEIRO JOANINO E INDEPENDÊNCIA (1808–1822)
// ============================================================================
export const CAP3_DEFAULT_SAVE_STATE: GameSaveState = {
  score: 0,
  completedMissions: [],
  collectedDocs: [],
  firstTryWins: [],
  missionScores: {},
  achievements: [],
  playerX: 640,
  playerY: 462,
};

export const CAP3_FOUNTAIN = {
  x: 640,
  y: 404,
  radius: 24,
};

export const CAP3_MISSIONS: HistoricalMission[] = [
  {
    id: 'cais_porto',
    chapter: 'cap5',
    siteName: 'Cais do Porto e Alfândega',
    shortLabel: 'Cais do Porto',
    x: 916,
    y: 356,
    w: 178,
    h: 118,
    doorX: 1005,
    doorY: 474,
    npc: {
      name: 'Mestre Joaquim',
      role: 'Barqueiro do Cais',
      x: 954,
      y: 506,
      coatColor: '#254a66',
      accentColor: '#f2d388',
      hatColor: '#1a2f40',
      skinTone: '#d6a476',
      speech:
        'Olhe a Baía de Guanabara cheia de velas! Sou Mestre Joaquim, barqueiro neste cais desde 1808, quando a Corte portuguesa desembarcou fugindo de Napoleão. Com a Abertura dos Portos e os Tratados de 1810, os navios ingleses dominam a Alfândega e o antigo monopólio comercial de Lisboa acabou. Leia este registro!',
    },
    context:
      'Em 1808, ameaçada pela invasão napoleônica em Portugal, a Família Real transferiu-se para o Brasil com escolta britânica. Ainda em janeiro de 1808, D. João decretou a Abertura dos Portos às Nações Amigas, rompendo na prática o Pacto Colonial. Em 1810, os Tratados de Comércio e Navegação concederam à Inglaterra tarifa alfandegária privilegiada de 15% — inferior até à cobrada de produtos portugueses (16%) e de outras nações (24%).',
    sourceTitle: 'Carta Régia de Abertura dos Portos (1808) e Tratado de 1810 (adaptados)',
    sourceQuote:
      '“Sejam admissíveis nas Alfândegas do Brasil todos e quaisquer gêneros transportados em navios das potências que se conservam em paz com a Real Coroa; e, pelo tratado firmado com Sua Majestade Britânica, pagarão as mercadorias inglesas apenas quinze por cento de direitos de entrada, abaixo das demais bandeiras.”',
    historicalHint:
      'Observe os dois movimentos descritos no documento: o fim da exclusividade comercial que obrigava o Brasil a negociar apenas com Portugal (Pacto Colonial) e qual potência estrangeira passou a ter vantagem tarifária imediata nas alfândegas.',
    question:
      'Com base na Carta Régia de 1808 e no Tratado de 1810, qual foi a principal consequência econômica da chegada da Corte portuguesa ao Brasil?',
    options: [
      'O rompimento do monopólio comercial metropolitano (Pacto Colonial), acompanhado de amplas vantagens alfandegárias que consolidaram a hegemonia mercantil britânica no mercado brasileiro.',
      'O fechamento total dos portos brasileiros a navios estrangeiros para impedir a entrada de produtos ingleses no Rio de Janeiro.',
      'A substituição imediata das exportações agrárias brasileiras por indústrias nacionais protegidas por altas tarifas contra a Inglaterra.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A fonte determina exatamente o contrário: admite navios das "nações amigas" e reduz a tarifa para mercadorias britânicas a apenas 15%. Releia o trecho e tente novamente!',
      'As baixas tarifas de 15% para manufaturas inglesas dificultaram, na verdade, o crescimento de manufaturas locais no Brasil, mantendo o foco agroexportador. Tente outra alternativa!',
    ],
    successFeedback:
      'Análise precisa! A Abertura dos Portos (1808) encerrou o Pacto Colonial, enquanto os Tratados de 1810 garantiram à Inglaterra privilégios alfandegários (15%) que ampliaram sua influência econômica no Brasil.',
    conceptTitle: 'Abertura dos Portos (1808) e Tratados de 1810',
    conceptSummary:
      'A vinda da Corte portuguesa em 1808, fugindo das tropas de Napoleão, levou à Abertura dos Portos às Nações Amigas, rompendo o monopólio do Pacto Colonial. Os Tratados de 1810 concederam à Inglaterra tarifa de 15% nas alfândegas, consolidando o domínio comercial britânico no Brasil.',
  },
  {
    id: 'paco_real',
    chapter: 'cap5',
    siteName: 'Paço Real',
    shortLabel: 'Paço Real',
    x: 526,
    y: 128,
    w: 228,
    h: 122,
    doorX: 640,
    doorY: 250,
    npc: {
      name: 'Conselheiro Duarte',
      role: 'Oficial da Coroa no Paço',
      x: 696,
      y: 282,
      coatColor: '#1f334d',
      accentColor: '#eab338',
      hatColor: '#132133',
      skinTone: '#e6be94',
      speech:
        'Bem-vindo ao Paço Real! Sou o Conselheiro Duarte, oficial da administração joanina no início do século XIX. Desde que o Rio se tornou sede do Império, fundamos o Banco do Brasil, o Jardim Botânico e a Real Biblioteca — e, em 1815, elevamos o Brasil a Reino Unido a Portugal e Algarves. Examine esta Carta de Lei!',
    },
    context:
      'Transformado em capital do Império Português, o Rio de Janeiro recebeu órgãos administrativos, financeiros e culturais como o Banco do Brasil, a Real Biblioteca, o Jardim Botânico e escolas superiores. Em dezembro de 1815, D. João elevou o Brasil à condição de Reino Unido a Portugal e Algarves, consolidando o protagonismo do Centro-Sul e a aliança política e econômica entre a Coroa e a elite agrária local.',
    sourceTitle: 'Carta de Lei de Elevação do Brasil a Reino Unido (16 de dezembro de 1815, adaptada)',
    sourceQuote:
      '“Hei por bem elevar este Estado do Brasil à graduação e categoria de Reino, formando com os de Portugal e Algarves um só corpo político sob o título de Reino Unido; conservando-se no Rio de Janeiro tribunais régios, o Banco do Brasil e demais estabelecimentos que estreitam os laços da Coroa com os proprietários e negociantes da terra.”',
    historicalHint:
      'Note a mudança jurídica anunciada em 1815 (o Brasil deixa formalmente o estatuto de colônia) e observe com quais grupos sociais do Centro-Sul a Coroa estreitou alianças ao instalar seus órgãos no Rio de Janeiro.',
    question:
      'O que significou a criação das instituições joaninas no Rio de Janeiro e a elevação do Brasil a Reino Unido a Portugal e Algarves em 1815?',
    options: [
      'A extinção imediata da monarquia portuguesa e a distribuição igualitária de terras entre pequenos lavradores no Rio de Janeiro.',
      'A superação formal da condição jurídica de colônia, estruturando um aparelho estatal no Rio de Janeiro e estreitando os interesses entre a Coroa e a elite agrária e mercantil do Centro-Sul.',
      'A transferência da sede do governo português de volta para Salvador, esvaziando a importância política do Rio de Janeiro.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'A elevação a Reino Unido manteve a monarquia bragantina e fortaleceu a parceria com grandes proprietários e negociantes, sem promover reforma agrária. Releia o documento e tente novamente!',
      '',
      'Pelo contrário: o texto destaca que os tribunais régios e o Banco do Brasil permaneceram no Rio de Janeiro, consolidando o eixo político-econômico do Centro-Sul. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente interpretação! A elevação a Reino Unido (1815) retirou formalmente o Brasil da condição colonial e, somada aos órgãos criados no Rio de Janeiro, consolidou o vínculo político e econômico entre a Coroa e as elites do Centro-Sul.',
    conceptTitle: 'Período Joanino e Reino Unido a Portugal e Algarves (1815)',
    conceptSummary:
      'Sede da Corte desde 1808, o Rio de Janeiro ganhou instituições como o Banco do Brasil, a Real Biblioteca e o Jardim Botânico. Em 1815, o Brasil foi elevado a Reino Unido a Portugal e Algarves, superando formalmente o estatuto colonial e consolidando a aliança entre a Coroa e as elites agrárias do Centro-Sul.',
  },
  {
    id: 'imprensa_regia',
    chapter: 'cap5',
    siteName: 'Tipografia da Imprensa Régia',
    shortLabel: 'Imprensa Régia',
    x: 156,
    y: 146,
    w: 178,
    h: 116,
    doorX: 245,
    doorY: 262,
    npc: {
      name: 'Dona Mariana',
      role: 'Tipógrafa da Corte',
      x: 298,
      y: 294,
      coatColor: '#5b2b39',
      accentColor: '#f3d9a4',
      hatColor: '#361922',
      skinTone: '#dfaf85',
      speech:
        'Cuidado com a tinta fresca! Sou Dona Mariana, tipógrafa aqui no Rio no início do século XIX. Por séculos as tipografias foram proibidas na colônia, mas agora jornais e panfletos acendem debates políticos: ainda comentam a Revolução Pernambucana de 1817 e os decretos das Cortes do Porto de 1820 exigindo a volta do rei. Leia estes extratos!',
    },
    context:
      'Com o fim da proibição às tipografias em 1808 e o surgimento da Imprensa Régia — e depois de folhas independentes — multiplicaram-se debates políticos e constitucionais. Em 1817, a Revolução Pernambucana contestou os altos impostos da Corte e proclamou uma república no Nordeste; já em 1820, a Revolução Liberal do Porto instalou Cortes em Lisboa que exigiram o retorno de D. João VI e tentaram recolonizar o Brasil.',
    sourceTitle: 'Folhas Políticas sobre Pernambuco (1817) e as Cortes do Porto (1820–1821) (adaptadas)',
    sourceQuote:
      '“Se em 1817 os patriotas de Pernambuco ousaram proclamar a República contra os tributos que sustentavam o luxo da Corte no Rio, agora as Cortes reunidas após a Revolução Liberal do Porto de 1820 exigem o regresso de El-Rei a Lisboa e a extinção dos tribunais do Rio, ameaçando reduzir o Brasil à antiga subordinação colonial.”',
    historicalHint:
      'Compare os dois eventos citados nos impressos: o caráter republicano da contestação em Pernambuco (1817) e a reação provocada pelas Cortes liberais portuguesas (1820), que pretendiam tirar a autonomia conquistada pelo Brasil desde 1808.',
    question:
      'De acordo com os extratos impressos, como os debates políticos entre 1817 e 1821 aceleraram a crise entre o Brasil e Portugal?',
    options: [
      'A Revolução Pernambucana de 1817 defendeu a permanência do domínio português, enquanto as Cortes do Porto propuseram a independência imediata do Brasil.',
      'A imprensa difundiu críticas e projetos políticos em meio a tensões crescentes: do republicanismo da Revolução Pernambucana (1817) à pressão das Cortes do Porto (1820) para o retorno de D. João VI e a recolonização do Brasil.',
      'A criação da Imprensa Régia encerrou qualquer divergência entre as províncias brasileiras e o governo constitucional de Lisboa.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Houve inversão dos papéis: em 1817 os pernambucanos proclamaram uma república contra a Corte, e em 1820–1821 as Cortes de Lisboa quiseram restringir a autonomia do Brasil. Releia a fonte e tente novamente!',
      '',
      'Pelo contrário: os panfletos e jornais amplificaram a disputa política diante das ordens das Cortes de Lisboa para fechar tribunais no Rio. Tente outra alternativa!',
    ],
    successFeedback:
      'Leitura afiada! A circulação de ideias impressas acompanhou tanto o contestador republicanismo pernambucano de 1817 quanto a resistência às Cortes do Porto (1820), cuja tentativa de recolonização precipitou a ruptura política de 1822.',
    conceptTitle: 'Imprensa Política, Revolução de 1817 e Cortes do Porto (1820)',
    conceptSummary:
      'O fim da proibição às tipografias em 1808 abriu espaço para jornais e panfletos políticos. A Revolução Pernambucana de 1817 expressou insatisfação fiscal com projeto republicano; já a Revolução Liberal do Porto (1820) exigiu o retorno de D. João VI e tentou recolonizar o Brasil, acelerando a crise da independência.',
  },
  {
    id: 'largo_comercio',
    chapter: 'cap5',
    siteName: 'Largo Urbano e Comércio',
    shortLabel: 'Largo e Comércio',
    x: 158,
    y: 528,
    w: 184,
    h: 118,
    doorX: 250,
    doorY: 646,
    npc: {
      name: 'Luísa',
      role: 'Negra de Ganho e Quitandeira',
      x: 306,
      y: 678,
      coatColor: '#8c3b2b',
      accentColor: '#f5cf6b',
      hatColor: '#d99a2b',
      skinTone: '#6f4122',
      speech:
        'Veja estas ruas cheias de cestos, tabuleiros e carregadores! Sou Luísa, negra de ganho e quitandeira no Rio de Janeiro do início do século XIX. Nos salões falam muito em constituição e liberdade política — mas no porto desembarcam ainda mais navios negreiros, e nós, escravizados, libertos e indígenas, seguimos excluídos. Leia este relato!',
    },
    context:
      'O crescimento urbano e comercial do Rio de Janeiro joanino foi acompanhado por uma forte ampliação do tráfico atlântico de africanos escravizados. Nas ruas da capital, escravizados "de ganho" — quitandeiras, aguadeiros, barbeiros e carregadores — movimentavam a economia cotidiana, evidenciando os profundos limites sociais de um processo emancipatório conduzido pelas elites sem questionar a escravidão.',
    sourceTitle: 'Relato de Viajante sobre o Cotidiano Urbano do Rio de Janeiro (início do séc. XIX, adaptado)',
    sourceQuote:
      '“Enquanto nos jornais e salões os senhores discutem constituição e liberdade frente a Lisboa, nos largos da cidade quase todo o trabalho — o transporte de cargas, o comércio das quitandeiras de ganho e o serviço doméstico — repousa sobre braços africanos escravizados, cujo desembarque no Valongo só cresce ano após ano.”',
    historicalHint:
      'Observe o contraste apontado pelo viajante: compare o que as elites debatiam nos salões ("liberdade política") com quem sustentava o trabalho urbano e o que acontecia com o tráfico atlântico e a cidadania de escravizados, libertos e indígenas.',
    question:
      'O que o relato sobre o Largo Urbano revela acerca dos limites sociais do processo de emancipação política no Brasil entre 1808 e 1822?',
    options: [
      'A chegada da Corte aboliu imediatamente o tráfico atlântico e garantiu plena cidadania política a escravizados, libertos e povos indígenas.',
      'Os debates sobre liberdade e constituição restringiram-se aos interesses das elites, enquanto o tráfico negreiro e a escravidão africana foram mantidos e ampliados, preservando a exclusão social.',
      'O trabalho assalariado europeu substituiu por completo o trabalho dos negros de ganho e das quitandeiras no Rio de Janeiro joanino.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O relato evidencia o oposto: o desembarque de africanos escravizados no Valongo crescia ano após ano enquanto os salões falavam em constituição. Releia o trecho e tente novamente!',
      '',
      'A fonte afirma expressamente que quase todo o trabalho urbano repousava sobre braços africanos escravizados, incluindo quitandeiras e carregadores de ganho. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente senso crítico! O debate constitucional de 1808–1822 não rompeu com a ordem escravista: o tráfico atlântico e a escravidão urbana cresceram no Rio de Janeiro, mantendo excluídos escravizados, libertos e povos indígenas.',
    conceptTitle: 'Limites Sociais da Emancipação e Escravidão Urbana',
    conceptSummary:
      'Enquanto as elites debatiam autonomia política e constituição no Rio de Janeiro joanino, o tráfico atlântico e a escravidão africana foram mantidos e ampliados (com destaque para os escravizados de ganho nas cidades), preservando a exclusão de escravizados, libertos e povos indígenas.',
  },
  {
    id: 'caminho_ipiranga',
    chapter: 'cap5',
    siteName: 'Assembleia e Caminho do Ipiranga',
    shortLabel: 'Caminho do Ipiranga',
    x: 508,
    y: 562,
    w: 192,
    h: 116,
    doorX: 604,
    doorY: 678,
    npc: {
      name: 'Deputado Silveira',
      role: 'Articulador Político de 1822',
      x: 658,
      y: 706,
      coatColor: '#224536',
      accentColor: '#eab338',
      hatColor: '#1a241f',
      skinTone: '#e2b78d',
      speech:
        'A hora da decisão chegou! Sou o Deputado Silveira, articulador político neste ano de 1822. Após mobilizarmos o "Dia do Fico", o Partido Brasileiro — guiado por José Bonifácio — selou aliança com o príncipe D. Pedro para romper com Lisboa sem perder o controle da ordem: manteremos a monarquia, o território unido, o latifúndio e a escravidão. Leia esta carta!',
    },
    context:
      'Diante das exigências das Cortes de Lisboa para que o príncipe regente voltasse a Portugal, lideranças do Partido Brasileiro — articuladas por José Bonifácio e pelas elites agrárias do Centro-Sul — promoveram o "Dia do Fico" (9 de janeiro de 1822). A aliança com D. Pedro I conduziu à Independência em 7 de setembro de 1822 por uma via conservadora: rompeu-se o vínculo político com Portugal, mas preservaram-se a monarquia, a unidade territorial, o latifúndio agroexportador e a escravidão.',
    sourceTitle: 'Representação do "Dia do Fico" e Correspondência Política de 1822 (adaptadas)',
    sourceQuote:
      '“Se é para o bem de todos e felicidade geral da Nação, diga ao povo que fico. Sob a direção do Príncipe Regente e dos conselhos de José Bonifácio, convém separar o Brasil das Cortes de Lisboa pela via da monarquia constitucional, evitando guerras civis que dividam as províncias ou abalem a propriedade das fazendas e a ordem escravista.”',
    historicalHint:
      'Repare em quem conduziu a ruptura com Portugal (a aliança entre o Partido Brasileiro de José Bonifácio e D. Pedro) e quais estruturas coloniais o texto diz querer preservar ("monarquia", "províncias unidas", "propriedade das fazendas e ordem escravista").',
    question:
      'Com base no documento de 1822, por que a historiografia caracteriza a Independência do Brasil como um processo predominantemente conservador?',
    options: [
      'Porque resultou de uma revolução popular republicana que fragmentou o território em diversas repúblicas independentes e extinguiu o latifúndio.',
      'Porque foi conduzida pela aliança entre o Partido Brasileiro (liderado por José Bonifácio) e D. Pedro I, rompendo com Lisboa mas preservando a monarquia, a unidade territorial, o latifúndio e a escravidão.',
      'Porque manteve o Brasil politicamente subordinado às Cortes de Lisboa sob o comando militar direto de Portugal após 1822.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Ao contrário das repúblicas hispano-americanas, o texto ressalta justamente o esforço das elites para evitar o fracionamento territorial e preservar a monarquia e as grandes propriedades. Tente novamente!',
      '',
      'A Independência rompeu a subordinação política às Cortes de Lisboa — o seu caráter conservador refere-se à preservação das estruturas internas (monarquia, latifúndio e escravidão). Tente outra alternativa!',
    ],
    successFeedback:
      'Síntese brilhante! Do "Dia do Fico" ao 7 de setembro de 1822, a aliança entre o Partido Brasileiro (José Bonifácio) e D. Pedro I garantiu a emancipação política conservando a monarquia, a unidade territorial, o latifúndio e a escravidão.',
    conceptTitle: 'Dia do Fico e Independência Conservadora (1822)',
    conceptSummary:
      'Mobilizada pelo "Dia do Fico" e pela aliança entre o Partido Brasileiro (liderado por José Bonifácio) e D. Pedro I, a Independência de 1822 rompeu o laço político com Portugal, mas teve caráter conservador: manteve a monarquia, a unidade territorial, o latifúndio agroexportador e a escravidão.',
  },
  {
    id: 'real_biblioteca',
    chapter: 'cap5',
    siteName: 'Real Biblioteca',
    shortLabel: 'Real Biblioteca',
    x: 924,
    y: 144,
    w: 162,
    h: 108,
    doorX: 1005,
    doorY: 252,
    npc: {
      name: 'Bibliotecário Lourenço',
      role: 'Guardião do Acervo Régio',
      x: 956,
      y: 284,
      coatColor: '#3f2e21',
      accentColor: '#f3dfb6',
      hatColor: '#251a12',
      skinTone: '#e5be96',
      speech:
        'Aproxime-se em silêncio entre as estantes! Sou Lourenço, bibliotecário do acervo régio neste início do século XIX. Mais de sessenta mil volumes da Real Livraria de Lisboa cruzaram o Atlântico com a Corte — mas, enquanto fidalgos e letrados consultam obras raras aqui dentro, a imensa maioria da população segue sem acesso à escola. Leia este relato!',
    },
    context:
      'Durante o Período Joanino, a instalação da Corte no Rio de Janeiro motivou a criação de importantes instituições culturais e científicas — como a Real Biblioteca (formada com cerca de 60 mil volumes trazidos de Lisboa em 1810 e aberta em 1814), o Jardim Botânico, o Museu Real e escolas superiores. Contudo, esse florescimento cultural convivia com uma sociedade escravista e excludente, na qual a instrução permanecia restrita a uma pequena elite.',
    sourceTitle: 'Relato sobre a Instalação da Real Biblioteca no Rio de Janeiro (adaptado de crônica de 1814)',
    sourceQuote:
      '“Acomodaram-se nos salões do Carmo cerca de sessenta mil livros, mapas e manuscritos trazidos da Real Livraria de Lisboa, abrindo-se suas portas aos homens letrados, ministros e estudiosos da Corte; fora destes muros, porém, quase toda a gente livre pobre e a multidão de cativos permanecem alheias às letras e às escolas.”',
    historicalHint:
      'Relacione a fundação de instituições culturais e científicas no Período Joanino (como a Real Biblioteca e o Jardim Botânico) com o perfil social elitizado da sociedade joanina: a quem esses espaços de saber efetivamente atendiam?',
    question:
      'Com base no relato de época, o que a instalação da Real Biblioteca no Rio de Janeiro revela sobre as transformações culturais do Período Joanino?',
    options: [
      'Que a transferência da Corte promoveu a alfabetização universal imediata de escravizados, indígenas e trabalhadores urbanos em todo o território brasileiro.',
      'Que a instalação da Corte impulsionou instituições culturais e científicas relevantes no Rio de Janeiro, mas de alcance social restrito, atendendo prioritariamente a uma pequena elite letrada em meio à exclusão educacional da maioria da população.',
      'Que D. João proibiu a entrada de livros, mapas e manuscritos europeus no Rio de Janeiro para reforçar o isolamento intelectual da antiga colônia.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Observe o contraste apontado no final do relato: enquanto letrados e ministros consultavam o acervo régio, a maioria livre pobre e a população escravizada seguiam afastadas das letras e das escolas. Releia a fonte e tente novamente!',
      '',
      'A fonte relata exatamente o contrário: a chegada de cerca de sessenta mil livros, mapas e manuscritos vindos da Real Livraria de Lisboa. O ponto central é analisar quem tinha acesso a esse universo letrado. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente análise! O Período Joanino inaugurou instituições culturais e científicas marcantes — como a Real Biblioteca, origem da Biblioteca Nacional —, mas inseridas em uma sociedade escravista e elitizada que conservou a exclusão educacional da maioria da população.',
    conceptTitle: 'Real Biblioteca e Cultura Letrada Elitizada',
    conceptSummary:
      'Formada com cerca de 60 mil volumes trazidos da Real Livraria de Lisboa e aberta em 1814, a Real Biblioteca integrou o conjunto de instituições culturais e científicas criadas por D. João no Rio de Janeiro. Apesar do avanço institucional, o acesso à cultura letrada permaneceu restrito a uma pequena elite em meio à exclusão educacional da maioria da população.',
  },
];

export const CAP3_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'cronista_corte',
    title: 'Cronista da Corte',
    desc: 'Completou a 1ª missão histórica no Rio de Janeiro joanino.',
  },
  {
    id: 'olhar_constitucional',
    title: 'Olhar Constitucional',
    desc: 'Acertou de primeira uma análise documental de 1808–1822.',
  },
  {
    id: 'arquivista_1822',
    title: 'Arquivista de 1822',
    desc: 'Coletou todas as 6 fontes históricas do Capítulo 5.',
  },
  {
    id: 'artifice_independencia',
    title: 'Artífice da Independência',
    desc: 'Concluiu todas as 6 missões do Capítulo 5.',
  },
];

export const CAP3_OBSTACLES: ObstacleRect[] = [
  // 6 construções históricas do Capítulo 3 (incluindo a Real Biblioteca)
  ...CAP3_MISSIONS.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
  // Chafariz do Mestre Valentim (Praça do Paço Real)
  {
    x: CAP3_FOUNTAIN.x - CAP3_FOUNTAIN.radius,
    y: CAP3_FOUNTAIN.y - CAP3_FOUNTAIN.radius,
    w: CAP3_FOUNTAIN.radius * 2,
    h: CAP3_FOUNTAIN.radius * 2,
  },
  // Baía de Guanabara (águas no sudeste e margem sul-leste)
  { x: 960, y: 560, w: WORLD_W - 960, h: WORLD_H - 560 },
  { x: 740, y: 745, w: WORLD_W - 740, h: WORLD_H - 745 },
  // Bordas urbanas e jardins tropicais do perímetro
  { x: 0, y: 0, w: WORLD_W, h: 92 },
  { x: 0, y: 0, w: 88, h: WORLD_H },
  { x: WORLD_W - 88, y: 0, w: 88, h: WORLD_H },
  { x: 0, y: WORLD_H - 88, w: WORLD_W, h: 88 },
];

export const CAP3_PALMS: Array<[number, number, number]> = [
  [448, 152, 1.0],
  [828, 152, 1.0],
  [868, 224, 0.94],
  [1128, 174, 1.04],
  [1130, 294, 0.96],
  [442, 336, 0.92],
  [840, 336, 0.92],
  [124, 344, 0.98],
  [124, 468, 0.96],
  [432, 650, 0.95],
  [736, 636, 0.92],
  [124, 738, 1.02],
  [412, 756, 0.96],
];

export const CAP3_LANTERNS: Array<[number, number]> = [
  [482, 326],
  [798, 326],
  [482, 488],
  [798, 488],
  [902, 492],
  [1098, 492],
  [352, 272],
  [352, 654],
  [500, 686],
];

// ============================================================================
// CAPÍTULO 2 — EXPANSÃO, INVASÕES E INTERIORIZAÇÃO (SÉCULOS XVI–XVIII · 1580–1750)
// ============================================================================
export const EXPANSAO_DEFAULT_SAVE_STATE: GameSaveState = {
  score: 0,
  completedMissions: [],
  collectedDocs: [],
  firstTryWins: [],
  missionScores: {},
  achievements: [],
  playerX: 604,
  playerY: 382,
};

export const EXPANSAO_RIVER = {
  y: 444,
  h: 60,
  coastX: 1138,
  westBridgeLeft: 342,
  westBridgeRight: 434,
  eastBridgeLeft: 768,
  eastBridgeRight: 860,
};

export const EXPANSAO_MISSIONS: HistoricalMission[] = [
  {
    id: 'uniao_iberica',
    chapter: 'cap2',
    siteName: 'Posto da União Ibérica',
    shortLabel: 'Posto Ibérico',
    x: 886,
    y: 144,
    w: 174,
    h: 120,
    doorX: 973,
    doorY: 264,
    npc: {
      name: 'Capitão Estevão',
      role: 'Oficial de Guarda Costeira',
      x: 920,
      y: 296,
      coatColor: '#6b2520',
      accentColor: '#eab338',
      hatColor: '#241715',
      skinTone: '#e2b68a',
      speech:
        'Atenção à linha do horizonte! Sou o Capitão Estevão, oficial de guarda costeira durante a União Ibérica. Desde 1580, Portugal e Espanha obedecem ao mesmo rei Habsburgo — os limites de Tordesilhas perderam força prática no sertão, mas agora precisamos vigiar a costa contra navios de inimigos da Espanha. Leia esta provisão!',
    },
    context:
      'Entre 1580 e 1640, a crise sucessória portuguesa levou à União Ibérica: Portugal e seu império ultramarino passaram ao domínio dos reis espanhóis da dinastia Habsburgo (a começar por Filipe II). Na América Portuguesa, isso suspendeu na prática a linha do Tratado de Tordesilhas — facilitando o avanço para o interior e a Amazônia —, mas também expôs a colônia aos ataques de potências inimigas da Espanha, como os Países Baixos.',
    sourceTitle: 'Provisão de Defesa Costeira na União Ibérica (adaptada de registro de 1598)',
    sourceQuote:
      '“Estando reunidas as Coroas de Portugal e de Castela sob um só monarca em Madri, já não impedem os antigos marcos de Tordesilhas o avanço de expedições pelo sertão e pelos rios do Norte; contudo, redobrem-se as vigias nos portos do Brasil, pois as frotas inimigas de Espanha — sobretudo as das Províncias Unidas holandesas — ameaçam tomar nossos engenhos e embarcações.”',
    historicalHint:
      'Relacione os dois efeitos simultâneos da união das coroas ibéricas (1580–1640): o que aconteceu com a antiga fronteira de Tordesilhas no interior da América e por que a colônia passou a ser alvo de ataques estrangeiros no litoral?',
    question:
      'Com base na provisão, quais foram duas consequências diretas da União Ibérica (1580–1640) para a América Portuguesa?',
    options: [
      'A imediata independência política do Brasil frente à Europa e o encerramento definitivo de qualquer expansão territorial para o oeste.',
      'A perda de efeito prático dos limites do Tratado de Tordesilhas — favorecendo a interiorização — e a inclusão da colônia nos conflitos contra inimigos da Espanha, como os holandeses.',
      'A entrega pacífica de todos os engenhos do Nordeste à Inglaterra e a proibição de navegar pelos rios do interior sul-americano.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Durante a União Ibérica o Brasil continuou colônia, agora sob monarcas espanhóis Habsburgo, e a expansão territorial para o interior ganhou impulso. Releia a fonte e tente novamente!',
      '',
      'A fonte destaca justamente o temor de ataques de potências inimigas da Espanha (como as Províncias Unidas holandesas) e o avanço pelo sertão e rios do Norte. Tente outra alternativa!',
    ],
    successFeedback:
      'Análise precisa! Sob a União Ibérica (1580–1640), a unificação dinástica sob os Habsburgo relativizou na prática o Tratado de Tordesilhas e envolveu a América Portuguesa nos conflitos europeus contra inimigos da Espanha.',
    conceptTitle: 'União Ibérica (1580–1640) e Queda Prática de Tordesilhas',
    conceptSummary:
      'Com a unificação das coroas de Portugal e Espanha sob os Habsburgo (1580–1640), a linha de Tordesilhas perdeu rigor prático, estimulando a expansão luso-brasileira pelo interior e Amazônia. Em contrapartida, a colônia tornou-se alvo de potências inimigas da Espanha, especialmente os holandeses.',
  },
  {
    id: 'recife_holandes',
    chapter: 'cap2',
    siteName: 'Forte e Porto do Recife',
    shortLabel: 'Forte do Recife',
    x: 888,
    y: 574,
    w: 186,
    h: 122,
    doorX: 981,
    doorY: 696,
    npc: {
      name: 'Mestre Hendrik',
      role: 'Construtor no Recife Holandês',
      x: 926,
      y: 726,
      coatColor: '#233b54',
      accentColor: '#e88c30',
      hatColor: '#1a2838',
      skinTone: '#e8c29d',
      speech:
        'Bem-vindo ao cais da Cidade Maurícia! Sou Mestre Hendrik, construtor no Recife durante o século XVII. Sob o governo de Maurício de Nassau, erguemos pontes, canais e sobrados, e até sinagogas e cultos protestantes conviveram com igrejas católicas — mas, após a partida do conde, a Companhia das Índias Ocidentais passou a cobrar as dívidas dos engenhos sem trégua. Veja este relato!',
    },
    context:
      'Interessada no controle do comércio açucareiro após o bloqueio imposto pela União Ibérica, a Companhia das Índias Ocidentais (WIC) ocupou Pernambuco e áreas vizinhas (1630–1654). O governo de Maurício de Nassau (1637–1644) promoveu reformas urbanas no Recife, trouxe artistas e cientistas, financiou engenhos e praticou relativa tolerância religiosa. Após sua demissão, a cobrança implacável das dívidas pela WIC desencadeou a Insurreição Pernambucana.',
    sourceTitle: 'Crônica sobre Mauritsstad e a Crise com a WIC (adaptada de relatos de 1644–1645)',
    sourceQuote:
      '“Nos anos do Conde Maurício de Nassau, o Recife ganhou pontes, jardins e relativa tolerância entre católicos, calvinistas e judeus, enquanto empréstimos da Companhia das Índias Ocidentais reerguiam os engenhos. Retirado Nassau, porém, os diretores da Companhia exigiram o pagamento imediato das dívidas com penhora de lavouras, acendendo entre senhores de engenho e moradores a rebelião armada da Insurreição Pernambucana.”',
    historicalHint:
      'Observe a virada descrita na crônica: compare a política conciliadora e urbanizadora de Maurício de Nassau com a atitude da Companhia das Índias Ocidentais (WIC) após sua saída, e identifique o que detonou a Insurreição Pernambucana.',
    question:
      'De acordo com a fonte, como evoluiu o domínio holandês em Pernambuco entre o governo de Maurício de Nassau e a Insurreição Pernambucana?',
    options: [
      'A WIC proibiu a produção de açúcar no Nordeste e destruiu o porto do Recife desde o início da ocupação, impedindo qualquer acordo com os senhores de engenho.',
      'Maurício de Nassau promoveu reformas urbanas, crédito e relativa tolerância religiosa, mas sua saída e a cobrança rigorosa das dívidas pela WIC precipitaram a Insurreição Pernambucana.',
      'Os holandeses entregaram voluntariamente Pernambuco a Portugal em 1637 sem conflitos armados ou disputas econômicas.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O grande objetivo da Companhia das Índias Ocidentais era exatamente lucrar com o açúcar nordestino — por isso Nassau concedeu empréstimos aos engenhos e urbanizou o Recife. Releia a crônica e tente novamente!',
      '',
      'A expulsão holandesa (1654) resultou de anos de conflito na Insurreição Pernambucana, motivada sobretudo pela cobrança das dívidas e tensões fiscais após a saída de Nassau. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente leitura! O período de Nassau combinou urbanização, patrocínio artístico-científico e relativa tolerância religiosa, mas a cobrança implacável das dívidas pela WIC após 1644 uniu forças locais na Insurreição Pernambucana até a expulsão em 1654.',
    conceptTitle: 'Invasões Holandesas, Governo de Nassau e Insurreição Pernambucana',
    conceptSummary:
      'Entre 1630 e 1654, a Companhia das Índias Ocidentais (WIC) ocupou o Nordeste açucareiro. Sob Maurício de Nassau, o Recife recebeu obras urbanas, artistas e relativa tolerância religiosa; após sua saída, a cobrança rigorosa das dívidas aos senhores de engenho desencadeou a Insurreição Pernambucana.',
  },
  {
    id: 'acampamento_sertanista',
    chapter: 'cap2',
    siteName: 'Trilha e Acampamento Sertanista',
    shortLabel: 'Acampamento Sertanista',
    x: 132,
    y: 144,
    w: 174,
    h: 118,
    doorX: 219,
    doorY: 262,
    npc: {
      name: 'Guia Bartolomeu',
      role: 'Sertanista de Piratininga',
      x: 274,
      y: 294,
      coatColor: '#6f4b28',
      accentColor: '#d9b574',
      hatColor: '#3b2513',
      skinTone: '#d7a677',
      speech:
        'Aproxime-se do fogo enquanto descansamos! Sou o Guia Bartolomeu, sertanista partido de São Paulo de Piratininga. Muitos falam de nossas jornadas pelo interior como simples aventuras, mas cada expedição tem encomenda clara: umas capturam indígenas à força, outras são pagas por governadores para destruir quilombos e outras buscam veios de ouro. Leia este termo!',
    },
    context:
      'Enquanto as Entradas eram expedições oficiais financiadas pela Coroa, as Bandeiras foram empreendimentos privados organizados sobretudo a partir de São Paulo de Piratininga. Elas assumiram três frentes principais: o bandeirismo de apresamento (captura violenta e escravização de indígenas), o sertanismo de contrato (força armada contratada para reprimir quilombos, como Palmares, e povos indígenas) e o bandeirismo prospector (busca por metais preciosos).',
    sourceTitle: 'Termo de Expedição Sertanista de São Paulo de Piratininga (adaptado do séc. XVII)',
    sourceQuote:
      '“Partem desta vila de São Paulo de Piratininga diversas bandeiras sertão adentro: umas dedicadas ao apresamento de indígenas para o trabalho forçado nas lavouras; outras contratadas por governadores e senhores para combater quilombos e povos nativos resistentes; e ainda outras empenhadas em sondar ribeirões à procura de ouro e pedras preciosas.”',
    historicalHint:
      'Repare que o documento desmonta a visão romantizada do bandeirante como "herói pacífico": identifique os três objetivos concretos listados (apresamento, contrato armado e busca por metais) e o impacto violento sobre indígenas e quilombolas.',
    question:
      'Com base no termo de expedição, como a historiografia analisa a atuação das Bandeiras partidas de São Paulo de Piratininga no período colonial?',
    options: [
      'Como viagens exclusivamente científicas e pacíficas que respeitavam a autonomia dos povos indígenas e dos quilombos no interior.',
      'Como expedições privadas marcadas pela violência e por interesses econômicos distintos: apresamento de indígenas, sertanismo de contrato contra quilombos e povos nativos, e busca por metais preciosos.',
      'Como expedições oficiais da Coroa espanhola voltadas apenas à demarcação pacífica de fronteiras marítimas no litoral.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O documento mostra exatamente o caráter violento dessas expedições, que capturavam indígenas para trabalho forçado e eram contratadas para destruir quilombos e aldeias. Releia a fonte e tente novamente!',
      '',
      'As bandeiras eram empreendimentos privados organizados sobretudo na capitania de São Vicente (São Paulo de Piratininga) rumo ao interior — diferindo das Entradas oficiais da Coroa. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente análise crítica! Embora tenham ampliado o conhecimento geográfico do interior, as bandeiras combinaram o bandeirismo de apresamento, o sertanismo de contrato (repressão a quilombos e povos nativos) e a busca por metais preciosos, com grave violência contra indígenas e africanos.',
    conceptTitle: 'Entradas, Bandeiras e Sertanismo de Contrato',
    conceptSummary:
      'Partindo sobretudo de São Paulo de Piratininga, as Bandeiras (expedições privadas, distintas das Entradas oficiais) atuaram no apresamento violento de indígenas, no sertanismo de contrato (repressão a quilombos e povos indígenas) e na prospecção de metais preciosos, ampliando a interiorização colonial.',
  },
  {
    id: 'missao_jesuitica',
    chapter: 'cap2',
    siteName: 'Aldeamento e Missão Jesuítica',
    shortLabel: 'Missão Jesuítica',
    x: 508,
    y: 128,
    w: 174,
    h: 126,
    doorX: 595,
    doorY: 254,
    npc: {
      name: 'Padre Gaspar',
      role: 'Missionário da Redução',
      x: 650,
      y: 286,
      coatColor: '#262124',
      accentColor: '#f4e6c7',
      hatColor: '#1a1618',
      skinTone: '#e3ba92',
      speech:
        'A paz esteja convosco! Sou Padre Gaspar, missionário neste aldeamento jesuítico do século XVII. Aqui erguemos igreja, oficinas e roças comunitárias para catequizar os povos nativos, o que provoca forte conflito com colonos e bandeirantes que querem escravizá-los — mas muitos indígenas também resistem às nossas regras ou negociam sua permanência. Leia esta carta!',
    },
    context:
      'As missões ou reduções jesuíticas reuniram milhares de indígenas em aldeamentos organizados em torno da igreja, das oficinas e das lavouras comunitárias. Embora os jesuítas se opusessem à escravização direta promovida por colonos e bandeirantes — gerando intensos conflitos pela mão de obra nativa —, as missões também promoviam profunda reorganização cultural e religiosa, diante da qual os povos indígenas desenvolveram variadas estratégias de resistência e negociação.',
    sourceTitle: 'Carta de Missionário Jesuíta sobre as Reduções e os Colonos (adaptada do séc. XVII)',
    sourceQuote:
      '“Nos aldeamentos da Companhia de Jesus organizamos o trabalho das roças, a doutrina cristã e os novos costumes segundo os sinos da igreja, o que acende a ira de colonos e bandeirantes desejosos de cativar esses braços. Ainda assim, não poucos indígenas abandonam a redução, conservam ritos ancestrais ou resistem às regras impostas pelos padres.”',
    historicalHint:
      'Observe as duas dimensões presentes na carta: o choque de interesses entre jesuítas e colonos/bandeirantes pelo controle dos indígenas e, ao mesmo tempo, o fato de a catequese impor mudanças culturais que geravam resistência indígena.',
    question:
      'De acordo com a carta missionária, qual foi o papel histórico das missões jesuíticas e como os povos indígenas reagiram a esse processo?',
    options: [
      'As missões preservaram integralmente todas as religiões e modos de vida nativos sem qualquer interferência cultural ou conflito com colonos.',
      'As missões atuaram na catequese e na reorganização cultural e laboral dos indígenas, gerando disputas com colonos e bandeirantes pela mão de obra nativa e suscitando fugas, negociações e resistência indígena.',
      'Os jesuítas e os bandeirantes mantiveram uma aliança permanente para vender os indígenas aldeados aos engenhos do litoral.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'A carta mostra que os aldeamentos impunham novos costumes, disciplina dos sinos e doutrina cristã, e enfrentavam forte oposição de colonos e bandeirantes. Releia a fonte e tente novamente!',
      '',
      'Ao contrário, houve intenso conflito entre jesuítas e bandeirantes/colonos justamente pela disputa sobre o controle da população indígena — incluindo ataques bandeirantes às missões. Tente outra alternativa!',
    ],
    successFeedback:
      'Interpretação madura e equilibrada! As missões jesuíticas disputaram o controle dos indígenas com colonos e bandeirantes, mas também impuseram reorganização cultural e religiosa — frente à qual os povos indígenas mantiveram protagonismo, resistência e negociação.',
    conceptTitle: 'Missões Jesuíticas, Catequese e Resistência Indígena',
    conceptSummary:
      'Nos aldeamentos (reduções), os jesuítas reorganizaram a cultura, a religião e o trabalho de grupos indígenas, entrando em conflito com colonos e bandeirantes que buscavam escravizá-los. Os povos indígenas não foram passivos, respondendo com fugas, preservação de saberes, negociações e lutas.',
  },
  {
    id: 'curral_fluvial',
    chapter: 'cap2',
    siteName: 'Curral do Sertão e Porto Fluvial',
    shortLabel: 'Curral e Porto Fluvial',
    x: 504,
    y: 582,
    w: 186,
    h: 116,
    doorX: 597,
    doorY: 698,
    npc: {
      name: 'Vaqueiro Teodoro',
      role: 'Trabalhador do Sertão',
      x: 654,
      y: 726,
      coatColor: '#8f5327',
      accentColor: '#e6c88a',
      hatColor: '#593215',
      skinTone: '#b87e4e',
      speech:
        'Chegue perto da cerca e das canoas do rio! Sou o Vaqueiro Teodoro. Quem pensa que a colônia era só cana-de-açúcar no litoral não conhece os caminhos do interior: pelo vale do Rio São Francisco avançam nossos currais de gado — tocados sobretudo por vaqueiros livres e indígenas —, enquanto pelos rios amazônicos descem canoas carregadas de cacau, cravo e castanhas. Leia este relato!',
    },
    context:
      'Para além da faixa litorânea açucareira, duas atividades econômicas impulsionaram a interiorização da América Portuguesa: a pecuária extensiva — que avançou pelo interior nordestino e pelo vale do Rio São Francisco ("Rio dos Currais") abastecendo os engenhos com carne, couro e animais de tração, com grande participação de vaqueiros livres e indígenas — e a coleta das "Drogas do Sertão" na Amazônia (cacau, cravo, canela, guaraná, castanha e plantas medicinais), sustentada pelo saber e trabalho indígenas.',
    sourceTitle: 'Relato sobre os Currais do São Francisco e as Drogas do Sertão (adaptado dos sécs. XVII–XVIII)',
    sourceQuote:
      '“Afastados das terras de cana por ordem régia, os currais de gado multiplicaram-se pelo vale do Rio São Francisco sob os cuidados de vaqueiros livres e trabalhadores indígenas, fornecendo bois de tração, carne e couro aos engenhos; ao mesmo tempo, no vale amazônico, expedições fluviais recolhem com braços indígenas as chamadas Drogas do Sertão — cacau, cravo, baunilha e castanhas — muito procuradas na Europa.”',
    historicalHint:
      'Compare a economia açucareira litorânea com as duas atividades descritas na fonte (pecuária no vale do São Francisco e extração das "Drogas do Sertão" na Amazônia), observando tanto a ocupação do interior quanto os trabalhadores envolvidos.',
    question:
      'Segundo o relato, de que maneira a pecuária sertaneja e a extração das "Drogas do Sertão" contribuíram para a formação do território colonial?',
    options: [
      'Restringiram o povoamento colonial apenas às cidades portuárias do litoral atlântico, impedindo a ocupação do interior nordestino e amazônico.',
      'Promoveram a interiorização econômica para além do açúcar: a pecuária avançou pelo vale do Rio São Francisco com vaqueiros livres e indígenas, enquanto a coleta das Drogas do Sertão ocupou os rios amazônicos com trabalho indígena.',
      'Substituíram totalmente o trabalho indígena e dos vaqueiros livres por fábricas têxteis mecanizadas instaladas na floresta amazônica no século XVII.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'A fonte evidencia justamente o movimento para o interior: os currais avançaram pelo vale do São Francisco e as canoas extrativistas percorreram os rios amazônicos. Releia o trecho e tente novamente!',
      '',
      'Não havia fábricas mecanizadas na Amazônia colonial; a economia baseava-se no extrativismo florestal das Drogas do Sertão (com trabalho indígena) e na pecuária extensiva sertaneja. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente leitura! A pecuária no vale do São Francisco e a extração das Drogas do Sertão na Amazônia foram motores decisivos da interiorização colonial, integrando sertão e floresta à economia atlântica com forte presença de vaqueiros livres e povos indígenas.',
    conceptTitle: 'Pecuária Sertaneja e Drogas do Sertão na Amazônia',
    conceptSummary:
      'A interiorização econômica ocorreu para além do açúcar litorâneo: a pecuária extensiva avançou pelo vale do Rio São Francisco (com expressiva presença de vaqueiros livres e indígenas), abastecendo engenhos, enquanto a extração das "Drogas do Sertão" (cacau, cravo, castanhas, ervas) ocupou a bacia amazônica mediante trabalho indígena.',
  },
  {
    id: 'marco_fronteira',
    chapter: 'cap2',
    siteName: 'Marco de Fronteira',
    shortLabel: 'Marco de Fronteira',
    x: 132,
    y: 576,
    w: 162,
    h: 112,
    doorX: 213,
    doorY: 688,
    npc: {
      name: 'Cartógrafo Gusmão',
      role: 'Demarcador Régio de 1750',
      x: 268,
      y: 716,
      coatColor: '#243b4a',
      accentColor: '#f4dfb4',
      hatColor: '#182733',
      skinTone: '#e5be96',
      speech:
        'Observe bem esta pedra limítrofe esculpida! Sou o Cartógrafo Gusmão, demarcador régio nas fronteiras de 1750. O velho meridiano de Tordesilhas já não retrata a realidade: pelo Tratado de Madri, Portugal e Espanha passaram a reconhecer a ocupação efetiva do território — o princípio do "uti possidetis" — e negociaram trocas no Sul. Analise estas cláusulas!',
    },
    context:
      'Após quase dois séculos de expansão pelo interior (pecuária, missões, bandeiras, mineração e Drogas do Sertão), o Tratado de Madri (1750) — articulado pelo diplomata luso-brasileiro Alexandre de Gusmão — substituiu oficialmente a linha de Tordesilhas. Baseado no princípio do "uti possidetis" ("quem possui de fato, possui de direito"), o acordo legitimou a posse portuguesa sobre vastas áreas do interior e da Amazônia, e estabeleceu a troca da Colônia do Sacramento (no Rio da Prata) pelos Sete Povos das Missões (no sul).',
    sourceTitle: 'Cláusulas do Tratado de Madri de 1750 (trecho adaptado)',
    sourceQuote:
      '“Abolida a antiga linha de Tordesilhas, convencionam as Coroas de Portugal e de Espanha demarcar seus domínios na América pelo princípio do ‘uti possidetis’, reconhecendo a cada parte as terras que de fato ocupa. Em compensação territorial no Sul, Portugal cede à Espanha a Colônia do Sacramento no Rio da Prata e recebe o território dos Sete Povos das Missões.”',
    historicalHint:
      'Atente para o significado do princípio latino "uti possidetis" citado no documento ("terras que de fato ocupa") e para os dois territórios do Sul envolvidos na troca diplomática entre Portugal e Espanha em 1750.',
    question:
      'De acordo com as cláusulas de 1750, qual foi a importância do Tratado de Madri para a configuração territorial do Brasil?',
    options: [
      'Restabeleceu rigidamente o meridiano de Tordesilhas, obrigando Portugal a devolver toda a Amazônia e o Centro-Oeste à Espanha.',
      'Substituiu Tordesilhas pelo princípio do "uti possidetis" (ocupação efetiva), legitimando a expansão portuguesa no interior e trocando a Colônia do Sacramento pelos Sete Povos das Missões.',
      'Unificou novamente os reinos de Portugal e Espanha em uma única monarquia ibérica e dissolveu todas as fronteiras sul-americanas.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'O texto afirma logo no início que a antiga linha de Tordesilhas foi abolida, reconhecendo a posse efetiva das terras ocupadas. Releia as cláusulas e tente novamente!',
      '',
      'A União Ibérica havia terminado em 1640; em 1750, Portugal e Espanha negociaram como reinos independentes a demarcação diplomática das fronteiras coloniais. Tente outra alternativa!',
    ],
    successFeedback:
      'Domínio exemplar de geopolítica colonial! O Tratado de Madri (1750) consagrou o princípio do "uti possidetis", dando reconhecimento diplomático à interiorização luso-brasileira e desenhando contornos muito próximos ao mapa atual do Brasil.',
    conceptTitle: 'Tratado de Madri (1750) e Princípio do Uti Possidetis',
    conceptSummary:
      'Assinado em 1750 entre Portugal e Espanha, o Tratado de Madri superou oficialmente Tordesilhas ao adotar o princípio do "uti possidetis" ("quem possui de fato, possui de direito"), legitimando a ocupação portuguesa do interior e trocando a Colônia do Sacramento pelos Sete Povos das Missões.',
  },
];

export const EXPANSAO_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'desbravador_fronteiras',
    title: 'Desbravador de Fronteiras',
    desc: 'Completou a 1ª missão histórica no Capítulo 2.',
  },
  {
    id: 'cronista_recife_sertao',
    title: 'Cronista do Recife e Sertão',
    desc: 'Acertou de primeira uma análise documental dos sécs. XVI–XVIII.',
  },
  {
    id: 'arquivista_missoes',
    title: 'Arquivista das Missões',
    desc: 'Coletou todas as 6 fontes históricas do Capítulo 2.',
  },
  {
    id: 'mestre_uti_possidetis',
    title: 'Mestre do Uti Possidetis',
    desc: 'Concluiu todas as 6 missões do Capítulo 2.',
  },
];

export const EXPANSAO_OBSTACLES: ObstacleRect[] = [
  // 6 locais históricos do Capítulo 2
  ...EXPANSAO_MISSIONS.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
  // Rio navegável horizontal (com aberturas nas 2 pontes de madeira: x 342..434 e x 768..860)
  { x: 0, y: EXPANSAO_RIVER.y, w: EXPANSAO_RIVER.westBridgeLeft, h: EXPANSAO_RIVER.h },
  {
    x: EXPANSAO_RIVER.westBridgeRight,
    y: EXPANSAO_RIVER.y,
    w: EXPANSAO_RIVER.eastBridgeLeft - EXPANSAO_RIVER.westBridgeRight,
    h: EXPANSAO_RIVER.h,
  },
  {
    x: EXPANSAO_RIVER.eastBridgeRight,
    y: EXPANSAO_RIVER.y,
    w: WORLD_W - EXPANSAO_RIVER.eastBridgeRight,
    h: EXPANSAO_RIVER.h,
  },
  // Costa Atlântica na margem leste + bordas de mata nativa do perímetro
  { x: EXPANSAO_RIVER.coastX, y: 0, w: WORLD_W - EXPANSAO_RIVER.coastX, h: WORLD_H },
  { x: 0, y: 0, w: WORLD_W, h: 90 },
  { x: 0, y: 0, w: 86, h: WORLD_H },
  { x: 0, y: WORLD_H - 84, w: WORLD_W, h: 84 },
];

export const EXPANSAO_TREES: Array<[number, number, number]> = [
  [372, 162, 1.02],
  [446, 224, 0.94],
  [736, 164, 1.04],
  [828, 226, 0.92],
  [120, 344, 0.96],
  [270, 404, 0.9],
  [496, 406, 0.92],
  [712, 404, 0.92],
  [1078, 360, 0.95],
  [118, 542, 0.96],
  [316, 616, 0.9],
  [456, 630, 0.92],
  [736, 632, 0.92],
  [1092, 548, 0.94],
  [448, 782, 0.96],
  [746, 782, 0.96],
];

export const EXPANSAO_LANTERNS: Array<[number, number]> = [
  [334, 424],
  [442, 424],
  [760, 424],
  [868, 424],
  [334, 524],
  [442, 524],
  [760, 524],
  [868, 524],
  [870, 294],
  [872, 706],
];

// ============================================================================
// CAPÍTULO 4 — REVOLTAS NATIVISTAS E EMANCIPACIONISTAS (1684–1798)
// ============================================================================
export const REVOLTAS_DEFAULT_SAVE_STATE: GameSaveState = {
  score: 0,
  completedMissions: [],
  collectedDocs: [],
  firstTryWins: [],
  missionScores: {},
  achievements: [],
  playerX: 548,
  playerY: 482,
};

export const REVOLTAS_FOUNTAIN = {
  x: 548,
  y: 422,
  radius: 26,
};

export const REVOLTAS_CANAL = {
  x: 766,
  w: 70,
  northBridgeTop: 290,
  northBridgeBottom: 364,
  southBridgeTop: 574,
  southBridgeBottom: 648,
};

export const REVOLTAS_MISSIONS: HistoricalMission[] = [
  {
    id: 'beckman',
    chapter: 'cap4',
    siteName: 'Armazém do Maranhão',
    shortLabel: 'Armazém do Maranhão',
    x: 138,
    y: 138,
    w: 176,
    h: 118,
    doorX: 226,
    doorY: 256,
    npc: {
      name: 'Mercador Matias',
      role: 'Colono Maranhense (1684)',
      x: 282,
      y: 288,
      coatColor: '#7d4a26',
      accentColor: '#f3d9a4',
      hatColor: '#452612',
      skinTone: '#e2b588',
      speech:
        'Olhe estes sacos mofados e o armazém quase vazio! Sou o Mercador Matias, colono no Maranhão em 1684. A Companhia de Comércio do Maranhão cobra preços absurdos, não traz os africanos escravizados prometidos e ainda disputamos o trabalho indígena com os padres jesuítas. Queremos que El-Rei acabe com esse monopólio — não romper com Portugal! Leia este manifesto!',
    },
    context:
      'A Revolta de Beckman (São Luís do Maranhão, 1684), liderada pelos irmãos Manuel e Tomás Beckman, nasceu da insatisfação de colonos e lavradores contra o monopólio abusivo da Companhia de Comércio do Maranhão — acusada de praticar preços exorbitantes, vender mercadorias deterioradas e descumprir a promessa de abastecer a região com africanos escravizados — somada ao conflito com os jesuítas pelo controle da mão de obra indígena. Por buscar reformas administrativas sem propor independência, é classificada como uma revolta nativista.',
    sourceTitle: 'Queixa dos Colonos do Maranhão contra o Estanco (adaptada de registro de 1684)',
    sourceQuote:
      '“Contra a tirania do estanco da Companhia de Comércio do Maranhão — que vende panos e ferramentas a preços abusivos, descumpre o fornecimento de braços prometidos e agrava nossa disputa com os padres jesuítas sobre os indígenas — erguemo-nos em nome do bem comum da capitania, suplicando a Sua Majestade o fim desse monopólio sem jamais negar lealdade à Coroa portuguesa.”',
    historicalHint:
      'Observe os dois fatores que motivaram o levante (o monopólio da Companhia de Comércio e o conflito com os jesuítas pelo trabalho indígena) e repare na parte final do texto: os revoltosos desejavam separar-se de Portugal ou pressionar o rei por mudanças locais?',
    question:
      'Com base na fonte de 1684, por que a Revolta de Beckman é caracterizada como uma revolta nativista?',
    options: [
      'Porque propôs a criação de uma república independente no Maranhão e a abolição imediata de todo tipo de trabalho compulsório.',
      'Porque contestou abusos locais — o monopólio da Companhia de Comércio do Maranhão e o conflito com jesuítas pela mão de obra indígena — sem propor a separação política em relação a Portugal.',
      'Porque foi organizada pelos diretores da Companhia de Comércio para impedir que os colonos maranhenses pagassem impostos à Coroa.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Repare no final da queixa: os colonos reafirmam lealdade à Coroa e não propõem república nem abolição — buscavam derrubar o monopólio comercial e acessar mão de obra. Releia e tente novamente!',
      '',
      'Os revoltosos agiram justamente contra o monopólio ("estanco") da Companhia de Comércio do Maranhão, chegando a saquear seus armazéns. Tente outra alternativa!',
    ],
    successFeedback:
      'Leitura precisa! A Revolta de Beckman (1684) foi um movimento nativista: reagiu ao monopólio abusivo da Companhia de Comércio e às disputas pela mão de obra indígena com os jesuítas, mas sem projeto de independência frente à metrópole.',
    conceptTitle: 'Revolta de Beckman (1684) e o Caráter Nativista',
    conceptSummary:
      'Deflagrada no Maranhão em 1684, a Revolta de Beckman contestou o monopólio abusivo da Companhia de Comércio do Maranhão, a escassez de abastecimento e o conflito com jesuítas pela mão de obra indígena. Por reivindicar mudanças locais sem propor independência, exemplifica as revoltas nativistas.',
  },
  {
    id: 'emboabas',
    chapter: 'cap4',
    siteName: 'Arraial do Rio das Mortes',
    shortLabel: 'Rio das Mortes',
    x: 458,
    y: 132,
    w: 178,
    h: 118,
    doorX: 547,
    doorY: 250,
    npc: {
      name: 'Minerador Bento',
      role: 'Faiscador das Minas (1708)',
      x: 604,
      y: 282,
      coatColor: '#6d4c2c',
      accentColor: '#e5b84b',
      hatColor: '#3f2814',
      skinTone: '#d9a778',
      speech:
        'A pólvora ainda cheira forte nestas margens! Sou o Minerador Bento, faiscador no Arraial do Rio das Mortes entre 1707 e 1709. Os bandeirantes paulistas exigiam exclusividade sobre as lavras que descobriram, enquanto milhares de forasteiros — chamados de "emboabas" — disputaram as minas à força. E quem saiu fortalecida com o conflito foi a própria Coroa! Leia este relato!',
    },
    context:
      'A Guerra dos Emboabas (1707–1709) colocou em confronto os bandeirantes paulistas (que reivindicavam exclusividade sobre as jazidas de ouro que haviam descoberto) e os chamados "emboabas" (forasteiros portugueses e colonos vindos de outras regiões, liderados por Manuel Nunes Viana). Após a derrota dos paulistas — marcada por episódios sangrentos como o Capão da Traição, perto do Rio das Mortes —, a Coroa interveio diretamente: criou a Capitania de São Paulo e Minas de Ouro (1709), fundou vilas régias e reforçou a cobrança do quinto.',
    sourceTitle: 'Relato sobre os Combates nas Minas e a Intervenção Régia (adaptado de 1709)',
    sourceQuote:
      '“Reivindicavam os paulistas a posse exclusiva das lavras que primeiro descobriram, ao passo que multidões de forasteiros — ditos emboabas — acorriam de Portugal e da Bahia para disputar o ouro e o abastecimento. Após sangrentos combates no Rio das Mortes, interveio El-Rei: separou São Paulo e Minas de Ouro em nova capitania, instalou autoridades régias e apertou a arrecadação do quinto.”',
    historicalHint:
      'Identifique os dois grupos que disputavam as lavras (paulistas x emboabas) e observe atentamente qual foi o resultado administrativo e fiscal trazido pela intervenção da Coroa Portuguesa ao final do conflito.',
    question:
      'Segundo o relato, qual foi a causa central da Guerra dos Emboabas (1707–1709) e sua principal consequência administrativa?',
    options: [
      'A disputa entre paulistas e forasteiros ("emboabas") pelo controle das jazidas auríferas, que levou a Coroa a criar a Capitania de São Paulo e Minas de Ouro e reforçar a cobrança do quinto.',
      'Uma aliança armada entre paulistas e emboabas para declarar a independência imediata de Minas Gerais frente a Portugal em 1709.',
      'A proibição definitiva da entrada de qualquer minerador português nas Minas Gerais e a entrega das lavras ao controle exclusivo dos paulistas.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'A Guerra dos Emboabas não buscou a independência de Portugal; foi uma disputa interna entre grupos coloniais pelo controle das jazidas, que acabou ampliando a presença fiscal da Coroa. Tente novamente!',
      'O resultado foi o inverso: os paulistas foram derrotados nas Minas, muitos partiram para descobrir ouro em Goiás e Mato Grosso, e a Coroa assumiu o controle direto da região. Tente outra alternativa!',
    ],
    successFeedback:
      'Análise certeira! A Guerra dos Emboabas (1707–1709) opôs paulistas e forasteiros ("emboabas") pelo controle das minas, resultando na derrota paulista, na criação da Capitania de São Paulo e Minas de Ouro e no reforço fiscal do quinto.',
    conceptTitle: 'Guerra dos Emboabas (1707–1709) e Controle Régio nas Minas',
    conceptSummary:
      'Conflito nativista entre bandeirantes paulistas e forasteiros ("emboabas") pelo domínio das jazidas auríferas. A derrota dos paulistas levou a Coroa Portuguesa a intervir diretamente, criando a Capitania de São Paulo e Minas de Ouro (1709) e intensificando a cobrança do quinto.',
  },
  {
    id: 'mascates',
    chapter: 'cap4',
    siteName: 'Ponte e Praça de Olinda/Recife',
    shortLabel: 'Olinda e Recife',
    x: 912,
    y: 142,
    w: 184,
    h: 120,
    doorX: 1004,
    doorY: 262,
    npc: {
      name: 'Comerciante Artur',
      role: 'Mercador Recifense (1710)',
      x: 948,
      y: 294,
      coatColor: '#25425e',
      accentColor: '#f3d9a4',
      hatColor: '#192b3d',
      skinTone: '#e6be94',
      speech:
        'A ponte está guardada de ambos os lados! Sou o Comerciante Artur, mercador no Recife em 1710. Os senhores de engenho de Olinda — muitos deles endividados conosco desde a queda do açúcar — nos chamam de "mascates" e não aceitam que o Recife tenha recebido autonomia de vila e pelourinho próprio. Veja este despacho!',
    },
    context:
      'Na Guerra dos Mascates (Pernambuco, 1710–1711), enfrentaram-se a aristocracia açucareira de Olinda — enfraquecida pela concorrência antilhana e endividada — e os comerciantes portugueses do Recife (chamados pejorativamente de "mascates"), que prosperavam com o crédito e o comércio portuário. O estopim foi a decisão da Coroa de elevar o Recife à condição de vila autônoma (1709–1710), retirando-o da subordinação política e fiscal da Câmara de Olinda.',
    sourceTitle: 'Despacho sobre a Elevação do Recife à Vila e o Conflito com Olinda (adaptado de 1710)',
    sourceQuote:
      '“Ao erguer-se o pelourinho que consagra o Recife como vila autônoma, livre da jurisdição da Câmara de Olinda, irrompeu a cólera dos senhores de engenho olindenses — já ressentidos pelas dívidas contraídas junto aos mercadores portugueses do porto, a quem apelidam de ‘mascates’. Ambos os lados apelam ao arbítrio de El-Rei para preservar seus privilégios.”',
    historicalHint:
      'Compare a situação econômica e política das duas elites locais (senhores de engenho endividados de Olinda versus comerciantes portugueses credores do Recife) e identifique qual ato político serviu de estopim em 1710.',
    question:
      'De acordo com o despacho, o que opôs Olinda e Recife na Guerra dos Mascates (1710–1711)?',
    options: [
      'A disputa entre senhores de engenho endividados de Olinda e comerciantes portugueses ("mascates") do Recife, agravada pela elevação do Recife à condição de vila autônoma.',
      'Uma revolta conjunta de olindenses e recifenses para expulsar os portugueses e proclamar uma república independente em Pernambuco.',
      'Um conflito religioso entre holandeses calvinistas de Olinda e missionários jesuítas instalados no porto do Recife.',
    ],
    correctIndex: 0,
    wrongFeedback: [
      '',
      'Os dois grupos lutaram entre si — e não unidos contra Portugal —, recorrendo ambos à intervenção do rei para manter seus interesses locais. Releia o despacho e tente novamente!',
      'Os holandeses já haviam sido expulsos de Pernambuco em 1654; em 1710–1711 o confronto ocorreu entre a aristocracia açucareira olindense e os mercadores portugueses do Recife. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente interpretação! A Guerra dos Mascates (1710–1711) expressou o choque entre o poder tradicional dos senhores de engenho de Olinda e a ascensão dos comerciantes portugueses do Recife após a elevação do Recife à condição de vila.',
    conceptTitle: 'Guerra dos Mascates (1710–1711): Olinda versus Recife',
    conceptSummary:
      'Conflito nativista em Pernambuco entre os senhores de engenho endividados de Olinda e os comerciantes portugueses ("mascates") do Recife. O estopim foi a elevação do Recife à condição de vila autônoma com Câmara própria, consolidada posteriormente pela Coroa.',
  },
  {
    id: 'vila_rica',
    chapter: 'cap4',
    siteName: 'Casa de Fundição de Vila Rica',
    shortLabel: 'Vila Rica (1720)',
    x: 912,
    y: 546,
    w: 184,
    h: 122,
    doorX: 1004,
    doorY: 668,
    npc: {
      name: 'Tropeiro Filipe',
      role: 'Condutor de Cargas em Vila Rica (1720)',
      x: 948,
      y: 698,
      coatColor: '#5e3d24',
      accentColor: '#e8a83a',
      hatColor: '#362010',
      skinTone: '#d6a476',
      speech:
        'As ruas de Vila Rica ferveram nesta noite de 1720! Sou o Tropeiro Filipe, condutor de cargas pelas estradas das Minas. A Coroa quer instalar as Casas de Fundição e proibir que o ouro em pó circule no comércio diário — e o povo se levantou ao lado de Filipe dos Santos contra esse arrocho fiscal! Leia este registro da devassa!',
    },
    context:
      'A Revolta de Vila Rica (ou Revolta de Filipe dos Santos, 1720) explodiu em Minas Gerais quando a Coroa Portuguesa determinou a implantação das Casas de Fundição e a proibição da circulação do ouro em pó, para garantir a cobrança rigorosa do quinto (20%). Liderados por mineradores e pelo tropeiro Filipe dos Santos, os revoltosos exigiram a suspensão das Casas de Fundição e a redução de tributos. O governador Conde de Assumar reagiu com violência: mandou incendiar o Morro da Queimada e executar sumariamente Filipe dos Santos.',
    sourceTitle: 'Registro sobre o Levante de Vila Rica e a Repressão do Conde de Assumar (adaptado de 1720)',
    sourceQuote:
      '“Marchou grande multidão por Vila Rica, sob a voz do tropeiro Filipe dos Santos e de mineradores insatisfeitos, exigindo a suspensão das Casas de Fundição e o direito de circular ouro em pó sem novo arrocho fiscal. Fingindo negociar, o governador Conde de Assumar reuniu tropas, incendiou moradias no Morro da Queimada e mandou executar Filipe dos Santos como exemplo às Minas.”',
    historicalHint:
      'Atente para o alvo concreto da revolta de 1720 (as Casas de Fundição e a proibição do ouro em pó) e para a resposta violenta do governador Conde de Assumar para impor a autoridade fiscal da Coroa.',
    question:
      'Com base no registro de 1720, o que motivou a Revolta de Vila Rica (de Filipe dos Santos) e como a Coroa reagiu?',
    options: [
      'A exigência dos mineradores pela abolição imediata da escravidão africana, atendida pacificamente pelo governador Conde de Assumar.',
      'O protesto de mineradores e de Filipe dos Santos contra a instalação das Casas de Fundição, a proibição do ouro em pó e o rigor fiscal — reprimido violentamente pelo Conde de Assumar.',
      'A recusa de Vila Rica em aceitar o fim do domínio holandês em Pernambuco, resultando na abertura de livre comércio com a França.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'A Revolta de Vila Rica de 1720 foi um movimento nativista antifiscal focado nas Casas de Fundição e no ouro em pó, e sua repressão foi brutal. Releia o trecho e tente novamente!',
      '',
      'Em 1720 o foco do conflito era o rigor tributário português nas Minas Gerais (Casas de Fundição e cobrança do quinto), e não o domínio holandês do século anterior. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente leitura! A Revolta de Vila Rica (1720) reagiu à implantação das Casas de Fundição e à proibição do ouro em pó, sendo duramente esmagada pelo Conde de Assumar com a execução de Filipe dos Santos e a instalação definitiva do fisco régio.',
    conceptTitle: 'Revolta de Vila Rica / Filipe dos Santos (1720)',
    conceptSummary:
      'Movimento nativista em Minas Gerais liderado por mineradores e por Filipe dos Santos contra a implantação das Casas de Fundição, a proibição do ouro em pó e o arrocho fiscal português. Foi brutalmente reprimida pelo Conde de Assumar, que mandou executar Filipe dos Santos e instalar as fundições.',
  },
  {
    id: 'inconfidencia',
    chapter: 'cap4',
    siteName: 'Sobrado dos Letrados',
    shortLabel: 'Sobrado dos Letrados',
    x: 456,
    y: 556,
    w: 184,
    h: 120,
    doorX: 548,
    doorY: 676,
    npc: {
      name: 'Bacharel Cláudio',
      role: 'Poeta e Jurista em Vila Rica (1789)',
      x: 606,
      y: 706,
      coatColor: '#3a2736',
      accentColor: '#f6e7c5',
      hatColor: '#231721',
      skinTone: '#e7be96',
      speech:
        'Fale baixo à luz destas velas! Sou o Bacharel Cláudio, poeta e jurista em Vila Rica em 1789. Sob a ameaça da derrama, lemos livros iluministas e a Constituição dos Estados Unidos para sonhar com uma República livre em Minas Gerais — mas, como muitos aqui são senhores de escravos, não há acordo sobre o fim da escravidão. Leia estes autos!',
    },
    context:
      'A Inconfidência Mineira (1789) marcou a passagem das revoltas nativistas para os movimentos emancipacionistas. Articulada por membros da elite ilustrada — poetas, advogados, padres, mineradores e militares, além do alferes Joaquim José da Silva Xavier (Tiradentes) —, foi detonada pela ameaça da derrama (cobrança forçada dos impostos atrasados) e inspirada no Iluminismo e na Independência dos EUA. Propunha uma república independente em Minas Gerais, universidade e incentivo às manufaturas, mas manteve profundas divisões e indefinição quanto à abolição da escravidão.',
    sourceTitle: 'Autos da Devassa da Inconfidência Mineira (trecho adaptado de 1789)',
    sourceQuote:
      '“Indignados pela ameaça da derrama e inspirados nos filósofos iluministas e na recente Independência dos Estados Unidos, reuniram-se bacharéis, padres, proprietários e militares para projetar uma República independente em Minas Gerais, com universidade e manufaturas livres; todavia, entre proprietários de lavras e fazendas, permaneceu indefinida e dividida a questão da liberdade dos escravizados.”',
    historicalHint:
      'Observe o perfil social dos conjurados, suas referências ideológicas (Iluminismo e Independência dos EUA), o objetivo político (independência republicana) e o limite social apontado no final do documento em relação à escravidão.',
    question:
      'Com base nos Autos da Devassa, o que diferencia a Inconfidência Mineira (1789) das revoltas nativistas anteriores e qual era seu principal limite social?',
    options: [
      'Foi uma revolta popular liderada exclusivamente por escravizados que defendia a manutenção da monarquia portuguesa sem independência.',
      'Teve caráter emancipacionista e elitista: motivada pela derrama e inspirada no Iluminismo e nos EUA, propôs uma república independente em Minas Gerais, mas manteve divisões e indefinição quanto ao fim da escravidão.',
      'Reivindicou apenas a reabertura da Companhia de Comércio do Maranhão, sem qualquer influência iluminista ou projeto republicano.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Os inconfidentes de 1789 eram majoritariamente membros da elite ilustrada e propunham uma república independente — não a manutenção da monarquia portuguesa. Releia os autos e tente novamente!',
      '',
      'A Companhia do Maranhão pertence à Revolta de Beckman (1684); em 1789, a Inconfidência Mineira já trazia projeto emancipacionista republicano sob influência iluminista. Tente outra alternativa!',
    ],
    successFeedback:
      'Excelente análise crítica! A Inconfidência Mineira (1789) inaugurou o projeto emancipacionista republicano inspirado no Iluminismo e nos EUA diante da ameaça da derrama, mas seu perfil elitista explica as divisões e indefinições sobre a escravidão.',
    conceptTitle: 'Inconfidência Mineira (1789): Elitismo Ilustrado e Emancipação',
    conceptSummary:
      'Movimento emancipacionista de caráter elitista e ilustrado em Minas Gerais, detonado pela ameaça da derrama e inspirado no Iluminismo e na Independência dos EUA. Propôs uma república independente, universidade e manufaturas, mas manteve indefinição quanto à abolição da escravidão.',
  },
  {
    id: 'conjuracao_baiana',
    chapter: 'cap4',
    siteName: 'Oficina dos Alfaiates',
    shortLabel: 'Oficina dos Alfaiates',
    x: 138,
    y: 554,
    w: 178,
    h: 120,
    doorX: 227,
    doorY: 674,
    npc: {
      name: 'Mestre Lucas',
      role: 'Alfaiate Liberto em Salvador (1798)',
      x: 284,
      y: 706,
      coatColor: '#1f4d3b',
      accentColor: '#f3cf6b',
      hatColor: '#163529',
      skinTone: '#754626',
      speech:
        'Aproxime-se da bancada de tecidos — e veja os papéis manuscritos que amanheceram nos muros de Salvador! Sou Mestre Lucas, alfaiate liberto neste ano de 1798. Diferente dos bacharéis das Minas, aqui somos alfaiates, soldados, negros libertos e cativos: inspirados na França e no Haiti, exigimos República, igualdade sem distinção de cor e o fim imediato da escravidão!',
    },
    context:
      'A Conjuração Baiana (ou Revolta dos Alfaiates, Salvador, 1798) foi um movimento emancipacionista de forte base popular — reunindo alfaiates, soldados, artesãos, negros libertos e escravizados, como João de Deus, Manuel Faustino, Lucas Dantas e Luís Gonzaga das Virgens. Inspirada pelos ideais radicais da Revolução Francesa e pelo impacto da Revolução Haitiana, espalhou boletins ("pasquins") pelas ruas de Salvador defendendo a independência republicana, a abertura dos portos, a igualdade racial e a abolição imediata da escravidão.',
    sourceTitle: 'Boletim Manuscrito ("Pasquim") da Conjuração Baiana (adaptado de agosto de 1798)',
    sourceQuote:
      '“Animai-vos, Povo Bahiense, que está para chegar o tempo feliz da nossa Liberdade: o tempo em que todos seremos irmãos, o tempo em que todos seremos iguais — brancos, pardos e pretos —, sem a tirania da escravidão e sob uma República democrática livre do jugo de Portugal, com comércio aberto a todas as nações.”',
    historicalHint:
      'Compare diretamente o perfil social e as propostas desse boletim de Salvador (1798) com a Inconfidência Mineira (1789): quem participava do movimento e o que ele defendia explicitamente sobre raça e escravidão?',
    question:
      'De acordo com o boletim de 1798, quais características tornam a Conjuração Baiana (Revolta dos Alfaiates) singular entre os movimentos emancipacionistas coloniais?',
    options: [
      'A liderança exclusiva de grandes senhores de engenho defensores do monopólio português e da continuidade da escravidão.',
      'A forte participação popular (alfaiates, soldados, libertos e escravizados) e a influência da Revolução Francesa e Haitiana, defendendo república, igualdade racial e abolição imediata da escravidão.',
      'O objetivo estritamente fiscal de reduzir o preço do sal, sem questionar o domínio português ou a ordem escravista.',
    ],
    correctIndex: 1,
    wrongFeedback: [
      'Os boletins de 1798 expressam exatamente o oposto: uma mobilização popular que pregava igualdade entre brancos, pardos e pretos e o fim imediato da escravidão. Releia o trecho e tente novamente!',
      '',
      'Além de reclamar da carestia e dos tributos, a Conjuração Baiana tinha projeto político e social radical: independência republicana, igualdade racial e abolição da escravidão. Tente outra alternativa!',
    ],
    successFeedback:
      'Síntese brilhante! A Conjuração Baiana (1798) destacou-se pela ampla base popular (alfaiates, soldados, libertos e escravizados) e pelo radicalismo inspirado na Revolução Francesa e Haitiana, exigindo república, igualdade racial e o fim imediato da escravidão.',
    conceptTitle: 'Conjuração Baiana (1798): Base Popular, Igualdade e Abolição',
    conceptSummary:
      'Movimento emancipacionista em Salvador com forte participação popular (alfaiates, soldados, negros libertos e escravizados). Inspirada na Revolução Francesa e na Revolução Haitiana, defendeu a república, a igualdade racial e a abolição imediata da escravidão, sendo duramente reprimida pela Coroa.',
  },
];

export const REVOLTAS_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'cronista_revoltas',
    title: 'Cronista das Revoltas',
    desc: 'Completou a 1ª missão histórica no Capítulo 4.',
  },
  {
    id: 'voz_nativista',
    title: 'Voz Nativista',
    desc: 'Acertou de primeira uma análise documental de 1684–1798.',
  },
  {
    id: 'arquivista_liberdade',
    title: 'Arquivista da Liberdade',
    desc: 'Coletou todas as 6 fontes históricas do Capítulo 4.',
  },
  {
    id: 'guardiao_emancipacao',
    title: 'Guardião da Emancipação',
    desc: 'Concluiu todas as 6 missões do Capítulo 4.',
  },
];

export const REVOLTAS_OBSTACLES: ObstacleRect[] = [
  // 6 locais históricos do Capítulo 4
  ...REVOLTAS_MISSIONS.map((m) => ({ x: m.x, y: m.y, w: m.w, h: m.h })),
  // Chafariz central da Praça das Revoltas
  {
    x: REVOLTAS_FOUNTAIN.x - REVOLTAS_FOUNTAIN.radius,
    y: REVOLTAS_FOUNTAIN.y - REVOLTAS_FOUNTAIN.radius,
    w: REVOLTAS_FOUNTAIN.radius * 2,
    h: REVOLTAS_FOUNTAIN.radius * 2,
  },
  // Canal colonial vertical com aberturas nas 2 pontes de pedra (y 290..364 e y 574..648)
  { x: REVOLTAS_CANAL.x, y: 0, w: REVOLTAS_CANAL.w, h: REVOLTAS_CANAL.northBridgeTop },
  {
    x: REVOLTAS_CANAL.x,
    y: REVOLTAS_CANAL.northBridgeBottom,
    w: REVOLTAS_CANAL.w,
    h: REVOLTAS_CANAL.southBridgeTop - REVOLTAS_CANAL.northBridgeBottom,
  },
  {
    x: REVOLTAS_CANAL.x,
    y: REVOLTAS_CANAL.southBridgeBottom,
    w: REVOLTAS_CANAL.w,
    h: WORLD_H - REVOLTAS_CANAL.southBridgeBottom,
  },
  // Bordas do perímetro urbano/arborizado
  { x: 0, y: 0, w: WORLD_W, h: 90 },
  { x: 0, y: 0, w: 88, h: WORLD_H },
  { x: WORLD_W - 88, y: 0, w: 88, h: WORLD_H },
  { x: 0, y: WORLD_H - 84, w: WORLD_W, h: 84 },
];

export const REVOLTAS_TREES: Array<[number, number, number]> = [
  [372, 168, 1.0],
  [704, 168, 1.02],
  [874, 212, 0.92],
  [1132, 206, 1.0],
  [124, 398, 0.96],
  [342, 412, 0.96],
  [342, 496, 0.92],
  [724, 434, 0.92],
  [878, 436, 0.96],
  [1128, 418, 1.0],
  [1092, 492, 0.92],
  [374, 620, 0.96],
  [1132, 650, 0.98],
  [412, 774, 0.94],
  [892, 774, 0.94],
];

export const REVOLTAS_LANTERNS: Array<[number, number]> = [
  [434, 356],
  [664, 356],
  [434, 492],
  [664, 492],
  [756, 286],
  [846, 286],
  [756, 570],
  [846, 570],
  [354, 296],
  [354, 684],
];

// ============================================================================
// REGISTRO UNIFICADO DE CAPÍTULOS (ORDEM CRONOLÓGICA)
// ============================================================================
export const PLAYABLE_CHAPTER_ORDER: ChapterId[] = ['cap1', 'cap2', 'cap3', 'cap4', 'cap5'];

export const CHAPTERS: Record<ChapterId, ChapterConfig> = {
  cap1: {
    id: 'cap1',
    shortLabel: 'Capítulo 1',
    title: 'Capítulo 1: Os segredos da vila colonial',
    subtitle: 'Açúcar e Sociedade Colonial',
    periodLabel: 'Séculos XVI–XVII',
    centuryBadge: 'Personagem fictício · Contextualizado no século XVII',
    description:
      'Explore uma vila litorânea da América Portuguesa do século XVII, investigando o Pacto Colonial, o engenho açucareiro, o porto atlântico, a Câmara Municipal, o Padroado Régio na Igreja Matriz e a resistência quilombola.',
    defaultPlayerX: DEFAULT_SAVE_STATE.playerX,
    defaultPlayerY: DEFAULT_SAVE_STATE.playerY,
    missions: MISSIONS,
    achievements: ACHIEVEMENTS,
    obstacles: OBSTACLES,
    completionText:
      'Parabéns, explorador(a)! Você investigou todos os 6 espaços da vila colonial, analisou fontes históricas e compreendeu as bases da economia açucareira, do Pacto Colonial, da escravidão, do poder local, do Padroado Régio e da resistência quilombola e indígena.',
    placeNoun: 'na Vila',
  },
  cap2: {
    id: 'cap2',
    shortLabel: 'Capítulo 2',
    title: 'Capítulo 2: Expansão, Invasões e Interiorização',
    subtitle: 'Fronteiras e Conflitos (1580–1750)',
    periodLabel: 'Séculos XVI–XVIII',
    centuryBadge: 'Personagem fictício · Contextualizado nos séculos XVI–XVIII',
    description:
      'Percorra o litoral e as fronteiras da América Portuguesa entre 1580 e 1750, investigando a União Ibérica, o Recife holandês, as Entradas e Bandeiras, as missões jesuíticas, a pecuária e as Drogas do Sertão, e o Tratado de Madri.',
    defaultPlayerX: EXPANSAO_DEFAULT_SAVE_STATE.playerX,
    defaultPlayerY: EXPANSAO_DEFAULT_SAVE_STATE.playerY,
    missions: EXPANSAO_MISSIONS,
    achievements: EXPANSAO_ACHIEVEMENTS,
    obstacles: EXPANSAO_OBSTACLES,
    completionText:
      'Parabéns, explorador(a)! Você desbravou todos os 6 pontos das fronteiras coloniais (1580–1750), analisou fontes sobre a União Ibérica, as Invasões Holandesas, o bandeirismo, as missões jesuíticas, a pecuária sertaneja, as Drogas do Sertão e o Tratado de Madri.',
    placeNoun: 'nas Fronteiras',
  },
  cap3: {
    id: 'cap3',
    shortLabel: 'Capítulo 3',
    title: 'Capítulo 3: Os caminhos do ouro e das Minas',
    subtitle: 'Mineração no Século XVIII',
    periodLabel: 'Século XVIII',
    centuryBadge: 'Personagem fictício · Contextualizado no século XVIII',
    description:
      'Percorra um arraial minerador nas Minas Gerais setecentistas, investigando o ouro de aluvião, a Casa de Fundição, a sociedade urbana, as irmandades leigas e o Barroco Mineiro na Igreja Barroca, a escravidão e a coartação, e as revoltas coloniais.',
    defaultPlayerX: CAP2_DEFAULT_SAVE_STATE.playerX,
    defaultPlayerY: CAP2_DEFAULT_SAVE_STATE.playerY,
    missions: CAP2_MISSIONS,
    achievements: CAP2_ACHIEVEMENTS,
    obstacles: CAP2_OBSTACLES,
    completionText:
      'Parabéns, explorador(a)! Você percorreu todos os 6 locais do arraial minerador do século XVIII, interpretou fontes históricas das Minas Gerais e compreendeu a interiorização colonial, o fisco régio, as irmandades leigas e o Barroco Mineiro, a resistência escrava e os movimentos contestatórios.',
    placeNoun: 'no Arraial',
  },
  cap4: {
    id: 'cap4',
    shortLabel: 'Capítulo 4',
    title: 'Capítulo 4: Revoltas Nativistas e Emancipacionistas',
    subtitle: 'Conflitos Coloniais e Conjurações (1684–1798)',
    periodLabel: '1684–1798',
    centuryBadge: 'Personagem fictício · Contextualizado no período das revoltas (1684–1798)',
    description:
      'Percorra praças, pontes e oficinas coloniais em ebulição entre 1684 e 1798, distinguindo as revoltas nativistas (Beckman, Emboabas, Mascates e Vila Rica) dos projetos emancipacionistas (Inconfidência Mineira e Conjuração Baiana).',
    defaultPlayerX: REVOLTAS_DEFAULT_SAVE_STATE.playerX,
    defaultPlayerY: REVOLTAS_DEFAULT_SAVE_STATE.playerY,
    missions: REVOLTAS_MISSIONS,
    achievements: REVOLTAS_ACHIEVEMENTS,
    obstacles: REVOLTAS_OBSTACLES,
    completionText:
      'Parabéns, explorador(a)! Você investigou todas as 6 revoltas coloniais de 1684 a 1798, distinguindo as contestações nativistas contra monopólios e tributos locais dos projetos emancipacionistas republicanos da Inconfidência Mineira e da Conjuração Baiana.',
    placeNoun: 'nas Praças',
  },
  cap5: {
    id: 'cap5',
    shortLabel: 'Capítulo 5',
    title: 'Capítulo 5: A Corte no Rio e os Caminhos da Independência',
    subtitle: 'Rio de Janeiro Joanino (1808–1822)',
    periodLabel: '1808–1822',
    centuryBadge: 'Personagem fictício · Contextualizado no início do século XIX',
    description:
      'Caminhe pelo Rio de Janeiro sede da Corte Portuguesa entre 1808 e 1822, investigando a Abertura dos Portos, o Reino Unido, a Real Biblioteca, a imprensa e as Cortes do Porto, a escravidão urbana e a Independência conservadora.',
    defaultPlayerX: CAP3_DEFAULT_SAVE_STATE.playerX,
    defaultPlayerY: CAP3_DEFAULT_SAVE_STATE.playerY,
    missions: CAP3_MISSIONS,
    achievements: CAP3_ACHIEVEMENTS,
    obstacles: CAP3_OBSTACLES,
    completionText:
      'Parabéns, explorador(a)! Você percorreu todo o Rio de Janeiro joanino de 1808 a 1822, analisou os 6 documentos da Corte e compreendeu a Abertura dos Portos, o Reino Unido, a Real Biblioteca e a cultura elitizada, os debates na imprensa, a permanência da escravidão urbana e o caráter conservador da Independência.',
    placeNoun: 'no Rio',
  },
};

export const ALL_MISSIONS_BY_ID: Record<MissionId, HistoricalMission> = [
  ...MISSIONS,
  ...EXPANSAO_MISSIONS,
  ...CAP2_MISSIONS,
  ...REVOLTAS_MISSIONS,
  ...CAP3_MISSIONS,
].reduce((acc, m) => {
  acc[m.id] = m;
  return acc;
}, {} as Record<MissionId, HistoricalMission>);

export type ExplorerRankTier = 'none' | 'bronze' | 'silver' | 'gold';

export interface GlobalProgressSummary {
  totalScore: number;
  maxScore: number;
  totalCompleted: number;
  totalMissions: number;
  accuracyPct: number;
  accuracyFormatted: string;
  rankTier: ExplorerRankTier;
  rankMedal: string;
  rankTitle: string;
  rankFullLabel: string;
}

export function formatScorePtBR(value: number): string {
  return value.toLocaleString('pt-BR');
}

export function formatPercentPtBR(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  if (Number.isInteger(rounded)) {
    return `${rounded}%`;
  }
  return `${rounded.toFixed(1).replace('.', ',')}%`;
}

export function getExplorerRankByAccuracy(
  totalCompleted: number,
  accuracyPct: number
): { tier: ExplorerRankTier; medal: string; title: string } {
  if (totalCompleted <= 0) {
    return { tier: 'none', medal: '', title: 'Sem patente' };
  }
  if (accuracyPct >= 95) {
    return { tier: 'gold', medal: '🥇', title: 'Dourada · Mestre Historiador' };
  }
  if (accuracyPct >= 70) {
    return { tier: 'silver', medal: '🥈', title: 'Prata · Pesquisador Histórico' };
  }
  return { tier: 'bronze', medal: '🥉', title: 'Bronze · Aprendiz de Historiador' };
}

export function computeGlobalProgress(allSaves: AllChaptersSave): GlobalProgressSummary {
  const chapterList = Object.values(CHAPTERS);
  let totalScore = 0;
  let maxScore = 0;
  let totalCompleted = 0;
  let totalMissions = 0;

  for (const cfg of chapterList) {
    const save = allSaves[cfg.id];
    totalScore += save?.score ?? 0;
    totalCompleted += save?.completedMissions.length ?? 0;
    totalMissions += cfg.missions.length;
    maxScore += cfg.missions.length * 100;
  }

  // Exact percentage over completed missions: (totalScore / (totalCompleted * 100)) * 100 === totalScore / totalCompleted
  const accuracyPct = totalCompleted > 0 ? totalScore / totalCompleted : 0;
  const accuracyFormatted = formatPercentPtBR(accuracyPct);
  const { tier, medal, title } = getExplorerRankByAccuracy(totalCompleted, accuracyPct);
  const rankFullLabel =
    tier === 'none'
      ? `Sem patente (${accuracyFormatted})`
      : `${medal} ${title} (${accuracyFormatted})`;

  return {
    totalScore,
    maxScore,
    totalCompleted,
    totalMissions,
    accuracyPct,
    accuracyFormatted,
    rankTier: tier,
    rankMedal: medal,
    rankTitle: title,
    rankFullLabel,
  };
}
