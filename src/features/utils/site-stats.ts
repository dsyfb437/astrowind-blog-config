// 沿用 Firefly 侧栏的字数口径，去掉代码后统计汉字和英文字母。
export function countPostCharacters(body = ''): number {
  const text = body.replace(/^(\s*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\2[ \t]*$/gm, '').replace(/`[^`]*`/g, '');
  return text.match(/[\u4e00-\u9fa5a-zA-Z]/g)?.length ?? 0;
}

export function daysSinceSiteStart(startDate: string, timeZone: string, now: Date = new Date()): number {
  // 按站点时区的日历日期相减，避免访客时区和夏令时影响天数。
  const today = now.toLocaleDateString('sv-SE', { timeZone });
  return Math.floor((Date.parse(today) - Date.parse(startDate)) / 86_400_000);
}
