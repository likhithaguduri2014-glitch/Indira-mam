import {CSSProperties, useMemo} from 'react';

interface ConfettiLayerProps {
  burstKey: number;
}

const SYMBOLS = ['🌸', '✨', '🌿', '💗', '🌷'];

interface PetalPiece {
  id: number;
  symbol: string;
  leftPercent: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  spinDeg: number;
  sizePx: number;
}

export function ConfettiLayer({burstKey}: ConfettiLayerProps) {
  const pieces = useMemo<PetalPiece[]>(() => {
    if (burstKey === 0) return [];
    const count = 30;
    return Array.from({length: count}, (_, index) => {
      const seed = (index * 37 + burstKey * 19) % 100;
      const spread = (index / count) * 94 + 3 + ((seed % 7) - 3);
      return {
        id: index,
        symbol: SYMBOLS[index % SYMBOLS.length],
        leftPercent: Math.max(2, Math.min(96, spread)),
        durationSec: 3.4 + (seed % 18) * 0.14,
        delaySec: (index % 10) * 0.14 + (seed % 5) * 0.04,
        driftPx: ((seed % 2 === 0 ? 1 : -1) * (18 + (seed % 48))),
        spinDeg: (seed % 2 === 0 ? 1 : -1) * (160 + (seed % 180)),
        sizePx: 16 + (seed % 11),
      };
    });
  }, [burstKey]);

  if (burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {pieces.map((piece) => {
        const style: CSSProperties = {
          left: `${piece.leftPercent}%`,
          top: '-24px',
          fontSize: `${piece.sizePx}px`,
          ['--drift-x' as string]: `${piece.driftPx}px`,
          ['--spin' as string]: `${piece.spinDeg}deg`,
          ['--duration' as string]: `${piece.durationSec}s`,
          ['--delay' as string]: `${piece.delaySec}s`,
        };
        return (
          <span
            key={piece.id}
            style={style}
            className="animate-petal-fall absolute select-none leading-none opacity-0 will-change-transform"
          >
            {piece.symbol}
          </span>
        );
      })}
    </div>
  );
}
