// 英文手写体（Google Fonts 开源字体，OFL 协议，文件在 fonts/ 文件夹，国内可直接用）
export const FONTS = {
  greatvibes: { family: 'Great Vibes', label: 'Great Vibes · 经典花体', scale: 1 },
  pinyon: { family: 'Pinyon Script', label: 'Pinyon Script · 优雅铜版', scale: 1.06 },
  doulaise: { family: 'Monsieur La Doulaise', label: 'Monsieur La Doulaise · 华丽花饰', scale: 1.12 },
  alexbrush: { family: 'Alex Brush', label: 'Alex Brush · 笔刷', scale: 1 },
};

export async function loadFonts() {
  await Promise.all(Object.values(FONTS).map((f) => document.fonts.load(`100px "${f.family}"`).catch(() => {})));
}
