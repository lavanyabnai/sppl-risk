"use client"

import {
  BarChart3,
  Database,
  Map,
  GitBranch,
  Play,
  Bot,
  Settings
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

const sidebarMenu = [
  {
    id: 1,
    name: "Network View",
    icon: Map,
    to: "/risk/map",
  },
  {
    id: 3,
    name: "Product Flow",
    icon: GitBranch,
    to: "/risk/productFlow",
  },
  {
    id: 4,
    name: "Master Data",
    icon: Database,
    to: "/risk/analysis",
  },
  {
    id: 5,
    name: "Run Scenario",
    icon: Play,
    to: "/risk/runScenario",
  },
  {
    id: 6,
    name: "Results Dashboard",
    icon: BarChart3,
    to: "/risk/resultDashboard",
  },
  {
    id: 7,
    name: "Command Center",
    icon: Bot,
    to: "/risk/command-center",
  },
  {
    id: 8,
    name: "Settings",
    icon: Settings,
    to: "/risk/settings",
  },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex h-[calc(100vh-60px)]">
      <div className="w-[70px] shrink-0 border-r overflow-y-auto">
        <nav aria-label="Sidebar" className="py-2">
          <div className="flex flex-col space-y-1 px-2">
            {sidebarMenu.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.to
              return (
                <Link
                  key={item.id}
                  href={item.to}
                  prefetch={true}
                  className={classNames(
                    isActive ? "text-sky-500" : "text-slate-600 hover:text-slate-900",
                    "group flex flex-col items-center rounded-md p-2 overflow-x-hidden"
                  )}
                >
                  <div
                    className={classNames(
                      "flex h-12 w-12 items-center justify-center rounded-md",
                      isActive ? "bg-sky-50 text-sky-500" : "text-slate-600 group-hover:text-slate-900"
                    )}
                  >
                    <Icon className="size-7" />
                  </div>
                  <span className="mt-1 text-center text-[12px] font-medium">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  )
}
