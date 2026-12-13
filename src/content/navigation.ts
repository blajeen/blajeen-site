import { ROTAS } from '@/lib/routes';
import { statusVisivel } from './estado-do-projeto';
import { projetos, rotasDoProjeto } from './projects';
import type { MenuId, NavLink } from './types';
import { demonstracoes, produtos } from './produtos';
import { extensoes } from './extensoes';
import { ofertonauta } from './ofertonauta';
import { guardelio } from './guardelio';
export const atalhosDeAplicativo = [ofertonauta, guardelio].map(({ nome, estado, icone, rota }) => ({ rotulo: nome, estado, icone, href: rota }));

/**
 * Barra de navegação do desktop.
 *
 * "Produtos" e "Jogos" não são links: abrem um submenu. Produtos reúne os programas pra baixar e
 * aponta o software à venda, que mora na loja (os SaaS viraram produtos da loja, pedido do titular
 * em 05/10/2026). Os demais levam direto à sua rota.
 */
export const barraDeNavegacao = [
  { rotulo: 'Crie seu projeto', tipo: 'link', href: ROTAS.crieSeuProjeto, destaque: 'servico' },
  { rotulo: 'Projetos feitos', tipo: 'link', href: ROTAS.trabalhos },
  { rotulo: 'Produtos', tipo: 'submenu', menu: 'produtos' },
  { rotulo: 'Jogos', tipo: 'submenu', menu: 'jogos' },
  { rotulo: 'Loja', tipo: 'link', href: ROTAS.loja },
  { rotulo: 'Estúdio', tipo: 'link', href: ROTAS.sobre },
  { rotulo: 'Novidades', tipo: 'link', href: ROTAS.novidades },
  { rotulo: 'Contato', tipo: 'link', href: ROTAS.contato, destaque: 'contato' },
] as const;

/** Destinos da barra lateral usada no mobile. */
export const navegacaoPrincipal: readonly NavLink[] = [
  {
    indice: '00',
    rotulo: 'Início',
    descricao: 'Visão geral do laboratório e dos projetos.',
    href: ROTAS.home,
    icone: 'inicio',
  },
  {
    indice: '01',
    rotulo: 'Crie seu projeto',
    descricao: 'Sua ideia transformada em site, aplicativo, sistema ou produto digital.',
    href: ROTAS.crieSeuProjeto,
    icone: 'engenharia',
  },
  {
    indice: '02',
    rotulo: 'Projetos feitos',
    descricao: 'Alguns dos projetos feitos para clientes e colocados no mundo real.',
    href: ROTAS.trabalhos,
    icone: 'projetos-feitos',
  },
  {
    indice: '03',
    rotulo: 'Produtos',
    descricao: 'Aplicativos, programas, extensões e software do laboratório.',
    href: ROTAS.produtos,
    icone: 'produtos',
    menu: 'produtos',
  },
  {
    indice: '04',
    rotulo: 'Jogos',
    descricao: 'Jogos autorais da Blajeen Labs: experiências de estratégia, exploração, convivência e mundos próprios.',
    href: ROTAS.projetoRevalio,
    icone: 'jogos',
    menu: 'jogos',
  },
  {
    indice: '05',
    rotulo: 'Loja',
    descricao: 'Software à venda, bonecos 3D, camisetas, canecas e o Livro de Morvelio.',
    href: ROTAS.loja,
    icone: 'loja',
  },
  {
    indice: '06',
    rotulo: 'Estúdio',
    descricao: 'De onde vem o laboratório e o que ele procura.',
    href: ROTAS.sobre,
    icone: 'estudio',
  },
  {
    indice: '07',
    rotulo: 'Novidades',
    descricao: 'Lançamentos e andamento dos projetos.',
    href: ROTAS.novidades,
    icone: 'novidades',
  },
  {
    indice: '08',
    rotulo: 'Contato',
    descricao: 'Projetos, parcerias e conversa com o estúdio.',
    href: ROTAS.contato,
    icone: 'contato',
  },
] as const;

