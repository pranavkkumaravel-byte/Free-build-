import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { applySM2 } from '@/lib/srs'

export async function POST(req: Request) {
  const body = await req.json()
  const { userEmail, itemId, quality } = body
  if (!userEmail || !itemId || typeof quality !== 'number') {
    return NextResponse.json({ error: 'Missing userEmail, itemId, or quality' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email: userEmail } })
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  const existing = await prisma.review.findFirst({ where: { userId: user.id, itemId } })

  const prev = existing
    ? { efactor: existing.efactor, interval: existing.interval, reviews: existing.reviews }
    : { efactor: 2.5, interval: 0, reviews: 0 }

  const updated = applySM2(prev, quality)

  let review
  if (existing) {
    review = await prisma.review.update({
      where: { id: existing.id },
      data: {
        efactor: updated.efactor,
        interval: updated.interval,
        reviews: updated.reviews,
        dueDate: updated.dueDate,
      },
    })
  } else {
    review = await prisma.review.create({
      data: {
        userId: user.id,
        itemId,
        efactor: updated.efactor,
        interval: updated.interval,
        reviews: updated.reviews,
        dueDate: updated.dueDate,
      },
    })
  }

  return NextResponse.json(review)
}
