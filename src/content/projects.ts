import { ROTAS } from '@/lib/routes';
import type { Project, ProjectId } from './types';

/**
 * Copy aprovada em `docs/COPY_FINAL_DO_SITE.md`.
 *
 * As fichas públicas na App Store brasileira e no Google Play foram conferidas em 11/11/2026.
 * Os textos das páginas descrevem a experiência publicada ou identificam as prévias do jogo.
 */

export const revalio: Project = {
  id: 'revalio',
  nome: 'Revalio',
  indice: 'EXPERIMENTO 01',
  estado: 'ATIVO',
  categoria: 'APP DE MICROAPRENDIZAGEM',
  // Estado até o lançamento; a partir de `lancamento` o site mostra DISPONÍVEL sozinho.
  status: 'EM DESENVOLVIMENTO',
  lancamento: '2026-08-25',
  frase: 'Estudo médico em doses que cabem no dia.',
  descricao:
    'Um aplicativo de microaprendizagem para quem estuda para o Revalida e para a residência. Sessões curtas que transformam a preparação em decisões, prática, revisão e progresso que você consegue enxergar.',
  cta: 'EXPLORAR REVALIO',
  notaCurta: 'Conteúdo educacional. Não substitui formação, protocolos ou decisão clínica.',
  eyebrow: 'EXPERIMENTO 01 / EDUCAÇÃO MÉDICA',
  subtitulo: 'Estudo médico em doses que cabem no dia.',
  introducao:
    'Microaprendizagem para quem estuda para o Revalida e para a residência: decisões, prática, revisão e um progresso que você consegue enxergar.',
  manifesto: [
    'Estudar medicina exige constância. O Revalio foi criado para que essa constância tenha ritmo, feedback e significado.',
    'Você avança por trilhas, enfrenta atividades curtas, aprende com os erros e constrói uma jornada própria — sem promessas de atalhos.',
  ],
  recursos: [
    {
      titulo: 'Trilhas',
      texto: 'Três trilhas de estudo: Revalida Objetiva, Habilidades Clínicas e Residência Médica, com questões do ENARE e do ENAMED.',
    },
    {
      titulo: 'Atividades',
      texto:
        'Resolva questões comentadas e estações de provas anteriores, treine com simulados completos e revise com flashcards.',
    },
    {
      titulo: 'Revisão',
      texto: 'O Sprint monta uma fila de revisão a partir das questões que você errou.',
    },
    {
      titulo: 'Progressão',
      texto: 'Média, sequência, conquistas e uma coleção de itens para personalizar a jornada.',
    },
    {
      titulo: 'Ritmo',
      texto: 'Sessões curtas funcionam offline. Você pode estudar sem cadastro e usar uma conta para recuperar o progresso em outro aparelho.',
    },
  ],
  aviso:
    'O Revalio tem finalidade exclusivamente educacional. Não presta atendimento, não realiza diagnóstico, não prescreve tratamento, não substitui formação, supervisão profissional ou protocolos oficiais e não garante aprovação ou resultado em prova. É um produto independente, sem vínculo oficial com órgãos examinadores, salvo declaração expressa e documentada.',
  banner: {
    src: '/projects/revalio/revalio-banner-final.png',
    alt: 'Key art do Revalio: campus médico futurista com uma trilha contínua de nós que atravessa o elenco do jogo e termina em uma porta iluminada. A arte traz o título REVALIO e a assinatura Blajeen Labs.',
    largura: 1672,
    altura: 941,
  },
  icone: {
    src: '/projects/revalio/revalio-icon-512.png',
    alt: '',
    tamanho: 512,
  },
  galeria: [],
  galeriaBloqueador: 'screenshotsRevalio',
  plataformas: [],
  // Endereços das fichas tirados do perfil do titular no GitHub (blajeen/blajeen), 29/10/2026.
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/revalio/id6802770612' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.revalio' },
  ],
  ogDescricao: 'Microaprendizagem para quem estuda para o Revalida e a residência.',
  metaTitulo: 'Revalio — Blajeen Labs',
  metaDescricao:
    'Revalio é o app de microaprendizagem da Blajeen Labs para quem estuda para o Revalida e para a residência: trilhas, atividades curtas e revisão dos erros.',
};

