'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
    } else {
      router.push('/login')
    }
  }, [router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">TraceIt - Package Tracking System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/packages/create')}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Create Package
              </button>
              <button
                onClick={() => router.push('/packages')}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                View Packages
              </button>
              <button
                onClick={() => router.push('/location')}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Location Management
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem('token')
                  router.push('/login')
                }}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-2">Total Packages</h2>
              <p className="text-3xl font-bold text-blue-600">--</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-2">In Transit</h2>
              <p className="text-3xl font-bold text-yellow-600">--</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-2">Delivered</h2>
              <p className="text-3xl font-bold text-green-600">--</p>
            </div>
          </div>

          <div className="mt-8 bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => router.push('/packages/create')}
                className="p-4 border-2 border-blue-500 rounded-lg hover:bg-blue-50 transition"
              >
                <h3 className="font-semibold text-blue-600">Create New Package</h3>
                <p className="text-gray-600 text-sm mt-1">Register a new package for delivery</p>
              </button>
              <button
                onClick={() => router.push('/packages')}
                className="p-4 border-2 border-green-500 rounded-lg hover:bg-green-50 transition"
              >
                <h3 className="font-semibold text-green-600">Track Package</h3>
                <p className="text-gray-600 text-sm mt-1">View and track existing packages</p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}