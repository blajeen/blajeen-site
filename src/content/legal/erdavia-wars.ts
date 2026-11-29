import { ROTAS } from '@/lib/routes';
import { site } from '../site';
import type { LegalDocument } from '../types';

const relacionados = [
  { href: ROTAS.projetoErdaviaWars, rotulo: 'Sobre o Erdavia Wars' },
  { href: ROTAS.erdaviaWarsSuporte, rotulo: 'Suporte do Erdavia Wars' },
  { href: ROTAS.erdaviaWarsPrivacidade, rotulo: 'Privacidade do Erdavia Wars' },
  { href: ROTAS.erdaviaWarsTermos, rotulo: 'Termos do Erdavia Wars' },
  { href: ROTAS.erdaviaWarsExclusao, rotulo: 'Excluir conta do Erdavia Wars' },
] as const;

const base = {
  produto: 'Erdavia Wars',
  estado: 'preparacao',
  atualizacao: {
    definido: true,
    valor: '27 de novembro de 2026',
    fonte: 'Documentação e código do protótipo do Erdavia Wars, em 27 de novembro de 2026.',
  },
  relacionados,
} as const;

const atualizacaoNuvem = {
  definido: true,
  valor: '29 de novembro de 2026',
  fonte: 'Documentação e código do Erdavia Wars, em 29 de novembro de 2026.',
} as const;

const contato = (rotulo: string, assunto: string) => ({
  tipo: 'contato' as const,
  rotulo,
  email: site.emailEstudio,
  assunto,
});

