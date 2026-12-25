/** Maps scroll progress to an item position that rests on each item before moving to the next. */
export function dwell(progress: number, last: number) {
  const i = Math.floor(progress * last)
  const t = Math.max(0, Math.min(1, (progress * last - i - 0.25) * 2))
  return i + t * t * (3 - 2 * t)
}