export const docalio: Project = {
  id: 'docalio',
  nome: 'Docalio',
  indice: 'EXPERIMENTO 02',
  estado: 'ATIVO',
  categoria: 'JOGO DE ESTRATÉGIA MÉDICA',
  status: 'DISPONÍVEL',
  frase: 'Cada paciente muda a história.',
  descricao:
    'Um jogo de estratégia por níveis: cada plantão traz pacientes que precisam ser salvos a tempo. O segredo não é a rapidez, e sim saber priorizar na hora da emergência.',
  cta: 'CONHECER DOCALIO',
  notaCurta: 'Já disponível. Estratégia com casos ficcionais; não oferece orientação para pacientes reais.',
  eyebrow: 'EXPERIMENTO 02 / ESTRATÉGIA MÉDICA',
  subtitulo: 'Cada paciente muda a história.',
  introducao:
    'Um jogo de estratégia por níveis sobre salvar todos os pacientes a tempo — e sobre a ordem em que você decide atender.',
  manifesto: [
    'Docalio começou como uma ideia de aplicativo médico e cresceu até pedir um mundo próprio.',
    'Cada nível é um plantão com pacientes que se agravam em ritmos diferentes. Não dá para atender todos ao mesmo tempo, e é aí que está o jogo: priorizar sob pressão, sabendo que quem espera tem consequência.',
  ],
  recursos: [],
  pilares: [
    { titulo: 'Triagem sob pressão', texto: 'Escolha quem atender enquanto cada paciente tem seu próprio tempo. A distância até a maca e a duração do atendimento também contam.' },
    { titulo: 'Ferramentas do plantão', texto: 'Use Passo para encurtar a viagem, Choque para acelerar o atendimento ou Seringa para ganhar tempo. As três ferramentas recarregam durante a fase.' },
    { titulo: 'Acampamento em mudança', texto: 'Reponha suprimentos e adapte a ordem de atendimento quando chegam novas ondas, o clima muda ou uma rota fica bloqueada.' },
  ],
  aviso:
    'Docalio é uma experiência de entretenimento e aprendizagem. Casos e personagens são ficcionais. O produto não oferece diagnóstico, prescrição ou orientação para pacientes reais e não substitui formação, supervisão profissional ou protocolos oficiais.',
  banner: {
    src: '/projects/docalio/docalio-banner-final.png',
    alt: 'Key art do Docalio: cena low-poly de uma clínica de campanha vista de cima, com o médico central de uniforme branco e amarelo entre estações de atendimento. A arte traz o título DOCALIO e a assinatura Blajeen Labs.',
    largura: 1672,
    altura: 941,
  },
  icone: {
    src: '/projects/docalio/docalio-icon-mochila-v2.webp',
    alt: '',
    tamanho: 512,
  },
  galeria: [],
  galeriaBloqueador: 'conceptArtDocalio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/docalio/id6806569271' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.docalio' },
  ],
  ogDescricao: 'Docalio já está disponível: estratégia e prioridade na emergência, com casos ficcionais.',
  metaTitulo: 'Docalio — Blajeen Labs',
  metaDescricao:
    'Docalio já está disponível. O jogo de estratégia médica da Blajeen Labs desafia você a priorizar o atendimento de pacientes ficcionais a cada plantão.',
};

export const gramelio: Project = {
  id: 'gramelio',
  nome: 'Gramelio',
  indice: 'EXPERIMENTO 03',
  estado: 'ATIVO',
  categoria: 'JOGO CASUAL PARA CELULAR',
  status: 'DISPONÍVEL',
  frase: 'Coma a grama, encha o estômago, volte ao curral.',
  descricao:
    'Um jogo casual em que um toque na tela move o animal pelo mapa. Na campanha da vaca, a regra é fácil de entender e difícil de otimizar: comer a grama certa, controlar o estômago e voltar ao curral a tempo de produzir leite.',
  cta: 'CONHECER GRAMELIO',
  notaCurta:
    'Já disponível. Um jogo casual de fazenda para planejar caminhos, cuidar do estômago e voltar ao curral.',
  eyebrow: 'EXPERIMENTO 03 / JOGO CASUAL',
  subtitulo: 'Coma a grama, encha o estômago, volte ao curral.',
  introducao:
    'Um quebra-cabeça de rotas na fazenda. Planeje o caminho da vaca, escolha o que comer e volte ao curral antes que o tempo acabe.',
  manifesto: [
    'Gramelio nasceu de uma vontade simples: um jogo que você entende no primeiro toque e continua jogando porque quer acertar melhor.',
    'O mapa cabe na tela e o comando é um só — tocar. A dificuldade não vem de reflexo nem de pressa: vem da ordem em que você decide comer, do espaço que sobra no estômago e do caminho de volta até o curral.',
    'O primeiro mundo tem 20 fases incluídas. Uma compra opcional libera os outros 11 mundos de uma vez.',
  ],
  recursos: [],
  pilares: [
    {
      titulo: 'Um toque',
      texto:
        'Toda a partida cabe em um gesto: você toca no destino e o animal caminha até lá. Sem controle virtual, sem botão escondido.',
    },
    {
      titulo: 'O estômago',
      texto:
        'Comer enche o estômago, e um estômago cheio muda o que dá para fazer no restante da fase. Administrar esse limite é o centro do jogo.',
    },
    {
      titulo: 'O curral',
      texto:
        'A grama vira leite quando o animal volta ao curral. Cada fase é um ciclo curto entre o pasto e a volta para casa.',
    },
    {
      titulo: 'Mapas e mundos',
      texto:
        'São 240 fases em 12 mundos, com pontes, obstáculos e mudanças de clima como neve e tempestades de areia.',
    },
    {
      titulo: 'Missões e progresso',
      texto:
        'Cada fase tem um objetivo próprio, com desafios, estrelas e conquistas para quem quiser fechar tudo.',
    },
    {
      titulo: 'Customização',
      texto:
        'Chapéus, acessórios e currais para deixar a vaca e a fazenda com a sua cara.',
    },
  ],
  aviso:
    'Gramelio é um jogo de entretenimento. Fazendas, animais e missões são ficcionais e não representam prática agropecuária ou cuidado animal real.',
  banner: {
    src: '/projects/gramelio/gramelio-banner-final.png',
    alt: 'Key art do Gramelio: uma vaca de desenho mastigando grama no centro de uma fazenda ensolarada, com celeiro, moinho e riacho ao fundo. A arte traz o título GRAMELIO em uma placa de madeira, o lema "Coma. Planeje. Produza. Repita!", uma fileira de cinco mundos na base e a assinatura Blajeen Labs sobre o céu, no alto à esquerda.',
    largura: 1536,
    altura: 1024,
  },
  icone: {
    src: '/projects/gramelio/gramelio-icon-512.png',
    alt: '',
    tamanho: 512,
  },
  galeria: [],
  galeriaBloqueador: 'arteGramelio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/gramelio/id6805123148' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.gramelio' },
  ],
  ogDescricao: 'Gramelio já está disponível: um toque, um pasto e um estômago para administrar.',
  metaTitulo: 'Gramelio — Blajeen Labs',
  metaDescricao:
    'Gramelio já está disponível. No jogo casual de fazenda da Blajeen Labs, um toque move o animal, a grama vira leite no curral e cada mapa traz novas decisões.',
};

