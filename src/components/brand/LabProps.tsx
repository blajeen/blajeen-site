'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/components/motion/MotionProvider';
import styles from './LabProps.module.css';

const FRASCO = { largura: 560, altura: 613 };
const DURACAO_DA_GOSMA = 5000;

/**
 * Adereços fixos do laboratório.
 *
 * O frasco é um pequeno segredo interativo da marca: ao ser acionado, rompe, cobre a tela e depois
 * puxa a gosma de volta. O dinorobô deixou de ser um adesivo parado no canto e virou o mascote vivo
 * de `mascote/MascoteVivo.tsx`, que passeia pelo pé da tela carregando o próprio frasco.
 */
export function LabProps() {
  const { ativo } = useMotion();
  const [explodindo, setExplodindo] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  const explodir = () => {
    if (explodindo) return;

    setExplodindo(true);
    temporizador.current = setTimeout(() => {
      setExplodindo(false);
      temporizador.current = null;
    }, DURACAO_DA_GOSMA);
  };

  useEffect(
    () => () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    },
    [],
  );

  return (
    <>
      <button
        type="button"
        className={styles.frasco}
        data-adereco="frasco"
        data-flutua={ativo && !explodindo}
        data-explodindo={explodindo}
        aria-label="Explodir o frasco de gosma"
        aria-pressed={explodindo}
        disabled={explodindo}
        onClick={explodir}
      >
        <Image
          src="/brand/vial-mechanical.png"
          alt=""
          width={FRASCO.largura}
          height={FRASCO.altura}
          sizes="(min-width: 64rem) 104px, 76px"
          loading="lazy"
          fetchPriority="low"
          className={styles.arte}
        />
      </button>

      {explodindo ? (
        <div
          className={styles.gosmaOverlay}
          data-gosma-overlay="true"
          data-movimento={ativo}
          aria-hidden="true"
        >
          <div className={styles.gosmaSuperficie} data-gosma-superficie="true">
            <span className={styles.formasIrregulares} />
            <span className={styles.bolhas} />
            <span className={styles.reflexo} />
          </div>
        </div>
      ) : null}

      <span className="sr-only" role="status" aria-live="polite">
        {explodindo ? 'O frasco explodiu e cobriu a tela de gosma.' : ''}
      </span>
    </>
  );
}
