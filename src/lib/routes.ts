/**
 * Rotas públicas.
 *
 * Esta lista é a fonte de verdade do sitemap, do rodapé, da gaveta de navegação e do teste de
 * cobertura de rotas. Uma rota nova só existe depois de entrar aqui.
 */
export const ROTAS = {
  home: '/',
  crieSeuProjeto: '/crie-seu-projeto',
  trabalhos: '/trabalhos',
  trabalhoDomGuima: '/trabalhos/dom-guima',
  trabalhoLinaArtPet: '/trabalhos/lina-art-pet',
  trabalhoDonaLia: '/trabalhos/dona-lia',
  trabalhoSpotHotel: '/trabalhos/spot-hotel',
  trabalhoAgroWeld: '/trabalhos/agro-weld',
  /**
   * Produtos: programa de computador que a pessoa baixa e roda na máquina dela.
   *
   * Categoria própria porque não é jogo nem SaaS — não tem conta, não tem servidor e não
   * tem mensalidade, então o que a página precisa dizer é outro: em vez de preço e
   * plano, ela precisa dizer o que o programa faz com os arquivos de quem instalou.
   */
  produtos: '/produtos',
  produtoOfertonauta: '/produtos/ofertonauta',
  produtoGuardelio: '/produtos/guardelio',
  ofertonautaPrivacidade: '/ofertonauta/privacy',
  ofertonautaTermos: '/ofertonauta/terms',
  ofertonautaSuporte: '/ofertonauta/support',
  ofertonautaExclusao: '/ofertonauta/delete-account',
  extensoes: '/produtos/extensoes',
  produtoClearlio: '/produtos/clearlio',
  produtoNotalio: '/produtos/notalio',
  /**
   * As páginas legais dos programas ficam na raiz, como as dos jogos.
   *
   * A loja pede uma URL de privacidade que responda em HTTPS, sem login e sem depender
   * de JavaScript, e é ela que vai ser colada no formulário de envio.
   */
  clearlioPrivacidade: '/clearlio/privacy',
  clearlioTermos: '/clearlio/terms',
  clearlioSuporte: '/clearlio/support',
  notalioPrivacidade: '/notalio/privacy',
  notalioTermos: '/notalio/terms',
  notalioSuporte: '/notalio/support',
  produtoEditalio: '/produtos/editalio',
  produtoRecraw: '/produtos/recraw',
  produtoVistalio: '/produtos/vistalio',
  produtoPlanilhaFinanceira: '/produtos/planilha-financeira',
  /**
   * Vivelio: aplicativo de celular (Android e iPhone) que abre as redes sociais sem o feed de
   * sugestões. É o primeiro produto que vai pra Google Play e App Store em vez de ser baixado
   * daqui, e por isso as três páginas legais dele entram em `ROTAS_DE_LOJA`. Não tem
   * `delete-account`: o app não tem conta, então não há conta a excluir.
   */
  produtoVivelio: '/produtos/vivelio',
  vivelioPrivacidade: '/vivelio/privacy',
  vivelioTermos: '/vivelio/terms',
  vivelioSuporte: '/vivelio/support',
  /**
   * Torrelio: demonstração do que o estúdio constrói sob medida para incorporadoras e hotéis (um
   * prédio fictício em 3D ligado à tabela). Não é programa para baixar; fica em Produtos, no grupo
   * "Sob medida", e tudo nela é fictício.
   */
  produtoTorrelio: '/produtos/torrelio',
  /**
   * Carrelio: demonstração do showroom 3D que o estúdio constrói sob medida para concessionárias,
   * preparada para a Comeri Omoda (pedido do titular, 07/10/2026). Fica com o Torrelio, no grupo
   * "Sob medida" de Produtos. O carro é real (Jaecoo 5); estoque, preço da loja e pedidos são de
   * demonstração.
   */
  produtoCarrelio: '/produtos/carrelio',
  /*
   * Os sistemas que eram SaaS (Doutelio, Beautelio, Barbelio, Studelio, Foodelio e Lojalio) viraram
   * software à venda na loja, cada um em `/loja/<sistema>`. As páginas antigas, inclusive a do
   * catálogo (`/projects`), redirecionam para lá (`next.config.ts`).
   */
  projetoRevalio: '/projects/revalio',
  projetoDocalio: '/projects/docalio',
  projetoGramelio: '/projects/gramelio',
  projetoCatelio: '/projects/catelio',
  projetoMorvelio: '/projects/morvelio',
  projetoMazelio: '/projects/mazelio',
  projetoMazeTower: '/projects/mazetower',
  projetoSocialio: '/projects/socialio',
  projetoErdaviaWars: '/projects/erdavia-wars',
  projetoErdaviaRoyale: '/projects/erdavia-royale',
  novidades: '/novidades',
  /**
   * Loja: software vendido inteiro e os exclusivos dos jogos (camisetas, copo, boneco, livro). Não
   * confundir com `ROTAS_DE_LOJA`, que são as páginas exigidas pelas lojas de aplicativo. As páginas
   * de cada produto vêm do painel e entram no sitemap à parte; a da sacola (`/loja/pedido`) fica
   * fora, sem indexação.
   */
  loja: '/loja',
  sobre: '/about',
  contato: '/contact',
  privacidade: '/privacy',
  termos: '/terms',
  suporte: '/support',
  revalioPrivacidade: '/revalio/privacy',
  revalioTermos: '/revalio/terms',
  revalioSuporte: '/revalio/support',
  revalioExclusao: '/revalio/delete-account',
  docalioPrivacidade: '/docalio/privacy',
  docalioTermos: '/docalio/terms',
  docalioSuporte: '/docalio/support',
  docalioExclusao: '/docalio/delete-account',
  gramelioPrivacidade: '/gramelio/privacy',
  gramelioTermos: '/gramelio/terms',
  gramelioSuporte: '/gramelio/support',
  gramelioExclusao: '/gramelio/delete-account',
  catelioPrivacidade: '/catelio/privacy',
  catelioTermos: '/catelio/terms',
  catelioSuporte: '/catelio/support',
  catelioExclusao: '/catelio/delete-account',
  morvelioPrivacidade: '/morvelio/privacy',
  morvelioTermos: '/morvelio/terms',
  morvelioSuporte: '/morvelio/support',
  morvelioExclusao: '/morvelio/delete-account',
  mazelioPrivacidade: '/mazelio/privacy',
  mazelioTermos: '/mazelio/terms',
  mazelioSuporte: '/mazelio/support',
  mazelioExclusao: '/mazelio/delete-account',
  mazeTowerPrivacidade: '/mazetower/privacy',
  mazeTowerTermos: '/mazetower/terms',
  mazeTowerSuporte: '/mazetower/support',
  mazeTowerExclusao: '/mazetower/delete-account',
  socialioPrivacidade: '/socialio/privacy',
  socialioTermos: '/socialio/terms',
  socialioSuporte: '/socialio/support',
  socialioExclusao: '/socialio/delete-account',
  erdaviaWarsPrivacidade: '/erdavia-wars/privacy',
  erdaviaWarsTermos: '/erdavia-wars/terms',
  erdaviaWarsSuporte: '/erdavia-wars/support',
  erdaviaWarsExclusao: '/erdavia-wars/delete-account',
  erdaviaRoyalePrivacidade: '/erdavia-royale/privacy',
  erdaviaRoyaleTermos: '/erdavia-royale/terms',
  erdaviaRoyaleSuporte: '/erdavia-royale/support',
  erdaviaRoyaleExclusao: '/erdavia-royale/delete-account',
  erdaviaDungeonsPrivacidade: '/erdavia-dungeons/privacy',
  erdaviaDungeonsTermos: '/erdavia-dungeons/terms',
  erdaviaDungeonsSuporte: '/erdavia-dungeons/support',
  erdaviaDungeonsExclusao: '/erdavia-dungeons/delete-account',
} as const;

