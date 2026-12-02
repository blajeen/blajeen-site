import { ROTAS } from '@/lib/routes';
import { site } from '../site';
import type { LegalDocument } from '../types';

const base = {
  produto: 'Erdavia Royale',
  estado: 'preparacao',
  atualizacao: {
    definido: true,
    valor: '2 de dezembro de 2026',
    fonte: 'Textos da versão de teste e briefing de publicação do Erdavia Royale, de 2 de dezembro de 2026.',
  },
  relacionados: [
    { href: ROTAS.projetoErdaviaRoyale, rotulo: 'Sobre o Erdavia Royale' },
    { href: ROTAS.erdaviaRoyaleSuporte, rotulo: 'Suporte do Erdavia Royale' },
    { href: ROTAS.erdaviaRoyalePrivacidade, rotulo: 'Privacidade do Erdavia Royale' },
    { href: ROTAS.erdaviaRoyaleTermos, rotulo: 'Termos do Erdavia Royale' },
    { href: ROTAS.erdaviaRoyaleExclusao, rotulo: 'Excluir conta do Erdavia Royale' },
  ],
} as const;

const contato = (rotulo: string, assunto: string) => ({
  tipo: 'contato' as const,
  rotulo,
  email: site.emailEstudio,
  assunto: `Erdavia Royale - ${assunto}`,
});

export const privacidadeErdaviaRoyale: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaRoyalePrivacidade,
  kind: 'privacidade',
  titulo: 'Política de Privacidade do Erdavia Royale',
  resumo: 'Como a Blajeen Labs trata dados de jogo, conta e compras e como pedir a exclusão dos seus dados.',
  secoes: [
    {
      id: 'versao',
      titulo: 'Versão em desenvolvimento',
      blocos: [{ tipo: 'paragrafo', texto: 'O Erdavia Royale está em desenvolvimento. Esta política descreve os dados da versão de teste e os tratamentos previstos para os serviços online quando estiverem disponíveis.' }],
    },
    {
      id: 'conta-e-progresso',
      titulo: 'Conta e progresso',
      blocos: [
        { tipo: 'paragrafo', texto: 'A versão de teste guarda no aparelho seu apelido, o identificador do jogador, o progresso da conta e o histórico recente de partidas. O progresso inclui troféus, heróis, moedas e passe.' },
        { tipo: 'paragrafo', texto: 'A versão com serviços online prevê uma conta automática de convidado e a opção de vincular uma conta Google ou Apple. O identificador, o apelido e o progresso podem ser associados à conta para prestar o serviço e sincronizar seus dados. Quando o ranking online estiver disponível, outros jogadores poderão ver seu apelido, seus troféus e o herói usado.' },
      ],
    },
    {
      id: 'uso-e-diagnostico',
      titulo: 'Dados de uso e diagnóstico',
      blocos: [
        { tipo: 'paragrafo', texto: 'O planejamento da versão online inclui identificadores do app ou dispositivo, interações com o jogo e diagnósticos de falhas. Esses dados servem para operar o jogo, analisar desempenho e interações, corrigir problemas e prevenir fraude.' },
        { tipo: 'paragrafo', texto: 'Quando as integrações de análise estiverem ativas, identificadores e eventos de uso podem ser enviados ao Unity Gaming Services e ao SDK da Meta para medir eventos do app. O planejamento prevê criptografia em trânsito. O jogo é voltado a pessoas de 13 anos ou mais e não exibe anúncios.' },
      ],
    },
    {
      id: 'compras',
      titulo: 'Compras opcionais',
      blocos: [
        { tipo: 'paragrafo', texto: 'Quando as compras estiverem disponíveis, o Google Play ou a App Store processará o pagamento. O jogo utiliza a confirmação e o histórico das transações para entregar os itens, verificar compras e atender solicitações de suporte. A Blajeen Labs não recebe os dados do cartão.' },
      ],
    },
    {
      id: 'retencao-e-direitos',
      titulo: 'Retenção, exclusão e direitos',
      blocos: [
        { tipo: 'paragrafo', texto: 'Guardamos os dados necessários para prestar o serviço e acompanhar solicitações de suporte. Ao solicitar a exclusão da conta, você pode pedir a eliminação dos dados associados. Registros podem ter de ser mantidos pelo tempo necessário para cumprir obrigações legais, tratar contestações de compras ou prevenir fraude.' },
        { tipo: 'paragrafo', texto: 'Use o contato abaixo para solicitar acesso, correção ou exclusão dos seus dados. A página de exclusão explica como enviar o pedido.' },
        contato('Falar com a Blajeen Labs sobre privacidade', 'Privacidade'),
      ],
    },
  ],
  metaTitulo: 'Privacidade do Erdavia Royale — Blajeen Labs',
  metaDescricao: 'Política de privacidade do Erdavia Royale sobre conta, progresso, compras, dados de uso e exclusão.',
};

