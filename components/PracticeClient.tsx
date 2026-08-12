'use client'

import React, { useEffect, useState } from 'react'

export default function PracticeClient({ items }: { items: { id: number; front: string; back: string }[] }) {
  const [index, setIndex] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const [doneIds, setDoneIds] = useState<number[]>([])

  useEffect(() => {
    setShowBack(false)
  }, [index])

  if (!items.length) return <div>No items in this lesson.</div>

  const card = items[index]

  async function submitQuality(quality: number) {
    // For demo purposes we use demo user email; in a real app replace with authenticated user
    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail: 'demo@example.com', itemId: card.id, quality }),
      })
    } catch (e) {
      console.error('Failed to submit review', e)
    }

    setDoneIds((d) => [...d, card.id])

    const next = index + 1
    if (next >= items.length) {
      // loop back to start or stop
      setIndex(0)
    } else {
      setIndex(next)
    }
    setShowBack(false)
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="p-6 bg-white rounded shadow text-center">
        <div className="text-sm text-gray-500">Card {index + 1} / {items.length}</div>
        <div className="mt-4 text-2xl font-semibold">{showBack ? card.back : card.front}</div>

        <div className="mt-4">
          <button
            className="px-4 py-2 mr-2 border rounded"
            onClick={() => setShowBack((s) => !s)}
          >
            {showBack ? 'Show Front' : 'Show Back'}
          </button>
        </div>

        {showBack && (
          <div className="mt-4">
            <div className="text-sm text-gray-600">How well did you recall this?</div>
            <div className="mt-2 flex justify-center gap-2">
              {[0, 1, 2, 3, 4, 5].map((q) => (
                <button
                  key={q}
                  className="px-3 py-1 bg-indigo-50 border rounded"
                  onClick={() => submitQuality(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 text-xs text-gray-500">Reviewed: {doneIds.length}</div>
      </div>
    </div>
  )
}
