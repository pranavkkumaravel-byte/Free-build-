import prisma from '@/lib/prisma'
import React from 'react'
import PracticeClient from '@/components/PracticeClient'

interface Params {
  params: { lessonId: string }
}

export default async function PracticePage({ params }: Params) {
  const lessonId = Number(params.lessonId)
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { items: true },
  })

  if (!lesson) return <div>Lesson not found</div>

  return (
    <div>
      <h1 className="text-2xl font-bold">Practice: {lesson.title}</h1>
      <div className="mt-4">
        {/* Client component handles interactive practice */}
        {/* @ts-expect-error Server -> Client prop (serializable) */}
        <PracticeClient items={lesson.items} />
      </div>
    </div>
  )
}
