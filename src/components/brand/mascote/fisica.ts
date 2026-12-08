/**
 * Física e humor do dinorobô que passeia pelo pé da tela.
 *
 * Tudo aqui é puro: recebe o estado, o tamanho da tela, quanto tempo passou e um sorteio, e
 * devolve o próximo estado e os acontecimentos do quadro. O componente só desenha. Isso deixa a
 * parte que decide "ele caiu de alto o bastante para ficar tonto?" testável sem navegador.
 */

export type Estado =
  | 'parado'
  | 'andando'
  | 'segurado'
  | 'voando'
  | 'tonto'
  | 'dormindo'
  | 'bebendo'
  | 'cocegas'
  | 'carinho';

export type Mascote = {
  /** Canto superior esquerdo, em px da janela. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** 1 olha para a direita (a arte original), -1 para a esquerda. */
  direcao: 1 | -1;
  estado: Estado;
  /** Momento em que o estado atual acaba sozinho (ms). `0` = não acaba. */
  ate: number;
  alvoX: number | null;
  temFrasco: boolean;
  /** Até quando a gosma bebida deixa ele acelerado (ms). */
  turboAte: number;
  /** Inclinação de exibição, em graus. */
  inclinacao: number;
  /** Velocidade de passeio atual (≥ 0): ele acelera ao sair e freia ao chegar. */
  vel: number;
  /** Bateu forte numa borda durante o voo: cai tonto, por mais leve que seja o pouso. */
  atordoado: boolean;
};

export type Mundo = {
  largura: number;
  altura: number;
  /** Tamanho da caixa do mascote. */
  l: number;
  a: number;
  /** Onde fica o "teto": a base do header fixo, para a gosma grudar onde dá para ver. */
  topo?: number;
};

export type Evento =
  | { tipo: 'pousou'; impacto: number }
  /** O frasco quebrou em (x, y); `superficie` diz onde a gosma gruda. */
  | { tipo: 'quebrou'; x: number; y: number; superficie: Superficie }
  | { tipo: 'tonteou' }
  | { tipo: 'recuperou'; precisaDeFrasco: boolean }
  | { tipo: 'bateu-parede'; lado: 'esquerda' | 'direita' | 'teto'; impacto: number }
  | { tipo: 'acordou' }
  | { tipo: 'turbinou' };

export type Superficie = 'chao' | 'esquerda' | 'direita' | 'teto';

export const GRAVIDADE = 2600; // px/s²
export const VELOCIDADE_PASSEIO = 52; // px/s
export const VELOCIDADE_TURBO = 230; // px/s
/** Velocidade de impacto a partir da qual a queda deixa ele tonto e quebra o frasco. */
export const IMPACTO_TONTO = 900; // px/s — algo como soltar de ~16 cm acima do chão
export const IMPACTO_QUIQUE = 260;
/** Batida de lado (ou no teto) a partir da qual o frasco se espatifa na borda da tela. */
export const IMPACTO_PAREDE = 650;
/** Onde o frasco fica na arte (centro), em fração da caixa, olhando para a direita. */
export const FRASCO_NA_ARTE = { x: 0.9, y: 0.7 };
export const DURACAO_TONTO = 3400;
export const DURACAO_BEBENDO = 1500;
export const DURACAO_TURBO = 6500;
export const DURACAO_COCEGAS = 1700;
export const DURACAO_CARINHO = 900;
export const MARGEM = 10;
const VELOCIDADE_MAXIMA = 2400;

export function chao(mundo: Mundo): number {
  return mundo.altura - mundo.a - MARGEM;
}

export function noChao(m: Mascote, mundo: Mundo): boolean {
  return m.y >= chao(mundo) - 0.5;
}

/** Limites do passeio (onde ele escolhe ir sozinho). */
export function faixaDePasseio(mundo: Mundo): [number, number] {
  const minimo = MARGEM;
  const maximo = Math.max(minimo, mundo.largura - mundo.l - MARGEM);
  return [minimo, maximo];
}

export function criar(mundo: Mundo, agora: number): Mascote {
  const [minimo, maximo] = faixaDePasseio(mundo);
  return {
    x: minimo + (maximo - minimo) * 0.15,
    y: chao(mundo),
    vx: 0,
    vy: 0,
    direcao: 1,
    estado: 'parado',
    ate: agora + 1800,
    alvoX: null,
    temFrasco: true,
    turboAte: 0,
    inclinacao: 0,
    vel: 0,
    atordoado: false,
  };
}

const limitar = (valor: number, minimo: number, maximo: number) =>
  Math.min(maximo, Math.max(minimo, valor));

/** Estados em que nada externo deve interromper (o mascote está "ocupado"). */
export function ocupado(estado: Estado): boolean {
  return estado === 'segurado' || estado === 'voando' || estado === 'tonto' || estado === 'bebendo';
}

/**
 * Avança a simulação em `dt` segundos. Muta e devolve `m`, mais os eventos do quadro.
 */
