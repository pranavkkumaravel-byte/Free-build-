import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const lessons = await prisma.lesson.findMany({
    include: { language: true, items: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(lessons)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { title, description, languageId, items } = body

  if (!title || !languageId) {
    return NextResponse.json({ error: 'Missing title or languageId' }, { status: 400 })
  }

  const lesson = await prisma.lesson.create({
    data: {
      title,
      description: description || null,
      languageId,
      items: items
        ? {
            create: items.map((it: any) => ({ front: it.front, back: it.back })),
          }
        : undefined,
    },
    include: { items: true },
  })

  return NextResponse.json(lesson, { status: 201 })
}

export async function PUT(req: Request) {
  const body = await req.json()
  const { id, title, description } = body
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const lesson = await prisma.lesson.update({
    where: { id: Number(id) },
    data: { title, description },
  })

  return NextResponse.json(lesson)
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  await prisma.item.deleteMany({ where: { lessonId: Number(id) } })
  await prisma.lesson.delete({ where: { id: Number(id) } })

  return NextResponse.json({ ok: true })
}