export type RotaId = keyof typeof ROTAS;
export type Rota = (typeof ROTAS)[RotaId];

export const TODAS_AS_ROTAS: readonly Rota[] = Object.values(ROTAS);

/** Rotas exigidas pelas lojas: precisam responder em HTTPS, sem login e sem JavaScript. */
export const ROTAS_DE_LOJA: readonly Rota[] = [
  ROTAS.privacidade,
  ROTAS.termos,
  ROTAS.suporte,
  ROTAS.revalioPrivacidade,
  ROTAS.revalioTermos,
  ROTAS.revalioSuporte,
  ROTAS.revalioExclusao,
  ROTAS.docalioPrivacidade,
  ROTAS.docalioTermos,
  ROTAS.docalioSuporte,
  ROTAS.docalioExclusao,
  ROTAS.gramelioPrivacidade,
  ROTAS.gramelioTermos,
  ROTAS.gramelioSuporte,
  ROTAS.gramelioExclusao,
  ROTAS.catelioPrivacidade,
  ROTAS.catelioTermos,
  ROTAS.catelioSuporte,
  ROTAS.catelioExclusao,
  ROTAS.morvelioPrivacidade,
  ROTAS.morvelioTermos,
  ROTAS.morvelioSuporte,
  ROTAS.morvelioExclusao,
  ROTAS.mazelioPrivacidade,
  ROTAS.mazelioTermos,
  ROTAS.mazelioSuporte,
  ROTAS.mazelioExclusao,
  ROTAS.mazeTowerPrivacidade,
  ROTAS.mazeTowerTermos,
  ROTAS.mazeTowerSuporte,
  ROTAS.mazeTowerExclusao,
  ROTAS.socialioPrivacidade,
  ROTAS.socialioTermos,
  ROTAS.socialioSuporte,
  ROTAS.socialioExclusao,
  ROTAS.erdaviaWarsPrivacidade,
  ROTAS.erdaviaWarsTermos,
  ROTAS.erdaviaWarsSuporte,
  ROTAS.erdaviaWarsExclusao,
  ROTAS.erdaviaRoyalePrivacidade,
  ROTAS.erdaviaRoyaleTermos,
  ROTAS.erdaviaRoyaleSuporte,
  ROTAS.erdaviaRoyaleExclusao,
  ROTAS.erdaviaDungeonsPrivacidade,
  ROTAS.erdaviaDungeonsTermos,
  ROTAS.erdaviaDungeonsSuporte,
  ROTAS.erdaviaDungeonsExclusao,
  // Os programas de Windows entram por último: as de cima já foram para as lojas
  // de aplicativo e mudar a ordem delas não traz benefício nenhum.
  ROTAS.clearlioPrivacidade,
  ROTAS.clearlioTermos,
  ROTAS.clearlioSuporte,
  ROTAS.notalioPrivacidade,
  ROTAS.notalioTermos,
  ROTAS.notalioSuporte,
  // O Vivelio vai pra Google Play e App Store: estas três são as que entram nas fichas.
  ROTAS.vivelioPrivacidade,
  ROTAS.vivelioTermos,
  ROTAS.vivelioSuporte,
  ROTAS.ofertonautaPrivacidade, ROTAS.ofertonautaTermos, ROTAS.ofertonautaSuporte, ROTAS.ofertonautaExclusao,
];