export const privacidadeErdaviaWars: LegalDocument = {
  ...base,
  atualizacao: atualizacaoNuvem,
  rota: ROTAS.erdaviaWarsPrivacidade,
  kind: 'privacidade',
  titulo: 'Política de Privacidade do Erdavia Wars',
  resumo: 'Como o Erdavia Wars usa sua conta de convidado, guarda seu progresso na nuvem e coleta dados de uso, e como pedir a exclusão dos dados.',
  secoes: [
    {
      id: 'versao',
      titulo: 'Versão em desenvolvimento',
      blocos: [
        { tipo: 'destaque', texto: 'O Erdavia Wars ainda está em desenvolvimento. Esta política descreve a versão de teste com conta de convidado e progresso na nuvem.' },
      ],
    },
    {
      id: 'conta',
      titulo: 'Conta de convidado',
      blocos: [
        { tipo: 'paragrafo', texto: 'Ao abrir o jogo, o Erdavia Wars cria uma conta anônima de convidado no Unity Gaming Services, da Unity Technologies. Essa conta tem um identificador anônimo e não contém seu nome, e-mail ou telefone.' },
        { tipo: 'paragrafo', texto: 'Quando o login com Google Play Games ou Apple estiver disponível, você poderá usá-lo para vincular seu progresso à conta escolhida. Esse vínculo é opcional.' },
      ],
    },
    {
      id: 'progresso-na-nuvem',
      titulo: 'Progresso na nuvem',
      blocos: [
        { tipo: 'paragrafo', texto: 'O jogo guarda seu progresso, baralho, preferências e o nome que você escolhe dentro do jogo no Unity Cloud Save. Esses dados ficam ligados ao identificador anônimo da sua conta. Para recuperar o progresso ao trocar de aparelho, vincule a conta de convidado ao Google Play Games ou à Apple quando essa opção estiver disponível.' },
      ],
    },
    {
      id: 'telemetria',
      titulo: 'Dados de uso (telemetria)',
      blocos: [
        { tipo: 'paragrafo', texto: 'Quando a telemetria está ligada, o jogo registra:' },
        {
          tipo: 'lista',
          itens: [
            'a primeira abertura do jogo e os passos do tutorial',
            'o fim de cada partida, com a duração, o resultado (vitória ou derrota), o nível do adversário e as cartas usadas',
            'o lugar alcançado na Estrada',
            'os dias em que você abriu o jogo e se alguma abertura ocorreu por uma notificação',
          ],
        },
        { tipo: 'paragrafo', texto: 'O jogo só envia esses dados depois que a conta de convidado é criada. Usamos os dados apenas para melhorar o jogo. O jogo não exibe anúncios, e a Blajeen Labs não vende esses dados nem os repassa a terceiros para uso próprio.' },
        { tipo: 'paragrafo', texto: 'Você pode desligar a coleta a qualquer momento em Ajustes › Telemetria. Se a idade informada no início for menor que 13 anos, o jogo desliga a telemetria e apaga os registros que tiver reunido antes da resposta.' },
      ],
    },
    {
      id: 'notificacoes',
      titulo: 'Notificações',
      blocos: [
        { tipo: 'paragrafo', texto: 'O próprio aparelho agenda as notificações do jogo. Elas só aparecem com a permissão do sistema. Você pode desligá-las nos ajustes do jogo ou do aparelho.' },
      ],
    },
    {
      id: 'compras',
      titulo: 'Compras',
      blocos: [{ tipo: 'paragrafo', texto: 'A loja dentro do jogo ainda não cobra dinheiro real.' }],
    },
    {
      id: 'exclusao',
      titulo: 'Exclusão de conta e dados',
      blocos: [
        { tipo: 'paragrafo', texto: 'Em Ajustes, escolha “Apagar meus dados”. O jogo apaga os dados na nuvem e, em seguida, a conta. Você também pode solicitar a exclusão pela página “Excluir conta do Erdavia Wars”, nos links desta página, ou pelo contato abaixo.' },
      ],
    },
    {
      id: 'contato-e-direitos',
      titulo: 'Contato e direitos de privacidade',
      blocos: [
        { tipo: 'paragrafo', texto: 'Ao escrever para o suporte, o estúdio usa seu endereço de e-mail e as informações do relato para responder e acompanhar o pedido. Envie apenas o necessário.' },
        { tipo: 'paragrafo', texto: 'Você pode usar o contato abaixo para perguntar sobre os dados associados ao seu atendimento ou solicitar acesso, correção ou eliminação, conforme a legislação aplicável.' },
        contato('Contato da Blajeen Labs', 'Erdavia Wars - Privacidade'),
      ],
    },
  ],
  metaTitulo: 'Privacidade do Erdavia Wars — Blajeen Labs',
  metaDescricao: 'Política do Erdavia Wars sobre conta de convidado, progresso na nuvem, telemetria e exclusão de dados.',
};

export const termosErdaviaWars: LegalDocument = {
  ...base,
  atualizacao: atualizacaoNuvem,
  rota: ROTAS.erdaviaWarsTermos,
  kind: 'termos',
  titulo: 'Termos de Uso do Erdavia Wars',
  resumo: 'Condições da versão em desenvolvimento do jogo de cartas e torres da Blajeen Labs.',
  secoes: [
    {
      id: 'jogo',
      titulo: 'O jogo',
      blocos: [
        { tipo: 'paragrafo', texto: 'Erdavia Wars é um jogo de estratégia ambientado em um mundo ficcional. O jogo ainda está em desenvolvimento e está anunciado como Em breve.' },
      ],
    },
    {
      id: 'testes',
      titulo: 'Versões de teste',
      blocos: [
        { tipo: 'paragrafo', texto: 'As versões de teste podem mudar entre atualizações, inclusive as regras, as cartas e o progresso salvo.' },
        { tipo: 'paragrafo', texto: 'Esta página será atualizada antes do lançamento, com as condições dos recursos que estiverem disponíveis.' },
      ],
    },
    {
      id: 'conta-e-progresso',
      titulo: 'Conta e progresso',
      blocos: [
        { tipo: 'paragrafo', texto: 'Ao abrir o jogo, você entra com uma conta anônima de convidado. O jogo sincroniza o progresso, o baralho, as preferências e o nome escolhido no jogo com a nuvem. Quando o login com Google Play Games ou Apple estiver disponível, você poderá usá-lo para vincular seu progresso à conta escolhida.' },
      ],
    },
    { id: 'contato', titulo: 'Dúvidas', blocos: [contato('Contato da Blajeen Labs', 'Erdavia Wars - Termos')] },
  ],
  metaTitulo: 'Termos do Erdavia Wars — Blajeen Labs',
  metaDescricao: 'Termos de uso da versão em desenvolvimento do Erdavia Wars e contato do estúdio.',
};