/**
 * Atalhos secundários para escolher entre os jogos do laboratório.
 *
 * Derivados de `projetos` para que nome, ícone e estado venham da mesma fonte tipada: o estado
 * mostrado aqui não pode divergir do estado mostrado na página do produto.
 * O `alt` do ícone é vazio de propósito — ele acompanha o nome do jogo no próprio link, então
 * descrevê-lo criaria leitura duplicada.
 */
export const atalhosDeJogo = projetos.map((projeto) => ({
  rotulo: projeto.nome,
  estado: statusVisivel(projeto),
  icone: projeto.icone,
  href: rotasDoProjeto[projeto.id].pagina,
}));

const atalhoMazeTower = {
  rotulo: 'MazeTower',
  estado: 'Privacidade e suporte',
  simbolo: 'torre',
  href: ROTAS.projetoMazeTower,
} as const;

/**
 * Os produtos do estúdio no menu: cada um leva à sua própria página.
 *
 * Sai da mesma fonte que a página `/produtos`, pra o menu não poder discordar dela.
 */
export const atalhosDeProduto = produtos.map((produto) => ({
  rotulo: produto.nome,
  estado: produto.estado,
  simbolo: produto.simbolo,
  href: produto.rota,
}));

/** As demonstrações de projeto sob medida (Torrelio e Carrelio): grupo próprio no menu de Produtos. */
export const atalhosDeDemonstracao = demonstracoes.map((demonstracao) => ({
  rotulo: demonstracao.nome,
  estado: demonstracao.estado,
  simbolo: demonstracao.simbolo,
  href: demonstracao.rota,
}));

export const atalhosDeExtensao = extensoes.map((extensao) => ({
  rotulo: extensao.nome,
  estado: 'Open source · MIT',
  icone: { src: `/produtos/extensoes/icons/${extensao.id}.png`, alt: '', tamanho: 128 },
  href: `${ROTAS.extensoes}#${extensao.id}`,
}));

/**
 * O que cada item com lista desdobra, no menu do desktop e na gaveta do celular.
 *
 * As listas são as mesmas das páginas de cada categoria. `todos` só existe onde há uma página que
 * reúne o grupo inteiro (os jogos não têm uma, e apontar pro primeiro jogo repetiria o item que já
 * está logo abaixo). O software à venda entra em Produtos como atalho para a categoria dele na loja.
 */
export const submenus: Record<MenuId, Submenu> = {
  produtos: {
    grupos: [
      { titulo: 'Aplicativos e serviços', todos: null, itens: atalhosDeAplicativo },
      { titulo: 'Programas', todos: { rotulo: 'Ver todos os programas', href: ROTAS.produtos }, itens: atalhosDeProduto },
      { titulo: 'Extensões', todos: { rotulo: 'Ver todas as extensões', href: ROTAS.extensoes }, itens: atalhosDeExtensao },
      { titulo: 'Sob medida', todos: null, itens: atalhosDeDemonstracao },
    ],
    extras: [{ rotulo: 'Software à venda', descricao: 'Sistemas completos, com código, site e marca', href: `${ROTAS.loja}#software` }],
  },
  jogos: {
    grupos: [{ titulo: null, todos: null, itens: [...atalhosDeJogo, atalhoMazeTower] }],
    extras: [],
  },
};

export type AtalhoDeMenu =
  | (typeof atalhosDeAplicativo)[number]
  | (typeof atalhosDeJogo)[number]
  | typeof atalhoMazeTower
  | (typeof atalhosDeProduto)[number]
  | (typeof atalhosDeExtensao)[number]
  | (typeof atalhosDeDemonstracao)[number];

type Submenu = {
  readonly grupos: readonly {
    readonly titulo: string | null;
    readonly todos: { readonly rotulo: string; readonly href: string } | null;
    readonly itens: readonly AtalhoDeMenu[];
  }[];
  readonly extras: readonly { readonly rotulo: string; readonly descricao: string; readonly href: string }[];
};

