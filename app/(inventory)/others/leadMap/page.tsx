"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Organized data by distance ranges
const distanceData = [
  {
    distance: "0-150km",
    airPercentage: 58,
    volumes: 47,
    warehouses: 1,
    directDispatch: 27,
  },
  {
    distance: "150-300km",
    airPercentage: 21,
    volumes: 29,
    warehouses: 1,
    directDispatch: 23,
  },
  {
    distance: "300-450km",
    airPercentage: 21,
    volumes: 11,
    warehouses: 2,
    directDispatch: 35,
  },
  {
    distance: "450km+",
    airPercentage: 0,
    volumes: 13,
    warehouses: 0,
    directDispatch: 14,
  },
]

// Data for individual metric analysis
const airData = [
  { range: "0-150km", value: 58, color: "#3b82f6" },
  { range: "150-300km", value: 21, color: "#60a5fa" },
  { range: "300-450km", value: 21, color: "#93c5fd" },
  { range: "450km+", value: 0, color: "#dbeafe" },
]

const volumeData = [
  { range: "0-150km", value: 47, color: "#10b981" },
  { range: "150-300km", value: 29, color: "#34d399" },
  { range: "300-450km", value: 11, color: "#6ee7b7" },
  { range: "450km+", value: 13, color: "#a7f3d0" },
]

const warehouseData = [
  { range: "0-150km", value: 1, color: "#f59e0b" },
  { range: "150-300km", value: 1, color: "#fbbf24" },
  { range: "300-450km", value: 2, color: "#fcd34d" },
  { range: "450km+", value: 0, color: "#fef3c7" },
]

const directDispatchData = [
  { range: "0-150km", value: 27, color: "#ef4444" },
  { range: "150-300km", value: 23, color: "#f87171" },
  { range: "300-450km", value: 35, color: "#fca5a5" },
  { range: "450km+", value: 14, color: "#fecaca" },
]

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

export default function LogisticsDashboard() {
  return (
    <div className="w-full p-6 space-y-6">

      {/* Header */}
      <div className="border border-gray-200 rounded-lg p-4">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-700 to-blue-700 font-display">
          Lead Map for Ulco- Analysis: DRAW! vs. Distance
        </h1>
      </div>

      {/* Key Metrics Overview - 4 cards */}
      <h2 className="text-lg font-semibold text-gray-800">Key Metrics Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="text-2xl font-bold text-blue-600">58%</div>
            <div className="text-sm text-gray-600">Max Air Percentage</div>
            <div className="text-xs text-gray-400 mt-1">0-150km range</div>
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="text-2xl font-bold text-green-600">47%</div>
            <div className="text-sm text-gray-600">Max Volume Share</div>
            <div className="text-xs text-gray-400 mt-1">0-150km range</div>
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="text-2xl font-bold text-orange-600">2</div>
            <div className="text-sm text-gray-600">Max Warehouses</div>
            <div className="text-xs text-gray-400 mt-1">300-450km range</div>
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="text-2xl font-bold text-red-600">35%</div>
            <div className="text-sm text-gray-600">Max Direct Dispatch</div>
            <div className="text-xs text-gray-400 mt-1">300-450km range</div>
          </div>
        </div>
      </div>

      {/* Individual Metric Charts */}
      <h2 className="text-lg font-semibold text-gray-800">Individual Metric Charts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Air Percentage Chart */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Air Percentage by Distance</p>
            <p className="text-xs text-gray-400 mb-2">% of total volume in distance slab</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={airData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Volume Distribution Chart */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Volume Distribution</p>
            <p className="text-xs text-gray-400 mb-2">% of total volume</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={volumeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ range, value }) => `${range}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {volumeData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Warehouse Distribution */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Warehouse Count by Distance</p>
            <p className="text-xs text-gray-400 mb-2">Number of warehouses</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={warehouseData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Direct Dispatch Chart */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Direct Dispatch Percentage</p>
            <p className="text-xs text-gray-400 mb-2">% of road volume in distance slab</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={directDispatchData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Comprehensive Analysis Charts */}
      <h2 className="text-lg font-semibold text-gray-800">Comprehensive Analysis</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Multi-metric Line Chart */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Trends Across Distance Ranges</p>
            <p className="text-xs text-gray-400 mb-2">All metrics comparison</p>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={distanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="distance" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
                <Line type="monotone" dataKey="airPercentage" stroke="#3b82f6" strokeWidth={2} name="Air %" dot={{ r: 4, fill: "#3b82f6", strokeWidth: 0 }} />
                <Line type="monotone" dataKey="volumes" stroke="#10b981" strokeWidth={2} name="Volumes %" dot={{ r: 4, fill: "#10b981", strokeWidth: 0 }} />
                <Line type="monotone" dataKey="directDispatch" stroke="#ef4444" strokeWidth={2} name="Direct Dispatch %" dot={{ r: 4, fill: "#ef4444", strokeWidth: 0 }} />
                <Line type="monotone" dataKey="warehouses" stroke="#f59e0b" strokeWidth={2} name="Warehouses" dot={{ r: 4, fill: "#f59e0b", strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparative Bar Chart */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-4">
            <p className="text-sm font-bold text-gray-900">Side-by-Side Comparison</p>
            <p className="text-xs text-gray-400 mb-2">All metrics by distance range</p>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={distanceData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="distance" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
                <Tooltip />
                <Legend iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="airPercentage" fill="#3b82f6" name="Air %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="volumes" fill="#10b981" name="Volumes %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="directDispatch" fill="#ef4444" name="Direct Dispatch %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="warehouses" fill="#f59e0b" name="Warehouses" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4">
          <p className="text-sm font-bold text-gray-900 mb-4">Key Insights & Recommendations</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-600 mb-2 text-sm">Air Transportation</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Highest air usage (58%) in 0-150km range</li>
                <li>• Equal usage (21%) in 150-300km and 300-450km ranges</li>
                <li>• No air transport beyond 450km</li>
                <li>• Opportunity to increase air usage in medium distances</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-600 mb-2 text-sm">Volume Distribution</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• 47% of volume concentrated in 0-150km range</li>
                <li>• Declining volume with increasing distance</li>
                <li>• 29% in 150-300km, only 11% in 300-450km</li>
                <li>• Focus on optimizing short-distance logistics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-600 mb-2 text-sm">Warehouse Strategy</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Single warehouse serves 0-300km ranges</li>
                <li>• Two warehouses needed for 300-450km range</li>
                <li>• No warehouse coverage beyond 450km</li>
                <li>• Consider additional warehouses for long distances</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-red-600 mb-2 text-sm">Direct Dispatch</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Peak direct dispatch (35%) in 300-450km range</li>
                <li>• Consistent 23-27% in shorter ranges</li>
                <li>• Lowest (14%) beyond 450km</li>
                <li>• Optimize direct dispatch for cost efficiency</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Framework Note */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="p-4">
          <p className="text-sm text-gray-700 text-center italic">
            The framework to be replicated for other plants based on applicability of levers
          </p>
        </div>
      </div>
    </div>
  )
}
