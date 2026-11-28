/**
 * ✏️  ASCII avatar (sidebar header).
 *
 * The portrait frames are GENERATED from the photo by:
 *     node scripts/generate-ascii-avatar.mjs [photo] [--crop x,y,w,h] [--cols 38] [--eyes lx,ly,rx,ry,rw,rh]
 * which writes src/data/avatar-frames.ts (idle / blink / wink). You can also hand-edit those strings.
 * Swap `frames` below for your own art if you prefer — keep every frame the same size.
 *
 *  - idle   : default frame
 *  - blink  : shown briefly every few seconds
 *  - wink   : occasionally replaces blink
 *  - glitch : JS randomly corrupts characters of `idle` for ~240 ms now and then
 *  Animations are skipped entirely when the visitor prefers reduced motion.
 */
import { asciiFrames } from './avatar-frames';

export const avatar = {
  label: 'ASCII-art portrait of Anil Gaddam',
  frames: { idle: asciiFrames.idle, blink: asciiFrames.blink, wink: asciiFrames.wink } as { idle: string; blink: string; wink: string },
  blinkEveryMs: [2800, 5400] as [number, number], // random range
  glitchEveryMs: [7000, 13000] as [number, number],
  glitchChars: '#%@$&01<>/\\|',
};
