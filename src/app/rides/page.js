export default function RidesPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">Available Rides</h1>
        
        <a
          href="/rides/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
        >
          + Offer a Ride
        </a>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="From..."
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm flex-1 min-w-[140px] focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="To..."
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm flex-1 min-w-[140px] focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-gray-800 text-white px-5 py-2 rounded-lg text-sm hover:bg-gray-900 transition">
          Search
        </button>
      </div>

      {/* Ride cards */}
      <div className="grid gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <p className="font-medium text-gray-800">Lalitpur → Thamel</p>
              <p className="text-sm text-gray-500 mt-1">Tomorrow · 8:30 AM · 2 seats left</p>
              <p className="text-sm text-blue-600 mt-1">Offered by Anita Sharma</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
              Request
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}