export function calculateChange(total, paid, denominations) {
  const change = paid - total
  if (change < 0) return { change, breakdown: [] }

  let remaining = change
  const breakdown = []

  for (const d of denominations) {
    const count = Math.floor(remaining / d)
    if (count > 0) {
      breakdown.push({ value: d, count })
      remaining = +(remaining - count * d).toFixed(2)
    }
  }

  return { change, breakdown }
}
 