export const catelio: Project = {
  id: 'catelio',
  nome: 'Catelio',
  indice: 'EXPERIMENTO 04',
  estado: 'ATIVO',
  categoria: 'JOGO CASUAL DE EXPLORAÇÃO',
  status: 'DISPONÍVEL',
  frase: 'Um toque, um gato e um mundo para descobrir.',
  descricao:
    'Um jogo casual de exploração em que você guia um gato por regiões pequenas, encontra comida, conhece personagens e descobre novos caminhos.',
  cta: 'CONHECER CATELIO',
  notaCurta: 'Disponível na App Store e no Google Play.',
  eyebrow: 'EXPERIMENTO 04 / JOGO CASUAL',
  subtitulo: 'Um toque, um gato e um mundo para descobrir.',
  introducao:
    'Explore uma cidade brasileira low-poly no ritmo de um gato. Passeie pela feira, atravesse a ponte, entre no metrô e descubra onde tirar uma soneca.',
  manifesto: [
    'Catelio nasceu de uma ideia simples: transformar a curiosidade de um gato em uma jornada que cabe na tela e convida a explorar sem pressa.',
    'Cada região combina caminhos, comida, personagens e pequenos acontecimentos. O jogador decide para onde ir, o que descobrir e quando voltar.',
  ],
  recursos: [],
  pilares: [
    {
      titulo: 'Um toque',
      texto: 'Toque no destino e o gato caminha até lá. O comando é direto, legível e pensado para celular.',
    },
    {
      titulo: 'Exploração em regiões',
      texto: 'Mapas compactos, com passagens e pontos de interesse que incentivam voltar e observar melhor.',
    },
    {
      titulo: 'Fome e cuidado',
      texto: 'Encontrar alimentos e administrar a fome cria um ritmo leve entre explorar, interagir e retornar.',
    },
    {
      titulo: 'Momentos de gato',
      texto: 'Interações opcionais com personagens e objetos dão personalidade ao caminho sem interromper o controle.',
    },
    {
      titulo: 'Dez gatos e dezoito capítulos',
      texto: 'Escolha a raça, a pelagem e o nome do seu gato. A história se revela pelos lugares da cidade, e o jogo salva onde você parou.',
    },
  ],
  aviso:
    'Catelio é um jogo de entretenimento. Personagens, regiões e situações são ficcionais e não representam orientação sobre cuidados reais com animais.',
  banner: {
    src: '/projects/catelio/catelio-banner-city.png',
    alt: 'Catelio em uma cidade noturna low-poly: um gato laranja explora telhados iluminados e caminhos cheios de descobertas.',
    largura: 1672,
    altura: 941,
  },
  icone: {
    src: '/projects/catelio/catelio-icon-512.png',
    alt: '',
    tamanho: 512,
  },
  galeria: [],
  galeriaBloqueador: 'conceptArtCatelio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/catelio/id6806569561' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.catelio' },
  ],
  ogDescricao: 'Explore uma cidade brasileira low-poly com um gato. Disponível na App Store e no Google Play.',
  metaTitulo: 'Catelio — Blajeen Labs',
  metaDescricao:
    'Catelio é o jogo casual de exploração da Blajeen Labs: descubra uma cidade brasileira low-poly com um gato. Disponível na App Store e no Google Play.',
};

