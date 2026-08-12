import { describe, it, expect } from 'vitest'
import { applySM2 } from '../lib/srs'

describe('SM-2 scheduling', () => {
  it('initial correct recall: sets interval=1', () => {
    const prev = { efactor: 2.5, interval: 0, reviews: 0 }
    const res = applySM2(prev, 5)
    expect(res.interval).toBe(1)
    expect(res.reviews).toBe(1)
    expect(res.efactor).toBeGreaterThanOrEqual(1.3)
  })

  it('second correct recall: sets interval=6', () => {
    const prev = { efactor: 2.5, interval: 1, reviews: 1 }
    const res = applySM2(prev, 4)
    expect(res.interval).toBe(6)
    expect(res.reviews).toBe(2)
  })

  it('failure resets repetitions', () => {
    const prev = { efactor: 2.5, interval: 6, reviews: 2 }
    const res = applySM2(prev, 2)
    expect(res.reviews).toBe(0)
    expect(res.interval).toBe(1)
  })
})