/**
 * Links do rodapé, agrupados por responsabilidade.
 *
 * A coluna "Lojas" saiu: ela repetia as políticas de cada produto, que `/privacy` já lista.
 * As páginas de exclusão viraram um subgrupo de "Legal" e continuam a um clique do rodapé — as
 * rotas terminadas em `delete-account` não mudaram, porque são elas que vão para o Google Play
 * Console.
 *
 * A palavra "excluir" permanece explícita onde ela decide algo: no rótulo do subgrupo, no título
 * de cada página, nos documentos das páginas de produto e na gaveta do mobile.
 */
export const rodape = {
  jogos: [
    { rotulo: 'Revalio', href: ROTAS.projetoRevalio },
    { rotulo: 'Docalio', href: ROTAS.projetoDocalio },
    { rotulo: 'Gramelio', href: ROTAS.projetoGramelio },
    { rotulo: 'Catelio', href: ROTAS.projetoCatelio },
    { rotulo: 'Morvelio', href: ROTAS.projetoMorvelio },
    { rotulo: 'Mazelio', href: ROTAS.projetoMazelio },
    { rotulo: atalhoMazeTower.rotulo, href: atalhoMazeTower.href },
    { rotulo: 'Socialio', href: ROTAS.projetoSocialio },
    { rotulo: 'Erdavia Wars', href: ROTAS.projetoErdaviaWars },
    { rotulo: 'Erdavia Royale', href: ROTAS.projetoErdaviaRoyale },
  ],
  produtos: [...atalhosDeAplicativo, ...atalhosDeProduto, ...atalhosDeDemonstracao].map(({ rotulo, href }) => ({ rotulo, href })),
  estudio: [
    { rotulo: 'Sobre', href: ROTAS.sobre },
    { rotulo: 'Crie seu projeto', href: ROTAS.crieSeuProjeto },
    { rotulo: 'Projetos feitos', href: ROTAS.trabalhos },
    { rotulo: 'Extensões open source', href: ROTAS.extensoes },
    { rotulo: 'Novidades', href: ROTAS.novidades },
    { rotulo: 'Loja', href: ROTAS.loja },
    { rotulo: 'Contato', href: ROTAS.contato },
    { rotulo: 'Suporte', href: ROTAS.suporte },
  ],
  legal: [
    { rotulo: 'Privacidade', href: ROTAS.privacidade },
    { rotulo: 'Termos', href: ROTAS.termos },
  ],
  social: [
    { rotulo: '@blajeenlab', href: 'https://www.instagram.com/blajeenlab/' },
    { rotulo: 'GitHub / blajeen', href: 'https://github.com/blajeen' },
  ],
  /**
   * Subgrupo de "Legal", com um destino por produto.
   *
   * O rótulo mantém a palavra "excluir" porque é ela que a pessoa procura quando quer sair — e é
   * o que as lojas esperam encontrar sem precisar abrir a política. O nome do jogo basta como
   * link, já que o título do subgrupo diz o que acontece ali.
   */
  dados: {
    titulo: 'Excluir dados',
    links: [
      { rotulo: 'Ofertonauta', href: ROTAS.ofertonautaExclusao },
      { rotulo: 'Revalio', href: ROTAS.revalioExclusao },
      { rotulo: 'Docalio', href: ROTAS.docalioExclusao },
      { rotulo: 'Gramelio', href: ROTAS.gramelioExclusao },
      { rotulo: 'Catelio', href: ROTAS.catelioExclusao },
      { rotulo: 'Morvelio', href: ROTAS.morvelioExclusao },
      { rotulo: 'Mazelio', href: ROTAS.mazelioExclusao },
      { rotulo: atalhoMazeTower.rotulo, href: ROTAS.mazeTowerExclusao },
      { rotulo: 'Socialio', href: ROTAS.socialioExclusao },
      { rotulo: 'Erdavia Wars', href: ROTAS.erdaviaWarsExclusao },
      { rotulo: 'Erdavia Royale', href: ROTAS.erdaviaRoyaleExclusao },
    ],
  },
} as const;