export const morvelio: Project = {
  id: 'morvelio',
  nome: 'Morvelio',
  indice: 'EXPERIMENTO 05',
  estado: 'ATIVO',
  categoria: 'RPG DE AÇÃO',
  status: 'DISPONÍVEL',
  frase: 'Em Velidor o mal já venceu, e só os aventureiros se recusam a aceitar.',
  descricao: 'Campanha dublada, masmorras e PvE competitivo com rankings. Veja também a prévia do Cerco da Névoa, um battle royale em arena para seis participantes.',
  cta: 'CONHECER MORVELIO',
  notaCurta: 'Disponível na App Store e no Google Play.',
  eyebrow: 'EXPERIMENTO 05 / JOGO AUTORAL',
  subtitulo: 'Desafie as sombras de Velidor.',
  introducao: 'RPG de ação em visão de cima, feito para jogar com o celular em pé. Explore Velidor na campanha dublada, enfrente masmorras e dispute posições na Provação das Sombras, o modo PvE competitivo.',
  manifesto: [
    'Morvelio era o conselheiro do rei. Quando encontrou o Orbe no rio, Velidor caiu nas sombras. Agora os aventureiros atravessam o reino para descobrir o que aconteceu e enfrentar a ameaça que tomou o castelo.',
  ],
  recursos: [],
  pilares: [
    { titulo: 'Campanha de Velidor', texto: 'Viaje por vilas, minas e pela costa até o Castelo de Velidor. Enfrente os chefes das regiões e descubra o que o Orbe fez com o reino, em uma história com cenas narradas e diálogos dublados em português.' },
    { titulo: 'Provação das Sombras', texto: 'Entre nas masmorras pós-campanha, aumente a dificuldade e compare sua pontuação nos rankings semanais e de temporada. Os melhores colocados disputam insígnias.' },
    { titulo: 'Cerco da Névoa · prévia da versão 1.3', texto: 'Battle royale em uma arena para seis participantes. Na primeira versão, você enfrenta cinco bots. Dispute relicários, recolha Brasas e sobreviva enquanto a névoa fecha o mapa.' },
    { titulo: 'Classes, talentos e equipamentos', texto: 'Escolha entre sete classes iniciais ou desbloqueie a Assassina pelo passe. Combine habilidades, talentos, armas, broches e conjuntos de equipamento para montar seu aventureiro.' },
    { titulo: 'Masmorras e forja', texto: 'Supere dez masmorras, use chaves mais altas para buscar peças melhores e visite Bento para forjar armas sagradas.' },
    { titulo: 'Refúgio e temporadas', texto: 'Decore seu refúgio, prepare refeições que fortalecem o aventureiro e avance na trilha de recompensas da temporada. Entre com Apple ou Google para guardar seu progresso na nuvem.' },
    { titulo: 'Provação em dupla e duelo entre amigos', texto: 'Em teste, a Provação em dupla permite avançar nas chaves e pontuar no ranking. No duelo 1 contra 1, dois amigos se enfrentam em uma melhor de três.' },
  ],
  aviso: 'Morvelio é gratuito para jogar e oferece compras opcionais. As capturas do Cerco da Névoa são da versão 1.3 em teste. A disponibilidade do modo depende da versão publicada em cada loja.',
  banner: {
    src: '/projects/morvelio/morvelio-capa-velidor.webp',
    alt: 'Brann, Vesper e Rauk diante do Castelo de Velidor, entre tochas e névoa violeta.',
    largura: 1600,
    altura: 900,
  },
  icone: {
    src: '/projects/morvelio/morvelio-icon-montanha-nome-v04.webp',
    alt: '',
    tamanho: 512,
  },
  galeria: [
    { src: '/projects/morvelio/morvelio-campanha-atual.webp', alt: 'Aventureiro em Vilarim, com o objetivo da missão e os controles na tela.', largura: 720, altura: 1280, legenda: 'Campanha · missão em Vilarim' },
    { src: '/projects/morvelio/morvelio-mapa-atual.webp', alt: 'Mapa de Velidor com regiões, rotas e o progresso da jornada.', largura: 720, altura: 1280, legenda: 'Campanha · mapa de Velidor' },
    { src: '/projects/morvelio/morvelio-equipamentos-atual.webp', alt: 'Tela de equipamentos com o aventureiro, suas peças equipadas e seus atributos.', largura: 720, altura: 1280, legenda: 'Coleção · equipamentos do aventureiro' },
    { src: '/projects/morvelio/morvelio-provacao-atual.webp', alt: 'Lobby da Provação das Sombras com os botões de jogar e abrir o ranking semanal.', largura: 720, altura: 1280, legenda: 'Provação das Sombras · PvE competitivo' },
    { src: '/projects/morvelio/morvelio-cerco-atual.webp', alt: 'Partida do Cerco da Névoa com o círculo seguro encolhendo e o contador de sobreviventes.', largura: 720, altura: 1280, legenda: 'Cerco da Névoa · prévia da versão 1.3' },
    { src: '/projects/morvelio/morvelio-vitoria-atual.webp', alt: 'Tela de vitória do Cerco da Névoa com a primeira colocação e os troféus da temporada.', largura: 720, altura: 1280, legenda: 'Cerco da Névoa · resultado da partida em teste' },
  ],
  galeriaBloqueador: 'conceptArtMorvelio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/morvelio/id6809216107' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.morvelio' },
  ],
  ogDescricao: 'Explore Velidor em uma campanha dublada, dispute rankings no PvE e veja a prévia do Cerco da Névoa, um battle royale em arena para seis participantes.',
  metaTitulo: 'Morvelio — RPG de ação | Blajeen Labs',
  metaDescricao: 'RPG de ação para Android e iOS com campanha dublada, masmorras e rankings de PvE. Veja a prévia do Cerco da Névoa, battle royale em arena para seis participantes.',
};

