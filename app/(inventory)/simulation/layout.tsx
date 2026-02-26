"use client"

import {
  Workflow,
  Link2,
  Globe,
  PackageCheck,
  Building2,
  Warehouse,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}

const sidebarMenu = [
  {
    id: 1,
    name: "Workflow Builder",
    icon: Workflow,
    to: "/simulation/work-bulider",
  },
  {
    id: 2,
    name: "Supply Chain Simulation",
    icon: Link2,
    to: "/simulation/supplyChain",
  },
  {
    id: 3,
    name: "International Supply Chain",
    icon: Globe,
    to: "/simulation/international",
  },
  {
    id: 4,
    name: "Inventory Policy",
    icon: PackageCheck,
    to: "/simulation/invPolicy",
  },
  {
    id: 5,
    name: "Distribution Center",
    icon: Building2,
    to: "/simulation/dc",
  },
  {
    id: 6,
    name: "Warehouse",
    icon: Warehouse,
    to: "/simulation/warehouse",
  },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="mt-6">
      <div className="fixed w-[70px] border-r">
        <nav aria-label="Sidebar" className="h-screen py-2">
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

      <div className="pl-[56px] mx-4">
        {children}
      </div>
    </div>
  )
}
