export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-600">Your learning progress will appear here.</p>

      <div className="mt-6 p-4 bg-white rounded shadow">
        <h3 className="font-semibold">Quick start</h3>
        <ol className="list-decimal list-inside text-sm text-gray-700">
          <li>Create or select a language</li>
          <li>Open a lesson and start practicing</li>
          <li>Review items surfaced by SRS</li>
        </ol>
      </div>
    </div>
  )
}
