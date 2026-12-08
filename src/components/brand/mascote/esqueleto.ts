/**
 * Esqueleto do dinorobô: a mesma arte recortada em cinco peças (cauda, corpo, perna de trás,
 * perna da frente, cabeça com pescoço), cada uma girando na própria articulação.
 *
 * Aqui só se decide a pose de cada quadro. O passo é amarrado à distância percorrida, para o pé
 * plantado não patinar no chão; o resto vem de molas, que dão o atraso natural da cauda, da
 * cabeça e do frasco balançando nas mãos.
 */
import { VELOCIDADE_PASSEIO, type Mascote } from './fisica';

/** Recortes e articulações, em px da arte de 801 × 900. */
export const PECAS = {
  cauda: { recorte: [350, 320, 720, 0], pivo: [320, 560] },
  corpo: { recorte: [400, 801, 700, 300], pivo: [550, 700] },
  pernaTras: { recorte: [680, 520, 900, 300], pivo: [410, 690] },
  pernaFrente: { recorte: [680, 801, 900, 540], pivo: [640, 700] },
  cabeca: { recorte: [0, 801, 420, 505], pivo: [625, 430] },
  // As garras são desenhadas de novo por cima do frasco, para elas o envolverem.
  garraEsquerda: { recorte: [585, 700, 650, 635], pivo: [0, 0] },
  garraDireita: { recorte: [560, 801, 630, 740], pivo: [0, 0] },
} as const satisfies Record<string, { recorte: readonly number[]; pivo: readonly number[] }>;

export type NomeDaPeca = keyof typeof PECAS;

const ARTE = { l: 801, a: 900 };
const pct = (valor: number, total: number) => `${((valor / total) * 100).toFixed(3)}%`;

/** `clip-path` e `transform-origin` de uma peça, em porcentagem da caixa. */
export function estiloDaPeca(nome: NomeDaPeca) {
  const [topo, direita, base, esquerda] = PECAS[nome].recorte;
  const [px, py] = PECAS[nome].pivo;
  return {
    clipPath: `inset(${pct(topo, ARTE.a)} ${pct(ARTE.l - direita, ARTE.l)} ${pct(ARTE.a - base, ARTE.a)} ${pct(esquerda, ARTE.l)})`,
    transformOrigin: `${pct(px, ARTE.l)} ${pct(py, ARTE.a)}`,
  };
}

type Mola = { valor: number; velocidade: number };
const mola = (): Mola => ({ valor: 0, velocidade: 0 });

/** Mola amortecida: puxa `m.valor` até `alvo`. */
function puxar(m: Mola, alvo: number, rigidez: number, amortecimento: number, dt: number) {
  const aceleracao = (alvo - m.valor) * rigidez - m.velocidade * amortecimento;
  m.velocidade += aceleracao * dt;
  m.valor += m.velocidade * dt;
  return m.valor;
}

export type Pose = {
  /** Deslocamento vertical do corpo inteiro (px) e giro extra (graus). */
  sobe: number;
  giro: number;
  escalaX: number;
  escalaY: number;
  /** Lado para onde ele olha, suavizado: passa por zero na meia-volta. */
  vira: number;
  cabeca: number;
  cauda: number;
  pernaTras: number;
  pernaFrente: number;
  pernaTrasSobe: number;
  pernaFrenteSobe: number;
  frasco: number;
  /** 0 = olho aberto, 1 = pálpebra fechada. */
  palpebra: number;
};

export type Esqueleto = {
  fase: number;
  vira: number;
  ultimoX: number;
  cabeca: Mola;
  cauda: Mola;
  pernaTras: Mola;
  pernaFrente: Mola;
  frasco: Mola;
  amasso: Mola;
  palpebra: Mola;
  ultimaVel: number;
};

export function criarEsqueleto(m: Mascote): Esqueleto {
  return {
    fase: 0,
    vira: m.direcao,
    ultimoX: m.x,
    cabeca: mola(),
    cauda: mola(),
    pernaTras: mola(),
    pernaFrente: mola(),
    frasco: mola(),
    amasso: mola(),
    palpebra: mola(),
    ultimaVel: 0,
  };
}

