export interface HeartPoint {
  x: number;
  y: number;
}

export function generateHeartPoints(count: number, scale: number, centerX: number, centerY: number): HeartPoint[] {
  const points: HeartPoint[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    points.push({
      x: x * scale + centerX,
      y: -y * scale + centerY,
    });
  }
  return points;
}

export const SHORT_MESSAGES = [
  "别熬夜",
  "多喝水呀",
  "好好吃饭",
  "顺顺利利",
  "充实自己",
];

export const MESSAGES = [
  "保持好心情",
  "别熬夜",
  "多喝水呀",
  "好好吃饭",
  "好好爱自己",
  "你比想象中更重要",
  "今天也要开心呀",
  "顺顺利利",
  "充实自己",
];

export const COLORS = [
  "#FFB6C1",
  "#ADD8E6",
  "#90EE90",
  "#FFFACD",
  "#FF69B4",
  "#87CEEB",
  "#98FB98",
  "#FFFFE0",
  "#DDA0DD",
  "#FFA07A",
];