export const mazelio: Project = {
  id: 'mazelio',
  nome: 'Mazelio',
  indice: 'EXPERIMENTO 06',
  estado: 'ATIVO',
  categoria: 'TOWER DEFENSE DE LABIRINTO',
  status: 'DISPONÍVEL',
  frase: 'Construa as torres. Desenhe o caminho. Defenda o Rei.',
  descricao: 'Um tower defense vertical para celular em que cada torre causa dano e também vira parede. Você não defende uma rota pronta: constrói um labirinto para fazer os inimigos passarem mais de uma vez pelas suas próprias defesas.',
  cta: 'CONHECER MAZELIO',
  notaCurta: 'Disponível na App Store e no Google Play.',
  eyebrow: 'EXPERIMENTO 06 / TOWER DEFENSE',
  subtitulo: 'Não defenda um caminho. Construa o caminho.',
  introducao: 'Mazelio é um tower defense 2D vertical para celular em que dano e parede são a mesma coisa. Cada torre muda a rota, e cada rota muda a partida.',
  manifesto: [
    'A promessa de Mazelio não é apenas posicionar torres: é descobrir um caminho melhor. Uma construção bem pensada faz o mesmo inimigo cruzar várias vezes pelas suas defesas, mas nunca pode fechar completamente a passagem.',
    'Agora o jogo está publicado na App Store e no Google Play. O desafio continua sendo criar uma rota eficiente, resistir às ondas e aperfeiçoar sua estratégia a cada partida.',
  ],
  recursos: [],
  pilares: [
    { titulo: 'Torres que mudam a rota', texto: 'Cada torre ataca e bloqueia espaço ao mesmo tempo. Posicionar uma defesa é também redesenhar o caminho dos inimigos.' },
    { titulo: 'Mazing sem fechar a passagem', texto: 'O tabuleiro aceita labirintos, mas sempre preserva uma rota possível entre o portal e o Rei.' },
    { titulo: 'Repetir o percurso', texto: 'A estratégia está em dobrar a rota através das próprias torres para criar mais oportunidades de dano.' },
    { titulo: 'Quatro torres elementais', texto: 'Chamas queimam, Gelo desacelera, Pedra atordoa e Espinhos envenena. Cada torre tem três níveis de melhoria.' },
    { titulo: 'Ondas sem fase final', texto: 'Inspecione os próximos inimigos, ajuste a defesa entre as ondas e tente bater seu recorde. Você pode pausar ou acelerar a partida.' },
  ],
  aviso: 'Mazelio é um jogo de entretenimento disponível na App Store e no Google Play. Criaturas, torres e cenários são ficcionais; o jogo pode evoluir com novas versões.',
  banner: { src: '/projects/mazelio/mazelio-banner-key-art.webp', alt: 'Arte promocional de Mazelio: torres elementais formam um labirinto aberto para proteger o Rei, com o símbolo oficial do jogo à esquerda.', largura: 1600, altura: 900 },
  icone: { src: '/projects/mazelio/mazelio-icon-rei-v2.webp', alt: '', tamanho: 512 },
  galeria: [
    { src: '/projects/mazelio/mazelio-preparo-real.webp', alt: 'Tela atual do Mazelio durante a preparação da onda, com torres disponíveis na base do tabuleiro.', largura: 720, altura: 1558, legenda: 'Prepare a defesa · captura atual' },
    { src: '/projects/mazelio/mazelio-batalha-real.webp', alt: 'Tela atual do Mazelio em combate, com criaturas cruzando as torres.', largura: 720, altura: 1558, legenda: 'Acompanhe a onda · captura atual' },
    { src: '/projects/mazelio/mazelio-inspecao-real.webp', alt: 'Tela atual do Mazelio com informações de uma torre selecionada.', largura: 720, altura: 1558, legenda: 'Inspecione suas torres · captura atual' },
    { src: '/projects/mazelio/mazelio-construcao-real.webp', alt: 'Tela atual do Mazelio mostrando a construção de um caminho com torres.', largura: 720, altura: 1558, legenda: 'Construa o caminho · captura atual' },
  ],
  galeriaBloqueador: 'conceptArtMazelio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/mazelio/id6809216284' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.mazelio' },
  ],
  ogDescricao: 'Mazelio: tower defense em que cada torre muda o caminho. Disponível na App Store e no Google Play.',
  metaTitulo: 'Mazelio — Blajeen Labs',
  metaDescricao: 'Mazelio é o tower defense vertical da Blajeen Labs: construa torres, mude a rota e crie labirintos. Disponível na App Store e no Google Play.',
};

