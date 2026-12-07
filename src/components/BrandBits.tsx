import type { CSSProperties } from 'react';
import { asset } from './ui';

type Mascot = 'ghost' | 'heart' | 'slime';
const SIZES: Record<Mascot, [number, number]> = { ghost: [54, 54], heart: [54, 51], slime: [58, 36] };

/** Mascote em pixel da marca, decorativo e sutil (flutua devagar). */
export function Px({ k, style, delay = 0 }: { k: Mascot; style?: CSSProperties; delay?: number }) {
  const [w, h] = SIZES[k];
  return <img className={`bit bit--px bit--${k}`} src={asset(`img/brand-bits/${k}.png`)} alt="" aria-hidden="true" width={w} height={h} style={{ ...style, animationDelay: `${-delay}s` }} />;
}

/** Fita adesiva translúcida. */
export const Tape = ({ style }: { style?: CSSProperties }) => <i className="bit bit--tape" aria-hidden="true" style={style} />;

/** Anotação à mão (Delicious Handrawn). */
export const Hand = ({ children, style }: { children: string; style?: CSSProperties }) => <span className="bit bit--hand" aria-hidden="true" style={style}>{children}</span>;
