"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet"
import { divIcon } from "leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

interface CustomerData {
  id: string
  name: string
  coordinates: [number, number]
  profit: number
}

// Generate sample customer data across the US
const generateCustomerData = (): CustomerData[] => {
  const customers: CustomerData[] = []

  // Generate customers across the US
  for (let i = 0; i < 150; i++) {
    // US mainland rough boundaries
    const lat = 25 + Math.random() * 24 // 25 to 49 degrees latitude
    const lng = -125 + Math.random() * 65 // -125 to -60 degrees longitude

    // Assign profit values - mostly yellow (0-10K), some red (<0), fewer green (>10K)
    let profit
    const rand = Math.random()
    if (rand < 0.15) {
      // 15% are loss-making
      profit = -Math.random() * 15000 - 1000
    } else if (rand < 0.85) {
      // 70% are low-profit
      profit = Math.random() * 10000
    } else {
      // 15% are high-profit
      profit = 10000 + Math.random() * 20000
    }

    customers.push({
      id: `customer_${i}`,
      name: `CZ_US_${getRandomCity()}`,
      coordinates: [lat, lng],
      profit: profit,
    })
  }

  return customers
}

// Helper function to generate random city names
function getRandomCity(): string {
  const cities = [
    "Atlanta",
    "Boston",
    "Chicago",
    "Dallas",
    "Denver",
    "Houston",
    "LosAngeles",
    "Miami",
    "Minneapolis",
    "NewYork",
    "Phoenix",
    "Portland",
    "SanFrancisco",
    "Seattle",
    "Cincinnati",
    "Orlando",
    "Detroit",
    "SanDiego",
    "Philadelphia",
    "Austin",
  ]
  return cities[Math.floor(Math.random() * cities.length)]
}

const customerData = generateCustomerData()

// Create custom icons for different profit levels
const createCustomIcon = (profit: number, isSelected = false) => {
  let color = "#22c55e" // Default green for >10K

  if (profit < 0) {
    color = "#ef4444" // Red for loss
  } else if (profit < 10000) {
    color = "#eab308" // Yellow for 0-10K
  }

  const size = Math.max(8, Math.min(16, 8 + Math.abs(profit) / 2000))
  const borderWidth = isSelected ? 3 : 2
  const borderColor = isSelected ? "#2563eb" : "#ffffff"

  return divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: ${size}px; 
        height: ${size}px; 
        background-color: ${color}; 
        border: ${borderWidth}px solid ${borderColor}; 
        border-radius: 50%; 
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

function MapClickHandler({ onMapClick }: { onMapClick: () => void }) {
  useMapEvents({
    click: () => {
      onMapClick()
    },
  })
  return null
}

export default function ProfitableCustomersMap() {
  const [isClient, setIsClient] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleCustomerClick = (customer: CustomerData) => {
    setSelectedCustomer(customer)
  }

  const handleMapClick = () => {
    setSelectedCustomer(null)
  }

  if (!isClient) {
    return (
      <div className="h-64 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-sm text-gray-600">Loading map...</div>
      </div>
    )
  }

  return (
    <div className="h-64 relative">
      <MapContainer
        center={[39.8283, -98.5795]} // Center of USA
        zoom={4}
        minZoom={3}
        maxZoom={8}
        style={{ height: "100%", width: "100%" }}
        className="rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onMapClick={handleMapClick} />

        {/* Render customer markers */}
        {customerData.map((customer) => (
          <Marker
            key={customer.id}
            position={customer.coordinates}
            icon={createCustomIcon(customer.profit, selectedCustomer?.id === customer.id)}
            eventHandlers={{
              click: (e) => {
                e.originalEvent.stopPropagation()
                handleCustomerClick(customer)
              },
            }}
          />
        ))}
      </MapContainer>

      {/* Selected customer info panel */}
      {selectedCustomer && (
        <div className="absolute top-2 left-2 bg-white/95 backdrop-blur rounded-lg p-3 shadow-lg z-[1000] max-w-xs">
          <h4 className="font-medium text-gray-800 mb-1">{selectedCustomer.name}</h4>
          <div className="text-sm text-gray-600">
            Profit:
            <span className={`ml-1 font-medium ${selectedCustomer.profit < 0 ? "text-red-600" : "text-green-600"}`}>
              {selectedCustomer.profit.toLocaleString("en-US", {
                style: "decimal",
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg z-[1000]">
        <h4 className="text-xs font-medium text-gray-700 mb-2">Profit</h4>
        <div className="space-y-1">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            <span className="text-xs text-gray-700">&lt;0</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
            <span className="text-xs text-gray-700">0-10K</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            <span className="text-xs text-gray-700">&gt;10K</span>
          </div>
        </div>
      </div>
    </div>
  )
}
