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
  atualizacao: {
    definido: true,
    valor: '6 de dezembro de 2026',
    fonte: 'Política de privacidade da versão 1.0 do Erdavia Royale (texto do jogo, 6 de dezembro de 2026).',
  },
  titulo: 'Política de Privacidade do Erdavia Royale',
  resumo: 'Como a Blajeen Labs trata dados de jogo, conta e compras e como pedir a exclusão dos seus dados.',
  secoes: [
    {
      id: 'no-aparelho',
      titulo: 'O que fica no aparelho',
      blocos: [
        { tipo: 'paragrafo', texto: 'Seu apelido, o ID do jogador, a idade informada, o progresso da conta (troféus, heróis, moedas, passe), o histórico de partidas e de compras e as suas configurações. A liga e o ranking são calculados no aparelho.' },
      ],
    },
    {
      id: 'sempre',
      titulo: 'O que sai do aparelho sempre',
      blocos: [
        { tipo: 'paragrafo', texto: 'Para saber se o jogo está em manutenção ou precisa de atualização, e para acertar o relógio das temporadas, o jogo abre uma sessão anônima no Unity Gaming Services. Ela usa um identificador de jogador gerado ao acaso, sem nome, e-mail ou dado do aparelho, e não é usada para medir como você joga nem para anúncios.' },
      ],
    },
    {
      id: 'conta',
      titulo: 'Se você entrar com Apple ou Google',
      blocos: [
        { tipo: 'paragrafo', texto: 'Entrar é opcional (Configurações › Conta); o jogo inteiro pode ser jogado como convidado. Quem entra liga o ID do jogador ao identificador que a Apple ou o Google nos dá, e uma cópia do progresso da conta (troféus, heróis, moedas, passe e compras entregues) fica guardada no Unity Gaming Services, para você continuar em outro aparelho ou depois de reinstalar o jogo. Não guardamos sua senha.' },
        { tipo: 'paragrafo', texto: 'Sair da conta deixa a cópia na nuvem. Apagar a conta apaga a cópia e, para quem entrou com Apple, revoga o acesso do jogo à sua conta Apple.' },
      ],
    },
    {
      id: 'com-permissao',
      titulo: 'O que sai do aparelho, só com a sua permissão',
      blocos: [
        { tipo: 'paragrafo', texto: 'Se você aceitar os dados de uso, o Unity Gaming Services recebe identificadores do app e do aparelho, um identificador de jogador, como você joga (partidas, telas, compras feitas) e relatórios de falhas, para corrigir erros e melhorar o jogo. A Meta recebe a instalação, as aberturas do jogo, o nível alcançado, as compras e o ID de publicidade do aparelho, para medir as campanhas de anúncio do jogo.' },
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
        { tipo: 'paragrafo', texto: 'Para quem informa menos de 13 anos, os dados de uso ficam desligados e nada é enviado à Meta; à Unity vai só a sessão anônima da manutenção.' },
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
        { tipo: 'paragrafo', texto: 'O que fica no aparelho, até você apagar a conta ou o jogo. A cópia na nuvem, até você apagar a conta. O que foi enviado à Unity e à Meta, pelo tempo que elas guardam esses dados, conforme as políticas delas.' },
        { tipo: 'paragrafo', texto: 'Você pode pedir acesso, correção ou exclusão dos seus dados pelo contato abaixo. Para apagar tudo pelo jogo, use Configurações › Apagar conta: o progresso some do aparelho e da nuvem e pedimos à Unity que apague os dados de uso já enviados. Para os dados da Meta, use também as ferramentas de privacidade da própria Meta.' },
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
