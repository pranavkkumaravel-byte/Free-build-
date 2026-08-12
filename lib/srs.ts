// SM-2 based scheduling helpers
export function applySM2(prev: { efactor: number; interval: number; reviews: number }, quality: number) {
  const now = new Date()
  let { efactor, interval, reviews } = prev

  if (quality >= 3) {
    if (reviews === 0) {
      interval = 1
    } else if (reviews === 1) {
      interval = 6
    } else {
      interval = Math.round(interval * efactor)
    }
    reviews = reviews + 1

    efactor = efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    if (efactor < 1.3) efactor = 1.3
  } else {
    // failed recall
    reviews = 0
    interval = 1
    // efactor may be decreased slightly
    efactor = Math.max(1.3, efactor - 0.2)
  }

  const dueDate = new Date(now)
  dueDate.setDate(dueDate.getDate() + interval)

  return { efactor, interval, reviews, dueDate }
}