export const termosErdaviaRoyale: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaRoyaleTermos,
  kind: 'termos',
  titulo: 'Termos de Uso do Erdavia Royale',
  resumo: 'Condições de uso do jogo, do progresso e das compras digitais.',
  secoes: [
    {
      id: 'jogo',
      titulo: 'O jogo e as versões de teste',
      blocos: [{ tipo: 'paragrafo', texto: 'Erdavia Royale é um jogo de fantasia da Blajeen Labs, voltado a pessoas de 13 anos ou mais. Durante o desenvolvimento, as regras, o elenco, as temporadas e o progresso de teste podem mudar entre versões.' }],
    },
    {
      id: 'conta',
      titulo: 'Conta e conduta',
      blocos: [{ tipo: 'paragrafo', texto: 'Proteja seu acesso e use nomes e emotes de forma respeitosa. Trapaças, exploração de falhas e acesso indevido à conta de outra pessoa violam estas condições.' }],
    },
    {
      id: 'compras',
      titulo: 'Compras e itens digitais',
      blocos: [
        { tipo: 'paragrafo', texto: 'As compras opcionais previstas incluem gemas e o Passe de Ouro da temporada. O preço é exibido antes da confirmação e o pagamento passa pela loja do aparelho. Gemas e itens digitais são usados no jogo e não podem ser convertidos em dinheiro.' },
        { tipo: 'paragrafo', texto: 'Os relicários com recompensas aleatórias exibem as chances de cada prêmio antes da compra. Para problemas de entrega, fale com o suporte. Solicitações de reembolso seguem os procedimentos da loja e os direitos previstos em lei.' },
      ],
    },
    { id: 'contato', titulo: 'Dúvidas', blocos: [contato('Falar com a Blajeen Labs', 'Termos de uso')] },
  ],
  metaTitulo: 'Termos do Erdavia Royale — Blajeen Labs',
  metaDescricao: 'Termos de uso do Erdavia Royale, incluindo condições de teste, conduta e compras digitais.',
};

export const suporteErdaviaRoyale: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaRoyaleSuporte,
  kind: 'suporte',
  titulo: 'Suporte do Erdavia Royale',
  resumo: 'Fale com a Blajeen Labs sobre acesso, progresso, compras ou problemas no jogo.',
  secoes: [
    {
      id: 'atendimento',
      titulo: 'Fale com o estúdio',
      blocos: [
        contato('Enviar e-mail ao suporte', 'Suporte'),
        { tipo: 'paragrafo', texto: 'Conte o que aconteceu e informe a versão do jogo, o modelo do aparelho e, se disponível, seu apelido ou ID de jogador. Para uma compra não entregue, informe o número do pedido da loja. Evite enviar senha, código de verificação ou dados de pagamento.' },
      ],
    },
    {
      id: 'dados',
      titulo: 'Conta e privacidade',
      blocos: [{ tipo: 'paragrafo', texto: 'Para apagar sua conta ou dados associados, use a página de exclusão nos links abaixo. Consulte a política de privacidade para saber como o estúdio trata seus dados.' }],
    },
  ],
  metaTitulo: 'Suporte do Erdavia Royale — Blajeen Labs',
  metaDescricao: 'Canal de suporte da Blajeen Labs para o Erdavia Royale.',
};

export const exclusaoErdaviaRoyale: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaRoyaleExclusao,
  kind: 'exclusao',
  titulo: 'Excluir conta e dados do Erdavia Royale',
  resumo: 'Solicite à Blajeen Labs a exclusão da sua conta e dos dados associados ao Erdavia Royale.',
  secoes: [
    {
      id: 'pedido',
      titulo: 'Solicitar exclusão de conta',
      blocos: [
        { tipo: 'passos', itens: ['Abra o link de e-mail abaixo.', 'Informe seu apelido e seu ID de jogador, se souber. Diga em qual sistema você jogou e se vinculou a conta ao Google ou à Apple.', 'Envie o pedido e aguarde a resposta do suporte.'] },
        contato('Solicitar exclusão de conta e dados', 'Pedido de exclusão de conta e dados'),
        { tipo: 'paragrafo', texto: 'A Blajeen Labs pode pedir informações adicionais para verificar a titularidade da conta. Evite enviar senha, código de acesso ou dados de pagamento.' },
      ],
    },
    {
      id: 'dados',
      titulo: 'Dados incluídos no pedido',
      blocos: [
        { tipo: 'paragrafo', texto: 'O pedido abrange a conta do jogo e os dados que estiverem associados a ela, como apelido, identificador, progresso e histórico de partidas. Excluir a conta pode fazer você perder acesso a itens digitais vinculados a ela.' },
        { tipo: 'paragrafo', texto: 'Se algum registro precisar ser mantido por obrigação legal, contestação de compra ou prevenção a fraude, o suporte informará o motivo e a retenção aplicável na resposta. Pedidos de reembolso seguem o canal da loja que processou a compra.' },
      ],
    },
  ],
  metaTitulo: 'Excluir conta do Erdavia Royale — Blajeen Labs',
  metaDescricao: 'Solicite a exclusão da conta e dos dados do Erdavia Royale pelo canal oficial da Blajeen Labs.',
};
