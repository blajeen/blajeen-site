import { describe, expect, it } from 'vitest';
import { BLOQUEADORES } from './blockers';
import { disponibilidadeVisivel, statusVisivel } from './estado-do-projeto';
import {
  experimentos,
  hero,
  laboratorio,
  metadados,
  produtosComerciais,
  produtosHome,
  proximo,
  rodapeCopy,
  servicoPrincipal,
  trabalhosHome,
} from './home';
import { documentosLegais } from './legal';
import { atalhosDeJogo, atalhosDeProduto, rodape } from './navigation';
import { produtos, vivelio } from './produtos';
import { contato, sobre } from './pages';
import { catelio, docalio, gramelio, mazelio, projetos, revalio, rotasDoProjeto } from './projects';
import { site } from './site';
import { vitrine } from './vitrine';
import { ROTAS_DE_LOJA } from '@/lib/routes';

/**
 * Estes testes protegem promessas, não estilo.
 *
 * Cada um trava uma regra de `CLAUDE.md` que, se quebrada, publicaria informação que o produto
 * não sustenta — e as lojas cobram exatamente isso.
 */

describe('projetos', () => {
  it('apresenta apenas os produtos reais do estúdio', () => {
    expect(projetos.map((projeto) => projeto.nome)).toEqual(['Revalio', 'Docalio', 'Gramelio', 'Catelio', 'Morvelio', 'Mazelio', 'Socialio', 'Erdavia Wars', 'Erdavia Royale']);
  });

  it('usa os banners finais aprovados, sem versão numerada', () => {
    /*
     * A medida é por jogo. Revalio e Docalio foram compostos em 1672×941; a arte do Gramelio
     * chegou em 1536×1024 e é usada como veio — recortar para uniformizar cortaria o título do
     * jogo, que é justamente o que `ASSETS_APROVADOS.md` proíbe.
     */
    const arte = {
      revalio: { src: '/projects/revalio/revalio-banner-final.png', largura: 1672, altura: 941 },
      docalio: { src: '/projects/docalio/docalio-banner-final.png', largura: 1672, altura: 941 },
      gramelio: { src: '/projects/gramelio/gramelio-banner-final.png', largura: 1536, altura: 1024 },
      catelio: { src: '/projects/catelio/catelio-banner-city.png', largura: 1672, altura: 941 },
      morvelio: { src: '/projects/morvelio/morvelio-capa-velidor.webp', largura: 1600, altura: 900 },
      mazelio: { src: '/projects/mazelio/mazelio-banner-key-art.webp', largura: 1600, altura: 900 },
      socialio: { src: '/projects/socialio/socialio-banner-cafe.webp', largura: 1672, altura: 941 },
      'erdavia-royale': { src: '/projects/erdavia-royale/erdavia-royale-banner.webp', largura: 1600, altura: 720 },
      'erdavia-wars': { src: '/projects/erdavia-wars/erdavia-wars-banner.webp', largura: 1600, altura: 900 },
    };

    for (const projeto of projetos) {
      expect(projeto.banner).toMatchObject(arte[projeto.id]);
      expect(projeto.banner.src).not.toMatch(/-v\d|_\d+\./);
    }
  });

  it('dá a cada projeto rotas próprias de página, suporte, política, termos e exclusão', () => {
    for (const projeto of projetos) {
      const rotas = rotasDoProjeto[projeto.id];
      expect(rotas.pagina).toBe(`/projects/${projeto.id}`);
      expect(rotas.suporte).toBe(`/${projeto.id}/support`);
      expect(rotas.privacidade).toBe(`/${projeto.id}/privacy`);
      expect(rotas.termos).toBe(`/${projeto.id}/terms`);
      expect(rotas.exclusao).toBe(`/${projeto.id}/delete-account`);
    }
  });

  it('guarda a data de lançamento em um lugar só', () => {
    // O estado exibido é derivado dela; o campo `status` é o valor de antes do lançamento.
    expect(revalio.lancamento).toBe('2026-08-25');
    expect(revalio.status).toBe('EM DESENVOLVIMENTO');
    expect(docalio.lancamento).toBeUndefined();
    expect(gramelio.lancamento).toBeUndefined();
    expect(revalio.estado).toBe('ATIVO');
    expect(docalio.estado).toBe('ATIVO');
    expect(gramelio.estado).toBe('ATIVO');
    expect(catelio.estado).toBe('ATIVO');
    expect(mazelio.estado).toBe('ATIVO');
    expect(docalio.status).toBe('DISPONÍVEL');
    expect(gramelio.status).toBe('DISPONÍVEL');
    expect(catelio.status).toBe('DISPONÍVEL');
    expect(mazelio.status).toBe('DISPONÍVEL');
  });

  it('não transforma disponibilidade em link antes de ter a URL da ficha', () => {
    // Um botão de loja que não abre a loja é pior do que a ausência dele.
    for (const projeto of projetos) {
      expect(projeto.disponibilidade.length).toBeLessThanOrEqual(2);
      expect(new Set(projeto.disponibilidade.map((loja) => loja.loja)).size).toBe(projeto.disponibilidade.length);
      for (const loja of projeto.disponibilidade) {
        if (loja.url === null) continue;
        expect(loja.url).toMatch(/^https:\/\//);
      }
    }
  });

  it('só anuncia "em breve" sem data', () => {
    for (const projeto of [docalio, gramelio, catelio, mazelio]) {
      const texto = JSON.stringify(projeto.disponibilidade.filter((loja) => loja.estado === 'em-breve'));
      expect(texto, projeto.nome).not.toMatch(/\d{4}|janeiro|fevereiro|mar[çc]o|trimestre/i);
    }
  });

  it('não anuncia plataforma sem prova', () => {
    // `INVENTARIO_RELEASE.md` registra que nenhum pacote de produção foi gerado.
    for (const projeto of projetos) {
      expect(projeto.plataformas).toEqual([]);
    }
  });

  it('nunca apresenta desenho de jogo como recurso de build', () => {
    /*
     * `recursos` é rotulado na página como "o que existe no build hoje" e `pilares` como desenho.
     * Um produto sem build não pode ter o primeiro preenchido — foi essa confusão que a separação
     * dos dois campos veio impedir.
     */
    for (const projeto of projetos) {
      const temBuild = statusVisivel(projeto) === 'DISPONÍVEL';
      if (!temBuild) expect(projeto.recursos, projeto.nome).toEqual([]);
    }

    expect(gramelio.recursos).toEqual([]);
    expect(gramelio.pilares?.length).toBeGreaterThan(0);
  });

  it('só descreve recursos do Revalio confirmados no build auditado', () => {
    const titulos = revalio.recursos.map((recurso) => recurso.titulo);
    expect(titulos).toEqual(['Trilhas', 'Atividades', 'Revisão', 'Progressão', 'Ritmo']);
  });

  it('usa o ícone de loja de cada jogo, quadrado e sem alt duplicado', () => {
    for (const projeto of projetos) {
      expect(projeto.icone.src).toMatch(`/projects/${projeto.id}/${projeto.id}-icon-`);
    }
    for (const projeto of projetos) {
      expect(projeto.icone.tamanho).toBe(512);
      // O nome do jogo aparece no mesmo link; descrever o ícone criaria leitura dupla.
      expect(projeto.icone.alt).toBe('');
    }
  });

  it('deriva os atalhos de escolha de jogo da mesma fonte tipada dos projetos', () => {
    expect(atalhosDeJogo.map((atalho) => atalho.rotulo)).toEqual([
      'Revalio',
      'Docalio',
      'Gramelio',
      'Catelio',
      'Morvelio',
      'Mazelio',
      'Socialio',
      'Erdavia Wars',
      'Erdavia Royale',
    ]);
    for (const atalho of atalhosDeJogo) {
      const projeto = projetos.find((item) => item.nome === atalho.rotulo);
      expect(atalho.estado).toBe(projeto ? statusVisivel(projeto) : undefined);
      expect(atalho.icone.src).toBe(projeto?.icone.src);
    }
  });

  it('mostra capturas atuais no Morvelio e Mazelio e mantém vazias as galerias sem seleção', () => {
    for (const projeto of projetos) {
      if (projeto.id === 'morvelio') {
        expect(projeto.galeria).toHaveLength(6);
        expect(projeto.galeria.map((captura) => captura.legenda)).toEqual(expect.arrayContaining([
          'Campanha · missão em Vilarim',
          'Provação das Sombras · PvE competitivo',
          'Cerco da Névoa · prévia da versão 1.3',
        ]));
      } else if (projeto.id === 'mazelio') {
        expect(projeto.galeria).toHaveLength(4);
        expect(projeto.galeria.every((captura) => captura.legenda.includes('captura atual'))).toBe(true);
      } else expect(projeto.galeria).toEqual([]);
      expect(BLOQUEADORES[projeto.galeriaBloqueador]).toBeDefined();
    }
  });

  it('carrega os avisos educacionais e de ficção', () => {
    expect(revalio.aviso).toMatch(/não realiza diagnóstico/i);
    expect(revalio.aviso).toMatch(/não garante aprovação/i);
    expect(docalio.aviso).toMatch(/ficcionais/i);
    expect(docalio.aviso).toMatch(/não oferece diagnóstico/i);
    expect(gramelio.aviso).toMatch(/ficcionais/i);
  });

  it('liga cada jogo disponível às suas fichas oficiais na App Store e no Google Play', () => {
    const idsDaAppStore = {
      revalio: '6802770612',
      docalio: '6806569271',
      gramelio: '6805123148',
      catelio: '6806569561',
      morvelio: '6809216107',
      mazelio: '6809216284',
      socialio: '6809216453',
      'erdavia-wars': '6840126782',
      'erdavia-royale': '6842131711',
    };

    for (const projeto of projetos) {
      const { id, disponibilidade } = projeto;
      expect(disponibilidade).toHaveLength(2);
      expect(disponibilidade.find((loja) => loja.loja === 'appStore')).toMatchObject({
        estado: 'disponivel',
        url: 'https://apps.apple.com/br/app/' + id + '/id' + idsDaAppStore[id],
      });
      expect(disponibilidade.find((loja) => loja.loja === 'googlePlay')).toMatchObject({
        estado: 'disponivel',
        url: 'https://play.google.com/store/apps/details?id=br.com.' + id.replace('-', ''),
      });
    }
  });

  it('mostra os dois jogos de Erdavia no menu e na vitrine de jogos nas lojas', () => {
    const { nasLojas, emProducao } = vitrine();
    for (const id of ['erdavia-wars', 'erdavia-royale'] as const) {
      const projeto = projetos.find((item) => item.id === id)!;
      expect(statusVisivel(projeto)).toBe('DISPONÍVEL');
      expect(disponibilidadeVisivel(projeto)).toEqual(projeto.disponibilidade);
      expect(atalhosDeJogo.find((item) => item.rotulo === projeto.nome)?.estado).toBe('DISPONÍVEL');
      expect(nasLojas.find((item) => item.id === id)?.href).toBe(rotasDoProjeto[id].pagina);
      expect(emProducao.some((item) => item.id === id)).toBe(false);
      expect(projeto.metaTitulo).not.toMatch(/em breve/i);
    }
  });

  it('só afirma estar nas lojas quando está', () => {
    /*
     * A frase deixou de ser proibida e virou condicional: ela é verdadeira para o Revalio desde
     * 18/08/2026 e continua proibida para qualquer produto sem publicação confirmada.
     */
    const afirmaLoja = /dispon[ií]vel na App Store|dispon[ií]vel no Google Play|baixe (na|no)/i;
    for (const projeto of projetos) {
      const texto = [projeto.descricao, projeto.introducao, projeto.metaDescricao, projeto.ogDescricao].join(' ');
      const publicado = projeto.disponibilidade.some((loja) => loja.estado === 'disponivel');
      if (!publicado) {
        expect(texto, `${projeto.nome} afirma estar em loja sem publicação confirmada`).not.toMatch(
          afirmaLoja,
        );
      }
    }
  });

  it('não promete lançamento, multiplayer, IA generativa ou situações infinitas', () => {
    const proibido =
      /multiplayer|IA generativa|geração infinita|situações infinitas|lançamento em/i;
    for (const projeto of projetos) {
      const texto = [
        projeto.descricao,
        projeto.introducao,
        projeto.notaCurta,
        projeto.metaDescricao,
        ...projeto.manifesto,
        ...projeto.recursos.map((recurso) => `${recurso.titulo} ${recurso.texto}`),
      ].join(' ');
      expect(texto).not.toMatch(proibido);
    }
  });
});

/** As seções da home, na ordem em que a página as apresenta. */
const secoesDaHome = [
  servicoPrincipal,
  produtosHome,
  trabalhosHome,
  laboratorio,
  experimentos,
  produtosComerciais,
  proximo,
];

describe('idioma da interface', () => {
  /*
   * Decisão do titular em 17/08/2026: a interface é toda em português. Estas eram as frases e os
   * rótulos em inglês da versão anterior — nenhum deles pode voltar por descuido de edição.
   */
  const inglesAposentado = [
    'Build strange things',
    'Make them matter',
    'Some ideas need a laboratory',
    'Two games. One question',
    'The lab is active',
    'Learning doesn’t have to feel like studying',
    'Curiosity became a career change',
    'Tools change',
    'These are the first experiments',
    'A game about becoming a better doctor',
    'Every patient changes the story',
    'Have something strange in mind',
    'IN DEVELOPMENT',
    'ENTER THE LAB',
    'SYSTEM ONLINE',
    'EXPLORE REVALIO',
    'DISCOVER DOCALIO',
    'FOLLOW THE SIGNAL',
    'ALL SYSTEMS NOMINAL',
    'ACTIVE EXPERIMENTS',
    'LIVE STATUS',
    'HYPOTHESIS',
    'INSTRUMENTS',
    'OPEN END',
    'SIGNAL LOST',
    'CONTAINMENT FAILURE',
    'EXPERIMENT 0',
  ];

  it('não traz de volta os textos em inglês da versão anterior', () => {
    const conteudo = JSON.stringify({
      hero,
      secoes: secoesDaHome,
      rodapeCopy,
      metadados,
      projetos,
      sobre,
      contato,
    });
    for (const frase of inglesAposentado) {
      expect(conteudo, `"${frase}" voltou ao conteúdo`).not.toContain(frase);
    }
  });

  it('mantém a marca e os nomes próprios intactos', () => {
    // Traduzir a interface não traduz nome de produto nem de loja.
    expect(site.nome).toBe('Blajeen Labs');
    expect(revalio.nome).toBe('Revalio');
    expect(docalio.nome).toBe('Docalio');
  });
});

describe('seções da home', () => {
  it('segue a ordem numerada do plano mestre', () => {
    const indices = secoesDaHome.map((secao) => secao.indice.split(' / ')[0]);
    expect(indices).toEqual(['01', '02', '03', '04', '05', '06', '07']);
  });

  it('não repete âncora entre seções', () => {
    const ids = secoesDaHome.map((secao) => secao.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('faz o botão do hero apontar para uma seção que existe', () => {
    const destino = hero.cta.href.replace('#', '');
    expect(secoesDaHome.some((secao) => secao.id === destino)).toBe(true);
  });

  it('deriva o estado dos projetos da data de lançamento', () => {
    // Antes do lançamento o Revalio é "em desenvolvimento"; a partir dele, "disponível".
    const vespera = new Date('2026-08-24T12:00:00Z');
    const noDia = new Date('2026-08-25T12:00:00Z');

    expect(statusVisivel(revalio, vespera)).toBe('EM DESENVOLVIMENTO');
    expect(statusVisivel(revalio, noDia)).toBe('DISPONÍVEL');
    // Docalio tem confirmação direta do titular, sem uma data de estreia inventada.
    expect(statusVisivel(docalio)).toBe('DISPONÍVEL');
    expect(statusVisivel(gramelio)).toBe('DISPONÍVEL');
  });

  it('não anuncia loja antes da data de lançamento', () => {
    const vespera = disponibilidadeVisivel(revalio, new Date('2026-08-24T12:00:00Z'));
    expect(vespera.every((loja) => loja.estado === 'em-breve')).toBe(true);

    const noDia = disponibilidadeVisivel(revalio, new Date('2026-08-25T12:00:00Z'));
    expect(noDia.every((loja) => loja.estado === 'disponivel')).toBe(true);
  });
});

describe('documentos legais', () => {
  it('mantém as páginas de exclusão a um clique do rodapé, e nomeadas', () => {
    // As lojas exigem que a exclusão seja pública e direta, sem passar pela política.
    const destinos = rodape.dados.links.map((link) => link.href);
    for (const projeto of projetos) {
      expect(destinos).toContain(`/${projeto.id}/delete-account`);
    }
    // O rótulo do subgrupo é o que diz o que acontece ali.
    expect(rodape.dados.titulo.toLowerCase()).toContain('excluir');
  });

  it('mantém a palavra "excluir" explícita no título de cada página de exclusão', () => {
    const exclusoes = documentosLegais.filter((documento) => documento.kind === 'exclusao');
    // Uma por produto: as lojas cobram a página de exclusão de cada aplicativo.
    expect(exclusoes).toHaveLength(projetos.length + 3); // Inclui Ofertonauta, MazeTower e Erdavia Dungeons (só as páginas legais).
    for (const documento of exclusoes) {
      expect(documento.titulo.toLowerCase()).toContain('excluir');
    }
  });

  it('cobre todas as rotas exigidas pelas lojas', () => {
    const rotas = documentosLegais.map((documento) => documento.rota).sort();
    expect(rotas).toEqual([...ROTAS_DE_LOJA].sort());
  });

  it('não publica campo entre colchetes', () => {
    for (const documento of documentosLegais) {
      const texto = JSON.stringify(documento);
      expect(texto, `${documento.rota} contém campo entre colchetes`).not.toMatch(
        /\[[A-ZÀ-Ú][A-ZÀ-Ú\s/ÇÃÕÉÍÓÚÂÊÔ]{3,}\]/,
      );
    }
  });

  /**
   * Publicar um documento legal é decisão do titular, não do código.
   *
   * O teste antigo travava todos em `preparacao`. Isso valia enquanto nenhum tinha sido
   * revisado, e deixou de valer quando a política de privacidade do Notalio foi aprovada
   * para o envio à App Store. Trocar a trava por uma lista mantém a mesma proteção — nada
   * vai ao ar por acidente — e obriga quem publicar o próximo a dizer aqui que a revisão
   * aconteceu.
   */
  // Socialio: atualização e publicação das páginas autorizadas pelo titular em 17/10/2026.
  const APROVADOS_PELO_TITULAR = new Set([
    '/notalio/privacy', '/catelio/privacy', '/socialio/privacy', '/socialio/delete-account',
  ]);

  it('só publica documento que o titular aprovou', () => {
    for (const documento of documentosLegais) {
      const esperado = APROVADOS_PELO_TITULAR.has(documento.rota) ? 'publicado' : 'preparacao';
      expect(documento.estado, documento.rota).toBe(esperado);
    }
  });

  it('marca todo bloqueador citado como bloqueador conhecido', () => {
    for (const documento of documentosLegais) {
      for (const secao of documento.secoes) {
        for (const bloco of secao.blocos) {
          if (bloco.tipo === 'pendente') {
            expect(BLOQUEADORES[bloco.bloqueador], `${documento.rota}/${secao.id}`).toBeDefined();
          }
        }
      }
    }
  });

  it('não descreve fluxo de conta do Docalio como existente', () => {
    const docalioDocs = documentosLegais.filter((documento) => documento.produto === 'Docalio');
    expect(docalioDocs.length).toBeGreaterThan(0);
    for (const documento of docalioDocs) {
      const texto = JSON.stringify(documento);
      // O caminho de menu não existe no build auditado: descrevê-lo seria instrução falsa.
      expect(texto).not.toMatch(/Conta e privacidade → Excluir conta/);
    }
  });

  it('dá ao Gramelio as quatro páginas de produto, com o canal do próprio jogo', () => {
    const paginas = documentosLegais.filter((documento) => documento.produto === 'Gramelio');
    expect(paginas.map((documento) => documento.kind).sort()).toEqual([
      'exclusao',
      'privacidade',
      'suporte',
      'termos',
    ]);
    // O endereço foi confirmado pelo titular em 20/08/2026; até então a página mostrava
    // "Em definição". O que o teste trava é que ele saiu de `site.ts`, e não do padrão dos outros.
    expect(site.emailGramelio.definido).toBe(true);
  });

  it('usa somente os canais confirmados, e o canal certo em cada produto', () => {
    const esperado: Record<string, string> = {
      Revalio: 'contato.revalio@gmail.com',
      Docalio: 'contato.docalio@gmail.com',
      Gramelio: 'contato.gramelio@gmail.com',
      Catelio: 'brg.ftw@gmail.com',
      Morvelio: 'brg.ftw@gmail.com',
      Mazelio: 'brg.ftw@gmail.com',
      MazeTower: 'brg.ftw@gmail.com',
      Socialio: 'brg.ftw@gmail.com',
      'Erdavia Wars': 'brg.ftw@gmail.com',
      'Erdavia Royale': 'brg.ftw@gmail.com',
      'Erdavia Dungeons': 'brg.ftw@gmail.com',
      Clearlio: 'brg.ftw@gmail.com',
      Notalio: 'brg.ftw@gmail.com',
      Vivelio: 'blajeenlabs@outlook.com',
      Ofertonauta: 'ofertonauta.admin@gmail.com',
      'Blajeen Labs': 'brg.ftw@gmail.com',
    };

    for (const documento of documentosLegais) {
      for (const secao of documento.secoes) {
        for (const bloco of secao.blocos) {
          if (bloco.tipo !== 'contato' || !bloco.email.definido) continue;

          // O suporte central lista os três canais; as demais páginas usam o do próprio produto.
          const permitidos =
            documento.rota === '/support'
              ? Object.values(esperado)
              : [esperado[documento.produto]!];

          expect(permitidos, `${documento.rota}/${secao.id}`).toContain(bloco.email.valor);
        }
      }
    }
  });
});

describe('identidade do estúdio', () => {
  it('mantém bloqueados os dados que dependem de decisão humana', () => {
    expect(site.titular.definido).toBe(false);
    expect(site.documento.definido).toBe(false);
    expect(site.endereco.definido).toBe(false);
    expect(site.prazoExclusao.definido).toBe(false);
    expect(site.canalLgpd.definido).toBe(false);
  });

  it('tem um canal confirmado por produto, cada um com a fonte registrada', () => {
    const canais = [
      { campo: site.emailEstudio, valor: 'brg.ftw@gmail.com' },
      { campo: site.emailRevalio, valor: 'contato.revalio@gmail.com' },
      { campo: site.emailDocalio, valor: 'contato.docalio@gmail.com' },
      { campo: site.emailGramelio, valor: 'contato.gramelio@gmail.com' },
      { campo: site.emailVivelio, valor: 'blajeenlabs@outlook.com' },
    ];

    for (const canal of canais) {
      expect(canal.campo.definido).toBe(true);
      if (canal.campo.definido) {
        expect(canal.campo.valor).toBe(canal.valor);
        expect(canal.campo.fonte.length).toBeGreaterThan(0);
      }
    }
  });

  it('não reintroduz o endereço fictício do protótipo', () => {
    const todos = JSON.stringify([site, ...documentosLegais]);
    expect(todos).not.toMatch(/hello@blajeenlabs\.com/);
  });

  it('não apresenta o estúdio como agência ou consultoria', () => {
    expect(site.descricao).not.toMatch(/agência|consultoria|software house|SaaS/i);
    // O posicionamento nomeia o que o estúdio faz: software próprio, jogos à frente.
    expect(site.posicionamento).toMatch(/DESENVOLVIMENTO DE SOFTWARE/);
    expect(site.posicionamento).toMatch(/JOGOS/);
  });
});

describe('Vivelio', () => {
  it('entra em Produtos, no menu e no rodapé pela mesma lista', () => {
    expect(produtos).toContain(vivelio);
    expect(atalhosDeProduto.map((atalho) => atalho.href)).toContain('/produtos/vivelio');
    expect(rodape.produtos.map((link) => link.href)).toContain('/produtos/vivelio');
  });

  it('não mostra botão de loja antes de a ficha ser publicada', () => {
    // As fichas da Google Play e da App Store ainda não existem: um botão levaria a uma página
    // de erro. Quando forem publicadas, a URL entra aqui e este teste precisa mudar junto.
    expect(vivelio.lojas.map((loja) => loja.nome)).toEqual(['Google Play', 'App Store']);
    for (const loja of vivelio.lojas) {
      expect(loja.url, loja.nome).toBeNull();
      expect(loja.nota).toMatch(/quando a ficha for publicada/);
    }
  });

  it('diz que existe um plano pago, e que ele está desligado', () => {
    // "Sem mensalidade" escondendo um plano que já está no app seria a letra miúda que o
    // estúdio diz não ter.
    expect(vivelio.plano.texto).toMatch(/Vivelio\+/);
    expect(vivelio.plano.texto).toMatch(/desligado/);
    expect(vivelio.plano.texto).toMatch(/o que é grátis continua grátis/);
  });

  it('tem suporte, privacidade e termos, e não tem página de exclusão de conta', () => {
    // Sem conta no app, não há conta a excluir: os dados ficam no celular e saem com ele.
    const paginas = documentosLegais.filter((documento) => documento.produto === 'Vivelio');
    expect(paginas.map((documento) => documento.kind).sort()).toEqual(['privacidade', 'suporte', 'termos']);
    expect(JSON.stringify(vivelio)).not.toMatch(/delete-account/);
  });

  it('não inventa número de usuário, avaliação nem data de lançamento', () => {
    const texto = JSON.stringify(vivelio);
    expect(texto).not.toMatch(/usuários|downloads|avaliaç|estrelas|lançamento/i);
  });
});
