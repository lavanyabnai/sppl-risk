"use client"

import { ScatterChart, XAxis, YAxis, ZAxis, Scatter, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"

// Sample data based on the chart - representing different routes
const routeData = [
  // High impact routes (red)
  { x: 80, y: 1.8, z: 150, impact: "high", name: "Route A" },
  { x: 120, y: 2.2, z: 200, impact: "high", name: "Route B" },
  { x: 350, y: 1.0, z: 180, impact: "high", name: "Route C" },
  { x: 450, y: 0.9, z: 120, impact: "high", name: "Route D" },
  { x: 500, y: 0.9, z: 100, impact: "high", name: "Route E" },
  { x: 700, y: 0.8, z: 140, impact: "high", name: "Route F" },

  // Regular routes (gray)
  { x: 50, y: 2.8, z: 80, impact: "normal", name: "Route G" },
  { x: 70, y: 2.5, z: 60, impact: "normal", name: "Route H" },
  { x: 90, y: 2.0, z: 90, impact: "normal", name: "Route I" },
  { x: 110, y: 1.8, z: 70, impact: "normal", name: "Route J" },
  { x: 130, y: 1.6, z: 85, impact: "normal", name: "Route K" },
  { x: 150, y: 1.4, z: 95, impact: "normal", name: "Route L" },
  { x: 180, y: 1.3, z: 75, impact: "normal", name: "Route M" },
  { x: 200, y: 1.2, z: 65, impact: "normal", name: "Route N" },
  { x: 250, y: 1.1, z: 110, impact: "normal", name: "Route O" },
  { x: 300, y: 1.0, z: 90, impact: "normal", name: "Route P" },
  { x: 320, y: 0.95, z: 80, impact: "normal", name: "Route Q" },
  { x: 380, y: 0.9, z: 70, impact: "normal", name: "Route R" },
  { x: 420, y: 0.85, z: 60, impact: "normal", name: "Route S" },
  { x: 480, y: 0.8, z: 55, impact: "normal", name: "Route T" },
  { x: 550, y: 0.75, z: 50, impact: "normal", name: "Route U" },
  { x: 600, y: 0.7, z: 45, impact: "normal", name: "Route V" },

  // Small volume routes
  { x: 100, y: 4.2, z: 25, impact: "normal", name: "Route W" },
  { x: 280, y: 1.6, z: 30, impact: "normal", name: "Route X" },
  { x: 320, y: 1.9, z: 20, impact: "normal", name: "Route Y" },
]

// Separate data by impact for different scatter series
const highImpactRoutes = routeData.filter((route) => route.impact === "high")
const normalRoutes = routeData.filter((route) => route.impact === "normal")

// Custom dot component for different bubble sizes and colors
const HighImpactDot = (props: any) => {
  const { cx, cy, payload } = props
  if (!payload || !cx || !cy) return null

  const radius = Math.max(8, Math.min(25, Math.sqrt(payload.z) * 1.2))

  return <circle cx={cx} cy={cy} r={radius} fill="#dc2626" fillOpacity={0.7} stroke="#dc2626" strokeWidth={2} />
}

const NormalDot = (props: any) => {
  const { cx, cy, payload } = props
  if (!payload || !cx || !cy) return null

  const radius = Math.max(6, Math.min(20, Math.sqrt(payload.z) * 1.0))

  return <circle cx={cx} cy={cy} r={radius} fill="#9ca3af" fillOpacity={0.6} stroke="#6b7280" strokeWidth={1} />
}

// Custom tooltip
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border rounded shadow-lg">
        <p className="font-semibold">{data.name}</p>
        <p className="text-sm">Distance: {data.x} km</p>
        <p className="text-sm">PTPK: {data.y.toFixed(2)} Rand/km/ton</p>
        <p className="text-sm">Volume: {data.z}</p>
        <p className="text-sm">Impact: {data.impact === "high" ? "Highest impact route" : "Regular route"}</p>
      </div>
    )
  }
  return null
}

