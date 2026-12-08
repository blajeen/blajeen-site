'use client';

import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { useMotion } from '@/components/motion/MotionProvider';
import { usePiscada } from '@/components/motion/usePiscada';
import {
  acordar,
  andarPara,
  assustar,
  beber,
  criar,
  darCarinho,
  dormir,
  fazerCocegas,
  passo,
  pegar,
  receberFrasco,
  soltar,
  type Estado,
  type Mascote,
  type Mundo,
  type Superficie,
} from './fisica';
import {
  POSE_PARADA,
  amassar,
  criarEsqueleto,
  estiloDaPeca,
  pose as calcularPose,
  type Esqueleto,
  type NomeDaPeca,
  type Pose,
} from './esqueleto';
import styles from './MascoteVivo.module.css';

const ARTE = { largura: 801, altura: 900 };
const FRASCO = { largura: 560, altura: 613 };
/** Centro do olho na arte de 801 × 900 (medido no PNG). */
const OLHO = { x: 717, y: 152 };
const SONECA_APOS = 25000;
const JANELA_DE_CLIQUES = 280;

const DURACAO_DA_MANCHA = 9000;

type Efeito =
  | { id: number; tipo: 'coracao' | 'brilho'; x: number; y: number; dx: number; atraso: number }
  | { id: number; tipo: 'caco'; x: number; y: number; dx: number; dy: number; giro: number }
  | { id: number; tipo: 'mancha'; x: number; y: number; superficie: Superficie };

/** Peças desenhadas a partir da mesma arte, de trás para a frente. */
const PECAS_DO_CORPO: NomeDaPeca[] = ['cauda', 'corpo', 'pernaTras', 'pernaFrente', 'cabeca'];

/** A base do header fixo, se houver: é ali que ele bate a cabeça quando é jogado para cima. */
function medirTeto(): number {
  const header = document.querySelector('.site-header');
  if (!header) return 0;
  const caixa = header.getBoundingClientRect();
  const fixo = getComputedStyle(header).position;
  return (fixo === 'fixed' || fixo === 'sticky') && caixa.top <= 1 ? Math.max(0, caixa.bottom) : 0;
}

const CONSULTA_TELA = '(min-width: 40rem)';
function assinarTela(aoMudar: () => void) {
  const consulta = window.matchMedia(CONSULTA_TELA);
  consulta.addEventListener('change', aoMudar);
  return () => consulta.removeEventListener('change', aoMudar);
}
const telaComporta = () => window.matchMedia(CONSULTA_TELA).matches;

const MENSAGENS: Partial<Record<Estado, string>> = {
  tonto: 'O dinorobô caiu e ficou tonto.',
  dormindo: 'O dinorobô pegou no sono.',
  bebendo: 'O dinorobô está bebendo a gosma do frasco.',
};

/**
 * O dinorobô de um olho só, carregando o frasco de gosma nas mãos pelo pé da tela.
 *
 * A arte é recortada em peças (`esqueleto.ts`) que giram nas articulações: passos amarrados à
 * distância andada, cauda e cabeça com atraso de mola, amasso ao pousar. Bater com força nas
 * bordas da tela espatifa o frasco e deixa a gosma grudada ali.
 *
 * Dez interações: passeio sozinho; olho que segue o cursor; carinho com pulinho e coração;
 * cócegas; arrastar segurando; arremessar com quique nas bordas; queda alta que tonteia e quebra o
 * frasco (e um frasco novo chega depois); dois cliques para beber a gosma e ficar turbinado; soneca
 * quando ninguém mexe; e susto com a rolagem rápida.
 *
 * Com movimento reduzido ou desligado ele fica parado e de olhos abertos: só o carinho responde,
 * sem animação.
 */
