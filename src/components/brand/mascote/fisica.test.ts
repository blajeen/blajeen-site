import { describe, expect, it } from 'vitest';
import {
  IMPACTO_TONTO,
  acordar,
  beber,
  chao,
  criar,
  darCarinho,
  dormir,
  faixaDePasseio,
  passo,
  pegar,
  soltar,
  type Evento,
  type Mascote,
  type Mundo,
} from './fisica';

const mundo: Mundo = { largura: 1440, altura: 900, l: 110, a: 124 };
const fixo = () => 0.5;

/** Roda a simulação até `ms`, juntando os eventos. */
function rodar(m: Mascote, inicio: number, ms: number) {
  const eventos: Evento[] = [];
  let agora = inicio;
  while (agora < inicio + ms) {
    agora += 16;
    eventos.push(...passo(m, mundo, 0.016, agora, fixo));
  }
  return { eventos, agora };
}

describe('mascote: física', () => {
  it('nasce no chão, com o frasco, dentro da faixa do passeio', () => {
    const m = criar(mundo, 0);
    const [minimo, maximo] = faixaDePasseio(mundo);
    expect(m.y).toBe(chao(mundo));
    expect(m.temFrasco).toBe(true);
    expect(m.x).toBeGreaterThanOrEqual(minimo);
    expect(m.x).toBeLessThanOrEqual(maximo);
  });

  it('passeia sozinho: sai do lugar depois de um tempo parado', () => {
    const m = criar(mundo, 0);
    const xInicial = m.x;
    rodar(m, 0, 5000);
    expect(m.x).not.toBe(xInicial);
    expect(m.y).toBe(chao(mundo));
  });

  it('solto de perto do chão só pousa, sem tontura e sem quebrar o frasco', () => {
    const m = criar(mundo, 0);
    pegar(m);
    m.y = chao(mundo) - 40;
    soltar(m, 0, 0);
    const { eventos } = rodar(m, 0, 1500);
    expect(eventos.some((e) => e.tipo === 'tonteou')).toBe(false);
    expect(eventos.some((e) => e.tipo === 'quebrou')).toBe(false);
    expect(m.temFrasco).toBe(true);
  });

  it('solto do alto fica tonto, quebra o frasco e depois se recupera pedindo outro', () => {
    const m = criar(mundo, 0);
    pegar(m);
    m.y = 50;
    soltar(m, 0, 0);
    const { eventos } = rodar(m, 0, 6000);

    const pouso = eventos.find((e) => e.tipo === 'pousou');
    expect(pouso && pouso.tipo === 'pousou' && pouso.impacto).toBeGreaterThanOrEqual(IMPACTO_TONTO);
    expect(eventos.filter((e) => e.tipo === 'quebrou')).toHaveLength(1);
    expect(m.temFrasco).toBe(false);
    expect(eventos).toContainEqual({ tipo: 'recuperou', precisaDeFrasco: true });
  });

  it('uma segunda queda sem frasco tonteia, mas não quebra o que ele não tem', () => {
    const m = criar(mundo, 0);
    m.temFrasco = false;
    pegar(m);
    m.y = 0;
    soltar(m, 0, 0);
    const { eventos } = rodar(m, 0, 1500);
    expect(eventos.some((e) => e.tipo === 'tonteou')).toBe(true);
    expect(eventos.some((e) => e.tipo === 'quebrou')).toBe(false);
  });

  it('acelera ao sair e freia ao chegar, sem passar do ponto', () => {
    const m = criar(mundo, 0);
    m.estado = 'andando';
    m.alvoX = m.x + 300;
    const velocidades: number[] = [];
    let agora = 0;
    while (m.estado === 'andando' && agora < 20000) {
      agora += 16;
      passo(m, mundo, 0.016, agora, fixo);
      velocidades.push(m.vel);
    }
    expect(m.estado).toBe('parado');
    expect(velocidades[0]).toBeLessThan(5);
    expect(Math.max(...velocidades)).toBeGreaterThan(40);
    expect(velocidades.at(-2)).toBeLessThan(15);
  });

  it('arremessado de lado quica na parede e nunca sai da tela', () => {
    const m = criar(mundo, 0);
    pegar(m);
    m.y = chao(mundo) - 300;
    soltar(m, 2400, -200);
    const { eventos } = rodar(m, 0, 3000);
    expect(eventos.some((e) => e.tipo === 'bateu-parede' && e.lado === 'direita')).toBe(true);
    expect(m.x).toBeLessThanOrEqual(mundo.largura - mundo.l);
    expect(m.x).toBeGreaterThanOrEqual(0);
  });

  it('arremessado com força na parede, espatifa o frasco grudado nela e cai tonto', () => {
    const m = criar(mundo, 0);
    pegar(m);
    m.y = chao(mundo) - 600;
    soltar(m, 2400, -300);
    const { eventos } = rodar(m, 0, 3000);
    const quebra = eventos.find((e) => e.tipo === 'quebrou');
    expect(quebra).toMatchObject({ superficie: 'direita', x: mundo.largura });
    expect(eventos.filter((e) => e.tipo === 'quebrou')).toHaveLength(1);
    expect(eventos.some((e) => e.tipo === 'tonteou')).toBe(true);
  });

  it('um toque de leve na parede não quebra nada', () => {
    const m = criar(mundo, 0);
    pegar(m);
    m.x = mundo.largura - mundo.l - 30;
    m.y = chao(mundo) - 20;
    soltar(m, 400, 0);
    const { eventos } = rodar(m, 0, 2000);
    expect(eventos.some((e) => e.tipo === 'quebrou')).toBe(false);
    expect(m.temFrasco).toBe(true);
  });

  it('o pulinho de carinho nunca é forte o bastante para tontear', () => {
    const m = criar(mundo, 0);
    expect(darCarinho(m, 0)).toBe(true);
    const { eventos } = rodar(m, 0, 2000);
    expect(eventos.some((e) => e.tipo === 'tonteou')).toBe(false);
    expect(m.y).toBe(chao(mundo));
  });

  it('beber exige frasco e acaba em turbo', () => {
    const m = criar(mundo, 0);
    m.temFrasco = false;
    expect(beber(m, mundo, 0)).toBe(false);
    m.temFrasco = true;
    expect(beber(m, mundo, 0)).toBe(true);
    const { eventos, agora } = rodar(m, 0, 2000);
    expect(eventos.some((e) => e.tipo === 'turbinou')).toBe(true);
    expect(m.turboAte).toBeGreaterThan(agora);
  });

  it('dorme parado e acorda num pulinho', () => {
    const m = criar(mundo, 0);
    expect(dormir(m)).toBe(true);
    rodar(m, 0, 3000);
    expect(m.estado).toBe('dormindo');
    expect(acordar(m, 3000)).toBe(true);
    expect(m.estado).toBe('carinho');
  });

  it('enquanto está segurado ou tonto, carinho e bebida não o interrompem', () => {
    const m = criar(mundo, 0);
    pegar(m);
    expect(darCarinho(m, 0)).toBe(false);
    expect(beber(m, mundo, 0)).toBe(false);
    m.estado = 'tonto';
    expect(darCarinho(m, 0)).toBe(false);
  });
});
