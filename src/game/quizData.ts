import { CHAPTERS, PLAYABLE_CHAPTER_ORDER, type GlobalProgressSummary } from './data';
import type { AllChaptersSave, QuizMedalId, QuizSaveState } from './types';

export interface QuizQuestion {
  id: string;
  tema: string;
  dificuldade: 'facil' | 'medio' | 'dificil';
  tipo: 'vf' | 'multipla';
  enunciado: string;
  opcoes: string[];
  correta: number;
  dica: string;
  explicacao: string;
}

export interface QuizLadderStep {
  step: number;
  dificuldade: 'facil' | 'medio' | 'dificil';
  prize: number;
  label: string;
  shortLabel: string;
  isSafeHaven?: boolean;
}

export interface QuizMedalDef {
  id: QuizMedalId;
  title: string;
  desc: string;
}

export const QUIZ_SAFE_HAVEN_STEP = 5;
export const QUIZ_SAFE_HAVEN_PRIZE = 100000;
export const QUIZ_TOP_PRIZE = 1000000;

export const QUIZ_LADDER: QuizLadderStep[] = [
  { step: 1, dificuldade: 'facil', prize: 10000, label: '10 mil réis', shortLabel: '10 mil' },
  { step: 2, dificuldade: 'facil', prize: 25000, label: '25 mil réis', shortLabel: '25 mil' },
  { step: 3, dificuldade: 'facil', prize: 50000, label: '50 mil réis', shortLabel: '50 mil' },
  { step: 4, dificuldade: 'facil', prize: 75000, label: '75 mil réis', shortLabel: '75 mil' },
  {
    step: 5,
    dificuldade: 'medio',
    prize: 100000,
    label: '100 mil réis',
    shortLabel: '100 mil',
    isSafeHaven: true,
  },
  { step: 6, dificuldade: 'medio', prize: 200000, label: '200 mil réis', shortLabel: '200 mil' },
  { step: 7, dificuldade: 'medio', prize: 350000, label: '350 mil réis', shortLabel: '350 mil' },
  { step: 8, dificuldade: 'medio', prize: 500000, label: '500 mil réis', shortLabel: '500 mil' },
  { step: 9, dificuldade: 'dificil', prize: 750000, label: '750 mil réis', shortLabel: '750 mil' },
  {
    step: 10,
    dificuldade: 'dificil',
    prize: 1000000,
    label: '1.000.000 de réis (1 Conto de Réis!)',
    shortLabel: '1 Conto de Réis',
  },
];

export const QUIZ_MEDALS: QuizMedalDef[] = [
  {
    id: 'vencedor_conto_reis',
    title: 'Vencedor do Conto de Réis',
    desc: 'Completou as 10 perguntas de uma rodada do Desafio do Conto de Réis.',
  },
  {
    id: 'estudioso_acervo',
    title: 'Estudioso do Acervo',
    desc: 'Respondeu 100% das questões históricas do acervo do Capítulo 6.',
  },
];

export function formatReisPrize(prize: number, compact = false): string {
  if (prize <= 0) return '0 réis';
  if (prize >= 1000000) {
    return compact ? '1 Conto de Réis' : '1.000.000 de réis (1 Conto de Réis)';
  }
  const thousands = Math.round(prize / 1000);
  return `${thousands.toLocaleString('pt-BR')} mil réis`;
}

export function isChapter6Unlocked(
  globalProgress: GlobalProgressSummary,
  teacherMode = false
): boolean {
  if (teacherMode) return true;
  return (
    globalProgress.totalMissions >= 30 &&
    globalProgress.totalCompleted >= globalProgress.totalMissions &&
    globalProgress.accuracyPct >= 70
  );
}

export interface MedalsCollectionSummary {
  earnedCount: number;
  totalCount: number;
  percentage: number;
}

export function computeMedalsSummary(
  allSaves: AllChaptersSave,
  quizSave: QuizSaveState
): MedalsCollectionSummary {
  const chapterTotal = PLAYABLE_CHAPTER_ORDER.reduce(
    (sum, chapId) => sum + CHAPTERS[chapId].achievements.length,
    0
  );
  const chapterEarned = PLAYABLE_CHAPTER_ORDER.reduce((sum, chapId) => {
    const validIds = new Set(CHAPTERS[chapId].achievements.map((a) => a.id));
    const uniqueEarned = new Set(allSaves[chapId].achievements.filter((id) => validIds.has(id)));
    return sum + uniqueEarned.size;
  }, 0);

  const validQuizIds = new Set(QUIZ_MEDALS.map((m) => m.id));
  const quizEarned = new Set(quizSave.medals.filter((id) => validQuizIds.has(id))).size;

  const totalCount = chapterTotal + QUIZ_MEDALS.length;
  const earnedCount = chapterEarned + quizEarned;
  const percentage = totalCount > 0 ? Math.round((earnedCount / totalCount) * 100) : 0;

  return { earnedCount, totalCount, percentage };
}

