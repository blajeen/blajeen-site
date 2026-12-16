import { ROTAS } from '@/lib/routes';
import { site } from '../site';
import type { LegalDocument } from '../types';

const base = {
  produto: 'Erdavia Dungeons',
  estado: 'preparacao',
  atualizacao: {
    definido: true,
    valor: '15 de dezembro de 2026',
    fonte: 'Textos da versão de teste do Erdavia Dungeons, de 15 de dezembro de 2026.',
  },
  relacionados: [
    { href: ROTAS.erdaviaDungeonsSuporte, rotulo: 'Suporte do Erdavia Dungeons' },
    { href: ROTAS.erdaviaDungeonsPrivacidade, rotulo: 'Privacidade do Erdavia Dungeons' },
    { href: ROTAS.erdaviaDungeonsTermos, rotulo: 'Termos do Erdavia Dungeons' },
    { href: ROTAS.erdaviaDungeonsExclusao, rotulo: 'Excluir conta do Erdavia Dungeons' },
  ],
} as const;

const contato = (rotulo: string, assunto: string) => ({
  tipo: 'contato' as const,
  rotulo,
  email: site.emailEstudio,
  assunto: `Erdavia Dungeons - ${assunto}`,
});

export const privacidadeErdaviaDungeons: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaDungeonsPrivacidade,
  kind: 'privacidade',
  titulo: 'Política de Privacidade do Erdavia Dungeons',
  resumo: 'Como a Blajeen Labs trata dados de jogo, conta, ranking e compras e como pedir a exclusão dos seus dados.',
  secoes: [
    {
      id: 'no-aparelho',
      titulo: 'O que fica no aparelho',
      blocos: [
        { tipo: 'paragrafo', texto: 'Seu nome no jogo, o ID do jogador, a idade informada, o progresso (heróis, equipamento, chaves, moedas, passe), as missões e as suas configurações.' },
      ],
    },
    {
      id: 'sempre',
      titulo: 'O que sai do aparelho sempre',
      blocos: [
        { tipo: 'paragrafo', texto: 'Para saber se o jogo está em manutenção ou precisa de atualização, e para acertar o relógio das temporadas, o jogo abre uma sessão no Unity Gaming Services com um identificador de jogador gerado ao acaso.' },
        { tipo: 'paragrafo', texto: 'Na Provação, o início e o fim de cada chave vão ao servidor com o tempo da corrida, para calcular as estrelas, a nota da temporada e o ranking. O ranking mostra a outros jogadores o seu nome no jogo e a sua nota.' },
      ],
    },
    {
      id: 'conta',
      titulo: 'Se você entrar com Apple ou Google',
      blocos: [
        { tipo: 'paragrafo', texto: 'Entrar é opcional; o jogo inteiro pode ser jogado como convidado. Quem entra liga o ID do jogador ao identificador que a Apple ou o Google nos dá, para recuperar o progresso em outro aparelho. Não recebemos a sua senha.' },
      ],
    },
    {
      id: 'com-permissao',
      titulo: 'O que sai do aparelho, só com a sua permissão',
      blocos: [
        { tipo: 'paragrafo', texto: 'Se você aceitar os dados de uso, o Unity Gaming Services recebe identificadores do app e do aparelho, o identificador de jogador, como você joga (partidas, telas, compras feitas) e relatórios de falhas, para corrigir erros e melhorar o jogo.' },
        { tipo: 'paragrafo', texto: 'Sem a permissão, nada disso é enviado. Você muda a escolha quando quiser em Configurações › Dados de uso.' },
      ],
    },
    {
      id: 'compras',
      titulo: 'Compras',
      blocos: [
        { tipo: 'paragrafo', texto: 'O pagamento é feito pela App Store ou pelo Google Play. Recebemos só a confirmação do pedido, para entregar o item; não vemos dados do seu cartão.' },
      ],
    },
    {
      id: 'menores',
      titulo: 'Menores de 13 anos',
      blocos: [
        { tipo: 'paragrafo', texto: 'Para quem informa menos de 13 anos, os dados de uso ficam desligados e a opção não aparece.' },
      ],
    },
    {
      id: 'nao-fazemos',
      titulo: 'O que não fazemos',
      blocos: [{ tipo: 'paragrafo', texto: 'Não vendemos seus dados. O jogo não mostra anúncios. Tudo o que sai do aparelho viaja criptografado.' }],
    },
    {
      id: 'retencao-e-direitos',
      titulo: 'Por quanto tempo e seus direitos (LGPD)',
      blocos: [
        { tipo: 'paragrafo', texto: 'O que fica no aparelho, até você apagar o jogo. O que está no servidor (Provação e ranking), até você pedir a exclusão da conta. O que foi enviado à Unity, pelo tempo que ela guarda esses dados, conforme a política dela.' },
        { tipo: 'paragrafo', texto: 'Você pode pedir acesso, correção ou exclusão dos seus dados pelo contato abaixo ou pela página de exclusão de conta.' },
        contato('Falar com a Blajeen Labs sobre privacidade', 'Privacidade'),
      ],
    },
  ],
  metaTitulo: 'Privacidade do Erdavia Dungeons — Blajeen Labs',
  metaDescricao: 'Política de privacidade do Erdavia Dungeons sobre conta, progresso, ranking, compras, dados de uso e exclusão.',
};

