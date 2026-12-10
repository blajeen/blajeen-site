import { disponibilidadeVisivel, statusVisivel } from './estado-do-projeto';
import { projetos, rotasDoProjeto } from './projects';
import type { Project } from './types';

/**
 * A vitrine da home: os apps e jogos do estúdio que já estão nas lojas e os que estão em produção.
 *
 * Tudo sai de `projetos` e do estado na data da renderização, então a contagem e as lojas citadas
 * na home não podem dizer mais do que as páginas de cada produto dizem.
 */
export type ItemDaVitrine = {
  readonly id: Project['id'];
  readonly nome: string;
  readonly categoria: string;
  readonly icone: Project['icone'];
  readonly href: string;
};

const paraItem = (projeto: Project): ItemDaVitrine => ({
  id: projeto.id,
  nome: projeto.nome,
  categoria: projeto.categoria,
  icone: projeto.icone,
  href: rotasDoProjeto[projeto.id].pagina,
});

export function vitrine(agora: Date = new Date()) {
  const nasLojas = projetos.filter((p) => statusVisivel(p, agora) === 'DISPONÍVEL');
  const emProducao = projetos.filter((p) => statusVisivel(p, agora) !== 'DISPONÍVEL');

  // Só cita uma loja se todos os publicados estão nela de verdade, com a ficha confirmada.
  const lojasEmComum = ['App Store', 'Google Play'].filter(
    (loja) =>
      nasLojas.length > 0 &&
      nasLojas.every((p) =>
        disponibilidadeVisivel(p, agora).some((d) => d.nome === loja && d.estado === 'disponivel' && Boolean(d.url)),
      ),
  );

  return {
    nasLojas: nasLojas.map(paraItem),
    emProducao: emProducao.map(paraItem),
    lojasEmComum,
  };
}

/** "App Store e Google Play" / "App Store" / "". */
export function juntarLojas(lojas: readonly string[]): string {
  return lojas.length > 1 ? `${lojas.slice(0, -1).join(', ')} e ${lojas.at(-1)}` : (lojas[0] ?? '');
}