export const suporteErdaviaWars: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaWarsSuporte,
  kind: 'suporte',
  titulo: 'Suporte do Erdavia Wars',
  resumo: 'Fale com a Blajeen Labs sobre o jogo em desenvolvimento ou sobre o acesso à versão de teste.',
  secoes: [
    {
      id: 'atendimento',
      titulo: 'Fale com o estúdio',
      blocos: [
        contato('E-mail da Blajeen Labs', 'Erdavia Wars - Suporte'),
        { tipo: 'paragrafo', texto: 'Se estiver testando o jogo, informe a versão, o modelo do aparelho e o que aconteceu. Uma captura sem dados pessoais pode ajudar.' },
      ],
    },
    {
      id: 'progresso',
      titulo: 'Progresso de convidado',
      blocos: [
        { tipo: 'paragrafo', texto: 'Na versão local de teste, o progresso pertence ao aparelho usado. Consulte a página de exclusão se quiser apagar os dados guardados pelo jogo.' },
      ],
    },
  ],
  metaTitulo: 'Suporte do Erdavia Wars — Blajeen Labs',
  metaDescricao: 'Canal de suporte da Blajeen Labs para o Erdavia Wars.',
};

export const exclusaoErdaviaWars: LegalDocument = {
  ...base,
  atualizacao: atualizacaoNuvem,
  rota: ROTAS.erdaviaWarsExclusao,
  kind: 'exclusao',
  titulo: 'Excluir conta e dados do Erdavia Wars',
  resumo: 'Apague sua conta e seus dados do Erdavia Wars pelo jogo ou solicite a exclusão ao estúdio.',
  secoes: [
    {
      id: 'pedido',
      titulo: 'Pedir exclusão pela web',
      blocos: [
        { tipo: 'paragrafo', texto: 'Para pedir a exclusão da sua conta e dos dados associados, envie um e-mail à Blajeen Labs pelo link abaixo. Informe a versão do jogo, se souber, e descreva o que deseja apagar.' },
        contato('Solicitar exclusão de conta e dados', 'Erdavia Wars - Pedido de exclusão de dados'),
      ],
    },
    {
      id: 'aparelho',
      titulo: 'Apagar a conta pelo jogo',
      blocos: [
        { tipo: 'passos', itens: ['Abra o Erdavia Wars no aparelho em que jogou.', 'Entre em Ajustes e selecione “Apagar meus dados”.', 'Confirme a exclusão.'] },
        { tipo: 'paragrafo', texto: 'O jogo reinicia seu progresso no aparelho e apaga da nuvem o progresso, o baralho, as preferências, o nome escolhido no jogo e os dados de telemetria associados à conta. Depois, apaga a conta. Se o aparelho estiver sem conexão, o jogo tenta concluir o pedido quando voltar a se conectar.' },
      ],
    },
    {
      id: 'tratamento-do-pedido',
      titulo: 'Tratamento do pedido',
      blocos: [
        { tipo: 'paragrafo', texto: 'O estúdio pode pedir confirmação de titularidade para localizar os dados com segurança. A resposta será enviada por e-mail e informará a conclusão ou as razões de eventual retenção exigida por lei.' },
      ],
    },
  ],
  metaTitulo: 'Excluir conta do Erdavia Wars — Blajeen Labs',
  metaDescricao: 'Exclua sua conta e seus dados do Erdavia Wars pelo jogo ou envie um pedido à Blajeen Labs.',
};
