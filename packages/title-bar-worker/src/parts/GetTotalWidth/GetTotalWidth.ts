export const getTotalWidth = (entries: readonly Readonly<{ width: number }>[]): number => {
  let total = 0
  for (const entry of entries) {
    total += entry.width
  }
  return total
}
