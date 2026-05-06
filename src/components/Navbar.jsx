'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        
        <Link href="/" className="text-xl font-bold text-blue-600">
          OfficeRide
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/rides" className="hover:text-blue-600 transition">Find a Ride</Link>
          <Link href="/rides/new" className="hover:text-blue-600 transition">Offer a Ride</Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition">My Rides</Link>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
            Sign In
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-sm text-gray-600 px-2">
          <Link href="/rides" onClick={() => setMenuOpen(false)}>Find a Ride</Link>
          <Link href="/rides/new" onClick={() => setMenuOpen(false)}>Offer a Ride</Link>
          <Link href="/dashboard" onClick={() => setMenuOpen(false)}>My Rides</Link>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full">
            Sign In
          </button>
        </div>
      )}
    </nav>
  )
}