export default function Home() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Free Build — Learn Languages</h1>
        <p className="text-gray-600">A prototype to create lessons and practice with spaced repetition.</p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href="/dashboard" className="p-4 bg-white rounded shadow">
          <h2 className="font-semibold">Dashboard</h2>
          <p className="text-sm text-gray-500">View your progress and pick a lesson to study.</p>
        </a>

        <a href="/lessons" className="p-4 bg-white rounded shadow">
          <h2 className="font-semibold">Lessons</h2>
          <p className="text-sm text-gray-500">Browse and manage lessons (CRUD coming soon).</p>
        </a>
      </section>
    </div>
  )
}
