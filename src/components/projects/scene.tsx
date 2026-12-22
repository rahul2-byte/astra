import type { ReactNode } from "react";
import { paths } from "@/components/pixel/pixel-sprite";
import { PALETTE, robot, sprites, type SpriteName } from "@/components/pixel/sprites";
import styles from "./scene.module.css";

const W = 96;
const H = 54;

type RectProps = { x: number; y: number; w?: number; h?: number; f: string };
const R = ({ x, y, w = 1, h = 1, f }: RectProps) => <rect x={x} y={y} width={w} height={h} fill={f} />;

/** A sprite inside a scene, one unit per art pixel. */
function S({ art, x, y, className }: { art: SpriteName | string[]; x: number; y: number; className?: string }) {
  const rows: string[] = typeof art === "string" ? sprites[art] : art;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>{paths(rows).map(([key, d]) => <path key={key} d={d} fill={PALETTE[key]} />)}</g>
    </g>
  );
}

/** Fixed pseudo-random numbers, so server and browser draw the same picture. */
const scatter = (n: number, seed: number) => Array.from({ length: n }, (_, i) => Math.abs(Math.sin((i + 1) * 12.9898 + seed) * 43758.5453) % 1);

function Sea() {
  const xs = scatter(16, 3);
  const ys = scatter(16, 9);
  return (
    <>
      <R x={0} y={0} w={W} h={26} f="#bfe6ff" />
      <R x={72} y={5} w={8} h={8} f="#ffd23f" /><R x={71} y={6} w={10} h={6} f="#ffd23f" />
      <g fill="#fff"><rect x={8} y={7} width={14} height={3} /><rect x={11} y={5} width={7} height={2} /><rect x={48} y={11} width={12} height={3} /><rect x={51} y={9} width={5} height={2} /></g>
      <R x={0} y={26} w={W} h={H - 26} f="#3f8cff" />
      <R x={0} y={38} w={W} h={H - 38} f="#2a66cc" />
      <g fill="#fff" className={styles.waves}>{Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 8 - 4} y={26 + (i % 2)} width={5} height={1} />)}</g>
      {xs.map((x, i) => <R key={i} x={Math.round(x * 90) + 2} y={31 + Math.round(ys[i] * 20)} w={2} h={2} f={i % 5 ? "#bfe6ff" : "#ffd23f"} />)}
      <S art="boat" x={14} y={18} className={styles.bob} />
      <S art="boat" x={58} y={18} className={styles.bobLate} />
    </>
  );
}

function NightWatch() {
  const xs = scatter(18, 5);
  const ys = scatter(18, 2);
  return (
    <>
      <R x={0} y={0} w={W} h={H} f="#1a1638" />
      {xs.map((x, i) => <R key={i} x={Math.round(x * 94)} y={Math.round(ys[i] * 26)} f={i % 3 ? "#8d86c9" : "#fff"} />)}
      <g fill="#ffd23f"><rect x={76} y={5} width={7} height={9} /><rect x={75} y={6} width={9} height={7} /></g><R x={75} y={5} w={5} h={5} f="#1a1638" />
      <R x={0} y={44} w={W} h={10} f="#2f2a5c" /><R x={0} y={44} w={W} h={1} f="#5a52a3" />
      {/* tripwire: two posts and a beam */}
      <R x={36} y={28} w={3} h={16} f="#c3d0c6" /><R x={35} y={26} w={5} h={3} f="#ff3c5e" />
      <R x={86} y={28} w={3} h={16} f="#c3d0c6" /><R x={85} y={26} w={5} h={3} f="#ff3c5e" />
      <g className={styles.beam} fill="#ff3c5e"><rect x={39} y={32} width={47} height={1} /><rect x={39} y={38} width={47} height={1} /></g>
      <S art={robot("look")} x={10} y={26} />
      <g className={styles.creep}>
        <path d="M54 28h12v2h3v12h-3v2h-12v-2h-3v-12h3z" fill="#fff6cf" />
        <S art="bug" x={54} y={30} />
      </g>
    </>
  );
}

function Market() {
  const heights = [16, 24, 12, 28, 20, 14, 26, 18];
  const candles = [[30, 7], [27, 8], [29, 5], [23, 9], [18, 8], [20, 6], [13, 10], [8, 9]];
  return (
    <>
      <R x={0} y={0} w={W} h={H} f="#2b1d4f" />
      <R x={0} y={30} w={W} h={H - 30} f="#46307a" />
      {heights.map((h, i) => (
        <g key={i}>
          <R x={i * 12} y={H - h} w={11} h={h} f="#17102e" />
          {Array.from({ length: Math.floor((h - 4) / 4) }, (_, r) => [2, 5, 8].map((c) => (
            (r * 3 + c + i) % 4 ? <R key={`${r}-${c}`} x={i * 12 + c} y={H - h + 3 + r * 4} w={1} h={2} f="#ffd23f" /> : null
          )))}
        </g>
      ))}
      {candles.map(([y, h], i) => {
        const up = i !== 2 && i !== 5;
        const f = up ? "#00ef65" : "#ff3c5e";
        return <g key={i} className={i === 7 ? styles.tick : undefined}><R x={10 + i * 10} y={y - 3} h={h + 6} f={f} /><R x={8 + i * 10} y={y} w={5} h={h} f={f} /></g>;
      })}
    </>
  );
}