export function passo(
  m: Mascote,
  mundo: Mundo,
  dt: number,
  agora: number,
  sorteio: () => number = Math.random,
): Evento[] {
  const eventos: Evento[] = [];
  const piso = chao(mundo);
  const direita = mundo.largura - mundo.l - MARGEM;
  // Uma aba que volta do fundo pode entregar um dt enorme; nada deve atravessar paredes por isso.
  dt = Math.min(dt, 1 / 20);

  if (m.turboAte && agora >= m.turboAte) m.turboAte = 0;

  // A tela pode ter encolhido: ele nunca fica fora dela.
  if (m.estado !== 'segurado') {
    m.x = limitar(m.x, MARGEM, Math.max(MARGEM, direita));
    if (m.y > piso) m.y = piso;
  }

  switch (m.estado) {
    case 'segurado':
      // A posição vem do ponteiro; aqui só o balanço de pêndulo acompanha o arrasto.
      m.inclinacao += (limitar(-m.vx * 0.02, -28, 28) - m.inclinacao) * Math.min(1, dt * 10);
      break;

    case 'voando': {
      m.vy += GRAVIDADE * dt;
      m.vx *= Math.pow(0.55, dt); // arrasto do ar, leve
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.inclinacao = limitar(m.vx * 0.025, -35, 35);

      /** Batida numa borda: forte o bastante, espatifa o frasco ali e deixa ele zonzo. */
      const bater = (lado: 'esquerda' | 'direita' | 'teto', impacto: number) => {
        eventos.push({ tipo: 'bateu-parede', lado, impacto });
        if (impacto < IMPACTO_PAREDE) return;
        m.atordoado = true;
        if (!m.temFrasco) return;
        m.temFrasco = false;
        const fy = m.y + mundo.a * FRASCO_NA_ARTE.y;
        const fx = m.x + mundo.l * (m.direcao === 1 ? FRASCO_NA_ARTE.x : 1 - FRASCO_NA_ARTE.x);
        if (lado === 'esquerda') eventos.push({ tipo: 'quebrou', x: 0, y: fy, superficie: 'esquerda' });
        else if (lado === 'direita') {
          eventos.push({ tipo: 'quebrou', x: mundo.largura, y: fy, superficie: 'direita' });
        } else eventos.push({ tipo: 'quebrou', x: fx, y: mundo.topo ?? 0, superficie: 'teto' });
      };

      if (m.x < MARGEM) {
        m.x = MARGEM;
        const impacto = Math.abs(m.vx);
        m.vx = impacto * 0.55;
        bater('esquerda', impacto);
      } else if (m.x > direita) {
        m.x = direita;
        const impacto = Math.abs(m.vx);
        m.vx = -impacto * 0.55;
        bater('direita', impacto);
      }
      const teto = mundo.topo ?? 0;
      if (m.y < teto) {
        m.y = teto;
        const impacto = Math.abs(m.vy);
        m.vy = impacto * 0.3;
        bater('teto', impacto);
      }

      if (m.y >= piso) {
        const impacto = m.vy;
        m.y = piso;
        eventos.push({ tipo: 'pousou', impacto });

        if (impacto >= IMPACTO_TONTO || m.atordoado) {
          m.atordoado = false;
          m.vy = 0;
          m.vx = 0;
          m.inclinacao = 0;
          m.estado = 'tonto';
          m.ate = agora + DURACAO_TONTO;
          eventos.push({ tipo: 'tonteou' });
          if (m.temFrasco) {
            m.temFrasco = false;
            const lado = m.direcao === 1 ? FRASCO_NA_ARTE.x : 1 - FRASCO_NA_ARTE.x;
            eventos.push({ tipo: 'quebrou', x: m.x + mundo.l * lado, y: piso + mundo.a, superficie: 'chao' });
          }
        } else if (impacto >= IMPACTO_QUIQUE) {
          m.vy = -impacto * 0.32;
          m.vx *= 0.6;
        } else {
          m.vy = 0;
          m.vx = 0;
          m.inclinacao = 0;
          m.estado = 'parado';
          m.ate = agora + 700 + sorteio() * 1200;
        }
      }
      break;
    }

    case 'andando': {
      const [minimo, maximo] = faixaDePasseio(mundo);
      if (m.alvoX === null) m.alvoX = minimo + sorteio() * (maximo - minimo);
      const maxima = m.turboAte ? VELOCIDADE_TURBO : VELOCIDADE_PASSEIO;
      const falta = m.alvoX - m.x;
      const distancia = Math.abs(falta);
      const sentido = falta >= 0 ? 1 : -1;
      if (sentido !== m.direcao && m.vel > 4) {
        // Mudou de ideia andando: freia antes de dar meia-volta, em vez de virar no ar.
        m.vel = Math.max(0, m.vel - maxima * 3 * dt);
        m.x += m.direcao * m.vel * dt;
      } else {
        m.direcao = sentido;
        // Acelera ao sair e freia ao chegar: a velocidade desejada cai perto do alvo.
        const freio = maxima * 2.4;
        const desejada = Math.min(maxima, Math.sqrt(2 * freio * distancia));
        m.vel += limitar(desejada - m.vel, -freio * dt, maxima * 1.8 * dt);
        const avanco = m.vel * dt;
        if (distancia <= Math.max(0.5, avanco)) {
          m.x = m.alvoX;
          m.alvoX = null;
          m.vel = 0;
          m.estado = 'parado';
          m.ate = agora + (m.turboAte ? 200 : 1400 + sorteio() * 2800);
        } else {
          m.x += sentido * avanco;
        }
      }
      m.vx = m.direcao * m.vel;
      m.y = piso;
      break;
    }

    case 'parado':
      m.y = piso;
      m.inclinacao = 0;
      m.vel = 0;
      m.vx = 0;
      if (m.ate && agora >= m.ate) {
        // Às vezes só vira o rosto, olhando em volta, antes de sair andando.
        if (!m.turboAte && sorteio() < 0.25) {
          m.direcao = m.direcao === 1 ? -1 : 1;
          m.ate = agora + 900 + sorteio() * 1500;
        } else {
          m.estado = 'andando';
          m.alvoX = null;
          m.ate = 0;
        }
      }
      break;

    case 'tonto':
      m.y = piso;
      if (agora >= m.ate) {
        m.estado = 'parado';
        m.ate = agora + 1200;
        eventos.push({ tipo: 'recuperou', precisaDeFrasco: !m.temFrasco });
      }
      break;

    case 'bebendo':
      m.y = piso;
      if (agora >= m.ate) {
        m.estado = 'andando';
        m.alvoX = null;
        m.turboAte = agora + DURACAO_TURBO;
        eventos.push({ tipo: 'turbinou' });
      }
      break;

    case 'cocegas':
    case 'carinho':
      if (m.y < piso) {
        m.vy += GRAVIDADE * dt;
        m.y = Math.min(piso, m.y + m.vy * dt);
      } else {
        m.vy = 0;
      }
      if (agora >= m.ate) {
        m.y = piso;
        m.vy = 0;
        m.estado = 'parado';
        m.ate = agora + 1000 + sorteio() * 1500;
      }
      break;

    case 'dormindo':
      m.y = piso;
      break;
  }

  return eventos;
}

