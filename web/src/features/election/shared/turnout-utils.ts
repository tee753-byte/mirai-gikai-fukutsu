import type { TurnoutCount } from "./turnout-data";

/** 投票率（%）。当日有権者数が0なら null */
export function turnoutRate({ el, v }: TurnoutCount): number | null {
  return el > 0 ? (v / el) * 100 : null;
}

/**
 * 表のマスの色の段階（薄い→濃い）。数字の大小が分かればよく、良し悪しの意味は持たせない。
 * 濃い青まで使うと中間の濃さで白文字・黒文字のどちらも読みにくくなる（4.1:1）ため、
 * 黒文字のまま読める濃さで止めている。
 *
 * この色だけは globals.css のトークンにしていない。マスごとの色をここで補間し、
 * 文字色とのコントラストをテストで確かめるため、具体的な色の値がコード側に要る。
 */
const RAMP = ["#F2F7FA", "#DCEAF3", "#C2DBEA", "#A5C9E0", "#86B5D3", "#6CA3C7"];

function hexToRgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [
    number,
    number,
    number,
  ];
}

function rgbToHex(rgb: number[]): string {
  return `#${rgb
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;
}

/**
 * 表の中の最小値〜最大値に対する位置（0〜1）から、マスの背景色と文字色を返す。
 * 背景が濃いときは文字を白にして、読みやすさを保つ。
 */
export function heatCellColors(
  value: number,
  min: number,
  max: number
): { background: string; color: string } {
  const t =
    max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0;
  const k = t * (RAMP.length - 1);
  const i = Math.min(RAMP.length - 2, Math.floor(k));
  const a = hexToRgb(RAMP[i]);
  const b = hexToRgb(RAMP[i + 1]);
  const mixed = a.map((v, j) => v + (b[j] - v) * (k - i));
  const background = rgbToHex(mixed);
  // 白文字と黒文字のうち、背景とのコントラストが高いほうを使う
  const bg = luminance(mixed);
  const onWhite = 1.05 / (bg + 0.05);
  const onDark = (bg + 0.05) / (luminance(hexToRgb(DARK_TEXT)) + 0.05);
  return { background, color: onWhite > onDark ? "#ffffff" : DARK_TEXT };
}

const DARK_TEXT = "#1f2937";

/** 相対輝度（WCAGの定義） */
function luminance(rgb: number[]): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** コントラスト比（テスト用に公開） */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(hexToRgb(a));
  const lb = luminance(hexToRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const HEAT_RAMP_COLORS = RAMP;
