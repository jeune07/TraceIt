'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { GetPackage, GetPackages } from '@/lib/utils'

export default function PackagesList() {
  const router = useRouter()
  const [packages, setPackages] = useState<GetPackages[]>([])
  const [loading, setLoading] = useState(true)
  const [searchId, setSearchId] = useState('')

  useEffect(() => {
    const token = sessionStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }
    // For now, we'll use mock data since we need to fetch packages
    // In a real app, you'd fetch from an endpoint
    setPackages([])
    setLoading(false)
  }, [router])

  const handleSearch = () => {
    if (searchId) {
      router.push(`/packages/${searchId}`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => router.push('/')}
                className="text-gray-600 hover:text-gray-900"
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Track Packages</h2>

          <div className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter Package ID"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600"
              >
                Track
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8">Loading packages...</div>
          ) : packages.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No packages found.</p>
              <p className="mt-2">Enter a Package ID to track a specific package.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="border rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
                  onClick={() => router.push(`/packages/${pkg.id}`)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Package ID: {pkg.id}</p>
                      <p className="text-gray-600">Destination: {pkg.destination}</p>
                      <p className="text-sm text-gray-500">ETA: {new Date(pkg.ETA).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-sm ${
                      pkg.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      pkg.status === 'transit' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {pkg.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}