export const socialio: Project = {
  id: 'socialio',
  nome: 'Socialio',
  indice: 'EXPERIMENTO 07',
  estado: 'ATIVO',
  categoria: 'MMO SOCIAL 2D',
  status: 'DISPONÍVEL',
  frase: 'Um lugar para estar junto, no mesmo ritmo.',
  descricao: 'Um MMO social 2D top-down para celular, em que pessoas compartilham a cidade de Graystones e escutam a mesma programação musical no mesmo momento.',
  cta: 'CONHECER SOCIALIO',
  notaCurta: 'Disponível na App Store e no Google Play.',
  eyebrow: 'EXPERIMENTO 07 / MMO SOCIAL',
  subtitulo: 'Uma cidade calma. A mesma música. Pessoas no mesmo momento.',
  introducao: 'Explore uma cidade em pixel art com 20 rádios, chat e minigames. Jogue online com amigos ou explore no modo local sem internet.',
  manifesto: [
    'Socialio não nasce como uma corrida por níveis ou uma disputa por poder. A ideia é criar um lugar calmo para estar junto: visitar cafés, explorar a cidade, fazer pequenas atividades e encontrar outras pessoas sem pressa.',
    'Em Graystones, a programação das rádios acompanha o relógio do servidor. Duas pessoas no mesmo lugar ouvem o mesmo trecho da mesma faixa, mesmo que uma tenha chegado depois. A cidade compartilha ritmo antes de compartilhar conversa.',
  ],
  recursos: [],
  pilares: [
    { titulo: 'Graystones e The Vale', texto: 'Uma cidade costeira inspirada em Greystones, na Irlanda, conectada ao interior mais afastado de The Vale.' },
    { titulo: 'Rádios sincronizadas', texto: 'Cada rádio tem uma identidade musical. A programação acompanha o relógio do servidor para que quem está junto escute o mesmo momento.' },
    { titulo: 'Um lugar social, sem corrida', texto: 'A experiência prioriza convivência, exploração e encontros em vez de uma progressão obrigatória.' },
    { titulo: 'Atividades pela cidade', texto: 'Pesque no rio ou no mar, corte lenha, minere, cuide da horta comunitária e explore a cidade com um pet.' },
    { titulo: 'Mistérios que pedem conversa', texto: 'A história está espalhada pelo mundo e alguns mistérios só avançam quando pessoas compartilham o que descobriram.' },
    { titulo: 'Minigames e encontros', texto: 'Combine um jogo de futebol ou basquete com amigos, dispute uma partida de sinuca ou xadrez e visite o fliperama.' },
  ],
  aviso: 'Socialio é um jogo de entretenimento disponível na App Store e no Google Play. A cidade, os personagens e as histórias são ficcionais, e o jogo pode evoluir com novas versões.',
  banner: { src: '/projects/socialio/socialio-banner-cafe.webp', alt: 'Banner oficial de Socialio, com a identidade visual de um café em Graystones.', largura: 1672, altura: 941 },
  icone: { src: '/projects/socialio/socialio-icon-cafe.webp', alt: '', tamanho: 512 },
  galeria: [],
  galeriaBloqueador: 'conceptArtSocialio',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/socialio/id6809216453' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.socialio' },
  ],
  ogDescricao: 'Um MMO social calmo, com música sincronizada e uma cidade para descobrir. Experimento 07 da Blajeen Labs.',
  metaTitulo: 'Socialio — Blajeen Labs',
  metaDescricao: 'Socialio é o MMO social 2D da Blajeen Labs, disponível na App Store e no Google Play: Graystones, rádios sincronizadas e uma cidade feita para compartilhar momentos.',
};