export const termosErdaviaDungeons: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaDungeonsTermos,
  kind: 'termos',
  titulo: 'Termos de Uso do Erdavia Dungeons',
  resumo: 'Condições de uso do jogo, do progresso, do ranking e das compras digitais.',
  secoes: [
    {
      id: 'jogo',
      titulo: 'O jogo e as versões de teste',
      blocos: [{ tipo: 'paragrafo', texto: 'Erdavia Dungeons é um jogo de masmorras de fantasia da Blajeen Labs, voltado a pessoas de 13 anos ou mais. Durante o desenvolvimento, as masmorras, os heróis, as temporadas e o progresso de teste podem mudar entre versões.' }],
    },
    {
      id: 'conta',
      titulo: 'Conta, nome e conduta',
      blocos: [{ tipo: 'paragrafo', texto: 'Proteja seu acesso e escolha um nome respeitoso, porque ele aparece no ranking. Trapaças, exploração de falhas e acesso indevido à conta de outra pessoa violam estas condições e podem tirar a conta do ranking.' }],
    },
    {
      id: 'compras',
      titulo: 'Compras e itens digitais',
      blocos: [
        { tipo: 'paragrafo', texto: 'As compras opcionais incluem gemas, heróis, trajes, frascos e o passe da temporada. O preço é exibido antes da confirmação e o pagamento passa pela loja do aparelho. Gemas e itens digitais são usados no jogo e não podem ser trocados por dinheiro.' },
        { tipo: 'paragrafo', texto: 'Para problemas de entrega, fale com o suporte. Solicitações de reembolso seguem os procedimentos da loja e os direitos previstos em lei.' },
      ],
    },
    { id: 'contato', titulo: 'Dúvidas', blocos: [contato('Falar com a Blajeen Labs', 'Termos de uso')] },
  ],
  metaTitulo: 'Termos do Erdavia Dungeons — Blajeen Labs',
  metaDescricao: 'Termos de uso do Erdavia Dungeons, incluindo condições de teste, conduta, ranking e compras digitais.',
};

export const suporteErdaviaDungeons: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaDungeonsSuporte,
  kind: 'suporte',
  titulo: 'Suporte do Erdavia Dungeons',
  resumo: 'Fale com a Blajeen Labs sobre acesso, progresso, compras ou problemas no jogo.',
  secoes: [
    {
      id: 'atendimento',
      titulo: 'Fale com o estúdio',
      blocos: [
        contato('Enviar e-mail ao suporte', 'Suporte'),
        { tipo: 'paragrafo', texto: 'Conte o que aconteceu e informe a versão do jogo, o modelo do aparelho e, se disponível, seu nome no jogo ou ID de jogador. Para uma compra não entregue, informe o número do pedido da loja. Evite enviar senha, código de verificação ou dados de pagamento.' },
      ],
    },
    {
      id: 'dados',
      titulo: 'Conta e privacidade',
      blocos: [{ tipo: 'paragrafo', texto: 'Para apagar sua conta ou dados associados, use a página de exclusão nos links abaixo. Consulte a política de privacidade para saber como o estúdio trata seus dados.' }],
    },
  ],
  metaTitulo: 'Suporte do Erdavia Dungeons — Blajeen Labs',
  metaDescricao: 'Canal de suporte da Blajeen Labs para o Erdavia Dungeons.',
};

export const exclusaoErdaviaDungeons: LegalDocument = {
  ...base,
  rota: ROTAS.erdaviaDungeonsExclusao,
  kind: 'exclusao',
  titulo: 'Excluir conta e dados do Erdavia Dungeons',
  resumo: 'Solicite à Blajeen Labs a exclusão da sua conta e dos dados associados ao Erdavia Dungeons.',
  secoes: [
    {
      id: 'pedido',
      titulo: 'Solicitar exclusão de conta',
      blocos: [
        { tipo: 'passos', itens: ['Abra o link de e-mail abaixo.', 'Informe seu nome no jogo e seu ID de jogador, se souber. Diga em qual sistema você jogou e se vinculou a conta ao Google ou à Apple.', 'Envie o pedido e aguarde a resposta do suporte.'] },
        contato('Solicitar exclusão de conta e dados', 'Pedido de exclusão de conta e dados'),
        { tipo: 'paragrafo', texto: 'A Blajeen Labs pode pedir informações adicionais para verificar a titularidade da conta. Evite enviar senha, código de acesso ou dados de pagamento.' },
      ],
    },
    {
      id: 'dados',
      titulo: 'Dados incluídos no pedido',
      blocos: [
        { tipo: 'paragrafo', texto: 'O pedido abrange a conta do jogo e os dados associados a ela, como nome no jogo, identificador, progresso da Provação, notas e posições no ranking. Excluir a conta pode fazer você perder acesso a itens digitais vinculados a ela.' },
        { tipo: 'paragrafo', texto: 'Se algum registro precisar ser mantido por obrigação legal, contestação de compra ou prevenção a fraude, o suporte informará o motivo e a retenção aplicável na resposta. Pedidos de reembolso seguem o canal da loja.' },
      ],
    },
  ],
  metaTitulo: 'Excluir conta do Erdavia Dungeons — Blajeen Labs',
  metaDescricao: 'Solicite a exclusão da conta e dos dados do Erdavia Dungeons pelo canal oficial da Blajeen Labs.',
};
