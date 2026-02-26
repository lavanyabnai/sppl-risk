"use client"

import Link from "next/link"
import {
  Map,
  BarChart3,
  Warehouse,
  Truck,
  Globe,
  Flag,
  LayoutDashboard,
  Package,
  ArrowRight,
} from "lucide-react"

const modules = [
  {
    name: "Network View",
    description: "Visualize logistics networks with DRAW vs. Distance analysis across distance ranges.",
    icon: Map,
    href: "/others/leadMap",
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-200",
    tag: "Analytics",
  },
  {
    name: "PTKP Analysis",
    description: "Analyze transportation cost efficiency (Rand/km/ton) by route distance and volume.",
    icon: BarChart3,
    href: "/others/ptpk",
    color: "from-violet-500 to-violet-600",
    bgLight: "bg-violet-50",
    textColor: "text-violet-600",
    borderColor: "border-violet-200",
    tag: "Cost Analysis",
  },
  {
    name: "Warehouse Costing",
    description: "Model warehouse costs with volume drivers, location factors, and process optimization.",
    icon: Warehouse,
    href: "/others/kpi",
    color: "from-amber-500 to-amber-600",
    bgLight: "bg-amber-50",
    textColor: "text-amber-600",
    borderColor: "border-amber-200",
    tag: "Costing",
  },
  {
    name: "Logistics Dashboard",
    description: "Comprehensive logistics operations dashboard with fleet and performance metrics.",
    icon: LayoutDashboard,
    href: "/others/logi",
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    tag: "Dashboard",
  },
  {
    name: "Transport Costing",
    description: "USA domestic freight cost calculator with ATRI 2024 benchmarks and BLS labor data.",
    icon: Truck,
    href: "/others/transportCost",
    color: "from-rose-500 to-rose-600",
    bgLight: "bg-rose-50",
    textColor: "text-rose-600",
    borderColor: "border-rose-200",
    tag: "USA",
  },
  {
    name: "China VR Transport",
    description: "VR headset logistics costing from factory to port with route optimization analysis.",
    icon: Globe,
    href: "/others/chinavr",
    color: "from-cyan-500 to-cyan-600",
    bgLight: "bg-cyan-50",
    textColor: "text-cyan-600",
    borderColor: "border-cyan-200",
    tag: "China",
  },
  {
    name: "US Transport Analysis",
    description: "Executive, operations, service, loading efficiency, and cost analysis dashboards.",
    icon: Flag,
    href: "/others/transAnalysis",
    color: "from-indigo-500 to-indigo-600",
    bgLight: "bg-indigo-50",
    textColor: "text-indigo-600",
    borderColor: "border-indigo-200",
    tag: "Analysis",
  },
  {
    name: "Warehouse Analysis",
    description: "Control tower, operations metrics, cost metrics, and industry benchmarking.",
    icon: Package,
    href: "/others/warehouseAnalysis",
    color: "from-teal-500 to-teal-600",
    bgLight: "bg-teal-50",
    textColor: "text-teal-600",
    borderColor: "border-teal-200",
    tag: "Warehouse",
  },
]

export default function OthersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Analytics & Tools
          </h1>
          <p className="mt-2 text-base text-slate-500 max-w-2xl">
            Explore logistics, transportation costing, warehouse analytics, and network optimization modules.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className={`group relative flex flex-col rounded-xl border ${mod.borderColor} bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1 hover:border-transparent`}
              >
                {/* Tag */}
                <span
                  className={`self-start text-[11px] font-semibold uppercase tracking-wider ${mod.textColor} ${mod.bgLight} px-2.5 py-0.5 rounded-full mb-4`}
                >
                  {mod.tag}
                </span>

                {/* Icon */}
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${mod.color} text-white shadow-sm mb-4`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                  {mod.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed flex-1">
                  {mod.description}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-slate-400 group-hover:text-slate-700 transition-colors">
                  Open
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
