import { CAMPS, PROFILES } from '../data/profiles';
import { PIXEL_SPRITES } from '../data/sprites';
import { DIMENSION_META } from './scoring';
import type { Dimension, MbtiType, TestResult } from '../types/mbti';

const FONT_SANS =
  '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif';
const FONT_PIXEL = '"Press Start 2P", ui-monospace, Menlo, monospace';

function drawPixelSpriteOnCanvas(
  ctx: CanvasRenderingContext2D,
  type: MbtiType,
  x: number,
  y: number,
  pixelSize: number
): void {
  const sprite = PIXEL_SPRITES[type];
  ctx.imageSmoothingEnabled = false;
  sprite.grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.') continue;
      const color = sprite.palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(x + c * pixelSize),
        Math.round(y + r * pixelSize),
        pixelSize,
        pixelSize
      );
    }
  });
}

function drawPixelBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  border = '#2D243B',
  borderWidth = 4,
  shadowOffset = 0,
  shadowColor = '#120E1B'
): void {
  if (shadowOffset > 0) {
    ctx.fillStyle = shadowColor;
    ctx.fillRect(x + shadowOffset, y + shadowOffset, w, h);
  }
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = borderWidth;
  ctx.strokeStyle = border;
  ctx.strokeRect(
    x + borderWidth / 2,
    y + borderWidth / 2,
    w - borderWidth,
    h - borderWidth
  );
}

