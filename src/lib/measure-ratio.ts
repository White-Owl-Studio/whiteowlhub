import sharp from 'sharp';
import type { PortfolioItem } from '../data/portfolio';

/** Width ÷ height of a portfolio piece, measured at build time. Videos are 16:9 unless they set `ratio`. */
export async function measureRatio(item: PortfolioItem): Promise<number> {
  if (item.ratio) return item.ratio;
  if (item.type === 'video') return 16 / 9;
  const { width, height } = await sharp(`public${item.src}`).metadata();
  return width / height;
}