export function MascoteVivo() {
  const { ativo } = useMotion();
  const comporta = useSyncExternalStore(assinarTela, telaComporta, () => false);

  const corpoRef = useRef<HTMLButtonElement>(null);
  const giroRef = useRef<HTMLDivElement>(null);
  const viraRef = useRef<HTMLDivElement>(null);
  const pupilaRef = useRef<SVGGElement>(null);
  const palpebraRef = useRef<SVGGElement>(null);
  const frascoRef = useRef<HTMLSpanElement>(null);
  const pecasRef = useRef<Partial<Record<NomeDaPeca, HTMLSpanElement | null>>>({});
  const esqueletoRef = useRef<Esqueleto | null>(null);
  const piscandoRef = useRef(false);
  const mascoteRef = useRef<Mascote | null>(null);
  const mundoRef = useRef<Mundo | null>(null);
  const ponteiroRef = useRef<{ x: number; y: number } | null>(null);
  const atividadeRef = useRef(0);
  const arrastoRef = useRef<{
    id: number;
    inicioX: number;
    inicioY: number;
    offX: number;
    offY: number;
    arrastando: boolean;
    amostras: { x: number; y: number; t: number }[];
  } | null>(null);
  const cliquesRef = useRef(0);
  const temporizadoresRef = useRef(new Set<ReturnType<typeof setTimeout>>());
  const proximoIdRef = useRef(0);

  const [estado, setEstado] = useState<Estado>('parado');
  const [direcao, setDirecao] = useState<1 | -1>(1);
  const [temFrasco, setTemFrasco] = useState(true);
  const [frascoChegando, setFrascoChegando] = useState(false);
  const [turbo, setTurbo] = useState(false);
  const [susto, setSusto] = useState(false);
  const [efeitos, setEfeitos] = useState<Efeito[]>([]);
  const [aviso, setAviso] = useState('');

  const piscaLivre = ativo && (estado === 'parado' || estado === 'andando');
  const piscando = usePiscada(piscaLivre);
  useEffect(() => {
    piscandoRef.current = piscaLivre && piscando;
  }, [piscaLivre, piscando]);

  const depois = useCallback((acao: () => void, ms: number) => {
    const id = setTimeout(() => {
      temporizadoresRef.current.delete(id);
      acao();
    }, ms);
    temporizadoresRef.current.add(id);
  }, []);

  const novoId = () => ++proximoIdRef.current;

  const adicionarEfeitos = useCallback(
    (novos: Efeito[], duracao: number) => {
      setEfeitos((atuais) => [...atuais, ...novos]);
      const ids = new Set(novos.map((e) => e.id));
      depois(() => setEfeitos((atuais) => atuais.filter((e) => !ids.has(e.id))), duracao);
    },
    [depois],
  );

  /** Ponto acima da cabeça, em coordenadas da janela. */
  const pontoDaCabeca = useCallback(() => {
    const m = mascoteRef.current;
    const mundo = mundoRef.current;
    if (!m || !mundo) return { x: 0, y: 0 };
    const fracao = OLHO.x / ARTE.largura;
    const x = m.x + mundo.l * (m.direcao === 1 ? fracao : 1 - fracao);
    return { x, y: m.y + mundo.a * (OLHO.y / ARTE.altura) };
  }, []);

  const soltarCoracoes = useCallback(
    (quantidade: number, tipo: 'coracao' | 'brilho' = 'coracao') => {
      const { x, y } = pontoDaCabeca();
      const novos: Efeito[] = Array.from({ length: quantidade }, (_, i) => ({
        id: novoId(),
        tipo,
        x,
        y: y - 12,
        dx: quantidade === 1 ? 0 : (i - (quantidade - 1) / 2) * 22,
        atraso: i * 70,
      }));
      adicionarEfeitos(novos, 1400 + quantidade * 70);
    },
    [adicionarEfeitos, pontoDaCabeca],
  );

  const quebrarFrasco = useCallback(
    (x: number, y: number, superficie: Superficie) => {
      // Os cacos saem para longe da superfície onde o vidro bateu.
      const cacos: Efeito[] = Array.from({ length: 8 }, (_, i) => {
        const leque = (i - 3.5) * 24 + (i % 2 ? 8 : -8);
        const forca = 50 + ((i * 37) % 55);
        const [dx, dy] =
          superficie === 'chao'
            ? [leque, -forca]
            : superficie === 'teto'
              ? [leque, forca * 0.6]
              : [(superficie === 'esquerda' ? 1 : -1) * forca, leque * 0.7];
        return {
          id: novoId(),
          tipo: 'caco',
          x,
          y: superficie === 'chao' ? y - 30 : y,
          dx,
          dy,
          giro: (i % 2 ? 1 : -1) * (180 + i * 60),
        };
      });
      adicionarEfeitos(cacos, 1300);
      adicionarEfeitos([{ id: novoId(), tipo: 'mancha', x, y, superficie }], DURACAO_DA_MANCHA);
    },
    [adicionarEfeitos],
  );

  const medir = useCallback((): Mundo | null => {
    const corpo = corpoRef.current;
    if (!corpo) return null;
    const mundo: Mundo = {
      largura: window.innerWidth,
      altura: window.innerHeight,
      l: corpo.offsetWidth,
      a: corpo.offsetHeight,
      topo: medirTeto(),
    };
    mundoRef.current = mundo;
    return mundo;
  }, []);

  const desenhar = useCallback((p: Pose = POSE_PARADA) => {
    const m = mascoteRef.current;
    if (!m) return;
    if (corpoRef.current) corpoRef.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
    if (giroRef.current) {
      giroRef.current.style.transform = `translateY(${p.sobe.toFixed(2)}px) rotate(${(
        m.inclinacao + p.giro * m.direcao
      ).toFixed(2)}deg) scale(${p.escalaX.toFixed(3)}, ${p.escalaY.toFixed(3)})`;
    }
    if (viraRef.current) {
      viraRef.current.style.transform = `scaleX(${(m.estado === 'segurado' || m.estado === 'voando' || p === POSE_PARADA ? m.direcao : p.vira).toFixed(3)})`;
    }
    const pecas = pecasRef.current;
    const girar = (nome: NomeDaPeca, graus: number, sobe = 0) => {
      const no = pecas[nome];
      if (no) no.style.transform = `translateY(${sobe.toFixed(2)}px) rotate(${graus.toFixed(2)}deg)`;
    };
    girar('cabeca', p.cabeca);
    girar('cauda', p.cauda);
    girar('pernaTras', p.pernaTras, p.pernaTrasSobe);
    girar('pernaFrente', p.pernaFrente, p.pernaFrenteSobe);
    if (frascoRef.current) frascoRef.current.style.transform = `rotate(${p.frasco.toFixed(2)}deg)`;
    // Pálpebra de metal: desce sobre o olho (100 unidades da arte = fechada).
    palpebraRef.current?.setAttribute('transform', `translate(0 ${(p.palpebra * 100).toFixed(1)})`);
  }, []);

  /** Sincroniza o React com o estado da simulação (só quando algo mudou). */
  const sincronizar = useCallback(() => {
    const m = mascoteRef.current;
    if (!m) return;
    setEstado(m.estado);
    setDirecao(m.direcao);
    setTurbo(m.turboAte > 0);
    setTemFrasco(m.temFrasco);
  }, []);

  // ------------------------------------------------------------- nascimento e laço

  useEffect(() => {
    if (!comporta) return;
    const mundo = medir();
    if (!mundo) return;
    const agora = performance.now();
    if (!mascoteRef.current) mascoteRef.current = criar(mundo, agora);
    atividadeRef.current = agora;
    const m = mascoteRef.current;

    if (!ativo) {
      // Parado, em pé no chão, sem nada pendente.
      Object.assign(m, { estado: 'parado', vx: 0, vy: 0, inclinacao: 0, ate: 0, turboAte: 0 });
      m.y = mundo.altura - mundo.a - 10;
      desenhar();
      sincronizar();
      const aoRedimensionar = () => {
        const novo = medir();
        if (!novo) return;
        m.x = Math.min(m.x, novo.largura - novo.l - 10);
        m.y = novo.altura - novo.a - 10;
        desenhar();
      };
      window.addEventListener('resize', aoRedimensionar);
      return () => window.removeEventListener('resize', aoRedimensionar);
    }

    let quadro = 0;
    let anterior = performance.now();
    if (!esqueletoRef.current) esqueletoRef.current = criarEsqueleto(m);
    const esqueleto = esqueletoRef.current;
    let ultimoEstado = m.estado;
    let ultimaDirecao = m.direcao;
    let ultimoTurbo = m.turboAte > 0;

    const tique = (instante: number) => {
      quadro = requestAnimationFrame(tique);
      const mundoAtual = mundoRef.current;
      if (!mundoAtual) return;
      const dt = (instante - anterior) / 1000;
      anterior = instante;

      // Soneca: ninguém mexeu em nada por um tempo.
      if (instante - atividadeRef.current > SONECA_APOS) dormir(m);

      const eventos = passo(m, mundoAtual, dt, instante);
      for (const evento of eventos) {
        if (evento.tipo === 'pousou') {
          amassar(esqueleto, evento.impacto);
        } else if (evento.tipo === 'quebrou') {
          quebrarFrasco(evento.x, evento.y, evento.superficie);
          setAviso(
            evento.superficie === 'chao'
              ? 'O frasco caiu e quebrou.'
              : 'O frasco se espatifou na borda da tela.',
          );
        } else if (evento.tipo === 'recuperou' && evento.precisaDeFrasco) {
          // Um frasco novo chega do alto, direto nas mãos.
          receberFrasco(m);
          setFrascoChegando(true);
          depois(() => setFrascoChegando(false), 900);
        }
      }

      // Olho acompanhando o cursor, no referencial da arte (que pode estar espelhada).
      const pupila = pupilaRef.current;
      const ponteiro = ponteiroRef.current;
      const olhoAgora = pontoDaCabeca();
      const p = calcularPose(esqueleto, m, {
        t: instante / 1000,
        dt: Math.min(dt, 1 / 20),
        altura: mundoAtual.a,
        olhar: ponteiro ? { dx: ponteiro.x - olhoAgora.x, dy: ponteiro.y - olhoAgora.y } : null,
        piscando: piscandoRef.current,
      });
      if (pupila) {
        let ox = 0;
        let oy = 0;
        if (ponteiro && m.estado !== 'tonto') {
          const olho = pontoDaCabeca();
          const dx = ponteiro.x - olho.x;
          const dy = ponteiro.y - olho.y;
          const distancia = Math.hypot(dx, dy) || 1;
          const alcance = Math.min(1, distancia / 160) * 12;
          ox = (dx / distancia) * alcance * m.direcao;
          oy = (dy / distancia) * alcance;
        }
        pupila.setAttribute('transform', `translate(${ox.toFixed(2)} ${oy.toFixed(2)})`);
      }

      desenhar(p);

      const turboAgora = m.turboAte > 0;
      if (m.estado !== ultimoEstado || m.direcao !== ultimaDirecao || turboAgora !== ultimoTurbo) {
        ultimoEstado = m.estado;
        ultimaDirecao = m.direcao;
        ultimoTurbo = turboAgora;
        sincronizar();
      }
    };

    const aoRedimensionar = () => medir();
    const aoVisibilidade = () => {
      if (document.hidden) {
        cancelAnimationFrame(quadro);
      } else {
        anterior = performance.now();
        quadro = requestAnimationFrame(tique);
      }
    };

    desenhar();
    sincronizar();
    quadro = requestAnimationFrame(tique);
    window.addEventListener('resize', aoRedimensionar);
    document.addEventListener('visibilitychange', aoVisibilidade);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('resize', aoRedimensionar);
      document.removeEventListener('visibilitychange', aoVisibilidade);
    };
  }, [ativo, comporta, desenhar, depois, medir, pontoDaCabeca, quebrarFrasco, sincronizar]);

  // ------------------------------------------- cursor, soneca e susto com a rolagem

  useEffect(() => {
    if (!comporta || !ativo) return;

    let ultimaRolagem = window.scrollY;
    let ultimoInstante = performance.now();
    let ultimoSusto = 0;

    const aoMover = (evento: globalThis.PointerEvent) => {
      ponteiroRef.current = { x: evento.clientX, y: evento.clientY };
      const m = mascoteRef.current;
      const agora = performance.now();
      atividadeRef.current = agora;
      if (m?.estado === 'dormindo') {
        const cabeca = pontoDaCabeca();
        if (Math.hypot(evento.clientX - cabeca.x, evento.clientY - cabeca.y) < 150) {
          acordar(m, agora);
          soltarCoracoes(1, 'brilho');
        }
      }
    };

    const aoRolar = () => {
      const agora = performance.now();
      const delta = Math.abs(window.scrollY - ultimaRolagem);
      // Depois de um tempo parado, o primeiro salto não pode ser diluído pelos segundos de pausa.
      const intervalo = Math.min(100, Math.max(16, agora - ultimoInstante));
      ultimaRolagem = window.scrollY;
      ultimoInstante = agora;
      atividadeRef.current = agora;
      const m = mascoteRef.current;
      if (!m) return;
      // Rolagem de verdade rápida (mais de ~2,2 px/ms), no máximo um susto a cada 1,5 s.
      if (delta / intervalo > 2.2 && agora - ultimoSusto > 1500) {
        if (m.estado === 'dormindo') acordar(m, agora);
        else if (!assustar(m, agora)) return;
        ultimoSusto = agora;
        setSusto(true);
        depois(() => setSusto(false), 800);
      }
    };

    const aoTeclar = () => {
      atividadeRef.current = performance.now();
    };

    window.addEventListener('pointermove', aoMover, { passive: true });
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('keydown', aoTeclar);
    return () => {
      window.removeEventListener('pointermove', aoMover);
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [ativo, comporta, depois, pontoDaCabeca, soltarCoracoes]);

  useEffect(() => {
    const temporizadores = temporizadoresRef.current;
    return () => {
      for (const id of temporizadores) clearTimeout(id);
      temporizadores.clear();
    };
  }, []);

  // ------------------------------------------------------------------- toques

  const resolverCliques = useCallback(() => {
    const total = cliquesRef.current;
    cliquesRef.current = 0;
    const m = mascoteRef.current;
    const mundo = mundoRef.current;
    if (!m || !mundo) return;
    const agora = performance.now();

    if (!ativo) {
      soltarCoracoes(1);
      return;
    }
    if (total >= 4) {
      if (fazerCocegas(m, agora)) soltarCoracoes(5, 'brilho');
    } else if (total === 2) {
      if (!beber(m, mundo, agora) && darCarinho(m, agora)) soltarCoracoes(1);
    } else if (darCarinho(m, agora)) {
      soltarCoracoes(1);
    }
  }, [ativo, soltarCoracoes]);

  const registrarClique = useCallback(() => {
    const m = mascoteRef.current;
    atividadeRef.current = performance.now();
    if (m?.estado === 'dormindo') {
      acordar(m, performance.now());
      soltarCoracoes(1, 'brilho');
      return;
    }
    cliquesRef.current += 1;
    const atual = cliquesRef.current;
    depois(() => {
      if (cliquesRef.current === atual) resolverCliques();
    }, JANELA_DE_CLIQUES);
  }, [depois, resolverCliques, soltarCoracoes]);

  const aoApertar = (evento: PointerEvent<HTMLButtonElement>) => {
    if (evento.button !== 0) return;
    const m = mascoteRef.current;
    if (!m) return;
    atividadeRef.current = performance.now();
    arrastoRef.current = {
      id: evento.pointerId,
      inicioX: evento.clientX,
      inicioY: evento.clientY,
      offX: evento.clientX - m.x,
      offY: evento.clientY - m.y,
      arrastando: false,
      amostras: [{ x: evento.clientX, y: evento.clientY, t: performance.now() }],
    };
    if (ativo) evento.currentTarget.setPointerCapture(evento.pointerId);
  };

  const aoMoverSobre = (evento: PointerEvent<HTMLButtonElement>) => {
    const arrasto = arrastoRef.current;
    const m = mascoteRef.current;
    const mundo = mundoRef.current;
    if (!arrasto || !m || !mundo || arrasto.id !== evento.pointerId || !ativo) return;

    if (!arrasto.arrastando) {
      if (Math.hypot(evento.clientX - arrasto.inicioX, evento.clientY - arrasto.inicioY) < 6) return;
      arrasto.arrastando = true;
      cliquesRef.current = 0;
      pegar(m);
    }

    const agora = performance.now();
    m.x = Math.min(Math.max(evento.clientX - arrasto.offX, 0), mundo.largura - mundo.l);
    m.y = Math.min(Math.max(evento.clientY - arrasto.offY, mundo.topo ?? 0), mundo.altura - mundo.a - 10);
    arrasto.amostras.push({ x: evento.clientX, y: evento.clientY, t: agora });
    arrasto.amostras = arrasto.amostras.filter((a) => agora - a.t < 90);
    const primeira = arrasto.amostras[0];
    if (!primeira) return;
    const intervalo = Math.max(16, agora - primeira.t) / 1000;
    m.vx = (evento.clientX - primeira.x) / intervalo;
    if (Math.abs(m.vx) > 30) m.direcao = m.vx > 0 ? 1 : -1;
  };

  const aoLargar = (evento: PointerEvent<HTMLButtonElement>) => {
    const arrasto = arrastoRef.current;
    arrastoRef.current = null;
    if (!arrasto || arrasto.id !== evento.pointerId) return;
    if (evento.currentTarget.hasPointerCapture(evento.pointerId)) {
      evento.currentTarget.releasePointerCapture(evento.pointerId);
    }
    const m = mascoteRef.current;
    if (!m) return;

    if (!arrasto.arrastando) {
      registrarClique();
      return;
    }
    const agora = performance.now();
    const recentes = arrasto.amostras.filter((a) => agora - a.t < 90);
    const primeira = recentes[0];
    if (!primeira) {
      soltar(m, 0, 0);
      return;
    }
    const intervalo = Math.max(16, agora - primeira.t) / 1000;
    soltar(m, (evento.clientX - primeira.x) / intervalo, (evento.clientY - primeira.y) / intervalo);
  };

  const aoCancelar = () => {
    const arrasto = arrastoRef.current;
    arrastoRef.current = null;
    const m = mascoteRef.current;
    if (arrasto?.arrastando && m) soltar(m, 0, 0);
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLButtonElement>) => {
    const m = mascoteRef.current;
    const mundo = mundoRef.current;
    if (!m || !mundo) return;
    const agora = performance.now();
    atividadeRef.current = agora;

    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      if (m.estado === 'dormindo') acordar(m, agora);
      if (!ativo || darCarinho(m, agora)) soltarCoracoes(1);
    } else if (ativo && (evento.key === 'b' || evento.key === 'B')) {
      evento.preventDefault();
      beber(m, mundo, agora);
    } else if (ativo && (evento.key === 'ArrowLeft' || evento.key === 'ArrowRight')) {
      evento.preventDefault();
      if (m.estado === 'dormindo') acordar(m, agora);
      else andarPara(m, mundo, evento.key === 'ArrowLeft' ? -1 : 1);
    }
  };

  // O botão é a única coisa que captura ponteiro; o resto da camada deixa o clique passar.
  return (
    <div className={styles.camada} data-mascote-vivo="" data-movimento={ativo}>
      {efeitos.map((efeito) =>
        efeito.tipo === 'mancha' ? (
          <span
            key={efeito.id}
            className={styles.mancha}
            data-superficie={efeito.superficie}
            style={{ left: efeito.x, top: efeito.y }}
            aria-hidden="true"
          >
            <span className={styles.escorrido} />
            <span className={styles.escorrido} />
            <span className={styles.escorrido} />
          </span>
        ) : efeito.tipo === 'caco' ? (
          <span
            key={efeito.id}
            className={styles.caco}
            style={
              {
                left: efeito.x,
                top: efeito.y,
                '--dx': `${efeito.dx}px`,
                '--dy': `${efeito.dy}px`,
                '--giro': `${efeito.giro}deg`,
              } as CSSProperties
            }
            aria-hidden="true"
          />
        ) : efeito.tipo === 'coracao' || efeito.tipo === 'brilho' ? (
          <span
            key={efeito.id}
            className={efeito.tipo === 'coracao' ? styles.coracao : styles.brilho}
            style={
              {
                left: efeito.x,
                top: efeito.y,
                '--dx': `${efeito.dx}px`,
                animationDelay: `${efeito.atraso}ms`,
              } as CSSProperties
            }
            aria-hidden="true"
          >
            {efeito.tipo === 'coracao' ? '♥' : '✦'}
          </span>
        ) : null,
      )}

      <button
        ref={corpoRef}
        type="button"
        className={styles.corpo}
        data-mascote="corpo"
        data-estado={estado}
        data-direcao={direcao === 1 ? 'direita' : 'esquerda'}
        data-turbo={turbo}
        data-susto={susto}
        aria-label="Dinorobô, o mascote do laboratório"
        aria-describedby="mascote-dicas"
        onPointerDown={aoApertar}
        onPointerMove={aoMoverSobre}
        onPointerUp={aoLargar}
        onPointerCancel={aoCancelar}
        onKeyDown={aoTeclar}
        // O clique de teclado já é tratado em `aoTeclar`; o de ponteiro, em `aoLargar`.
        onClick={(evento) => evento.preventDefault()}
        onContextMenu={(evento) => evento.preventDefault()}
      >
        <div ref={giroRef} className={styles.giro}>
          <div ref={viraRef} className={styles.vira}>
            <div className={styles.anima}>
              {PECAS_DO_CORPO.map((nome) => (
                <span
                  key={nome}
                  ref={(no) => {
                    pecasRef.current[nome] = no;
                  }}
                  className={styles.peca}
                  data-peca={nome}
                  style={estiloDaPeca(nome)}
                >
                  <Image
                    src="/brand/dinorobo-olhos-abertos.png"
                    alt=""
                    width={ARTE.largura}
                    height={ARTE.altura}
                    sizes="120px"
                    draggable={false}
                    className={styles.arte}
                  />
                  {nome === 'cabeca' ? (
                    // A íris redesenhada por cima da arte, para a pupila olhar em volta, e uma
                    // pálpebra de metal para piscar e dormir.
                    <svg
                      className={styles.olho}
                      viewBox={`0 0 ${ARTE.largura} ${ARTE.altura}`}
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="mascote-iris" cx="50%" cy="55%" r="50%">
                          <stop offset="0%" stopColor="#5ff8ff" />
                          <stop offset="55%" stopColor="#06def5" />
                          <stop offset="85%" stopColor="#0398c0" />
                          <stop offset="100%" stopColor="#034a66" />
                        </radialGradient>
                        <linearGradient id="mascote-palpebra" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#e2e7e9" />
                          <stop offset="70%" stopColor="#a3aeb3" />
                          <stop offset="100%" stopColor="#6d797f" />
                        </linearGradient>
                        <clipPath id="mascote-globo">
                          <circle cx={OLHO.x} cy={OLHO.y} r="50" />
                        </clipPath>
                      </defs>
                      <circle cx={OLHO.x} cy={OLHO.y} r="46" fill="url(#mascote-iris)" />
                      <g ref={pupilaRef}>
                        <g className={styles.pupila}>
                          <circle cx={OLHO.x} cy={OLHO.y} r="25" fill="#070b0e" />
                          <circle cx={OLHO.x - 9} cy={OLHO.y - 10} r="7" fill="#e8ffff" opacity="0.9" />
                        </g>
                        <path
                          className={styles.espiral}
                          d={`M${OLHO.x} ${OLHO.y} m0 -4 a4 4 0 1 1 -4 4 a9 9 0 1 1 9 9 a15 15 0 1 1 -15 -15 a22 22 0 1 1 22 22 a29 29 0 1 1 -29 -29`}
                          fill="none"
                          stroke="#070b0e"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                      </g>
                      <g clipPath="url(#mascote-globo)">
                        <g ref={palpebraRef}>
                          <rect x={OLHO.x - 60} y={OLHO.y - 150} width="120" height="100" fill="url(#mascote-palpebra)" />
                          <rect x={OLHO.x - 60} y={OLHO.y - 55} width="120" height="5" fill="#1c2427" />
                        </g>
                      </g>
                    </svg>
                  ) : null}
                </span>
              ))}

              {temFrasco ? (
                <span ref={frascoRef} className={styles.frasco}>
                  <span className={styles.vidro} data-chegando={frascoChegando}>
                    <Image
                      src="/brand/vial-mechanical.png"
                      alt=""
                      width={FRASCO.largura}
                      height={FRASCO.altura}
                      sizes="40px"
                      draggable={false}
                    />
                  </span>
                </span>
              ) : null}

              {/* As garras por cima do vidro: são elas que seguram o frasco. */}
              {(['garraEsquerda', 'garraDireita'] as const).map((nome) => (
                <span key={nome} className={styles.peca} style={estiloDaPeca(nome)}>
                  <Image
                    src="/brand/dinorobo-olhos-abertos.png"
                    alt=""
                    width={ARTE.largura}
                    height={ARTE.altura}
                    sizes="120px"
                    draggable={false}
                    className={styles.arte}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        <span className={styles.estrelas} aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </span>
        <span className={styles.zzz} aria-hidden="true">
          <span>z</span>
          <span>z</span>
          <span>Z</span>
        </span>
      </button>

      <span id="mascote-dicas" className="sr-only">
        {ativo
          ? 'Enter faz carinho, B faz ele beber a gosma e as setas o fazem andar. Com o mouse: um clique é carinho, dois cliques ele bebe, vários cliques são cócegas, e dá para arrastar e soltar. Se cair de muito alto ou bater com força numa borda da tela, ele fica tonto e o frasco quebra.'
          : 'Enter faz carinho. O movimento está desligado, então ele fica parado.'}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {MENSAGENS[estado] ?? aviso}
      </span>
    </div>
  );
}