function wrapChineseText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const lines: string[] = [];
  let current = '';

  for (const ch of Array.from(text)) {
    const next = current + ch;
    if (ctx.measureText(next).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length === maxLines) {
        return lines;
      }
    } else {
      current = next;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

/**
 * Generates a crisp 1080x1440 (3:4 Xiaohongshu / Moments ratio) PNG data URL
 * directly via HTML5 2D Canvas for 100% reliability on iOS, WeChat, and desktop.
 */
export function renderPosterDataUrl(
  result: TestResult,
  siteLabel = '像素酒馆 · MBTI 转职公会'
): string {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('无法初始化海报画布');
  }

  const profile = PROFILES[result.type];
  const camp = CAMPS[profile.camp];

  // 1. Deep tavern backdrop with subtle pixel dot grid
  ctx.fillStyle = '#1A1726';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(250, 243, 224, 0.06)';
  for (let gx = 16; gx < W; gx += 28) {
    for (let gy = 16; gy < H; gy += 28) {
      ctx.fillRect(gx, gy, 3, 3);
    }
  }

  // Soft camp aura at top corners
  const topGlow = ctx.createRadialGradient(W / 2, 160, 40, W / 2, 220, 560);
  topGlow.addColorStop(0, `${camp.color}44`);
  topGlow.addColorStop(1, 'rgba(26,23,38,0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, 640);

  // 2. Main parchment card container
  const cardX = 52;
  const cardY = 52;
  const cardW = W - 104;
  const cardH = H - 104;

  drawPixelBox(ctx, cardX, cardY, cardW, cardH, '#FAF3E0', '#2D243B', 6, 12, '#0D0A14');

  // Inner parchment double-frame
  ctx.strokeStyle = '#E2D3AD';
  ctx.lineWidth = 4;
  ctx.strokeRect(cardX + 14, cardY + 14, cardW - 28, cardH - 28);

  // Corner gold rivets
  const rivets = [
    [cardX + 24, cardY + 24],
    [cardX + cardW - 36, cardY + 24],
    [cardX + 24, cardY + cardH - 36],
    [cardX + cardW - 36, cardY + cardH - 36],
  ];
  rivets.forEach(([rx, ry]) => {
    ctx.fillStyle = '#2D243B';
    ctx.fillRect(rx, ry, 12, 12);
    ctx.fillStyle = '#F4B41B';
    ctx.fillRect(rx + 2, ry + 2, 8, 8);
  });

  // 3. Top Camp Ribbon
  const ribbonX = cardX + 36;
  const ribbonY = cardY + 40;
  const ribbonW = cardW - 72;
  const ribbonH = 62;
  drawPixelBox(ctx, ribbonX, ribbonY, ribbonW, ribbonH, camp.color, '#2D243B', 4, 4, '#2D243B33');

  ctx.fillStyle = '#FFFDF6';
  ctx.font = `700 22px ${FONT_PIXEL}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('PIXEL GUILD · MBTI', ribbonX + 24, ribbonY + ribbonH / 2 + 1);

  ctx.font = `700 24px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  ctx.fillText(`${camp.name} · ${profile.rarity}`, ribbonX + ribbonW - 24, ribbonY + ribbonH / 2);

  // 4. Adventurer Nickname Header
  const nickText = result.nickname
    ? `冒险者「${result.nickname}」的专属职业卡`
    : '像素酒馆 · 冒险者转职认证卡';
  ctx.fillStyle = '#625673';
  ctx.font = `700 26px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(nickText, W / 2, ribbonY + ribbonH + 44);

  // 5. Hero Section: Sprite Pedestal + MBTI Class Info
  const heroY = ribbonY + ribbonH + 78;
  const pedestalX = cardX + 54;
  const pedestalSize = 248;

  drawPixelBox(
    ctx,
    pedestalX,
    heroY,
    pedestalSize,
    pedestalSize,
    camp.softBg,
    '#2D243B',
    5,
    6,
    '#2D243B33'
  );

  // Pixel floor shadow inside pedestal
  ctx.fillStyle = `${camp.color}33`;
  ctx.fillRect(pedestalX + 54, heroY + 206, 140, 16);

  // Draw crisp 16x16 sprite at 12x scale (192x192)
  drawPixelSpriteOnCanvas(ctx, result.type, pedestalX + 28, heroY + 22, 12);

  // Pixel sparkles in pedestal corners
  ctx.fillStyle = '#F4B41B';
  ctx.fillRect(pedestalX + 22, heroY + 24, 10, 10);
  ctx.fillRect(pedestalX + pedestalSize - 34, heroY + 34, 8, 8);
  ctx.fillStyle = camp.color;
  ctx.fillRect(pedestalX + pedestalSize - 30, heroY + 196, 8, 8);

  // Right side of Hero: MBTI Code + RPG Class + English + Hashtags
  const infoX = pedestalX + pedestalSize + 40;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  ctx.fillStyle = camp.color;
  ctx.font = `700 66px ${FONT_PIXEL}`;
  ctx.fillText(result.type, infoX, heroY + 8);

  ctx.fillStyle = '#2D243B';
  ctx.font = `900 50px ${FONT_SANS}`;
  ctx.fillText(profile.rpgTitle, infoX, heroY + 92);

  ctx.fillStyle = '#625673';
  ctx.font = `700 17px ${FONT_PIXEL}`;
  ctx.fillText(profile.englishClass, infoX, heroY + 158);

  // Viral hashtags pills
  let tagX = infoX;
  const tagY = heroY + 196;
  ctx.font = `700 22px ${FONT_SANS}`;
  profile.hashtags.forEach((tag) => {
    const tw = ctx.measureText(tag).width + 24;
    if (tagX + tw > cardX + cardW - 40) return;
    drawPixelBox(ctx, tagX, tagY, tw, 44, '#EFE4C8', '#2D243B', 3, 3, '#2D243B28');
    ctx.fillStyle = '#2D243B';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, tagX + 12, tagY + 23);
    tagX += tw + 12;
  });

  // 6. Signature Quote Box
  const quoteY = heroY + pedestalSize + 28;
  const quoteW = cardW - 108;
  const quoteH = 104;
  drawPixelBox(ctx, cardX + 54, quoteY, quoteW, quoteH, '#EFE4C8', '#2D243B', 4);
  ctx.fillStyle = camp.color;
  ctx.fillRect(cardX + 58, quoteY + 4, 12, quoteH - 8);

  ctx.fillStyle = '#2D243B';
  ctx.font = `700 26px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const quoteLines = wrapChineseText(ctx, profile.quote, quoteW - 60, 2);
  const quoteStartY = quoteLines.length === 1 ? quoteY + 38 : quoteY + 20;
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, cardX + 90, quoteStartY + idx * 36);
  });

  // 7. 4-Dimension RPG Attribute Panel
  const statSectionY = quoteY + quoteH + 28;
  ctx.fillStyle = '#2D243B';
  ctx.font = `900 26px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('◆ 四维冒险属性面板', cardX + 54, statSectionY);

  const dims: Dimension[] = ['EI', 'SN', 'TF', 'JP'];
  const barStartY = statSectionY + 42;
  const rowGap = 72;
  const barW = cardW - 108;

  dims.forEach((dim, idx) => {
    const score = result.dimensions[dim];
    const meta = DIMENSION_META[dim];
    const y = barStartY + idx * rowGap;
    const isFirstDom = score.dominant === score.firstPole;

    // Labels row
    ctx.font = `700 22px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = isFirstDom ? camp.darkColor : '#756A87';
    ctx.fillText(`${meta.firstLabel} ${score.firstPercent}%`, cardX + 54, y);

    ctx.textAlign = 'right';
    ctx.fillStyle = !isFirstDom ? camp.darkColor : '#756A87';
    ctx.fillText(`${score.secondPercent}% ${meta.secondLabel}`, cardX + 54 + barW, y);

    // Track
    const trackY = y + 30;
    const trackH = 22;
    drawPixelBox(ctx, cardX + 54, trackY, barW, trackH, '#DFD2B5', '#2D243B', 3);

    // Fill from dominant side
    const innerW = barW - 6;
    const fillW = Math.round(
      innerW * ((isFirstDom ? score.firstPercent : score.secondPercent) / 100)
    );
    const fillX = isFirstDom ? cardX + 57 : cardX + 57 + (innerW - fillW);
    ctx.fillStyle = camp.color;
    ctx.fillRect(fillX, trackY + 3, fillW, trackH - 6);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(fillX, trackY + 3, fillW, 5);
  });

  // 8. Bottom Split Cards: Buffs + Best Allies
  const splitY = barStartY + dims.length * rowGap + 14;
  const splitGap = 24;
  const splitW = (cardW - 108 - splitGap) / 2;
  const splitH = 294;

  // Left: Passive Buffs
  drawPixelBox(ctx, cardX + 54, splitY, splitW, splitH, '#FFFDF6', '#2D243B', 4, 4, '#2D243B24');
  ctx.fillStyle = camp.color;
  ctx.fillRect(cardX + 58, splitY + 4, splitW - 8, 44);
  ctx.fillStyle = '#FFFDF6';
  ctx.font = `800 22px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ 核心天赋 BUFF', cardX + 74, splitY + 27);

  ctx.textBaseline = 'top';
  ctx.fillStyle = '#2D243B';
  let buffCursorY = splitY + 62;
  profile.buffs.forEach((buff) => {
    ctx.font = `700 19px ${FONT_SANS}`;
    const lines = wrapChineseText(ctx, `▸ ${buff}`, splitW - 36, 2);
    lines.forEach((line) => {
      ctx.fillText(line, cardX + 72, buffCursorY);
      buffCursorY += 27;
    });
    buffCursorY += 12;
  });

  // Right: Best Allies with mini sprites!
  const rightBoxX = cardX + 54 + splitW + splitGap;
  drawPixelBox(ctx, rightBoxX, splitY, splitW, splitH, '#FFFDF6', '#2D243B', 4, 4, '#2D243B24');
  ctx.fillStyle = '#F4B41B';
  ctx.fillRect(rightBoxX + 4, splitY + 4, splitW - 8, 44);
  ctx.fillStyle = '#2D243B';
  ctx.font = `800 22px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('♥ 最佳冒险小队 CP', rightBoxX + 20, splitY + 27);

  profile.bestAllies.forEach((ally, idx) => {
    const allyProfile = PROFILES[ally.type];
    const allyCamp = CAMPS[allyProfile.camp];
    const rowY = splitY + 66 + idx * 108;

    // Mini sprite frame
    drawPixelBox(ctx, rightBoxX + 18, rowY, 76, 76, allyCamp.softBg, '#2D243B', 3);
    drawPixelSpriteOnCanvas(ctx, ally.type, rightBoxX + 24, rowY + 6, 4);

    // Ally text
    ctx.textBaseline = 'top';
    ctx.fillStyle = allyCamp.darkColor;
    ctx.font = `800 22px ${FONT_SANS}`;
    ctx.fillText(`${ally.type} · ${allyProfile.rpgTitle}`, rightBoxX + 108, rowY + 2);

    ctx.fillStyle = '#574C68';
    ctx.font = `600 18px ${FONT_SANS}`;
    const reasonLines = wrapChineseText(ctx, ally.reason, splitW - 126, 2);
    reasonLines.forEach((line, lIdx) => {
      ctx.fillText(line, rightBoxX + 108, rowY + 34 + lIdx * 24);
    });
  });

  // 9. Footer strip
  const footerY = cardY + cardH - 96;
  ctx.fillStyle = '#2D243B';
  ctx.fillRect(cardX + 36, footerY, cardW - 72, 56);

  ctx.fillStyle = '#FFD86B';
  ctx.font = `700 22px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚔ 测测你的像素冒险者职业', cardX + 58, footerY + 28);

  ctx.fillStyle = '#FAF3E0';
  ctx.font = `600 18px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  const cleanSite = siteLabel.length > 36 ? `${siteLabel.slice(0, 35)}…` : siteLabel;
  ctx.fillText(cleanSite, cardX + cardW - 58, footerY + 28);

  return canvas.toDataURL('image/png');
}