export const QUIZ_BANK: QuizQuestion[] = [
  // TEMA 1: PRÉ-COLONIAL (Q001–Q008)
  {
    id: 'Q001',
    tema: 'Pré-Colonial',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'Durante o período pré-colonial (1500–1530), qual foi a principal atividade econômica explorada pelos portugueses no litoral brasileiro?',
    opcoes: [
      'A mineração de ouro em larga escala',
      'A extração do pau-brasil para produção de corante têxtil',
      'O cultivo de café nas regiões serranas',
    ],
    correta: 1,
    dica: 'Pense na árvore nativa cuja madeira avermelhada era muito valorizada na indústria de tecidos da Europa.',
    explicacao:
      'Entre 1500 e 1530, a exploração econômica concentrou-se na extração do pau-brasil, utilizado na Europa para tingir tecidos de vermelho.',
  },
  {
    id: 'Q002',
    tema: 'Pré-Colonial',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado:
      'No período pré-colonial, o trabalho indígena na derrubada e no transporte do pau-brasil era obtido principalmente por meio do escambo, sem uso de moedas.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se de como ocorriam as primeiras trocas entre portugueses e povos nativos no litoral.',
    explicacao:
      'Verdadeiro. Os portugueses ofereciam ferramentas de ferro (como machados e facas), tecidos e miçangas em troca do trabalho indígena no corte e transporte das toras de pau-brasil, prática chamada de escambo.',
  },
  {
    id: 'Q003',
    tema: 'Pré-Colonial',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'Qual documento de 1500 descreveu ao rei D. Manuel I as primeiras impressões sobre as terras encontradas e os povos indígenas?',
    opcoes: [
      'A Carta de Pero Vaz de Caminha',
      'O Tratado de Madri',
      'O Regimento do Governo-Geral',
    ],
    correta: 0,
    dica: 'Esse texto foi redigido pelo escrivão da esquadra de Pedro Álvares Cabral.',
    explicacao:
      'A Carta de Pero Vaz de Caminha é o mais conhecido entre os primeiros registros escritos sobre o Brasil, retratando a paisagem, os povos nativos e o interesse catequético português.',
  },
  {
    id: 'Q004',
    tema: 'Pré-Colonial',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado:
      'Logo após 1500, Portugal fundou dezenas de cidades fortificadas no interior do território para garantir o povoamento europeu imediato da colônia.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Compare a presença litorânea provisória de 1500–1530 com o início da colonização efetiva após 1530.',
    explicacao:
      'Falso. Nas três primeiras décadas não houve uma política sistemática de povoamento europeu; os portugueses mantiveram apenas pequenos postos temporários no litoral para o embarque do pau-brasil.',
  },
  {
    id: 'Q005',
    tema: 'Pré-Colonial',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'Por que Portugal demorou cerca de trinta anos para iniciar a colonização efetiva das terras americanas?',
    opcoes: [
      'Porque o Tratado de Tordesilhas proibia o povoamento do litoral atlântico',
      'Porque os portugueses ainda não dominavam a navegação oceânica',
      'Porque o comércio de especiarias nas Índias era mais lucrativo e não se encontraram metais preciosos de imediato',
    ],
    correta: 2,
    dica: 'Considere qual região do império ultramarino português gerava os maiores lucros no início do século XVI.',
    explicacao:
      'No início do século XVI, os investimentos portugueses estavam voltados ao lucrativo comércio de especiarias orientais, enquanto no Brasil não havia ouro fácil de extrair.',
  },
  {
    id: 'Q006',
    tema: 'Pré-Colonial',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'Qual era a principal missão das expedições guarda-costas comandadas por Cristóvão Jacques em 1516–1519 e 1526–1528?',
    opcoes: [
      'Demarcar as fronteiras com o Vice-Reino do Peru',
      'Patrulhar o litoral para combater o contrabando de pau-brasil feito por estrangeiros, sobretudo franceses',
      'Construir engenhos reais de açúcar no interior de Minas Gerais',
    ],
    correta: 1,
    dica: 'O próprio nome "guarda-costas" indica uma função militar voltada ao litoral.',
    explicacao:
      'As expedições guarda-costas buscavam reprimir o comércio ilegal de pau-brasil realizado por navegadores estrangeiros, especialmente franceses que não reconheciam o Tratado de Tordesilhas.',
  },
  {
    id: 'Q007',
    tema: 'Pré-Colonial',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado:
      'O regime de estanco sobre o pau-brasil permitia que qualquer navegador europeu explorasse livremente a madeira sem pagar tributos à Coroa portuguesa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense no significado econômico do termo "estanco" dentro das práticas mercantilistas.',
    explicacao:
      'Falso. O estanco era justamente o monopólio régio: o pau-brasil pertencia à Coroa portuguesa, que arrendava sua exploração a particulares (como o consórcio de Fernão de Loronha) mediante pagamento de tributos.',
  },
  {
    id: 'Q008',
    tema: 'Pré-Colonial',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado:
      'Qual função histórica as feitorias instaladas no litoral brasileiro cumpriram durante o período pré-colonial?',
    opcoes: [
      'Serviram como entrepostos fortificados de armazenamento de madeira e ponto de troca com os indígenas, sem caráter de núcleo urbano permanente',
      'Funcionaram como câmaras municipais autônomas governadas por senhores de engenho',
      'Atuaram como sedes de bispados responsáveis por cobrar o imposto do quinto do ouro',
    ],
    correta: 0,
    dica: 'Associe a palavra "feitoria" ao modelo comercial que os portugueses já usavam na costa da África e na Ásia.',
    explicacao:
      'As feitorias eram postos comerciais e de estoque ligados ao embarque do pau-brasil, não sendo concebidas para fixar populações europeias permanentes.',
  },

  // TEMA 2: CAPITANIAS HEREDITÁRIAS (Q009–Q016)
  {
    id: 'Q009',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'A expedição de Martim Afonso de Sousa (1530–1533) marcou o início da colonização efetiva ao:',
    opcoes: [
      'Proclamar a abertura dos portos às nações amigas',
      'Descobrir as grandes minas de ouro de Vila Rica',
      'Fundar a vila de São Vicente e instalar um dos primeiros engenhos de açúcar',
    ],
    correta: 2,
    dica: 'Essa expedição fundou a primeira vila oficial da América Portuguesa no atual litoral paulista.',
    explicacao:
      'Em 1532, Martim Afonso de Sousa fundou a vila de São Vicente, distribuiu sesmarias e impulsionou o cultivo da cana-de-açúcar.',
  },
  {
    id: 'Q010',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado:
      'Ao criar as Capitanias Hereditárias a partir de 1534, a Coroa portuguesa buscou colonizar e defender o território transferindo os investimentos iniciais para particulares.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se da situação financeira de Portugal diante da queda nos lucros das Índias.',
    explicacao:
      'Verdadeiro. Sem recursos suficientes para arcar sozinha com a ocupação, a Coroa entregou lotes territoriais a capitães-donatários que assumiam os custos da colonização.',
  },
  {
    id: 'Q011',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'Quais foram as duas capitanias hereditárias que alcançaram maior prosperidade econômica no século XVI?',
    opcoes: ['Maranhão e Ceará', 'Pernambuco e São Vicente', 'Santana e Rio Grande'],
    correta: 1,
    dica: 'Uma se destacou pela grande produção açucareira no Nordeste e a outra no litoral sudeste.',
    explicacao:
      'Pernambuco (governada por Duarte Coelho) e São Vicente (de Martim Afonso de Sousa) prosperaram graças à lavoura canavieira, ao solo fértil e a alianças locais.',
  },
  {
    id: 'Q012',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'Qual era a diferença entre a Carta de Doação e o Foral no sistema de Capitanias Hereditárias?',
    opcoes: [
      'A Carta de Doação conferia a posse hereditária da capitania; o Foral definia os direitos e deveres fiscais e administrativos do donatário',
      'A Carta de Doação abolia a escravidão; o Foral criava o imposto da derrama',
      'A Carta de Doação pertencia à Espanha; o Foral pertencia à Holanda',
    ],
    correta: 0,
    dica: 'Um documento entregava o território ao donatário e o outro estabelecia as regras de gestão e tributos.',
    explicacao:
      'A Carta de Doação garantia a posse e a administração hereditária da capitania, enquanto o Foral regulamentava os privilégios, os tributos devidos à Coroa e os deveres do donatário.',
  },
  {
    id: 'Q013',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado:
      'Os capitães-donatários tinham propriedade absoluta sobre suas capitanias, podendo vendê-las livremente a outros reinos europeus.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Reflita sobre a diferença entre ter a posse hereditária e ser o dono absoluto com direito de venda.',
    explicacao:
      'Falso. As capitanias eram hereditárias e inalienáveis: o donatário tinha a posse e o direito de administrá-las, mas a propriedade jurídica continuava pertencendo ao rei de Portugal.',
  },
  {
    id: 'Q014',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'Qual conjunto de fatores explica o fracasso da maior parte das Capitanias Hereditárias?',
    opcoes: [
      'Excesso de ouro encontrado e recusa dos donatários em usar trabalho escravo',
      'Proibição da cultura da cana-de-açúcar pela Igreja Católica',
      'Falta de recursos financeiros dos donatários, isolamento entre os lotes e forte resistência dos povos indígenas',
    ],
    correta: 2,
    dica: 'Pense nas dificuldades práticas de administrar territórios imensos no século XVI sem ajuda direta da metrópole.',
    explicacao:
      'Muitos donatários não tinham capital suficiente, enfrentaram grande distância da metrópole, falta de comunicação interna e intensa resistência indígena à ocupação.',
  },
  {
    id: 'Q015',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado:
      'O direito dos donatários de distribuir sesmarias produziu qual consequência duradoura na estrutura agrária brasileira?',
    opcoes: [
      'A divisão igualitária de pequenas propriedades familiares para todos os habitantes',
      'A formação de grandes propriedades rurais (latifúndios) concentradas nas mãos de colonos com recursos',
      'A nacionalização imediata de todas as terras pela Coroa espanhola',
    ],
    correta: 1,
    dica: 'Para receber uma sesmaria, o colono precisava provar condições de cultivar grandes extensões e pagar tributos.',
    explicacao:
      'As sesmarias eram grandes lotes concedidos a colonos que dispunham de capital para produzir, consolidando o latifúndio monocultor na América Portuguesa.',
  },
  {
    id: 'Q016',
    tema: 'Capitanias Hereditárias',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado:
      'O modelo de Capitanias Hereditárias adotado no Brasil a partir de 1534 foi uma experiência inédita, nunca utilizada antes por Portugal em seus domínios atlânticos.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Lembre-se das ilhas ocupadas pelos portugueses no Oceano Atlântico durante o século XV.',
    explicacao:
      'Falso. Antes de aplicá-lo no Brasil, Portugal já havia testado o sistema de capitanias com sucesso na colonização das ilhas atlânticas da Madeira, dos Açores e de Cabo Verde.',
  },

  // TEMA 3: GOVERNO-GERAL (Q017–Q024)
  {
    id: 'Q017',
    tema: 'Governo-Geral',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'Qual foi o principal objetivo da Coroa portuguesa ao instituir o Governo-Geral em 1548?',
    opcoes: [
      'Centralizar a administração colonial, coordenar a defesa do território e auxiliar as capitanias em dificuldade',
      'Conceder independência política às câmaras municipais da colônia',
      'Substituir a economia açucareira pela indústria têxtil urbana',
    ],
    correta: 0,
    dica: 'O sistema anterior era descentralizado e sofria com o isolamento dos donatários.',
    explicacao:
      'Diante das dificuldades das Capitanias Hereditárias, o Regimento de 1548 criou o Governo-Geral para centralizar o poder administrativo, fiscal e militar da colônia.',
  },
  {
    id: 'Q018',
    tema: 'Governo-Geral',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado:
      'Fundada por Tomé de Sousa em 1549 na Baía de Todos-os-Santos, Salvador tornou-se a primeira capital da América Portuguesa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Essa cidade permaneceu como sede do governo colonial até 1763, quando a capital foi transferida para o Rio de Janeiro.',
    explicacao:
      'Verdadeiro. Tomé de Sousa fundou Salvador em 1549 em posição estratégica no litoral nordestino, transformando-a na primeira sede do Governo-Geral.',
  },
  {
    id: 'Q019',
    tema: 'Governo-Geral',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado:
      'Com o primeiro governador-geral Tomé de Sousa, chegaram em 1549 os primeiros jesuítas, liderados pelo padre Manuel da Nóbrega, cuja atuação priorizou:',
    opcoes: [
      'A organização das expedições bandeirantes de captura indígena',
      'A cobrança direta do imposto sobre o ouro nas Minas Gerais',
      'A catequização dos povos indígenas e a fundação de colégios na colônia',
    ],
    correta: 2,
    dica: 'A Companhia de Jesus era uma ordem religiosa ligada à Contrarreforma Católica.',
    explicacao:
      'Os jesuítas atuaram na conversão religiosa dos indígenas (em missões e aldeamentos) e dominaram o ensino formal na América Portuguesa até sua expulsão em 1759.',
  },
  {
    id: 'Q020',
    tema: 'Governo-Geral',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado:
      'A criação do Governo-Geral em 1548 extinguiu imediatamente todas as Capitanias Hereditárias existentes no Brasil.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Verifique se os donatários perderam suas terras em 1548 ou se o novo sistema passou a coordená-las.',
    explicacao:
      'Falso. O Governo-Geral não extinguiu de imediato as capitanias; os dois sistemas coexistiram até o século XVIII, quando o Marquês de Pombal incorporou definitivamente à Coroa as últimas capitanias hereditárias (1759).',
  },
  {
    id: 'Q021',
    tema: 'Governo-Geral',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'No Regimento de 1548, quais eram os três principais cargos auxiliares criados para apoiar o governador-geral nas áreas de justiça, finanças e defesa costeira?',
    opcoes: [
      'Vice-Rei, Intendente das Minas e Juiz de Fora',
      'Ouvidor-mor, Provedor-mor e Capitão-mor',
      'Senhor de Engenho, Feitor e Bandeirante',
    ],
    correta: 1,
    dica: 'Um cuidava de "ouvir" causas judiciais, outro de "prover" as finanças e o terceiro de comandar a guarda do litoral.',
    explicacao:
      'O Ouvidor-mor era responsável pela justiça, o Provedor-mor administrava a arrecadação fiscal e os gastos, e o Capitão-mor comandava a defesa militar do litoral.',
  },
  {
    id: 'Q022',
    tema: 'Governo-Geral',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado:
      'O mandato do segundo governador-geral, Duarte da Costa (1553–1558), ficou marcado por graves conflitos políticos e pela:',
    opcoes: [
      'Invasão francesa na Baía de Guanabara (França Antártica) e desavenças com o bispo Pero Fernandes Sardinha',
      'Assinatura do Tratado de Madri com a Coroa espanhola',
      'Expulsão definitiva dos holandeses de Pernambuco',
    ],
    correta: 0,
    dica: 'Nesse período, o francês Villegagnon instalou um núcleo colonial no atual Rio de Janeiro.',
    explicacao:
      'O governo de Duarte da Costa enfrentou atritos entre colonos, jesuítas e o primeiro bispo do Brasil, além da instalação da França Antártica na Baía de Guanabara em 1555.',
  },
  {
    id: 'Q023',
    tema: 'Governo-Geral',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado:
      'Durante o governo de Mem de Sá (1558–1572), qual ação estratégica consolidou o domínio português no Sudeste?',
    opcoes: [
      'A transferência imediata da capital de Salvador para São Paulo de Piratininga',
      'A assinatura de uma aliança militar permanente com a França contra a Espanha',
      'A fundação do Rio de Janeiro em 1565 (por Estácio de Sá) e a expulsão definitiva dos franceses da França Antártica em 1567, com apoio de aliados indígenas',
    ],
    correta: 2,
    dica: 'Pense na ofensiva portuguesa decisiva na Baía de Guanabara em meados do século XVI.',
    explicacao:
      'Mem de Sá e seu sobrinho Estácio de Sá, apoiados por lideranças indígenas como Arariboia, fundaram o Rio de Janeiro (1565) como base militar e derrotaram definitivamente os franceses em 1567.',
  },
  {
    id: 'Q024',
    tema: 'Governo-Geral',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado:
      'A Confederação dos Tamoios representou uma aliança militar entre grupos indígenas do Sudeste contra os abusos e a escravização impostos pelos portugueses.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Essa resistência ocorreu entre as décadas de 1550 e 1560 no litoral entre São Vicente e o Rio de Janeiro.',
    explicacao:
      'Verdadeiro. Povos tupinambás se uniram na Confederação dos Tamoios (chegando a se aliar taticamente aos franceses) para resistir ao avanço e à escravização portuguesa.',
  },

  // TEMA 4: CÂMARAS MUNICIPAIS (Q025–Q032)
  {
    id: 'Q025',
    tema: 'Câmaras Municipais',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Na América Portuguesa, quem eram os chamados "homens-bons" que dominavam os cargos das Câmaras Municipais?',
    opcoes: [
      'Trabalhadores livres assalariados e pequenos artesãos urbanos',
      'Grandes proprietários de terras, escravistas e membros da elite local',
      'Indígenas aldeados e missionários enviados por Roma'
    ],
    correta: 1,
    dica: 'Pense no grupo social que concentrava terras, renda e prestígio político nas vilas coloniais.',
    explicacao: 'Os "homens-bons" eram, em geral, grandes proprietários rurais (como senhores de engenho), detentores de pessoas escravizadas e membros da elite local que monopolizavam o poder municipal.'
  },
  {
    id: 'Q026',
    tema: 'Câmaras Municipais',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'No período colonial, todos os moradores livres das vilas — incluindo mulheres, artesãos e pequenos mercadores — tinham direito garantido de votar e ocupar cargos de vereança nas Câmaras Municipais.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Lembre-se de quão restrito e elitista era o acesso aos cargos de vereança na sociedade colonial.',
    explicacao: 'Falso. O acesso aos cargos de vereança nas Câmaras Municipais restringia-se a uma pequena parcela de homens brancos e proprietários locais, excluindo mulheres, pessoas escravizadas, indígenas e trabalhadores manuais.'
  },
  {
    id: 'Q027',
    tema: 'Câmaras Municipais',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual das funções abaixo correspondia às atribuições cotidianas das Câmaras Municipais nas vilas e cidades coloniais?',
    opcoes: [
      'Regular o abastecimento local, fiscalizar obras públicas e arrecadar tributos municipais',
      'Declarar guerras internacionais contra a França e a Holanda',
      'Nomear o rei de Portugal e os vice-reis das Índias'
    ],
    correta: 0,
    dica: 'Considere as tarefas práticas necessárias para administrar a vida diária de uma vila colonial.',
    explicacao: 'As Câmaras Municipais cuidavam da administração cotidiana das vilas, incluindo abastecimento e preços de gêneros básicos, manutenção de estradas e pontes, policiamento e cobrança de taxas locais.'
  },
  {
    id: 'Q028',
    tema: 'Câmaras Municipais',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'O pelourinho, coluna erguida em frente às Câmaras Municipais, simbolizava a jurisdição local e a autoridade administrativa e penal de uma vila colonial.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Além de local de castigos públicos, pense no significado político da instalação desse marco na praça central.',
    explicacao: 'Verdadeiro. Erguer o pelourinho marcava oficialmente a elevação de um povoado à condição de vila com câmara e justiça locais subordinadas à Coroa, servindo também como espaço de aplicação pública de punições.'
  },
  {
    id: 'Q029',
    tema: 'Câmaras Municipais',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Como eram chamadas as normas locais elaboradas pelas Câmaras Municipais para regular a limpeza das ruas, o comércio, o uso de águas e a ordem pública nas vilas?',
    opcoes: [
      'Bulas papais',
      'Cartas de sesmaria',
      'Posturas municipais'
    ],
    correta: 2,
    dica: 'O nome deriva das regras de conduta e organização urbana baixadas pelos vereadores.',
    explicacao: 'As posturas municipais eram os regulamentos locais criados pelas Câmaras para disciplinar o comércio, os pesos e medidas, a higiene urbana e o convívio cotidiano.'
  },
  {
    id: 'Q030',
    tema: 'Câmaras Municipais',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'A partir do final do século XVII e ao longo do século XVIII, por que a Coroa portuguesa passou a nomear "juízes de fora" (magistrados letrados nomeados diretamente pelo rei) para presidir diversas Câmaras Municipais?',
    opcoes: [
      'Para conceder independência política às vilas coloniais',
      'Para substituir os vereadores por representantes dos povos indígenas',
      'Para limitar a autonomia das elites locais e fortalecer o controle central da metrópole'
    ],
    correta: 2,
    dica: 'Observe que esses magistrados vinham "de fora" da vila justamente para não terem laços familiares com a elite local.',
    explicacao: 'Os juízes de fora eram magistrados letrados nomeados pela Coroa portuguesa para reduzir o poder excessivo das oligarquias locais e assegurar a aplicação das leis régias.'
  },
  {
    id: 'Q031',
    tema: 'Câmaras Municipais',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Mesmo integrando o império português, as Câmaras Municipais frequentemente entravam em atrito com governadores-gerais e representantes régios em disputas sobre impostos, preços e controle de mão de obra.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Reflita se os interesses dos proprietários locais coincidiam sempre com as exigências fiscais de Lisboa.',
    explicacao: 'Verdadeiro. A administração colonial envolvia constante negociação e conflito: as Câmaras defendiam interesses econômicos das elites locais diante das cobranças e restrições da burocracia régia.'
  },
  {
    id: 'Q032',
    tema: 'Câmaras Municipais',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'O título de "Senado da Câmara", conferido às câmaras de cidades estratégicas como Salvador e Rio de Janeiro, evidencia que essas instituições:',
    opcoes: [
      'Concentravam funções administrativas, fiscais e judiciais locais, atuando como principal canal político da elite colonial junto à Coroa',
      'Eram assembleias populares com voto universal masculino inspiradas na Revolução Francesa',
      'Funcionavam como tribunais exclusivamente eclesiásticos subordinados apenas ao papa'
    ],
    correta: 0,
    dica: 'Pense na amplitude dos poderes exercidos pelas câmaras das maiores cidades da América Portuguesa.',
    explicacao: 'Nas principais cidades coloniais, o Senado da Câmara reunia atribuições executivas, fiscais e judiciais de primeira instância, funcionando como porta-voz político das elites locais diante do rei.'
  },

  // TEMA 5: PLANTATION (Q033–Q040)
  {
    id: 'Q033',
    tema: 'Plantation',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Quais são os quatro pilares clássicos que definem o sistema de plantation implantado na América Portuguesa?',
    opcoes: [
      'Minifúndio, policultura, trabalho assalariado e abastecimento interno',
      'Latifúndio, monocultura, trabalho escravizado e produção voltada para a exportação',
      'Cooperativismo, extrativismo vegetal, servidão feudal e escambo'
    ],
    correta: 1,
    dica: 'Associe o modelo colonial açucareiro ao tamanho da terra, ao produto dominante, à mão de obra e ao destino da produção.',
    explicacao: 'O sistema de plantation caracterizou-se pela combinação de grandes propriedades (latifúndios), foco em um gênero agrícola principal (monocultura), trabalho escravizado e produção direcionada ao mercado externo.'
  },
  {
    id: 'Q034',
    tema: 'Plantation',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'O modelo de plantation implantado no Brasil Colonial organizava a produção em larga escala de gêneros tropicais muito valorizados na Europa — sobretudo o açúcar e, mais tarde, o algodão — para abastecer o mercado externo.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Pense nos produtos agrícolas tropicais que não podiam ser cultivados em larga escala no clima temperado da Europa.',
    explicacao: 'Verdadeiro. A plantation especializou grandes áreas da colônia no fornecimento de gêneros tropicais de alta demanda europeia, inicialmente liderados pelo açúcar e ampliados no século XVIII com o algodão.'
  },
  {
    id: 'Q035',
    tema: 'Plantation',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'No Nordeste colonial, qual combinação de fatores naturais favoreceu decisivamente a instalação das plantations de cana-de-açúcar na Zona da Mata?',
    opcoes: [
      'O solo fértil de massapê aliado ao clima quente e úmido e à proximidade dos portos atlânticos',
      'O clima semiárido do sertão com chuvas escassas e rios temporários',
      'O relevo de grandes altitudes com geadas frequentes no inverno'
    ],
    correta: 0,
    dica: 'Lembre-se do tipo de solo escuro e argiloso famoso no litoral nordestino.',
    explicacao: 'A faixa litorânea da Zona da Mata reunia solo de massapê extremamente fértil, chuvas regulares e fácil escoamento marítimo para a Europa.'
  },
  {
    id: 'Q036',
    tema: 'Plantation',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Por causa do predomínio da plantation exportadora, não existia na América Portuguesa nenhum cultivo de alimentos voltado ao abastecimento interno da população colonial.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense em como se alimentavam os moradores das vilas, os trabalhadores livres e as pessoas escravizadas nos engenhos.',
    explicacao: 'Falso. Embora a agroexportação comandasse a economia, coexistiam roças de subsistência e lavouras voltadas ao mercado interno — como mandioca, milho e feijão — essenciais para sustentar vilas e engenhos.'
  },
  {
    id: 'Q037',
    tema: 'Plantation',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Qual impacto ambiental esteve diretamente associado à expansão da plantation açucareira no litoral brasileiro durante os séculos XVI e XVII?',
    opcoes: [
      'O reflorestamento planejado das margens do rio São Francisco',
      'O intenso desmatamento da Mata Atlântica para abrir canaviais e fornecer lenha às fornalhas',
      'O esgotamento exclusivo da vegetação do Pantanal'
    ],
    correta: 1,
    dica: 'Considere tanto o espaço necessário para plantar cana quanto o combustível usado para ferver o caldo.',
    explicacao: 'A expansão dos canaviais e o consumo contínuo de lenha nas fornalhas dos engenhos provocaram intensa devastação da Mata Atlântica litorânea.'
  },
  {
    id: 'Q038',
    tema: 'Plantation',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que a economia baseada na plantation deixava a colônia vulnerável às oscilações do mercado internacional?',
    opcoes: [
      'Porque os colonos se recusavam a vender produtos agrícolas para a Europa',
      'Porque o açúcar não podia ser transportado em embarcações marítimas',
      'Porque a concentração em poucos gêneros exportáveis tornava a renda colonial dependente dos preços e da demanda externa'
    ],
    correta: 2,
    dica: 'Pense no que acontecia com a renda dos produtores quando surgiam concorrentes no mercado europeu.',
    explicacao: 'Quando o preço do açúcar caía na Europa — como ocorreu após a concorrência antilhana no século XVII —, toda a economia agroexportadora colonial sofria forte crise.'
  },
  {
    id: 'Q039',
    tema: 'Plantation',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'O sistema de plantation foi uma criação exclusiva da América Portuguesa, não tendo sido utilizado em outras colônias europeias do continente americano.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Compare a estrutura agrária do Brasil Colonial com a das ilhas do Caribe e do sul das Treze Colônias inglesas.',
    explicacao: 'Falso. Além do Brasil, o modelo de plantation (baseado em latifúndio, monocultura exportadora e escravidão africana) foi amplamente adotado em colônias do Caribe e no sul das Treze Colônias inglesas.'
  },
  {
    id: 'Q040',
    tema: 'Plantation',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'De que maneira o sistema de plantation colonial se articulava aos princípios do mercantilismo europeu?',
    opcoes: [
      'Promovia o livre-cambismo industrial e a distribuição equitativa de terras na colônia',
      'Integrava a colônia como fornecedora de gêneros tropicais de alto valor comercial, impulsionando lucros fiscais e a acumulação de capitais na Europa',
      'Substituía o comércio marítimo pela autossuficiência fechada das vilas do interior'
    ],
    correta: 1,
    dica: 'Relacione a produção colonial em larga escala com o objetivo mercantilista de enriquecer as metrópoles europeias.',
    explicacao: 'Dentro da lógica mercantilista, a plantation garantia o fornecimento constante de mercadorias tropicais valorizadas na Europa, gerando receitas fiscais e lucros comerciais para o capital europeu.'
  },

  // TEMA 6: ENGENHO (Q041–Q048)
  {
    id: 'Q041',
    tema: 'Engenho',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'No complexo do engenho colonial, quais espaços representavam, respectivamente, a residência da família do proprietário e o alojamento coletivo dos trabalhadores escravizados?',
    opcoes: [
      'Casa-grande e senzala',
      'Casa de Câmara e Cadeia',
      'Casa de purgar e feitoria'
    ],
    correta: 0,
    dica: 'São os dois espaços mais conhecidos da arquitetura social dos engenhos açucareiros.',
    explicacao: 'A casa-grande era a moradia e o centro de comando do senhor de engenho e de sua família, enquanto a senzala abrigava coletivamente e sob vigilância as pessoas escravizadas.'
  },
  {
    id: 'Q042',
    tema: 'Engenho',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Na América Portuguesa, a palavra "engenho" designava originalmente o maquinário usado para moer a cana, passando com o tempo a nomear toda a propriedade produtora de açúcar.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se do sentido de "engenho" como máquina ou engenhoca mecânica.',
    explicacao: 'Verdadeiro. Inicialmente o termo referia-se apenas à moenda e às instalações de beneficiamento, mas acabou designando todo o conjunto de terras, canaviais, construções e instalações da propriedade.'
  },
  {
    id: 'Q043',
    tema: 'Engenho',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual etapa da produção açucareira ocorria no espaço conhecido como "casa de purgar"?',
    opcoes: [
      'A moagem inicial dos colmos de cana-de-açúcar',
      'A drenagem do melado e o branqueamento do açúcar em formas de barro para separar suas qualidades',
      'O embarque direto das caixas nos navios rumo a Lisboa'
    ],
    correta: 1,
    dica: 'O verbo "purgar" tem o sentido de limpar, drenar impurezas e purificar o produto.',
    explicacao: 'Na casa de purgar, o açúcar cozido era colocado em formas cônicas de barro para escorrer o melado e passar por processos de clareamento, separando o açúcar branco do mascavo.'
  },
  {
    id: 'Q044',
    tema: 'Engenho',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Todos os trabalhadores que atuavam dentro de um engenho de açúcar eram pessoas escravizadas, não havendo presença de trabalhadores livres remunerados em suas instalações.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense nas funções de vigilância, carpintaria, ferraria e controle técnico da fabricação do açúcar.',
    explicacao: 'Falso. Embora o trabalho escravizado fosse a base produtiva do engenho, também atuavam trabalhadores livres remunerados, como feitores, carpinteiros, ferreiros e técnicos especializados.'
  },
  {
    id: 'Q045',
    tema: 'Engenho',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Quem era o "mestre de açúcar" dentro da organização produtiva de um grande engenho colonial?',
    opcoes: [
      'O juiz enviado por Lisboa para cobrar o imposto do quinto',
      'O proprietário de todas as terras da capitania hereditária',
      'O técnico especializado responsável por controlar o ponto de cozimento do caldo e supervisionar o preparo do açúcar'
    ],
    correta: 2,
    dica: 'Sem o conhecimento técnico desse profissional nas caldeiras, toda a fornada de açúcar podia se perder.',
    explicacao: 'O mestre de açúcar era o principal técnico da fabricação: controlava o ponto de cozimento do caldo nas caldeiras e a qualidade do açúcar — função muitas vezes exercida por trabalhadores livres bem remunerados, embora também houvesse libertos e escravizados especializados nesse ofício.'
  },
  {
    id: 'Q046',
    tema: 'Engenho',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Como funcionavam os chamados "engenhos reais", considerados os mais produtivos e valorizados do Brasil Colonial?',
    opcoes: [
      "Eram movidos pela força da água por meio de rodas-d'água, exigindo maior capital e proximidade de rios",
      'Eram movidos exclusivamente por motores a vapor importados da Inglaterra',
      'Eram propriedades estatais pertencentes diretamente aos jesuítas'
    ],
    correta: 0,
    dica: "Compare os engenhos movidos por tração animal (trapiches) com aqueles instalados junto a cursos d'água.",
    explicacao: "Os engenhos reais utilizavam força hidráulica (rodas-d'água), o que aumentava a capacidade de moagem em comparação aos trapiches movidos por bois ou cavalos."
  },
  {
    id: 'Q047',
    tema: 'Engenho',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Na sociedade açucareira colonial, quem eram os chamados "lavradores de cana"?',
    opcoes: [
      'Trabalhadores escravizados encarregados apenas dos serviços domésticos da casa-grande',
      'Comerciantes europeus que financiavam o transporte marítimo sem possuir lavouras',
      'Produtores livres que cultivavam cana em terras próprias ou arrendadas e dependiam do engenho de terceiros para moê-la, repartindo a produção'
    ],
    correta: 2,
    dica: 'Nem todo produtor de cana-de-açúcar possuía recursos para construir sua própria moenda.',
    explicacao: 'Os lavradores de cana formavam um grupo intermediário relevante: cultivavam cana (muitas vezes com seus próprios escravizados), mas precisavam moê-la no engenho de um senhor, dividindo com ele o açúcar obtido.'
  },
  {
    id: 'Q048',
    tema: 'Engenho',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'O alto custo de instalação de um engenho — envolvendo moenda, caldeiras de cobre, animais de carga e compra de pessoas escravizadas — fazia com que muitos senhores de engenho dependessem de crédito fornecido por comerciantes financiadores.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Considere o investimento necessário para montar uma unidade agroindustrial completa no século XVI ou XVII.',
    explicacao: 'Verdadeiro. Montar e manter um engenho exigia capital elevado, razão pela qual muitos senhores de engenho recorriam a empréstimos e frequentemente se endividavam com mercadores e financiadores.'
  },

  // TEMA 7: ESCRAVIDÃO (Q049–Q056)
  {
    id: 'Q049',
    tema: 'Escravidão',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'O que caracterizou o tráfico transatlântico de africanos durante o período colonial?',
    opcoes: [
      'A migração voluntária de artesãos africanos contratados por câmaras municipais',
      'O comércio forçado de milhões de pessoas trazidas da África para trabalhar como escravizadas na América, tornando-se um dos negócios mais lucrativos do mundo atlântico',
      'Um acordo diplomático para trocar especiarias asiáticas por metais europeus'
    ],
    correta: 1,
    dica: 'Pense no caráter violento e lucrativo desse deslocamento forçado entre os dois lados do Oceano Atlântico.',
    explicacao: 'O tráfico transatlântico articulou uma vasta rede intercontinental que capturou, escravizou e comercializou milhões de africanos para as Américas, gerando enormes lucros para traficantes, comerciantes e Coroas europeias.'
  },
  {
    id: 'Q050',
    tema: 'Escravidão',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Os navios negreiros, frequentemente chamados de "tumbeiros", realizavam a travessia do Atlântico em condições precárias e desumanas, provocando elevada mortalidade entre os africanos transportados.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Observe a ligação entre o apelido "tumbeiro" e a palavra "tumba".',
    explicacao: 'Verdadeiro. A superlotação nos porões, a falta de água potável e alimentos, os maus-tratos e as doenças causavam a morte de grande parcela dos cativos durante a viagem.'
  },
  {
    id: 'Q051',
    tema: 'Escravidão',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Além da formação de quilombos, quais outras práticas constituíram formas históricas de resistência de pessoas escravizadas no Brasil Colonial?',
    opcoes: [
      'A participação legal como vereadores nas Câmaras Municipais',
      'A assinatura de tratados comerciais diretos com a Inglaterra',
      'Fugas individuais ou coletivas, sabotagens na produção, negociações por melhores condições de vida e preservação de línguas e práticas religiosas'
    ],
    correta: 2,
    dica: 'A resistência contra a escravidão acontecia tanto em rebeliões abertas quanto no cotidiano de trabalho e na cultura.',
    explicacao: 'As pessoas escravizadas resistiram de múltiplas maneiras, combinando fugas, sabotagens, negociações tensas com os senhores e a preservação de laços comunitários, línguas e tradições culturais.'
  },
  {
    id: 'Q052',
    tema: 'Escravidão',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que a historiografia atual rejeita a antiga explicação de que os povos indígenas teriam sido substituídos por africanos por "não se adaptarem ao trabalho agrícola"?',
    opcoes: [
      'Porque os povos indígenas já praticavam agricultura antes de 1500; a centralidade do tráfico africano deveu-se sobretudo aos altos lucros do comércio negreiro, às epidemias e à resistência nativa',
      'Porque os portugueses proibiram o cultivo de qualquer alimento agrícola no litoral brasileiro',
      'Porque a Igreja Católica defendeu o fim imediato da escravidão africana no século XVI'
    ],
    correta: 0,
    dica: 'Lembre-se de quem já cultivava mandioca, milho e outros alimentos no território antes da chegada dos europeus.',
    explicacao: 'Muitos povos indígenas dominavam a agricultura havia séculos. A opção prioritária pelo tráfico africano ligou-se aos altíssimos lucros do comércio atlântico, às disputas envolvendo jesuítas, às fugas e à queda demográfica indígena provocada por epidemias e guerras.'
  },
  {
    id: 'Q053',
    tema: 'Escravidão',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Com o crescimento do tráfico de africanos a partir do final do século XVI, a escravização de povos indígenas foi imediatamente erradicada de toda a América Portuguesa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense em regiões menos integradas ao tráfico atlântico, como São Paulo de Piratininga e a região do Maranhão e da Amazônia.',
    explicacao: 'Falso. Embora o trabalho africano tenha se tornado predominante nas grandes áreas exportadoras, a escravização de indígenas continuou ocorrendo durante séculos em diversas regiões, como São Paulo, o Maranhão e a Amazônia.'
  },
  {
    id: 'Q054',
    tema: 'Escravidão',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Na legislação colonial portuguesa referente aos povos indígenas, o conceito de "guerra justa" funcionava na prática como um instrumento jurídico para:',
    opcoes: [
      'Garantir terras autônomas e isenção tributária definitiva a todas as etnias nativas',
      'Legitimar a captura e a escravização de indígenas acusados de hostilidade contra colonos ou de impedir a ação missionária',
      'Impedir a entrada de missionários jesuítas nas capitanias do Nordeste'
    ],
    correta: 1,
    dica: 'Mesmo quando leis régias limitavam a escravização indígena, abria-se essa brecha legal para justificá-la.',
    explicacao: 'A "guerra justa" era uma brecha jurídica que autorizava a escravização de indígenas capturados em conflitos classificados pela Coroa como hostilidade contra colonos e aliados ou impedimento à pregação cristã.'
  },
  {
    id: 'Q055',
    tema: 'Escravidão',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Sobre a origem e a atuação dos africanos escravizados trazidos para a América Portuguesa, a pesquisa histórica demonstra que eles:',
    opcoes: [
      'Formavam um único povo com a mesma língua e religião em todo o continente africano',
      'Desconheciam técnicas de agricultura, mineração e trabalho com metais antes de chegar ao Brasil',
      'Provinham de diferentes regiões e culturas — como a África Centro-Ocidental e a África Ocidental —, trazendo saberes em agricultura, pecuária e metalurgia aproveitados na economia colonial'
    ],
    correta: 2,
    dica: 'Considere a imensa diversidade cultural da África e os conhecimentos técnicos que muitos africanos já dominavam antes do cativeiro.',
    explicacao: 'Os africanos escravizados pertenciam a povos distintos — como grupos bantos (de Angola e Congo) e povos da África Ocidental (como iorubás e jejes) — e trouxeram conhecimentos técnicos essenciais à mineração, à fundição e à agricultura coloniais.'
  },
  {
    id: 'Q056',
    tema: 'Escravidão',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'A existência de pequenas roças cultivadas por escravizados e a possibilidade jurídica de comprar a carta de alforria eliminaram a violência do sistema escravista e garantiram liberdade rápida à maioria dos cativos.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Avalie se concessões pontuais e negociações cotidianas mudavam a natureza estrutural da escravidão.',
    explicacao: 'Falso. O cultivo de pequenas roças e o acesso à alforria resultavam de lutas, negociações e estratégias senhoriais de controle social, sem jamais eliminar a violência estrutural nem libertar a maioria da população escravizada.'
  },

  // TEMA 8: PACTO COLONIAL (Q057–Q064)
  {
    id: 'Q057',
    tema: 'Pacto Colonial',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'No contexto do Antigo Sistema Colonial, o que definia o chamado "Pacto Colonial" (ou exclusivo comercial metropolitano)?',
    opcoes: [
      'O monopólio que determinava que a colônia só podia comercializar legalmente com sua metrópole, vedando trocas diretas com outras potências europeias',
      'O direito de cada capitania estabelecer tratados livres com qualquer país europeu',
      'A divisão igualitária das receitas de impostos entre colonos, indígenas e Coroa'
    ],
    correta: 0,
    dica: 'Pense na palavra "exclusivo" aplicada às trocas comerciais entre Portugal e sua colônia americana.',
    explicacao: 'O Pacto Colonial estabelecia o monopólio comercial da metrópole sobre a colônia, obrigando o comércio legal externo a passar pelo controle e pela tributação de Portugal.'
  },
  {
    id: 'Q058',
    tema: 'Pacto Colonial',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Na divisão econômica prevista pelo Pacto Colonial, cabia à América Portuguesa exportar produtos industrializados para a Europa e importar de Portugal matérias-primas e gêneros agrícolas tropicais.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Verifique se os papéis de colônia e metrópole não estão invertidos nessa afirmação.',
    explicacao: 'Falso. O papel era exatamente o inverso: a colônia devia fornecer matérias-primas, gêneros tropicais e metais preciosos, enquanto dependia da metrópole para obter produtos manufaturados.'
  },
  {
    id: 'Q059',
    tema: 'Pacto Colonial',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual prática ilegal se espalhou pelo litoral e pelas fronteiras do Brasil Colonial como forma frequente de burlar os impostos e as proibições do Pacto Colonial?',
    opcoes: [
      'A criação de universidades públicas em todas as vilas',
      'O contrabando de açúcar, ouro, tabaco e manufaturas estrangeiras',
      'A substituição total do comércio marítimo por ferrovias'
    ],
    correta: 1,
    dica: 'Considere a enorme extensão do litoral brasileiro e o interesse de mercadores estrangeiros em negociar sem pagar taxas a Lisboa.',
    explicacao: 'Apesar das leis metropolitanas, o contrabando foi constante ao longo de todo o período colonial, especialmente no litoral e na região do rio da Prata, envolvendo tanto colonos quanto navegadores estrangeiros.'
  },
  {
    id: 'Q060',
    tema: 'Pacto Colonial',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que o Alvará de 1785, assinado pela rainha D. Maria I, proibiu a instalação de manufaturas têxteis (exceto panos grossos para escravizados e sacaria) na América Portuguesa?',
    opcoes: [
      'Porque faltava algodão nas capitanias do Norte e do Nordeste',
      'Para transformar o Brasil em um centro industrial autônomo na América do Sul',
      'Para evitar a concorrência com os produtos comercializados por Portugal e manter a colônia dependente das importações metropolitanas'
    ],
    correta: 2,
    dica: 'Relacione a proibição de fábricas na colônia aos interesses comerciais da metrópole.',
    explicacao: 'O Alvará de 1785 buscou preservar o Pacto Colonial, impedindo que manufaturas brasileiras concorressem com os tecidos negociados por Portugal e mantendo a força de trabalho voltada à agricultura e à mineração.'
  },
  {
    id: 'Q061',
    tema: 'Pacto Colonial',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'O Tratado de Methuen (1703), conhecido como Tratado de Panos e Vinhos entre Portugal e Inglaterra, contribuiu para que parte expressiva das riquezas drenadas do Brasil pelo Pacto Colonial — sobretudo o ouro — acabasse escoando para a economia inglesa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se do desequilíbrio comercial entre os tecidos ingleses e os vinhos portugueses no século XVIII.',
    explicacao: 'Verdadeiro. Ao abrir o mercado português aos tecidos britânicos em troca de tarifas reduzidas para seus vinhos, Portugal acumulou déficits comerciais com a Inglaterra, quitados em grande parte com o ouro brasileiro.'
  },
  {
    id: 'Q062',
    tema: 'Pacto Colonial',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'De que maneira o Pacto Colonial se articulava ao objetivo mercantilista de alcançar uma "balança comercial favorável" para a metrópole?',
    opcoes: [
      'Permitia à metrópole comprar gêneros coloniais a baixo custo, reexportá-los na Europa e vender manufaturas mais caras à colônia, buscando saldo comercial positivo',
      'Obrigava a metrópole a importar apenas produtos industrializados fabricados nas vilas coloniais',
      'Eliminava a cobrança de impostos alfandegários nos portos de Lisboa e do Porto'
    ],
    correta: 0,
    dica: 'No mercantilismo, um reino buscava exportar mais em valor do que importava.',
    explicacao: 'Ao controlar o exclusivo comercial, a metrópole garantia lucros na reexportação de produtos tropicais e na venda de manufaturas à colônia, fortalecendo sua balança comercial e a arrecadação régia.'
  },
  {
    id: 'Q063',
    tema: 'Pacto Colonial',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Por que diversos historiadores contemporâneos preferem a expressão "exclusivo metropolitano" e apontam limites no termo "Pacto Colonial"?',
    opcoes: [
      'Porque Portugal nunca tentou controlar o comércio marítimo da América Portuguesa',
      'Porque a palavra "pacto" sugere um acordo entre partes iguais, quando na realidade tratava-se de uma relação assimétrica imposta pela metrópole — ainda que marcada por negociações e brechas locais',
      'Porque o termo só passou a valer depois da Proclamação da República em 1889'
    ],
    correta: 1,
    dica: 'Reflita sobre o sentido jurídico da palavra "pacto" em comparação com a desigualdade entre metrópole e colônia.',
    explicacao: 'Historiadores destacam que não houve um pacto entre iguais, mas um exclusivo comercial imposto pela metrópole, ainda que na prática envolvesse brechas, contrabando e circuitos próprios de mercadores coloniais.'
  },
  {
    id: 'Q064',
    tema: 'Pacto Colonial',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Mesmo sob o exclusivo comercial metropolitano, comerciantes radicados no Brasil mantiveram intensas rotas diretas com a costa africana — trocando tabaco baiano e aguardente (cachaça ou geribita) por pessoas escravizadas — sem passar fisicamente por Lisboa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Pense nas ligações marítimas diretas construídas no Atlântico Sul entre portos como Salvador, Rio de Janeiro e Luanda.',
    explicacao: 'Verdadeiro. O comércio bilateral no Atlântico Sul conectou diretamente portos brasileiros e africanos, utilizando tabaco e aguardente produzidos no Brasil como moeda de troca no tráfico de escravizados.'
  },

  // TEMA 9: TRATADO DE TORDESILHAS (Q065–Q072)
  {
    id: 'Q065',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Assinado em 1494, o Tratado de Tordesilhas foi um acordo diplomático firmado entre quais duas monarquias europeias para dividir as terras descobertas e por descobrir fora da Europa?',
    opcoes: [
      'Inglaterra e França',
      'Holanda e Portugal',
      'Portugal e Espanha'
    ],
    correta: 2,
    dica: 'Eram as duas potências ibéricas pioneiras nas Grandes Navegações do século XV.',
    explicacao: 'O Tratado de Tordesilhas foi assinado entre Portugal (rei D. João II) e os Reis Católicos de Castela e Aragão (monarquia espanhola), definindo áreas de influência ultramarina.'
  },
  {
    id: 'Q066',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'O Tratado de Tordesilhas estabeleceu uma linha imaginária localizada a 370 léguas a oeste das ilhas de Cabo Verde, atribuindo a Portugal as terras situadas a leste desse meridiano e à Espanha as situadas a oeste.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se do ponto de referência no Atlântico (Cabo Verde) e dos lados leste e oeste do meridiano.',
    explicacao: 'Verdadeiro. A linha imaginária traçada a 370 léguas a oeste de Cabo Verde garantiu a Portugal as terras a leste (incluindo parte do atual Brasil) e à Espanha as terras a oeste.'
  },
  {
    id: 'Q067',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'De acordo com o meridiano definido em Tordesilhas em 1494, qual parcela do atual território brasileiro ficou originalmente na área atribuída a Portugal?',
    opcoes: [
      'Uma faixa predominantemente litorânea e oriental, deixando grande parte do atual interior, da Amazônia e do Sul sob domínio teórico espanhol',
      'Apenas a região amazônica, enquanto todo o litoral nordestino pertencia à Espanha',
      'Exatamente as fronteiras atuais do Brasil, incluindo o Acre e o Rio Grande do Sul'
    ],
    correta: 0,
    dica: 'Compare o mapa do Tratado de Tordesilhas com o formato atual do território brasileiro.',
    explicacao: 'A linha de Tordesilhas cortava o território aproximadamente da foz do Amazonas ao atual litoral de Santa Catarina, deixando a maior parte do interior fora do limite inicial português.'
  },
  {
    id: 'Q068',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que Portugal exigiu a revisão da Bula Inter Caetera (1493), editada pelo papa Alexandre VI, o que levou à negociação do Tratado de Tordesilhas em 1494?',
    opcoes: [
      'Porque a bula papal havia entregado todo o continente africano à França',
      'Porque a linha papal de 100 léguas a oeste das ilhas dos Açores e de Cabo Verde prejudicava os interesses portugueses no Atlântico, levando D. João II a negociar seu deslocamento para 370 léguas',
      'Porque a Espanha havia se recusado a financiar as viagens de Cristóvão Colombo'
    ],
    correta: 1,
    dica: 'Compare a distância de 100 léguas definida em 1493 com as 370 léguas acordadas em 1494.',
    explicacao: 'A Bula Inter Caetera favorecia fortemente a Espanha ao fixar o limite em apenas 100 léguas a oeste dos Açores e de Cabo Verde; a diplomacia de D. João II conseguiu empurrar o meridiano para 370 léguas em Tordesilhas.'
  },
  {
    id: 'Q069',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'O Tratado de Tordesilhas foi aceito e respeitado de forma pacífica por todas as demais potências europeias, como França, Inglaterra e Holanda, que renunciaram a explorar a América.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Lembre-se do contrabando e das invasões estrangeiras nas Américas durante os séculos XVI e XVII.',
    explicacao: 'Falso. Nações excluídas da partilha ibérica — como França, Inglaterra e Holanda — contestaram Tordesilhas (o rei francês Francisco I chegou a ironizar pedindo para ver o "testamento de Adão") e promoveram expedições, comércio ilegal e invasões.'
  },
  {
    id: 'Q070',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Qual dificuldade técnica marcou a aplicação prática do Tratado de Tordesilhas ao longo dos séculos XVI e XVII?',
    opcoes: [
      'A inexistência de qualquer mapa da Europa ocidental no século XVI',
      'O desaparecimento do texto original do tratado logo após 1500',
      'A imprecisão dos instrumentos da época para calcular a longitude exata e a divergência sobre qual ilha de Cabo Verde servia de ponto de partida'
    ],
    correta: 2,
    dica: 'Pense nos desafios da cartografia renascentista para medir distâncias de leste a oeste no oceano.',
    explicacao: 'Sem instrumentos precisos para determinar a longitude e sem consenso sobre a ilha exata de referência em Cabo Verde ou o tamanho da légua, Portugal e Espanha produziam mapas divergentes sobre onde passava a linha.'
  },
  {
    id: 'Q071',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Por que a insistência do rei português D. João II em deslocar o meridiano para 370 léguas a oeste de Cabo Verde em 1494 foi considerada estratégica para Portugal mesmo antes de 1500?',
    opcoes: [
      'Porque assegurava o controle português sobre a navegação pelo Atlântico Sul rumo às Índias e ampliava o espaço marítimo que acabou incluindo terras a oeste',
      'Porque entregava à Espanha todas as feitorias portuguesas da costa da África',
      'Porque garantia a independência imediata das futuras colônias americanas'
    ],
    correta: 0,
    dica: 'Pense nas manobras de navegação necessárias no Atlântico Sul para contornar o sul da África rumo ao Oceano Índico.',
    explicacao: 'Para contornar o sul da África aproveitando ventos e correntes marítimas, as esquadras portuguesas precisavam abrir rotas amplas no Atlântico Sul; afastar o meridiano protegia o caminho para as Índias e eventuais terras a oeste.'
  },
  {
    id: 'Q072',
    tema: 'Tratado de Tordesilhas',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Embora tenha sido um marco da diplomacia europeia nas Grandes Navegações, o Tratado de Tordesilhas partilhou terras já habitadas por milhões de indígenas sem reconhecer sua soberania ou participação nas negociações.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Analise o acordo sob a perspectiva dos povos originários que já viviam no continente americano antes de 1494.',
    explicacao: 'Verdadeiro. O tratado expressava uma visão eurocêntrica de posse e expansão territorial que desconsiderava completamente a soberania, as culturas e os direitos dos povos indígenas americanos.'
  },

  // TEMA 10: UNIÃO IBÉRICA (Q073–Q080)
  {
    id: 'Q073',
    tema: 'União Ibérica',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual crise política em Portugal deu origem à União Ibérica (1580–1640), período em que as coroas portuguesa e espanhola ficaram sob o mesmo monarca?',
    opcoes: [
      'A deposição do rei português por uma revolução republicana em Lisboa',
      'A crise sucessória aberta após o desaparecimento do rei D. Sebastião em Alcácer-Quibir (1578) e a morte de seu tio-avô, o cardeal D. Henrique (1580), levando Filipe II da Espanha ao trono português',
      'A derrota de Portugal para a Holanda na Guerra dos Sete Anos'
    ],
    correta: 1,
    dica: 'Lembre-se do jovem rei português que morreu sem deixar herdeiros diretos em uma expedição militar no norte da África.',
    explicacao: 'Sem herdeiros diretos após a morte de D. Sebastião (1578) e do cardeal D. Henrique (1580), o rei espanhol Filipe II reivindicou e assumiu o trono português (coroado como Filipe I de Portugal), iniciando a União Ibérica.'
  },
  {
    id: 'Q074',
    tema: 'União Ibérica',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Com a União Ibérica, Portugal foi anexado como uma simples província espanhola, perdendo imediatamente suas leis, sua moeda e o uso oficial da língua portuguesa.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Recorde o compromisso assumido por Filipe II nas Cortes de Tomar, em 1581, ao ser aclamado rei de Portugal.',
    explicacao: 'Falso. Nas Cortes de Tomar (1581), Filipe II comprometeu-se a preservar formalmente as leis, os cargos administrativos, a moeda e a língua portuguesa nos domínios de Portugal, em um regime de união dinástica (monarquia compósita).'
  },
  {
    id: 'Q075',
    tema: 'União Ibérica',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual foi uma das consequências geopolíticas imediatas da União Ibérica para o império ultramarino português e para o Brasil Colonial?',
    opcoes: [
      'O encerramento definitivo de todas as disputas marítimas no Oceano Atlântico',
      'A devolução imediata do litoral brasileiro aos povos indígenas',
      'A exposição dos domínios portugueses aos ataques e invasões de potências inimigas da Espanha, como Holanda, França e Inglaterra'
    ],
    correta: 2,
    dica: 'Pense no que aconteceu com os adversários europeus dos Habsburgo espanhóis quando Portugal passou a ter o mesmo soberano.',
    explicacao: 'Ao compartilhar o mesmo soberano com a Espanha, o império ultramarino português — incluindo o Brasil — envolveu-se nas guerras europeias dos Habsburgo e tornou-se alvo militar e comercial dos inimigos da monarquia espanhola.'
  },
  {
    id: 'Q076',
    tema: 'União Ibérica',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Durante a União Ibérica, qual tentativa estrangeira de colonização ocorreu no litoral norte do Brasil entre 1612 e 1615, resultando na fundação inicial de São Luís?',
    opcoes: [
      'A França Equinocial, instalada por franceses no Maranhão e derrotada por forças luso-coloniais com apoio de aliados indígenas',
      'A Nova Holanda, estabelecida por corsários ingleses no litoral de Santa Catarina',
      'A Colônia do Sacramento, fundada por jesuítas espanhóis no sertão de Minas Gerais'
    ],
    correta: 0,
    dica: 'O nome desse projeto francês fazia referência à proximidade da linha do Equador.',
    explicacao: 'Entre 1612 e 1615, franceses instalaram a França Equinocial no Maranhão e fundaram São Luís, sendo expulsos por expedições luso-coloniais apoiadas por guerreiros indígenas aliados.'
  },
  {
    id: 'Q077',
    tema: 'União Ibérica',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Em 1621, durante a União Ibérica, a Coroa criou o Estado do Maranhão — administrativamente separado do Estado do Brasil — para reforçar a defesa militar e o controle da região Norte e da Amazônia contra invasores estrangeiros.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Considere as dificuldades de comunicação marítima entre Salvador e o extremo norte da colônia no século XVII.',
    explicacao: 'Verdadeiro. O regime de ventos e correntes marítimas dificultava a ligação entre o Norte e Salvador; separar o Estado do Maranhão, com comunicação direta com Lisboa, visava proteger e ocupar o vale amazônico.'
  },
  {
    id: 'Q078',
    tema: 'União Ibérica',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Como ficou conhecido o movimento de 1640 que encerrou os sessenta anos da União Ibérica e restabeleceu a independência da Coroa portuguesa?',
    opcoes: [
      'Revolução Liberal do Porto, que coroou D. Pedro I como imperador',
      'Restauração Portuguesa, que aclamou D. João IV e inaugurou a Dinastia de Bragança',
      'Insurreição de Avis, que transformou Portugal em república parlamentarista'
    ],
    correta: 1,
    dica: 'Esse evento devolveu o trono português a uma dinastia própria que governaria até o século XIX.',
    explicacao: 'A Restauração Portuguesa de 1º de dezembro de 1640 rompeu a união dinástica com a Espanha e levou ao trono D. João IV, dando início à Dinastia de Bragança.'
  },
  {
    id: 'Q079',
    tema: 'União Ibérica',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Qual efeito territorial de longo prazo a União Ibérica deixou para a formação geográfica do Brasil mesmo após o retorno da separação entre Portugal e Espanha em 1640?',
    opcoes: [
      'A devolução obrigatória de toda a região amazônica ao Vice-Reino do Peru',
      'O congelamento permanente das fronteiras coloniais exatamente sobre a linha de 1494',
      'A consolidação da presença portuguesa em vastas terras a oeste do meridiano de Tordesilhas, que Portugal manteve ocupadas após 1640 e negociou diplomaticamente no século XVIII'
    ],
    correta: 2,
    dica: 'Pense no que aconteceu com os fortes, missões e rotas abertas por colonos portugueses no interior durante os 60 anos de união das coroas.',
    explicacao: 'Como as fronteiras entre domínios ibéricos perderam rigor prático durante a União Ibérica, a ocupação portuguesa avançou pelo Norte e pelo interior, permanecendo sob controle luso após 1640.'
  },
  {
    id: 'Q080',
    tema: 'União Ibérica',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'A perda de importantes entrepostos portugueses na Ásia e na África durante as guerras da União Ibérica fez com que o Brasil passasse a ocupar um papel ainda mais central na sustentação econômica de Portugal após 1640.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Compare o declínio das rotas portuguesas no Oceano Índico com o peso do açúcar — e depois do ouro — brasileiro.',
    explicacao: 'Verdadeiro. Enfraquecido no comércio asiático após os ataques holandeses e ingleses durante a União Ibérica, Portugal passou a depender cada vez mais das riquezas do Atlântico Sul e do Brasil.'
  },

  // TEMA 11: HOLANDESES NO BRASIL (Q081–Q088)
  {
    id: 'Q081',
    tema: 'Holandeses no Brasil',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Antes de invadirem o Nordeste no século XVII, qual era o principal papel dos holandeses na economia açucareira do Brasil Colonial?',
    opcoes: [
      'Eram parceiros comerciais essenciais no financiamento, transporte, refino e distribuição do açúcar brasileiro na Europa — parceria rompida pelo embargo espanhol durante a União Ibérica',
      'Eram os proprietários legais de todas as capitanias hereditárias do litoral sul',
      'Eram os únicos responsáveis pela catequese católica nas missões do interior'
    ],
    correta: 0,
    dica: 'Os holandeses não eram estranhos ao negócio do açúcar brasileiro antes da criação da Companhia das Índias Ocidentais (WIC).',
    explicacao: 'Os comerciantes neerlandeses (holandeses) financiavam, refinavam e distribuíam boa parte do açúcar brasileiro na Europa. Proibidos pela Espanha de comerciar com os portos portugueses, fundaram a WIC (1621) para conquistar diretamente áreas produtoras.'
  },
  {
    id: 'Q082',
    tema: 'Holandeses no Brasil',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'As invasões holandesas no século XVII restringiram-se exclusivamente à capitania de Pernambuco, não tendo ocorrido nenhuma ocupação de Salvador.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Lembre-se do primeiro grande ataque da Companhia das Índias Ocidentais em 1624, seis anos antes da conquista de Olinda e Recife.',
    explicacao: 'Falso. A primeira invasão holandesa ocorreu em Salvador (1624–1625), então capital da colônia; os invasores foram expulsos por uma armada luso-espanhola conhecida como Jornada dos Vassalos, somada à resistência local.'
  },
  {
    id: 'Q083',
    tema: 'Holandeses no Brasil',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Durante o governo de João Maurício de Nassau em Pernambuco (1637–1644), o Recife passou por marcantes transformações que incluíram:',
    opcoes: [
      'A destruição de todos os engenhos de açúcar e a proibição da entrada de pintores e cientistas',
      'Obras na Cidade Maurícia (pontes, drenagem, jardim botânico e palácios), empréstimos aos senhores de engenho e o patrocínio a artistas e naturalistas como Frans Post e Albert Eckhout',
      'A transferência imediata da sede do governo holandês para a vila de São Vicente'
    ],
    correta: 1,
    dica: 'Nassau trouxe uma famosa comitiva artística e científica para retratar a natureza e a sociedade do Nordeste.',
    explicacao: 'Nassau modernizou o Recife (Mauritsstad) com pontes, palácios, jardim botânico e observatório, concedeu créditos para reativar engenhos e patrocinou artistas e naturalistas europeus que produziram registros preciosos da flora, da fauna e da população colonial.'
  },
  {
    id: 'Q084',
    tema: 'Holandeses no Brasil',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'No período de Maurício de Nassau, a relativa tolerância religiosa praticada no Recife permitiu o funcionamento da Sinagoga Kahal Zur Israel — a primeira das Américas — e o culto católico, sem contudo eliminar tensões religiosas nem a escravidão.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Compare a política religiosa pragmática de Nassau com a perseguição da Inquisição ibérica, sem idealizar a sociedade escravista.',
    explicacao: 'Verdadeiro. Para atrair mercadores e pacificar colonos, Nassau permitiu certa liberdade de culto a judeus e católicos no Recife, embora persistissem atritos religiosos (inclusive com pregadores calvinistas) e o sistema escravista fosse plenamente mantido.'
  },
  {
    id: 'Q085',
    tema: 'Holandeses no Brasil',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'As Batalhas dos Guararapes (1648 e 1649), marcos militares decisivos da Insurreição Pernambucana que levaram à rendição holandesa em 1654, destacaram-se por reunir:',
    opcoes: [
      'Apenas mercenários franceses contratados pelo rei da Inglaterra',
      'Exclusivamente tropas regulares enviadas de Madri sob comando espanhol',
      'Uma frente heterogênea formada por colonos e moradores locais, indígenas (como os comandados por Filipe Camarão) e negros livres, libertos e escravizados (como o terço de Henrique Dias)'
    ],
    correta: 2,
    dica: 'Pense na diversidade de grupos mobilizados nos combates travados nos montes Guararapes, próximos ao Recife.',
    explicacao: 'A resistência contra o domínio da WIC articulou senhores de engenho, moradores locais, tropas indígenas lideradas por Filipe Camarão e combatentes negros (livres, libertos e escravizados) do terço de Henrique Dias, culminando na rendição holandesa em 1654.'
  },
  {
    id: 'Q086',
    tema: 'Holandeses no Brasil',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Qual foi uma das principais consequências econômicas internacionais da expulsão definitiva dos holandeses do Nordeste brasileiro em 1654?',
    opcoes: [
      'Os holandeses ampliaram decisivamente a produção açucareira nas Antilhas (Caribe) com capitais e técnicas trazidas do Brasil, gerando forte concorrência que derrubou os preços do açúcar brasileiro',
      'O açúcar brasileiro dobrou de preço na Europa por falta total de outros produtores tropicais',
      'A Holanda abandonou o comércio marítimo atlântico durante todo o século XVII'
    ],
    correta: 0,
    dica: 'Depois de deixarem o Nordeste, em qual região das Américas os holandeses intensificaram a produção de açúcar concorrente?',
    explicacao: 'Aplicando capitais e a experiência adquirida em Pernambuco, os holandeses impulsionaram ainda mais a produção de açúcar nas Antilhas, gerando forte concorrência internacional e crise na economia açucareira do Brasil.'
  },
  {
    id: 'Q087',
    tema: 'Holandeses no Brasil',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Por que, durante a ocupação de Pernambuco, a Companhia das Índias Ocidentais (WIC) também investiu na conquista de entrepostos portugueses na costa africana, como São Jorge da Mina e Luanda?',
    opcoes: [
      'Para interromper o tráfico atlântico e libertar os povos africanos escravizados',
      'Para assegurar o abastecimento direto de africanos escravizados indispensáveis à produção dos engenhos açucareiros sob domínio holandês',
      'Para substituir a produção de açúcar nordestino pela mineração de ferro em Angola'
    ],
    correta: 1,
    dica: 'Lembre-se da interdependência estrutural entre os engenhos do Nordeste e o comércio atlântico de mão de obra escravizada.',
    explicacao: 'O funcionamento dos engenhos do Brasil Holandês dependia do fluxo contínuo de escravizados; conquistar entrepostos como São Jorge da Mina (1637) e Luanda (1641) garantiu à WIC o controle direto desse tráfico.'
  },
  {
    id: 'Q088',
    tema: 'Holandeses no Brasil',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Em reconhecimento à atuação decisiva de combatentes negros e indígenas nas Batalhas dos Guararapes, a vitória na Insurreição Pernambucana resultou na abolição da escravidão e na igualdade jurídica no Nordeste após 1654.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Avalie quem liderou politicamente a Insurreição Pernambucana e qual ordem social predominou após a saída da WIC.',
    explicacao: 'Falso. Apesar da atuação decisiva e das reivindicações de combatentes negros e indígenas, a Insurreição Pernambucana foi conduzida pela elite açucareira e preservou integralmente a escravidão e as hierarquias coloniais.'
  },

  // TEMA 12: ENTRADAS E BANDEIRAS (Q089–Q096)
  {
    id: 'Q089',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Na classificação clássica da expansão territorial do Brasil Colonial, qual é a diferença organizacional entre as "Entradas" e as "Bandeiras"?',
    opcoes: [
      'As Entradas eram viagens marítimas para a Ásia, enquanto as Bandeiras ocorriam apenas no litoral nordestino',
      'As Entradas eram chefiadas por missionários jesuítas, enquanto as Bandeiras eram comandadas por juízes de fora',
      'As Entradas eram expedições oficiais financiadas pela Coroa portuguesa, enquanto as Bandeiras eram iniciativas particulares organizadas sobretudo a partir de São Paulo de Piratininga'
    ],
    correta: 2,
    dica: 'Observe quem financiava e organizava cada um desses tipos de expedição rumo ao interior.',
    explicacao: 'Na classificação tradicional, as Entradas tinham caráter oficial e patrocínio régio, ao passo que as Bandeiras eram empreendimentos privados, fortemente vinculados à vila de São Paulo e à Capitania de São Vicente.'
  },
  {
    id: 'Q090',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'As bandeiras de prospecção (ou mineração) desempenharam papel decisivo na descoberta das primeiras grandes jazidas de ouro no interior da colônia, em regiões como Minas Gerais, Goiás e Mato Grosso.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Relacione a busca bandeirante por metais preciosos à origem da economia mineradora do século XVIII.',
    explicacao: 'Verdadeiro. A partir do final do século XVII, expedições bandeirantes localizaram jazidas auríferas em Minas Gerais e, depois, em Goiás e Mato Grosso, redirecionando o eixo econômico da colônia.'
  },
  {
    id: 'Q091',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Por que a vila de São Paulo de Piratininga tornou-se o principal ponto de partida das bandeiras nos séculos XVI e XVII?',
    opcoes: [
      'Por estar afastada dos grandes lucros do açúcar nordestino e dispor de poucos recursos para adquirir africanos escravizados, impulsionando os colonos a buscar mão de obra indígena e riquezas no interior',
      'Por ser a sede do Governo-Geral e concentrar o maior porto exportador de açúcar do Atlântico Sul',
      'Por ter recebido autorização da Coroa espanhola para explorar livremente a prata do Peru'
    ],
    correta: 0,
    dica: 'Compare a situação econômica da Capitania de São Vicente no século XVII com a riqueza dos engenhos de Pernambuco e da Bahia.',
    explicacao: 'Com economia mais modesta voltada ao abastecimento e menor acesso ao tráfico atlântico de africanos, os moradores do planalto paulista aproveitaram sua posição junto a rios e trilhas indígenas para organizar expedições de captura e busca por metais no interior.'
  },
  {
    id: 'Q092',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que as missões (reduções) jesuíticas espanholas, como as do Guairá e do Tape, tornaram-se alvos frequentes dos ataques de bandeirantes paulistas?',
    opcoes: [
      'Porque guardavam grandes reservas de diamantes extraídos da Cordilheira dos Andes',
      'Porque reuniam milhares de indígenas (sobretudo guaranis) já concentrados em aldeamentos e habituados ao trabalho agrícola sistemático, facilitando a captura em larga escala',
      'Porque os jesuítas haviam convidado os bandeirantes para administrar as reduções'
    ],
    correta: 1,
    dica: 'Compare a dificuldade de localizar pequenos grupos dispersos na mata com a concentração populacional nas reduções.',
    explicacao: 'As missões jesuíticas concentravam grande número de indígenas guaranis já adaptados à disciplina do trabalho agrícola, tornando-se alvos preferenciais — e brutalmente atacados — pelas bandeiras de apresamento.'
  },
  {
    id: 'Q093',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'As bandeiras paulistas eram compostas exclusivamente por nobres europeus vestidos com armaduras metálicas pesadas, que rejeitavam a língua e os hábitos dos povos indígenas.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense em quem conhecia as trilhas, os rios, os alimentos e a língua das matas no século XVII.',
    explicacao: 'Falso. As bandeiras reuniam majoritariamente mamelucos (mestiços de portugueses e indígenas) e muitos indígenas aliados ou submetidos, que caminhavam frequentemente descalços, falavam a língua geral (de base tupi) e usavam técnicas nativas de sobrevivência.'
  },
  {
    id: 'Q094',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'No chamado "sertanismo de contrato", qual serviço bandeirantes como Domingos Jorge Velho eram pagos para executar por autoridades coloniais e grandes fazendeiros?',
    opcoes: [
      'Negociar tratados de paz igualitários que devolvessem o sertão aos povos nativos',
      'Construir engenhos hidráulicos de açúcar no litoral do Rio Grande do Sul',
      'Combater povos indígenas que resistiam à ocupação do sertão e destruir quilombos, como o Quilombo dos Palmares'
    ],
    correta: 2,
    dica: 'Lembre-se de quem foi contratado na década de 1690 para liderar o ataque final contra Palmares.',
    explicacao: 'No sertanismo de contrato, bandeirantes eram contratados como força militar mercenária para reprimir indígenas resistentes (como na Guerra dos Bárbaros) e destruir quilombos, incluindo Palmares.'
  },
  {
    id: 'Q095',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'O que foram as "monções" no século XVIII, consideradas um desdobramento logístico do movimento bandeirante?',
    opcoes: [
      'Expedições fluviais organizadas em comboios de canoas que partiam da região de São Paulo pelos rios do interior para abastecer as minas de Cuiabá e Mato Grosso e escoar ouro',
      'Rebeliões urbanas de artesãos contra a cobrança do imposto do quinto em Salvador',
      'Ventos sazonais usados apenas por navios franceses na rota das especiarias asiáticas'
    ],
    correta: 0,
    dica: 'Diferente das marchas a pé pelas matas, essas expedições aproveitavam rios como o Tietê, o Paraná e o Pardo nas épocas favoráveis de navegação.',
    explicacao: 'As monções eram comboios fluviais organizados periodicamente para ligar São Paulo às distantes zonas mineradoras de Mato Grosso, transportando ferramentas, sal, alimentos, escravizados e ouro.'
  },
  {
    id: 'Q096',
    tema: 'Entradas e Bandeiras',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'A historiografia contemporânea revisa criticamente a imagem heroica e civilizadora dos bandeirantes consolidada em monumentos do início do século XX, destacando também a violência, a destruição de aldeamentos e a escravização promovidas por essas expedições.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Reflita sobre a diferença entre os discursos de exaltação regional do passado e a análise histórica crítica atual.',
    explicacao: 'Verdadeiro. Embora as bandeiras tenham contribuído para o alargamento das fronteiras coloniais e a descoberta de ouro, a pesquisa histórica evidencia seu caráter violento contra povos indígenas e populações quilombolas.'
  },

  // TEMA 13: GADO (Q097–Q104)
  {
    id: 'Q097',
    tema: 'Gado',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Nos primeiros séculos da colonização, qual foi o papel essencial do gado bovino junto aos engenhos de açúcar do litoral?',
    opcoes: [
      'Substituir o açúcar como principal produto agrícola exportado para a Europa',
      'Fornecer força motriz para moendas e carros de boi, além de carne, leite e couro para o funcionamento cotidiano da propriedade',
      'Servir exclusivamente como moeda oficial nas Câmaras Municipais'
    ],
    correta: 1,
    dica: "Pense em como a cana cortada e a lenha eram transportadas e em como funcionavam os engenhos sem roda-d'água.",
    explicacao: 'O gado era indispensável aos engenhos, atuando como força de tração nos trapiches e no transporte de cana e lenha, além de abastecer a população com carne e couro.'
  },
  {
    id: 'Q098',
    tema: 'Gado',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Diferentemente da lavoura açucareira, voltada sobretudo à exportação para a Europa, a pecuária colonial teve como principal função abastecer o mercado interno com carne, couro e animais de tração.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Compare o destino comercial das caixas de açúcar com o consumo cotidiano dos rebanhos dentro da própria colônia.',
    explicacao: 'Verdadeiro. A pecuária desenvolveu-se inicialmente como atividade complementar aos engenhos e, depois, às áreas mineradoras, estruturando rotas fundamentais de abastecimento interno.'
  },
  {
    id: 'Q099',
    tema: 'Gado',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Por que o historiador Capistrano de Abreu cunhou a expressão "Civilização do Couro" para descrever a sociedade que se formou no sertão nordestino colonial?',
    opcoes: [
      'Porque os sertanejos exportavam sapatos industrializados para a corte de Lisboa',
      'Porque o couro substituiu o ouro na cobrança do imposto do quinto em Minas Gerais',
      'Porque o couro bovino estava presente em quase todos os objetos do cotidiano sertanejo — de vestimentas e chapéus de vaqueiros a camas, cordas, portas e embalagens'
    ],
    correta: 2,
    dica: 'Considere a escassez de tecidos e metais no interior semiárido e a abundância da matéria-prima vinda dos rebanhos.',
    explicacao: 'No sertão colonial, o couro servia para produzir gibões, perneiras, chapéus, alforjes, redes, cantis, cordas e fardos de transporte, marcando profundamente a cultura material da região.'
  },
  {
    id: 'Q100',
    tema: 'Gado',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Qual foi o objetivo da Carta Régia de 1701, que proibiu a criação de gado em uma faixa de até dez léguas a partir do litoral açucareiro?',
    opcoes: [
      'Impedir que o gado criado solto invadisse e destruísse os canaviais, empurrando a pecuária ainda mais para o interior do sertão',
      'Encerrar definitivamente o consumo de carne bovina em toda a América Portuguesa',
      'Obrigar os senhores de engenho a transferir seus engenhos para a Amazônia'
    ],
    correta: 0,
    dica: 'A criação extensiva não usava cercas, o que gerava conflitos diretos com as plantações de cana da Zona da Mata.',
    explicacao: 'Como o gado era criado solto em grandes áreas sem cercas, a Coroa determinou seu afastamento da faixa litorânea para proteger os canaviais, acelerando a interiorização pelo sertão.'
  },
  {
    id: 'Q101',
    tema: 'Gado',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Por utilizar exclusivamente vaqueiros livres e assalariados, a pecuária do Brasil Colonial jamais empregou o trabalho de pessoas escravizadas.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Embora houvesse menos escravizados nos currais do que nos engenhos, verifique se essa mão de obra esteve totalmente ausente das fazendas de gado e das charqueadas.',
    explicacao: 'Falso. Embora a pecuária sertaneja contasse com forte presença de trabalhadores livres (mestiços, indígenas e libertos), pessoas escravizadas também trabalharam em fazendas de criação e, em grande número, nas charqueadas do Sul.'
  },
  {
    id: 'Q102',
    tema: 'Gado',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Ao longo do século XVIII, de que maneira a pecuária da região Sul (Rio Grande do Sul e campos sulinos) integrou-se economicamente à região mineradora de Minas Gerais?',
    opcoes: [
      'Exportando exclusivamente cana-de-açúcar moída para os portos de Salvador',
      'Fornecendo tropas de mulas, gado, couro e — a partir do final do século XVIII — charque conduzidos por tropeiros em rotas que passavam por feiras como a de Sorocaba',
      'Substituindo a exploração de ouro pela criação de gado dentro das galerias subterrâneas'
    ],
    correta: 1,
    dica: 'Pense no papel dos tropeiros e das mulas na ligação entre o extremo sul e as vilas montanhosas de Minas Gerais.',
    explicacao: 'O crescimento populacional das Minas gerou enorme demanda por animais de carga e alimentos, integrando o Sul ao Sudeste por meio do comércio de muares, couro e charque conduzidos pelos tropeiros.'
  },
  {
    id: 'Q103',
    tema: 'Gado',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'No sertão nordestino colonial, como funcionava o sistema de remuneração conhecido como "quarta" (ou "sorte") adotado entre fazendeiros e vaqueiros?',
    opcoes: [
      'O vaqueiro pagava um quarto do seu salário em ouro à Casa de Fundição de Salvador',
      'O fazendeiro dividia igualmente um quarto de suas terras com todos os moradores da vila vizinha',
      'Após um período de trabalho (em geral quatro ou cinco anos), o vaqueiro recebia um em cada quatro bezerros nascidos no rebanho, podendo formar seu próprio rebanho'
    ],
    correta: 2,
    dica: 'Em uma região com pouca moeda circulante, o pagamento do vaqueiro era feito com parte das próprias crias do gado.',
    explicacao: 'Pelo sistema da quarta (ou sorte), o vaqueiro recebia 25% das crias nascidas após alguns anos de serviço, o que lhe permitia acumular algumas cabeças de gado e, em certos casos, estabelecer novos currais no sertão.'
  },
  {
    id: 'Q104',
    tema: 'Gado',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'O avanço das fazendas de gado pelo sertão nordestino não ocorreu sobre terras vazias, provocando violentos conflitos pela posse do território conhecidos como Guerra dos Bárbaros (ou Confederação dos Cariris).',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Lembre-se dos povos indígenas do interior nordestino, como os cariris e os janduís, que habitavam a região antes da chegada dos currais.',
    explicacao: 'Verdadeiro. A expansão pecuarista invadiu territórios indígenas no interior nordestino, desencadeando décadas de resistência armada nativa e violenta repressão colonial entre o final do século XVII e o início do XVIII.'
  },

  // TEMA 14: REVOLTAS NATIVISTAS (Q105–Q112)
  {
    id: 'Q105',
    tema: 'Revoltas Nativistas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual característica principal define as chamadas "Revoltas Nativistas" ocorridas no Brasil Colonial entre o final do século XVII e o início do século XVIII?',
    opcoes: [
      'Contestavam abusos fiscais, monopólios comerciais ou disputas políticas locais, sem propor o rompimento definitivo com Portugal nem a independência da colônia',
      'Defendiam a criação imediata de uma república independente abrangendo toda a América do Sul',
      'Eram movimentos pacíficos organizados pela Coroa para distribuir terras aos escravizados'
    ],
    correta: 0,
    dica: 'Diferencie movimentos que reivindicavam mudanças administrativas dentro do império daqueles que buscavam a separação política.',
    explicacao: 'As revoltas classificadas como nativistas tinham caráter regional e focavam problemas imediatos (tributos, monopólios ou disputas entre elites), sem questionar o domínio geral da Coroa portuguesa.'
  },
  {
    id: 'Q106',
    tema: 'Revoltas Nativistas',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'Na Guerra dos Emboabas (1707–1709), o apelido "emboabas" era usado pelos bandeirantes paulistas exclusivamente para designar soldados enviados diretamente de Portugal, não incluindo moradores vindos de outras capitanias do Brasil.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Pense na origem variada dos forasteiros que migraram em massa para a região das minas após a descoberta do ouro.',
    explicacao: 'Falso. Os paulistas chamavam de "emboabas" (forasteiros) tanto os portugueses recém-chegados quanto os colonos oriundos de outras capitanias, como Bahia, Pernambuco e Rio de Janeiro.'
  },
  {
    id: 'Q107',
    tema: 'Revoltas Nativistas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Após a intervenção da Coroa portuguesa para encerrar a Guerra dos Mascates (1710–1711), qual mudança política consolidou-se em Pernambuco?',
    opcoes: [
      'O Recife perdeu o direito de possuir porto marítimo e foi incorporado novamente à Bahia',
      'Os senhores de engenho de Olinda obtiveram independência política em relação a Portugal',
      'O Recife teve confirmada sua autonomia como vila e passou a sediar o governo da capitania, refletindo o crescente peso econômico dos comerciantes'
    ],
    correta: 2,
    dica: 'Observe qual das duas localidades saiu fortalecida como centro administrativo e comercial de Pernambuco nos séculos seguintes.',
    explicacao: 'Mesmo anistiando parte dos envolvidos após o conflito, a Coroa manteve a autonomia municipal do Recife e confirmou sua importância política como sede do governo pernambucano.'
  },
  {
    id: 'Q108',
    tema: 'Revoltas Nativistas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Qual foi o desfecho da Revolta de Beckman (Maranhão, 1684) após a chegada do novo governador enviado por Portugal, Gomes Freire de Andrade?',
    opcoes: [
      'O Maranhão conquistou independência política imediata e expulsou definitivamente todas as autoridades portuguesas',
      'O movimento foi reprimido com a condenação à forca de Manuel Beckman e Jorge Sampaio, mas a Coroa acabou extinguindo a Companhia de Comércio do Maranhão diante de sua ineficiência',
      'Os jesuítas foram proibidos de atuar no Brasil já em 1685 e substituídos por pastores holandeses'
    ],
    correta: 1,
    dica: 'A Coroa puniu severamente os líderes para afirmar sua autoridade, mas reconheceu o fracasso do monopólio comercial que originou o conflito.',
    explicacao: 'Em 1685, Gomes Freire de Andrade reprimiu a revolta e executou líderes como Manuel Beckman e Jorge Sampaio, mas a Coroa extinguiu a Companhia de Comércio do Maranhão e restabeleceu os jesuítas na região.'
  },
  {
    id: 'Q109',
    tema: 'Revoltas Nativistas',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'A derrota dos bandeirantes paulistas na Guerra dos Emboabas (1707–1709), marcada por episódios violentos como o Capão da Traição, impulsionou parte deles a buscar novas jazidas mais a oeste, resultando na descoberta de ouro em Goiás e Mato Grosso.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Pense para onde se deslocaram diversos paulistas depois de perderem a exclusividade sobre as minas de Minas Gerais.',
    explicacao: 'Verdadeiro. Sem conseguir manter o monopólio das lavras mineiras diante dos forasteiros ("emboabas"), muitos paulistas avançaram para o atual Centro-Oeste, descobrindo ouro em Mato Grosso e Goiás nas décadas seguintes.'
  },
  {
    id: 'Q110',
    tema: 'Revoltas Nativistas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Além da execução de Filipe dos Santos pelo governador conde de Assumar, qual medida administrativa direta a Coroa portuguesa adotou após a Revolta de Vila Rica (1720)?',
    opcoes: [
      'Desmembrou a região mineradora de São Paulo, criando a Capitania de Minas Gerais para reforçar a vigilância militar e fiscal',
      'Aboliu o imposto do quinto e fechou definitivamente todas as Casas de Fundição da colônia',
      'Transferiu imediatamente a sede da monarquia portuguesa de Lisboa para Vila Rica'
    ],
    correta: 0,
    dica: 'Antes de 1720, São Paulo e a área das minas formavam uma única capitania.',
    explicacao: 'Em 1720, logo após reprimir a Revolta de Vila Rica, a Coroa separou Minas Gerais de São Paulo, criando uma capitania própria para intensificar o controle administrativo e a arrecadação do ouro.'
  },
  {
    id: 'Q111',
    tema: 'Revoltas Nativistas',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Por que a historiografia contemporânea recomenda cautela ao usar o termo "nativista" para classificar movimentos como Beckman, Emboabas e Mascates?',
    opcoes: [
      'Porque esses conflitos só aconteceram depois da Independência do Brasil em 1822',
      'Porque nenhum morador nascido na América participou de qualquer um desses movimentos',
      'Porque tais revoltas não expressavam ainda uma "consciência nacional brasileira" unificada, mas sim disputas econômicas e políticas de grupos regionais dentro do próprio império português'
    ],
    correta: 2,
    dica: 'Reflita se um senhor de engenho de Olinda em 1710 ou um colono do Maranhão em 1684 já se identificavam como cidadãos de uma nação brasileira unida.',
    explicacao: 'O rótulo "nativista" foi criado posteriormente; no século XVII e início do XVIII, os rebeldes não defendiam uma identidade nacional brasileira, mas privilégios locais e negociações de poder dentro da monarquia portuguesa.'
  },
  {
    id: 'Q112',
    tema: 'Revoltas Nativistas',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Na Revolta de Beckman (1684), os colonos maranhenses rebelaram-se contra os jesuítas porque defendiam a liberdade definitiva dos povos indígenas contra o trabalho compulsório.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Relembre qual era o real motivo da disputa entre os proprietários de terras do Maranhão e a Companhia de Jesus.',
    explicacao: 'Falso. O motivo era justamente o oposto: como a Companhia de Comércio não entregava os africanos escravizados prometidos, os colonos exigiam acesso livre à escravização de indígenas e se opunham ao controle jesuítico sobre os aldeamentos.'
  },

  // TEMA 15: REVOLTAS EMANCIPACIONISTAS (Q113–Q120)
  {
    id: 'Q113',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'O que diferencia historicamente as Revoltas Emancipacionistas (final do século XVIII e início do XIX) das revoltas coloniais anteriores?',
    opcoes: [
      'O pedido de aumento dos impostos coloniais para fortalecer o absolutismo português',
      'A influência das ideias iluministas e o objetivo explícito de romper o vínculo colonial com Portugal, propondo a independência política',
      'A ausência total de repressão por parte das autoridades metropolitanas'
    ],
    correta: 1,
    dica: 'Relacione a palavra "emancipação" à ideia de libertação política em relação à metrópole.',
    explicacao: 'Inspirados pelo Iluminismo, pela Independência dos EUA e pela Revolução Francesa, os movimentos emancipacionistas passaram a questionar o próprio domínio português e a defender a separação política.'
  },
  {
    id: 'Q114',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'facil',
    tipo: 'vf',
    enunciado: 'A ameaça da cobrança forçada da derrama — medida destinada a recolher da população mineira o saldo atrasado da cota anual de 100 arrobas de ouro devidas à Coroa — foi o principal estopim para a articulação da Inconfidência Mineira em 1789.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Pense no impacto fiscal de cobrar impostos atrasados em plena fase de declínio da produção aurífera.',
    explicacao: 'Verdadeiro. Com a queda da extração de ouro, acumularam-se dívidas fiscais em Minas Gerais; a iminência da derrama motivou membros da elite mineira e militares a planejar o levante de 1789.'
  },
  {
    id: 'Q115',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'facil',
    tipo: 'multipla',
    enunciado: 'Qual contratador endividado foi o principal delator da Inconfidência Mineira em 1789, entregando os conspiradores ao governador visconde de Barbacena em troca do perdão de suas dívidas com a Fazenda Real?',
    opcoes: [
      'Joaquim Silvério dos Reis',
      'Tomás Antônio Gonzaga',
      'Cipriano Barata'
    ],
    correta: 0,
    dica: 'Esse coronel e contratador negociou o perdão de suas dívidas fiscais ao denunciar o movimento ao governador de Minas.',
    explicacao: 'O coronel e contratador Joaquim Silvério dos Reis foi o principal delator da conspiração junto ao visconde de Barbacena, provocando a suspensão da derrama e a prisão dos inconfidentes.'
  },
  {
    id: 'Q116',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Além das ideias da Revolução Francesa e da Revolução Haitiana, quais condições concretas da cidade de Salvador em 1798 impulsionaram a forte adesão popular à Conjuração Baiana?',
    opcoes: [
      'O fechamento de todas as minas de ouro de Minas Gerais e a falta de gado no Rio Grande do Sul',
      'A proibição do culto católico e a expulsão dos comerciantes ingleses do Nordeste',
      'A carestia e a escassez de alimentos básicos (como carne e farinha), os altos impostos, os baixos soldos militares e a profunda desigualdade racial e social'
    ],
    correta: 2,
    dica: 'Pense nas dificuldades cotidianas enfrentadas por artesãos, soldados, libertos e escravizados na antiga capital colonial no final do século XVIII.',
    explicacao: 'A transferência da capital para o Rio de Janeiro (1763) e a priorização da exportação agravaram a falta de alimentos e a alta dos preços em Salvador, alimentando o descontentamento popular expresso nos pasquins de 1798.'
  },
  {
    id: 'Q117',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'medio',
    tipo: 'vf',
    enunciado: 'Tanto a Inconfidência Mineira (1789) quanto a Conjuração Baiana (1798) chegaram a derrubar os governadores coloniais e implantar governos republicanos provisórios por vários meses.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 1,
    dica: 'Verifique se os dois movimentos de 1789 e 1798 chegaram a tomar o poder ou se foram descobertos ainda na fase de preparação.',
    explicacao: 'Falso. Tanto a Inconfidência Mineira quanto a Conjuração Baiana foram denunciadas e reprimidas pelas autoridades coloniais antes que os rebeldes conseguissem deflagrar o levante armado e tomar o poder.'
  },
  {
    id: 'Q118',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'medio',
    tipo: 'multipla',
    enunciado: 'Por que a Revolução Pernambucana de 1817 ocupa um lugar singular entre os movimentos emancipacionistas que antecederam a Independência de 1822?',
    opcoes: [
      'Porque contou com o apoio financeiro direto do rei D. João VI para criar uma república',
      'Porque ultrapassou a fase de conspiração, tomou o poder no Recife, instalou um governo republicano provisório por pouco mais de dois meses e expandiu-se por capitanias vizinhas antes de ser reprimida',
      'Porque foi o movimento que redigiu a primeira Constituição do Império em 1824'
    ],
    correta: 1,
    dica: 'Compare o alcance concreto do levante de 1817 no Nordeste com as conjurações mineira e baiana do final do século XVIII.',
    explicacao: 'A Revolução Pernambucana de 1817 efetivamente tomou o poder, organizou um governo provisório republicano e espalhou-se por áreas vizinhas do Nordeste (como Paraíba e Rio Grande do Norte) até ser derrotada pelas tropas enviadas pelo governo de D. João VI.'
  },
  {
    id: 'Q119',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'dificil',
    tipo: 'multipla',
    enunciado: 'Por que, entre todos os réus da Inconfidência Mineira, apenas Joaquim José da Silva Xavier (Tiradentes) teve a pena de morte efetivamente cumprida em 1792, enquanto os demais condenados à forca receberam comutação para degredo na África?',
    opcoes: [
      'Porque Tiradentes possuía condição social mais modesta em comparação aos demais líderes, assumiu protagonismo nos interrogatórios e foi escolhido pela Coroa para uma execução exemplar',
      'Porque Tiradentes foi o único inconfidente capturado vivo pelas tropas portuguesas',
      'Porque os demais envolvidos provaram que eram favoráveis à cobrança imediata da derrama'
    ],
    correta: 0,
    dica: 'Compare a posição social de um alferes sem grandes fortunas com a de magistrados, padres e grandes proprietários envolvidos na devassa.',
    explicacao: 'A sentença da Coroa preservou a vida dos réus de maior prestígio social e econômico (enviando-os ao degredo na África), reservando ao alferes Tiradentes o enforcamento e o esquartejamento públicos como demonstração de força régia.'
  },
  {
    id: 'Q120',
    tema: 'Revoltas Emancipacionistas',
    dificuldade: 'dificil',
    tipo: 'vf',
    enunciado: 'Nem a Inconfidência Mineira (1789) nem a Conjuração Baiana (1798) projetavam a independência de um único país unificado correspondente ao atual Brasil, mas sim a emancipação regional de suas respectivas capitanias — Minas Gerais e Bahia.',
    opcoes: ['Verdadeiro', 'Falso'],
    correta: 0,
    dica: 'Pense no horizonte geográfico e político das capitanias no final do século XVIII, antes mesmo da chegada da Corte ao Rio de Janeiro em 1808.',
    explicacao: 'Verdadeiro. No final do século XVIII ainda não havia um projeto consolidado de nação brasileira unificada; os inconfidentes planejavam uma república em Minas Gerais (eventualmente articulada a capitanias vizinhas) e os conjurados baianos defendiam a república na Bahia.'
  }
];