export const erdaviaWars: Project = {
  id: 'erdavia-wars',
  nome: 'Erdavia Wars',
  indice: 'EXPERIMENTO 08',
  estado: 'ATIVO',
  categoria: 'JOGO DE ESTRATÉGIA EM TEMPO REAL',
  status: 'DISPONÍVEL',
  frase: 'Monte seu baralho e defenda as torres de Velidor.',
  descricao:
    'Um jogo de cartas e torres para celular, ambientado em Erdávia. Em duelos de três minutos, escolha quando enviar suas tropas, lançar feitiços e atacar a torre do Rei.',
  cta: 'CONHECER ERDAVIA WARS',
  notaCurta: 'Consulte a disponibilidade na sua loja.',
  eyebrow: 'EXPERIMENTO 08 / ESTRATÉGIA EM TEMPO REAL',
  subtitulo: 'Monte seu baralho e defenda as torres de Velidor.',
  introducao:
    'Em Erdavia Wars, você comanda o Rei de Velidor. Monte um baralho de oito cartas e dispute duelos em tempo real no universo de Morvelio.',
  manifesto: [
    'Duas pontes ligam as margens da arena. Divida suas tropas entre elas ou concentre o ataque em uma rota, de acordo com as cartas que o rival revela.',
  ],
  recursos: [],
  pilares: [
    { titulo: 'Duelos de três minutos', texto: 'Ataque pelas pontes, proteja suas atalaias e escolha o momento de avançar contra a torre do Rei rival.' },
    { titulo: 'Baralho de oito cartas', texto: 'Combine aventureiros, criaturas, construções e feitiços. Quatro cartas ficam na mão durante a partida.' },
    { titulo: 'Estrada Real', texto: 'Ganhe troféus e avance por lugares de Erdávia, de O Pouso ao Vale do Sorne e às Escoras.' },
  ],
  aviso: 'A disponibilidade pode variar conforme o país e o dispositivo. Consulte a ficha do jogo na sua loja.',
  banner: {
    src: '/projects/erdavia-wars/erdavia-wars-banner.webp',
    alt: 'O título Erdavia Wars em ouro diante de um vale noturno com um rio, pontes e um castelo.',
    largura: 1600,
    altura: 900,
  },
  icone: { src: '/projects/erdavia-wars/erdavia-wars-icon-512.webp', alt: '', tamanho: 512 },
  galeria: [],
  galeriaBloqueador: 'capturasErdaviaWars',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/erdavia-wars/id6840126782' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.erdaviawars' },
  ],
  ogDescricao: 'Cartas, torres e duelos de três minutos no universo de Erdávia.',
  metaTitulo: 'Erdavia Wars | Blajeen Labs',
  metaDescricao: 'Conheça Erdavia Wars, o jogo de estratégia em tempo real da Blajeen Labs com cartas, torres e a Estrada Real.',
};

export const erdaviaRoyale: Project = {
  id: 'erdavia-royale',
  nome: 'Erdavia Royale',
  indice: 'EXPERIMENTO 09',
  estado: 'ATIVO',
  categoria: 'BATALHA REAL DE FANTASIA',
  status: 'DISPONÍVEL',
  frase: 'Oito heróis na névoa. Só um fica de pé.',
  descricao: 'Uma batalha real de fantasia sombria ambientada em Erdávia. Enfrente sete rivais em partidas rápidas e sobreviva à névoa que fecha sobre a arena.',
  cta: 'CONHECER ERDAVIA ROYALE',
  notaCurta: 'Consulte a disponibilidade na sua loja.',
  eyebrow: 'EXPERIMENTO 09 / BATALHA REAL DE FANTASIA',
  subtitulo: 'Oito heróis na névoa. Só um fica de pé.',
  introducao: 'Entre na Névoa de Erdávia. Quebre relíquias, recolha brasas e guarde o super para o momento em que a arena ficar pequena demais para todos.',
  manifesto: ['Das florestas às vilas congeladas e às costas em ruína, cada arena muda o caminho até o último confronto.'],
  recursos: [],
  pilares: [
    { titulo: 'Partidas de poucos minutos', texto: 'Dispute espaço e recursos enquanto a névoa fecha sobre a arena.' },
    { titulo: 'Heróis de Erdávia', texto: 'Descubra aventureiros e chefes lendários, cada um com ataque básico e super próprios.' },
    { titulo: 'Trilha de troféus', texto: 'Ganhe troféus e desbloqueie aventureiros ao avançar na temporada.' },
  ],
  aviso: 'A disponibilidade pode variar conforme o país e o dispositivo. Consulte a ficha do jogo na sua loja.',
  banner: {
    src: '/projects/erdavia-royale/erdavia-royale-banner.webp',
    alt: 'Uma partida de Erdavia Royale com uma torre de cerco na arena.',
    largura: 1600,
    altura: 720,
  },
  icone: { src: '/projects/erdavia-royale/erdavia-royale-icon-512.png', alt: '', tamanho: 512 },
  galeria: [],
  galeriaBloqueador: 'capturasErdaviaRoyale',
  plataformas: [],
  disponibilidade: [
    { loja: 'appStore', nome: 'App Store', estado: 'disponivel', url: 'https://apps.apple.com/br/app/erdavia-royale/id6842131711' },
    { loja: 'googlePlay', nome: 'Google Play', estado: 'disponivel', url: 'https://play.google.com/store/apps/details?id=br.com.erdaviaroyale' },
  ],
  ogDescricao: 'Oito heróis na névoa, partidas rápidas e arenas de fantasia sombria.',
  metaTitulo: 'Erdavia Royale | Blajeen Labs',
  metaDescricao: 'Conheça Erdavia Royale, o jogo de batalha real de fantasia sombria da Blajeen Labs.',
};