/** Prioridade de sitemap por rota. Home e produtos primeiro; jurídico estável e indexável. */
export function prioridadeSitemap(rota: Rota): number {
  if (rota === ROTAS.home) return 1;
  if (rota === ROTAS.crieSeuProjeto) return 0.95;
  if (rota === ROTAS.trabalhos) return 0.9;
  if (
    rota === ROTAS.produtoOfertonauta ||
    rota === ROTAS.produtoGuardelio ||
    rota === ROTAS.produtos ||
    rota === ROTAS.extensoes ||
    rota === ROTAS.produtoClearlio ||
    rota === ROTAS.produtoNotalio ||
    rota === ROTAS.produtoEditalio ||
    rota === ROTAS.produtoRecraw ||
    rota === ROTAS.produtoVistalio ||
    rota === ROTAS.produtoPlanilhaFinanceira ||
    rota === ROTAS.produtoVivelio ||
    rota === ROTAS.produtoTorrelio
  )
    return 0.9;
  if (
    rota === ROTAS.trabalhoDomGuima ||
    rota === ROTAS.trabalhoLinaArtPet ||
    rota === ROTAS.trabalhoDonaLia ||
    rota === ROTAS.trabalhoSpotHotel ||
    rota === ROTAS.trabalhoAgroWeld
  ) return 0.85;
  if (
    rota === ROTAS.projetoRevalio ||
    rota === ROTAS.projetoDocalio ||
    rota === ROTAS.projetoGramelio ||
    rota === ROTAS.projetoCatelio ||
    rota === ROTAS.projetoMorvelio ||
    rota === ROTAS.projetoMazelio ||
    rota === ROTAS.projetoMazeTower ||
    rota === ROTAS.projetoSocialio ||
    rota === ROTAS.projetoErdaviaWars ||
    rota === ROTAS.projetoErdaviaRoyale
  )
    return 0.9;
  if (rota === ROTAS.novidades || rota === ROTAS.loja) return 0.8;
  if (rota === ROTAS.sobre || rota === ROTAS.contato || rota === ROTAS.suporte) return 0.7;
  return 0.5;
}

/** A rota atual, para `aria-current="page"`, ignorando barra final e query. */
export function rotaAtiva(pathname: string, href: string): boolean {
  const normalizar = (valor: string) => (valor !== '/' && valor.endsWith('/') ? valor.slice(0, -1) : valor);
  return normalizar(pathname) === normalizar(href);
}