// ------------------------------------------------------------ ações vindas da pessoa

export function pegar(m: Mascote): void {
  m.estado = 'segurado';
  m.vel = 0;
  m.vx = 0;
  m.vy = 0;
  m.ate = 0;
  m.alvoX = null;
}

/** Solta com a velocidade do arrasto: arremesso se for rápido, queda se for de cima. */
export function soltar(m: Mascote, vx: number, vy: number): void {
  m.estado = 'voando';
  m.atordoado = false;
  m.vx = limitar(vx, -VELOCIDADE_MAXIMA, VELOCIDADE_MAXIMA);
  m.vy = limitar(vy, -VELOCIDADE_MAXIMA, VELOCIDADE_MAXIMA);
  m.ate = 0;
}

export function darCarinho(m: Mascote, agora: number): boolean {
  if (ocupado(m.estado)) return false;
  m.estado = 'carinho';
  m.vy = -430; // pulinho de alegria: longe de qualquer impacto que tonteie
  m.y -= 1;
  m.ate = agora + DURACAO_CARINHO;
  return true;
}

export function fazerCocegas(m: Mascote, agora: number): boolean {
  if (ocupado(m.estado)) return false;
  m.estado = 'cocegas';
  m.ate = agora + DURACAO_COCEGAS;
  return true;
}

export function beber(m: Mascote, mundo: Mundo, agora: number): boolean {
  if (ocupado(m.estado) || !m.temFrasco || !noChao(m, mundo)) return false;
  m.estado = 'bebendo';
  m.ate = agora + DURACAO_BEBENDO;
  m.alvoX = null;
  return true;
}

export function dormir(m: Mascote): boolean {
  if (m.estado !== 'parado' && m.estado !== 'andando') return false;
  m.estado = 'dormindo';
  m.ate = 0;
  m.alvoX = null;
  return true;
}

export function acordar(m: Mascote, agora: number): boolean {
  if (m.estado !== 'dormindo') return false;
  m.estado = 'carinho'; // acorda num pulinho
  m.vy = -360;
  m.y -= 1;
  m.ate = agora + DURACAO_CARINHO;
  return true;
}

/** Susto com a rolagem rápida: perde o pé e dá um saltinho. */
export function assustar(m: Mascote, agora: number): boolean {
  if (ocupado(m.estado) || m.estado === 'dormindo' || m.estado === 'cocegas') return false;
  m.estado = 'carinho';
  m.vy = -520;
  m.y -= 1;
  m.ate = agora + DURACAO_CARINHO;
  return true;
}

/** Teclado: anda um trecho na direção pedida. */
export function andarPara(m: Mascote, mundo: Mundo, sentido: 1 | -1): boolean {
  if (ocupado(m.estado)) return false;
  const [minimo, maximo] = faixaDePasseio(mundo);
  m.estado = 'andando';
  m.alvoX = limitar(m.x + sentido * 90, minimo, maximo);
  m.direcao = sentido;
  return true;
}

export function receberFrasco(m: Mascote): void {
  m.temFrasco = true;
}