export const projetos: readonly Project[] = [revalio, docalio, gramelio, catelio, morvelio, mazelio, socialio, erdaviaWars, erdaviaRoyale];

export const projetoPorId: Record<ProjectId, Project> = {
  revalio,
  docalio,
  gramelio,
  catelio,
  morvelio,
  mazelio,
  socialio,
  'erdavia-wars': erdaviaWars,
  'erdavia-royale': erdaviaRoyale,
};

/**
 * As rotas de cada produto, em um lugar só.
 *
 * Antes esse mapa existia copiado em quatro componentes, e cada projeto novo exigia lembrar dos
 * quatro. Aqui o tipo cobra: um `ProjectId` sem rotas não compila.
 */
export const rotasDoProjeto = {
  revalio: {
    pagina: ROTAS.projetoRevalio,
    suporte: ROTAS.revalioSuporte,
    privacidade: ROTAS.revalioPrivacidade,
    termos: ROTAS.revalioTermos,
    exclusao: ROTAS.revalioExclusao,
  },
  docalio: {
    pagina: ROTAS.projetoDocalio,
    suporte: ROTAS.docalioSuporte,
    privacidade: ROTAS.docalioPrivacidade,
    termos: ROTAS.docalioTermos,
    exclusao: ROTAS.docalioExclusao,
  },
  gramelio: {
    pagina: ROTAS.projetoGramelio,
    suporte: ROTAS.gramelioSuporte,
    privacidade: ROTAS.gramelioPrivacidade,
    termos: ROTAS.gramelioTermos,
    exclusao: ROTAS.gramelioExclusao,
  },
  catelio: {
    pagina: ROTAS.projetoCatelio,
    suporte: ROTAS.catelioSuporte,
    privacidade: ROTAS.catelioPrivacidade,
    termos: ROTAS.catelioTermos,
    exclusao: ROTAS.catelioExclusao,
  },
  morvelio: {
    pagina: ROTAS.projetoMorvelio,
    suporte: ROTAS.morvelioSuporte,
    privacidade: ROTAS.morvelioPrivacidade,
    termos: ROTAS.morvelioTermos,
    exclusao: ROTAS.morvelioExclusao,
  },
  mazelio: {
    pagina: ROTAS.projetoMazelio,
    suporte: ROTAS.mazelioSuporte,
    privacidade: ROTAS.mazelioPrivacidade,
    termos: ROTAS.mazelioTermos,
    exclusao: ROTAS.mazelioExclusao,
  },
  socialio: {
    pagina: ROTAS.projetoSocialio,
    suporte: ROTAS.socialioSuporte,
    privacidade: ROTAS.socialioPrivacidade,
    termos: ROTAS.socialioTermos,
    exclusao: ROTAS.socialioExclusao,
  },
  'erdavia-royale': {
    pagina: ROTAS.projetoErdaviaRoyale,
    suporte: ROTAS.erdaviaRoyaleSuporte,
    privacidade: ROTAS.erdaviaRoyalePrivacidade,
    termos: ROTAS.erdaviaRoyaleTermos,
    exclusao: ROTAS.erdaviaRoyaleExclusao,
  },
  'erdavia-wars': {
    pagina: ROTAS.projetoErdaviaWars,
    suporte: ROTAS.erdaviaWarsSuporte,
    privacidade: ROTAS.erdaviaWarsPrivacidade,
    termos: ROTAS.erdaviaWarsTermos,
    exclusao: ROTAS.erdaviaWarsExclusao,
  },
} as const satisfies Record<
  ProjectId,
  { pagina: string; suporte: string; privacidade: string; termos: string; exclusao: string }
>;

/**
 * O próximo experimento a partir de um deles, em círculo.
 *
 * Com dois produtos "o outro" bastava; com três, a página de cada jogo aponta para o seguinte da
 * lista e o último volta ao primeiro, sem nenhum caminho morto.
 */
export function proximoProjeto(projeto: Project): Project {
  const posicao = projetos.findIndex((item) => item.id === projeto.id);
  return projetos[(posicao + 1) % projetos.length]!;
}