export default function PTKPAnalysisChart() {
  return (
    <div className="w-full p-6 space-y-6">

      {/* Header */}
      <div className="border border-gray-200 rounded-lg p-4">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-700 to-blue-700 font-display">PTPK Analysis: Cost vs Distance</h1>
      </div>

      {/* Main Chart Card */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4">
          <p className="text-sm font-bold text-gray-900">PTPK Analysis: Cost vs Distance</p>
          <p className="text-xs text-gray-400 mb-4">Transportation cost efficiency by route distance and volume</p>

          <div className="relative">
            <ChartContainer
              className="h-[500px] w-full"
              config={{
                normal: { label: "Regular Routes", color: "#9ca3af" },
                high: { label: "High Impact Routes", color: "#dc2626" },
              }}
            >
              <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 60 }}>
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[0, 750]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  label={{ value: "Distance (Km)", position: "insideBottom", offset: -5, style: { fontSize: 13, fill: "#374151", fontWeight: 600 } }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[0, 5]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                  label={{ value: "PTPK Rand/km/ton", angle: -90, position: "insideLeft", style: { fontSize: 13, fill: "#374151", fontWeight: 600 } }}
                />
                <ZAxis type="number" dataKey="z" range={[50, 400]} />
                <Tooltip content={<CustomTooltip />} />

                {/* Normal routes */}
                <Scatter name="Regular Routes" data={normalRoutes} fill="#9ca3af" shape={<NormalDot />} />

                {/* High impact routes */}
                <Scatter name="High Impact Routes" data={highImpactRoutes} fill="#dc2626" shape={<HighImpactDot />} />
              </ScatterChart>
            </ChartContainer>

            {/* Trend line equation */}
            <div className="absolute bottom-16 right-8 bg-white/90 backdrop-blur-sm px-3 py-1.5 border border-gray-200 rounded-lg shadow-sm">
              <p className="text-sm font-mono text-gray-700">y = 8.1893x<sup>-0.372</sup></p>
            </div>

            {/* Custom legend */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 border border-gray-200 rounded-lg shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-gray-400 bg-gray-400 opacity-60"></div>
                  <span className="text-xs text-gray-600">Size of bubble = vol. of route</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-red-600 opacity-80"></div>
                  <span className="text-xs text-gray-600">Highest impact routes</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-gray-400 opacity-60"></div>
                  <span className="text-xs text-gray-600">Routes plotted on PTPK curve</span>
                </div>
              </div>
            </div>

            {/* Axis labels */}
            <div className="absolute bottom-2 left-20 text-sm font-semibold text-red-600">Bulk Dispatch</div>
            <div className="absolute bottom-2 right-20 text-sm font-semibold text-red-600">Lead</div>
          </div>
        </div>
      </div>

      {/* Data Summary */}
      <h2 className="text-lg font-semibold text-gray-800">Data Summary</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-red-600 mb-3">High Impact Routes</p>
            <div className="space-y-2">
              {highImpactRoutes.map((route, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-gray-700">{route.name}</span>
                  <span className="text-gray-600">
                    {route.x}km - {route.y} R/km/ton
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4 space-y-4">
            <div>
              <div className="text-lg font-bold text-red-600">{highImpactRoutes.length}</div>
              <div className="text-sm text-gray-600">Highest Impact Routes</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-600">0.7-4.2</div>
              <div className="text-sm text-gray-600">PTPK Range (Rand/km/ton)</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">750km</div>
              <div className="text-sm text-gray-600">Max Distance Coverage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4">
          <p className="text-sm font-bold text-gray-900 mb-4">Key Insights</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-red-600 mb-2 text-sm">Cost Efficiency Patterns</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Higher PTPK costs for shorter distances (bulk dispatch)</li>
                <li>• Cost efficiency improves with distance</li>
                <li>• Optimal cost range: 0.7-1.0 Rand/km/ton for long routes</li>
                <li>• Short routes (50-150km) show highest variability</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-600 mb-2 text-sm">Route Optimization</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• {highImpactRoutes.length} high-impact routes identified for priority optimization</li>
                <li>• Large volume routes show better cost efficiency</li>
                <li>• Trend follows power law: y = 8.1893x^(-0.372)</li>
                <li>• Focus on consolidating short-distance shipments</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
