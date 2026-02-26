import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import ControlTab from "@/components/warehouse/control/controlTab";
import OperationalTab from "@/components/warehouse/operationalTab";
import CostTab from "@/components/warehouse/cost/CostTab";
import BenchmarkTab from "@/components/warehouse/bench/benchmarkTab";





export default function WarehouseAnalysisPage() {
  return (
    <Tabs defaultValue="controlTower">
      <TabsList>
        <TabsTrigger value="controlTower">Control Tower</TabsTrigger>
        <TabsTrigger value="operations">Operations Metrics</TabsTrigger>
        <TabsTrigger value="cost">Cost Metrics</TabsTrigger>
        <TabsTrigger value="benchmark">Benchmark</TabsTrigger>
      </TabsList>
      <TabsContent value="controlTower">
        <ControlTab />
      </TabsContent>
      <TabsContent value="operations">
        <OperationalTab />
      </TabsContent>
      <TabsContent value="cost">
        <CostTab />
      </TabsContent>
      <TabsContent value="benchmark">
        <BenchmarkTab />
      </TabsContent>
    </Tabs>
  )
}