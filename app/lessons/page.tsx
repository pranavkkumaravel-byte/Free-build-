import prisma from '../../lib/prisma'

export default async function LessonsPage() {
  const lessons = await prisma.lesson.findMany({ take: 20 })

  return (
    <div>
      <h1 className="text-2xl font-bold">Lessons</h1>
      <div className="mt-4 grid gap-4">
        {lessons.map((l) => (
          <a key={l.id} href={`/lessons/${l.id}`} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{l.title}</h3>
            <p className="text-sm text-gray-500">{l.description}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
