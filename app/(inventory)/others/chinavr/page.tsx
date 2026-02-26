"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ParametersTab from "@/components/china-vr-transport-costing/parameters-tab"
import ResultsTab from "@/components/china-vr-transport-costing/results-tab"
import AnalyticsTab from "@/components/china-vr-transport-costing/analytics-tab"
import OptimizationTab from "@/components/china-vr-transport-costing/optimization-tab"
import { useTransportCalculations } from "@/hooks/use-transport-calculations"

export default function ChinaTransportCostingPage() {
  // State management
  const [selectedRoute, setSelectedRoute] = useState("Qingdao-QingdaoPort")
  const [selectedTruck, setSelectedTruck] = useState("medium")
  const [selectedContainer, setSelectedContainer] = useState("40ft")
  const [vrQuantity, setVrQuantity] = useState(1000)
  const [annualTrips, setAnnualTrips] = useState(100)
  const [utilization, setUtilization] = useState(70)
  const [backhaul, setBackhaul] = useState(30)
  const [activeTab, setActiveTab] = useState("parameters")

  // Calculations hook
  const calculations = useTransportCalculations({
    selectedRoute,
    selectedTruck,
    selectedContainer,
    vrQuantity,
    annualTrips,
    utilization,
    backhaul,
  })

  const parameters = {
    selectedRoute,
    setSelectedRoute,
    selectedTruck,
    setSelectedTruck,
    selectedContainer,
    setSelectedContainer,
    vrQuantity,
    setVrQuantity,
    annualTrips,
    setAnnualTrips,
    utilization,
    setUtilization,
    backhaul,
    setBackhaul,
  }

  return (
    <div className="w-full p-4">
      <div>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">China VR Transport Costing Calculator</h1>
          <p className="text-lg text-gray-600">
            Comprehensive transportation cost analysis for VR headset logistics from factory to port
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="parameters">Parameters</TabsTrigger>
            <TabsTrigger value="results">Cost Results</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="optimization">Optimization</TabsTrigger>
          </TabsList>

          <TabsContent value="parameters">
            <ParametersTab parameters={parameters} calculations={calculations} />
          </TabsContent>

          <TabsContent value="results">
            <ResultsTab calculations={calculations} annualTrips={annualTrips} />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsTab
              calculations={calculations}
              selectedTruck={selectedTruck}
              annualTrips={annualTrips}
              utilization={utilization}
              backhaul={backhaul}
            />
          </TabsContent>

          <TabsContent value="optimization">
            <OptimizationTab calculations={calculations} annualTrips={annualTrips} backhaul={backhaul} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