/** Pancada no chão: amassa o corpo na proporção do impacto, e a mola devolve com repique. */
export function amassar(e: Esqueleto, impacto: number) {
  e.amasso.valor = Math.min(0.24, impacto / 4200);
  e.amasso.velocidade = 0;
}

export type Contexto = {
  /** Instante em segundos. */
  t: number;
  dt: number;
  /** Altura da caixa do mascote, em px. */
  altura: number;
  /** Para onde o ponteiro está, relativo ao olho (px), ou null. */
  olhar: { dx: number; dy: number } | null;
  piscando: boolean;
};

const limitar = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const rad = Math.PI / 180;

export function pose(e: Esqueleto, m: Mascote, c: Contexto): Pose {
  const { t, dt, altura } = c;

  // ------------------------------------------------------------------ meia-volta
  e.vira += (m.direcao - e.vira) * Math.min(1, dt * 11);
  const vira = Math.abs(e.vira) < 0.12 ? 0.12 * Math.sign(e.vira || m.direcao) : e.vira;

  // ----------------------------------------------------------------------- passo
  const andou = Math.abs(m.x - e.ultimoX);
  e.ultimoX = m.x;
  const andando = m.estado === 'andando' && m.vel > 0.5;
  const ritmo = andando ? limitar(m.vel / VELOCIDADE_PASSEIO, 0, 1.8) : 0;
  const amplitude = (9 + 6 * Math.min(1, Math.max(0, ritmo - 1))) * Math.min(1, ritmo * 1.4);
  // Comprimento do passo tirado da geometria: a perna (≈ 21% da altura) girando `amplitude`
  // leva o pé exatamente a distância que o corpo andou. Assim o pé plantado não escorrega.
  const perna = altura * 0.21;
  const passada = Math.max(4, 4 * perna * Math.max(amplitude, 6) * rad);
  // Parado, a amplitude vai a zero e as molas assentam os pés sozinhas.
  if (andando) e.fase += (andou / passada) * Math.PI * 2;

  const s = Math.sin(e.fase);
  const co = Math.cos(e.fase);
  // Giro positivo leva o pé para trás; o pé só sobe enquanto volta para a frente.
  let alvoTras = amplitude * s;
  let alvoFrente = -amplitude * s;
  let sobeTras = andando ? Math.max(0, -co) * perna * 0.22 * Math.min(1, ritmo) : 0;
  let sobeFrente = andando ? Math.max(0, co) * perna * 0.22 * Math.min(1, ritmo) : 0;
  // O corpo fica mais alto com a perna na vertical e mais baixo com as pernas abertas.
  let sobe = andando ? -Math.cos(2 * e.fase) * altura * 0.012 * Math.min(1, ritmo) : 0;

  // Aceleração: inclina para a frente ao arrancar e para trás ao frear.
  const aceleracao = (m.vel - e.ultimaVel) / Math.max(dt, 1 / 240);
  e.ultimaVel = m.vel;
  let giro = (andando ? 2.2 * Math.min(1, ritmo) : 0) + limitar(aceleracao * 0.02, -3, 3);

  let alvoCabeca = andando ? Math.sin(2 * e.fase - 0.7) * 1.6 : 0;
  let alvoCauda = andando ? Math.sin(e.fase + 0.9) * 3.5 * Math.min(1, ritmo) : 0;
  alvoCauda += Math.sin(t * 1.15) * 2.2 - limitar(aceleracao * 0.03, -6, 6);
  let alvoFrasco = -limitar(aceleracao * 0.05, -14, 14) + (andando ? Math.sin(2 * e.fase) * 2 : 0);
  let escalaY = 1;
  let palpebraAlvo = c.piscando ? 1 : 0;

  // O olho manda a cabeça: parado, ele inclina o rosto para onde o cursor está.
  if (c.olhar && (m.estado === 'parado' || m.estado === 'andando')) {
    alvoCabeca += limitar(c.olhar.dy / 40, -7, 9);
  }

  switch (m.estado) {
    case 'parado':
      escalaY += Math.sin(t * 2.3) * 0.007; // respiração
      break;
    case 'dormindo':
      escalaY += Math.sin(t * 1.4) * 0.014;
      alvoCabeca = 15 + Math.sin(t * 1.4) * 1.5;
      alvoCauda = -4;
      palpebraAlvo = 1;
      sobe = altura * 0.01;
      break;
    case 'voando': {
      // No ar: pernas abertas, cauda e cabeça reagindo ao sentido da queda.
      const subindo = m.vy < 0;
      alvoTras = 16;
      alvoFrente = -18;
      alvoCauda = subindo ? -8 : 12;
      alvoCabeca = subindo ? 6 : -8;
      escalaY = 1 + limitar(Math.abs(m.vy) / 9000, 0, 0.08);
      alvoFrasco = limitar(m.vx * 0.02, -25, 25);
      giro = 0;
      break;
    }
    case 'segurado':
      // Pendurado: tudo balança atrasado em relação ao arrasto.
      alvoTras = limitar(-m.vx * 0.012, -22, 22) + 6;
      alvoFrente = limitar(-m.vx * 0.012, -22, 22) - 6;
      alvoCauda = limitar(-m.vx * 0.02, -18, 18) - 6;
      alvoCabeca = -6 + limitar(m.vx * 0.006, -8, 8);
      alvoFrasco = limitar(-m.vx * 0.03, -30, 30);
      sobeTras = 0;
      sobeFrente = 0;
      giro = 0;
      break;
    case 'tonto':
      alvoCabeca = Math.sin(t * 6.5) * 8;
      alvoCauda = Math.sin(t * 3.2) * 6;
      giro = Math.sin(t * 3.25) * 4;
      palpebraAlvo = 0.25;
      break;
    case 'cocegas':
      giro = Math.sin(t * 38) * 2.5;
      alvoCauda = Math.sin(t * 30) * 12;
      alvoTras = Math.sin(t * 26) * 7;
      alvoFrente = Math.sin(t * 26 + 1.5) * 7;
      alvoCabeca = -5 + Math.sin(t * 22) * 4;
      palpebraAlvo = 0.55; // olho apertado de rir
      break;
    case 'bebendo':
      alvoCabeca = -11;
      alvoCauda = 6;
      break;
    case 'carinho':
      alvoCauda = 10 + Math.sin(t * 18) * 6; // abana de alegria
      alvoCabeca = -4;
      if (m.vy < 0) escalaY = 1 + limitar(-m.vy / 7000, 0, 0.07);
      break;
  }

  // Molas: rígidas nas pernas, mais soltas na cauda, na cabeça e no frasco.
  const pernaTras = puxar(e.pernaTras, alvoTras, 420, 30, dt);
  const pernaFrente = puxar(e.pernaFrente, alvoFrente, 420, 30, dt);
  const cabeca = puxar(e.cabeca, alvoCabeca, 90, 11, dt);
  const cauda = puxar(e.cauda, alvoCauda, 55, 7, dt);
  const frasco = puxar(e.frasco, alvoFrasco, 70, 5, dt);
  const amasso = puxar(e.amasso, 0, 260, 13, dt);
  const palpebra = puxar(e.palpebra, palpebraAlvo, 900, 50, dt);

  return {
    sobe,
    giro,
    escalaX: 1 + amasso * 0.55,
    escalaY: escalaY - amasso,
    vira,
    cabeca,
    cauda,
    pernaTras,
    pernaFrente,
    pernaTrasSobe: -sobeTras,
    pernaFrenteSobe: -sobeFrente,
    frasco,
    palpebra: limitar(palpebra, 0, 1),
  };
}

/** Pose neutra, para movimento reduzido ou desligado. */
export const POSE_PARADA: Pose = {
  sobe: 0,
  giro: 0,
  escalaX: 1,
  escalaY: 1,
  vira: 1,
  cabeca: 0,
  cauda: 0,
  pernaTras: 0,
  pernaFrente: 0,
  pernaTrasSobe: 0,
  pernaFrenteSobe: 0,
  frasco: 0,
  palpebra: 0,
};
