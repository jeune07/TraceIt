'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { GetPackage } from '@/lib/utils'

export default function PackageDetails({ params }: { params: Promise<{ packageId: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [packageData, setPackageData] = useState<GetPackage>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    const token = sessionStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }
    fetchPackageDetails()
  }, [resolvedParams.packageId])

  const fetchPackageDetails = async () => {
    try {
      const response = await fetch(`/api/package/${resolvedParams.packageId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setPackageData(data)
      } else {
        setError('Package not found')
      }
    } catch (err) {
      setError('Failed to fetch package details ' + err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (newStatus: string) => {
    setUpdating(true)
    if (newStatus === 'canceled') {
      try {
        const response = await fetch(`/api/package/${resolvedParams.packageId}`, {
        method: 'PUT'
        })
        if (response.ok) {
          await fetchPackageDetails()
        } else {
          setError('Failed to update package status')
        }
      } catch (err) {
        setError('Failed to update package status ' + err)
      } finally {
        setUpdating(false)
      } 
    } else {
      try {
        const response = await fetch(`/api/package/delivered/${resolvedParams.packageId}`, {
        method: 'PUT'
        })
        if (response.ok) {
          await fetchPackageDetails()
        } else {
          setError('Failed to update package status')
        }
      } catch (err) {
        setError('Failed to update package status ' + err)
      } finally {
        setUpdating(false)
      } 
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-semibold">Loading package details...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <button
                  onClick={() => router.push('/packages')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  ← Back to Packages
                </button>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center py-8 text-red-600">
              <p className="text-xl">{error}</p>
              <button
                onClick={() => router.push('/packages')}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Back to Packages
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => router.push('/packages')}
                className="text-gray-600 hover:text-gray-900"
              >
                ← Back to Packages
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold">Package Details</h2>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              packageData?.status?.arrived ? 'bg-green-100 text-green-800' :
              packageData?.status?.transit ? 'bg-yellow-100 text-yellow-800' :
              packageData?.status?.canceled ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {packageData?.status?.arrived ? 'Delivered' :
               packageData?.status?.transit ? 'In Transit' :
               packageData?.status?.canceled ? 'Canceled' : 'Pending'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-3">Package Information</h3>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-600">Package ID:</span>
                  <p className="font-mono text-sm bg-gray-100 p-2 rounded mt-1">{resolvedParams.packageId}</p>
                </div>
                <div>
                  <span className="text-gray-600">Weight:</span>
                  <p className="font-semibold">{packageData?.weight} kg</p>
                </div>
                <div>
                  <span className="text-gray-600">Fragile:</span>
                  <p className="font-semibold">{packageData?.fragile ? 'Yes ⚠️' : 'No'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Notes:</span>
                  <p className="font-semibold">{packageData?.notes || 'No notes'}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Delivery Information</h3>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-600">Origin:</span>
                  <p className="font-semibold">{packageData?.origin?.name || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Current Location:</span>
                  <p className="font-semibold">{packageData?.location?.name || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Destination:</span>
                  <p className="font-semibold">{packageData?.destination?.name || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Dispatch Date:</span>
                  <p className="font-semibold">
                    {packageData?.dispatchDate ? new Date(packageData.dispatchDate).toLocaleString() : 'N/A'}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">ETA:</span>
                  <p className="font-semibold">
                    {packageData?.ETA ? new Date(packageData.ETA).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t">
            <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
            <div className="flex gap-4">
              {!packageData?.status?.arrived && !packageData?.status?.canceled && (
                <>
                  <button
                    onClick={() => handleStatusUpdate('delivered')}
                    disabled={updating}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    Mark as Delivered
                  </button>
                  <button
                    onClick={() => handleStatusUpdate('canceled')}
                    disabled={updating}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
                  >
                    Cancel Package
                  </button>
                </>
              )}
              <button
                onClick={() => window.print()}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Print Details
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}