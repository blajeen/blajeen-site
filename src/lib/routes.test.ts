import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { prioridadeSitemap, rotaAtiva, ROTAS, ROTAS_DE_LOJA, TODAS_AS_ROTAS } from './routes';

describe('rotaAtiva', () => {
  it('marca a rota atual', () => {
    expect(rotaAtiva('/about', '/about')).toBe(true);
  });

  it('ignora barra final', () => {
    expect(rotaAtiva('/about/', '/about')).toBe(true);
    expect(rotaAtiva('/about', '/about/')).toBe(true);
  });

  it('não confunde a home com outras rotas', () => {
    expect(rotaAtiva('/', '/about')).toBe(false);
    expect(rotaAtiva('/projects/revalio', '/')).toBe(false);
  });

  it('não marca rota por prefixo', () => {
    expect(rotaAtiva('/revalio/privacy', '/revalio')).toBe(false);
  });
});

describe('rotas públicas', () => {
  it('cobre as rotas exigidas pelo plano mestre, mais Novidades e o terceiro projeto', () => {
    // Inclui clientes e novos produtos, sem as cinco rotas públicas do Dogolio e sem as três do
    // SaaS (catálogo, Espacelio e Doutelio), que viraram software à venda na loja, e com as
    // demonstrações do Torrelio e do Carrelio.
    expect(TODAS_AS_ROTAS).toHaveLength(95);
    expect(TODAS_AS_ROTAS).toContain('/produtos/extensoes');
    expect(TODAS_AS_ROTAS).toContain('/produtos/guardelio');
    expect(TODAS_AS_ROTAS).toContain('/loja');
    expect(TODAS_AS_ROTAS).toContain('/produtos');
    expect(TODAS_AS_ROTAS).toContain('/produtos/clearlio');
    expect(TODAS_AS_ROTAS).toContain('/produtos/notalio');
    expect(TODAS_AS_ROTAS).toContain('/produtos/editalio');
    expect(TODAS_AS_ROTAS).toContain('/produtos/vistalio');
    expect(TODAS_AS_ROTAS).toContain('/clearlio/privacy');
    expect(TODAS_AS_ROTAS).toContain('/notalio/privacy');
    expect(TODAS_AS_ROTAS).toContain('/produtos/vivelio');
    expect(TODAS_AS_ROTAS).toContain('/vivelio/privacy');
    expect(TODAS_AS_ROTAS).toContain('/vivelio/terms');
    expect(TODAS_AS_ROTAS).toContain('/vivelio/support');
    expect(TODAS_AS_ROTAS).toContain('/produtos/planilha-financeira');
    expect(TODAS_AS_ROTAS).toContain('/produtos/torrelio');
    expect(TODAS_AS_ROTAS).toContain('/produtos/carrelio');
    expect(TODAS_AS_ROTAS).toContain('/crie-seu-projeto');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos/dom-guima');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos/lina-art-pet');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos/dona-lia');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos/spot-hotel');
    expect(TODAS_AS_ROTAS).toContain('/trabalhos/agro-weld');
    // Os SaaS viraram software à venda na loja: nem o catálogo nem a página de cada sistema ficam.
    expect(TODAS_AS_ROTAS).toContain('/loja');
    for (const antiga of ['/projects', '/projects/espacelio', '/projects/doutelio', '/projects/barbelio']) {
      expect(TODAS_AS_ROTAS).not.toContain(antiga);
    }
    expect(TODAS_AS_ROTAS).toContain('/novidades');
    expect(TODAS_AS_ROTAS).toContain('/projects/gramelio');
    expect(TODAS_AS_ROTAS).toContain('/projects/catelio');
    expect(TODAS_AS_ROTAS).toContain('/projects/morvelio');
    expect(TODAS_AS_ROTAS).toContain('/projects/mazelio');
    expect(TODAS_AS_ROTAS).toContain('/projects/mazetower');
    expect(TODAS_AS_ROTAS).toContain('/projects/socialio');
    expect(TODAS_AS_ROTAS).toContain('/projects/erdavia-wars');
    expect(TODAS_AS_ROTAS).toContain('/projects/erdavia-royale');
  });

  it('tem um arquivo de página para cada rota', () => {
    const faltando = TODAS_AS_ROTAS.filter((rota) => {
      const relativo = rota === '/' ? '' : rota;
      return !existsSync(path.join(process.cwd(), 'src', 'app', relativo, 'page.tsx'));
    });
    expect(faltando).toEqual([]);
  });

  it('mantém as URLs exigidas pelas lojas estáveis', () => {
    // Estas strings vão para App Store Connect e Google Play Console: mudar quebra a distribuição.
    expect(ROTAS_DE_LOJA).toEqual([
      '/privacy',
      '/terms',
      '/support',
      '/revalio/privacy',
      '/revalio/terms',
      '/revalio/support',
      '/revalio/delete-account',
      '/docalio/privacy',
      '/docalio/terms',
      '/docalio/support',
      '/docalio/delete-account',
      '/gramelio/privacy',
      '/gramelio/terms',
      '/gramelio/support',
      '/gramelio/delete-account',
      '/catelio/privacy',
      '/catelio/terms',
      '/catelio/support',
      '/catelio/delete-account',
      '/morvelio/privacy',
      '/morvelio/terms',
      '/morvelio/support',
      '/morvelio/delete-account',
      '/mazelio/privacy',
      '/mazelio/terms',
      '/mazelio/support',
      '/mazelio/delete-account',
      '/mazetower/privacy',
      '/mazetower/terms',
      '/mazetower/support',
      '/mazetower/delete-account',
      '/socialio/privacy',
      '/socialio/terms',
      '/socialio/support',
      '/socialio/delete-account',
      '/erdavia-wars/privacy',
      '/erdavia-wars/terms',
      '/erdavia-wars/support',
      '/erdavia-wars/delete-account',
      '/erdavia-royale/privacy',
      '/erdavia-royale/terms',
      '/erdavia-royale/support',
      '/erdavia-royale/delete-account',
      '/erdavia-dungeons/privacy',
      '/erdavia-dungeons/terms',
      '/erdavia-dungeons/support',
      '/erdavia-dungeons/delete-account',
      // Os programas de Windows: estas vão para o Partner Center da Microsoft.
      '/clearlio/privacy',
      '/clearlio/terms',
      '/clearlio/support',
      '/notalio/privacy',
      '/notalio/terms',
      '/notalio/support',
      // O aplicativo de celular: estas vão para a Google Play e a App Store. Sem
      // delete-account, porque o Vivelio não tem conta.
      '/vivelio/privacy',
      '/vivelio/terms',
      '/vivelio/support',
      '/ofertonauta/privacy', '/ofertonauta/terms', '/ofertonauta/support', '/ofertonauta/delete-account',
    ]);
  });

  it('dá prioridade máxima à home e alta aos produtos', () => {
    expect(prioridadeSitemap(ROTAS.home)).toBe(1);
    expect(prioridadeSitemap(ROTAS.crieSeuProjeto)).toBe(0.95);
    expect(prioridadeSitemap(ROTAS.trabalhos)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.trabalhoDomGuima)).toBe(0.85);
    expect(prioridadeSitemap(ROTAS.projetoRevalio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoGramelio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoMorvelio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoMazelio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoSocialio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoErdaviaWars)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.projetoErdaviaRoyale)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.produtoVivelio)).toBe(0.9);
    expect(prioridadeSitemap(ROTAS.loja)).toBe(0.8);
    expect(prioridadeSitemap(ROTAS.revalioExclusao)).toBe(0.5);
  });
});
