export default function DashboardPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-800 mb-8">My Rides</h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Rides I'm driving */}
        <div>
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
            Rides I'm offering
          </h2>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <p className="font-medium text-gray-800">Lalitpur → Thamel</p>
            <p className="text-sm text-gray-500 mt-1">Tomorrow · 8:30 AM</p>
            <div className="flex gap-2 mt-3">
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">2 confirmed</span>
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">1 pending</span>
            </div>
          </div>
        </div>

        {/* Rides I've joined */}
        <div>
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
            Rides I've joined
          </h2>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <p className="font-medium text-gray-800">Bhaktapur → Baneshwor</p>
            <p className="text-sm text-gray-500 mt-1">Friday · 9:00 AM</p>
            <div className="mt-3">
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Confirmed</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}