import prisma from '@/lib/prisma'
import React from 'react'

interface Params {
  params: { id: string }
}

export default async function LessonPage({ params }: Params) {
  const id = Number(params.id)
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { items: true, language: true },
  })

  if (!lesson) return <div>Lesson not found</div>

  return (
    <div>
      <h1 className="text-2xl font-bold">{lesson.title}</h1>
      <p className="text-sm text-gray-600">{lesson.description}</p>
      <p className="text-xs text-gray-500">Language: {lesson.language.name}</p>

      <div className="mt-4">
        <h2 className="font-semibold">Items</h2>
        <ul className="mt-2 space-y-2">
          {lesson.items.map((it) => (
            <li key={it.id} className="p-2 bg-white rounded shadow-sm">
              <div className="font-medium">{it.front}</div>
              <div className="text-gray-600">{it.back}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 space-x-2">
        <a
          className="inline-block px-4 py-2 bg-indigo-600 text-white rounded"
          href={`/practice/${lesson.id}`}
        >
          Start Practice
        </a>
        <a className="inline-block px-4 py-2 border rounded" href="/lessons/admin">
          Manage lessons
        </a>
      </div>
    </div>
  )
}
