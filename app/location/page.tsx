'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { GetPackagess, Location } from '@/lib/utils'

export default function LocationManagement() {
  const router = useRouter()
  const [currentLocation, setCurrentLocation] = useState('')
  const [locations, setLocations] = useState<Location[]>([])
  const [packages, setPackages] = useState<GetPackagess[]>([])
  const [selectedPackage, setSelectedPackage] = useState<GetPackagess | null>(null)
  const [targetLocation, setTargetLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = sessionStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }
  }, [router])

  const fetchLocationData = async () => {
    if (!currentLocation) return

    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`/api/route/${currentLocation}`, {
        headers: {
          'Authorization': `Bearer ${sessionStorage.getItem('token')}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setLocations(data.locations || [])
        setPackages(data.packages || [])
      } else {
        setError('Failed to fetch location data')
      }
    } catch (err) {
      setError('An error occurred while fetching data')
    } finally {
      setLoading(false)
    }
  }

  const handleTransferPackage = async () => {
    if (!selectedPackage || !targetLocation) {
      setError('Please select a package and destination')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/route/package/${selectedPackage.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('token')}`
        },
        body: JSON.stringify({
          notes: selectedPackage.notes,
          destinationId: selectedPackage.destinationId,
          statusId: selectedPackage.statusId,
          locationId: targetLocation
        })
      })

      if (response.ok) {
        // Refresh the data
        await fetchLocationData()
        setSelectedPackage(null)
        setTargetLocation('')
        alert('Package transferred successfully!')
      } else {
        setError('Failed to transfer package')
      }
    } catch (err) {
      setError('An error occurred during transfer')
    } finally {
      setLoading(false)
    }
  }

  // Mock locations for initial selection
  const allLocations = [
    { id: 'loc1', name: 'Main Post Office' },
    { id: 'loc2', name: 'North Branch' },
    { id: 'loc3', name: 'South Branch' },
    { id: 'loc4', name: 'East Branch' },
    { id: 'loc5', name: 'West Branch' }
  ]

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
          <h2 className="text-2xl font-bold mb-6">Location Management</h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {/* Location Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">
              Select Your Current Location
            </label>
            <div className="flex gap-2">
              <select
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose location...</option>
                {allLocations.map(loc => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
              <button
                onClick={fetchLocationData}
                disabled={!currentLocation || loading}
                className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
              >
                Load Packages
              </button>
            </div>
          </div>

          {packages.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Packages at Current Location */}
              <div>
                <h3 className="font-semibold text-lg mb-4">
                  Packages at Current Location ({packages.length})
                </h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`border rounded-lg p-3 cursor-pointer transition ${
                        selectedPackage?.id === pkg.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedPackage(pkg)}
                    >
                      <p className="font-mono text-sm text-gray-600">ID: {pkg.id.substring(0, 8)}...</p>
                      <p className="text-sm mt-1">Notes: {pkg.notes || 'No notes'}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Destination ID: {pkg.destinationId.substring(0, 8)}...
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transfer Section */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Transfer Package</h3>
                
                {selectedPackage ? (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <p className="font-semibold mb-3">Selected Package:</p>
                    <p className="text-sm text-gray-600 font-mono mb-2">
                      ID: {selectedPackage.id.substring(0, 12)}...
                    </p>
                    
                    <label className="block text-gray-700 font-bold mb-2 mt-4">
                      Transfer to Location:
                    </label>
                    <select
                      value={targetLocation}
                      onChange={(e) => setTargetLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                    >
                      <option value="">Select destination...</option>
                      {locations.map(loc => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>

                    <div className="flex gap-2">
                      <button
                        onClick={handleTransferPackage}
                        disabled={!targetLocation || loading}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:opacity-50"
                      >
                        Transfer Package
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPackage(null)
                          setTargetLocation('')
                        }}
                        className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="border rounded-lg p-8 text-center text-gray-500">
                    Select a package to transfer
                  </div>
                )}
              </div>
            </div>
          )}

          {currentLocation && !loading && packages.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No packages at this location
            </div>
          )}
        </div>
      </main>
    </div>
  )
}