function Circuit() {
  const lanes = [8, 14, 20, 34, 40, 46];
  return (
    <>
      <R x={0} y={0} w={W} h={H} f="#0b5a33" />
      {lanes.map((y, i) => (
        <g key={y} fill="#5fd694">
          <rect x={4} y={y} width={34} height={1} /><rect x={58} y={y} width={34} height={1} />
          <rect x={2 + (i % 3) * 5} y={y - 1} width={3} height={3} /><rect x={87 - (i % 3) * 5} y={y - 1} width={3} height={3} />
        </g>
      ))}
      <g fill="#ffd23f" className={styles.pulse}><rect x={20} y={13} width={5} height={3} /><rect x={72} y={13} width={5} height={3} /><rect x={20} y={39} width={5} height={3} /><rect x={72} y={39} width={5} height={3} /></g>
      <R x={33} y={11} w={30} h={32} f="#12211a" /><R x={35} y={13} w={26} h={28} f="#2b3a32" />
      {/* a big frozen grid with one thin bright column: the part that is trained */}
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => <R key={`${r}-${c}`} x={37 + c * 4} y={15 + r * 4} w={3} h={3} f={c === 2 && r > 1 ? "#00ef65" : "#56665c"} />))}
    </>
  );
}

function Cinema() {
  return (
    <>
      <R x={0} y={0} w={W} h={H} f="#3a0f1c" />
      {[0, 6, 86, 91].map((x) => <R key={x} x={x} y={0} w={4} h={44} f="#c8203f" />)}
      <R x={0} y={0} w={W} h={4} f="#ff3c5e" />
      <R x={14} y={7} w={68} h={27} f="#12211a" /><R x={16} y={9} w={64} h={23} f="#ffedaa" />
      <g className={styles.film}>
        <R x={16} y={24} w={64} h={8} f="#ff8a3c" /><R x={42} y={14} w={12} h={10} f="#ff3c5e" /><R x={40} y={16} w={16} h={8} f="#ff3c5e" />
        <path d="M16 24h6v-3h5v-3h5v3h4v3h20v-4h5v-3h6v3h5v4h8v8h-64z" fill="#7a2b4a" />
      </g>
      {[6, 19, 32, 45, 58].map((x, i) => (
        <g key={x}><R x={x} y={43} w={10} h={11} f="#12211a" /><R x={x + 2} y={39 + (i % 2)} w={6} h={6} f="#12211a" /></g>
      ))}
      <S art="popcorn" x={76} y={36} />
    </>
  );
}

function Library() {
  const books = ["#ff3c5e", "#3f8cff", "#ffd23f", "#00c454", "#ff8a3c", "#f2f8f2"];
  const shelf = (y: number, seed: number) => {
    const sizes = scatter(17, seed);
    return sizes.map((n, i) => {
      const h = 9 + Math.round(n * 4);
      return <R key={`${y}-${i}`} x={3 + i * 5.4 - ((i * 5.4) % 1)} y={y - h} w={4} h={h} f={books[Math.floor(n * 97) % books.length]} />;
    });
  };
  return (
    <>
      <R x={0} y={0} w={W} h={H} f="#4a2c17" />
      {[17, 34, 51].map((y, i) => <g key={y}>{shelf(y, i * 7 + 1)}<R x={0} y={y} w={W} h={2} f="#8a5a30" /></g>)}
      <g className={styles.pull}>
        <R x={33} y={6} w={32} h={42} f="#12211a" /><R x={35} y={8} w={28} h={38} f="#fff" />
        {[13, 17, 21, 31, 35, 39].map((y, i) => <R key={y} x={38} y={y} w={i % 3 === 2 ? 14 : 22} h={2} f="#93a896" />)}
        <R x={37} y={24} w={24} h={5} f="#00ef65" /><R x={39} y={26} w={19} h={1} f="#12211a" />
      </g>
    </>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  undercurrent: Sea,
  tripline: NightWatch,
  "fin-ai": Market,
  "lora-reproduction": Circuit,
  "movie-recommendation-system": Cinema,
  "document-qa-chatbot": Library,
};

/** The picture on a game card: what the project is about, in 96 by 54 pixels. */
export function Scene({ slug }: { slug: string }) {
  const Picture = SCENES[slug];
  return (
    <svg className={styles.scene} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <Picture />
    </svg>
  );
}
