"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Sample Gantt chart data
const ganttData = [
  {
    id: 1,
    vessel: "Container Ship A",
    route: "Shanghai → Los Angeles",
    timeline: [
      { start: 13350, end: 13355, type: "service", status: "In service" },
      {
        start: 13355,
        end: 13365,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13365, end: 13368, type: "storm", status: "Sailing (storm)" },
      {
        start: 13368,
        end: 13380,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13380, end: 13385, type: "service", status: "In service" },
      {
        start: 13385,
        end: 13400,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13400, end: 13403, type: "storm", status: "Sailing (storm)" },
      {
        start: 13403,
        end: 13420,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13420, end: 13425, type: "service", status: "In service" },
      {
        start: 13425,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 2,
    vessel: "Cargo Ship B",
    route: "Ningbo → Long Beach",
    timeline: [
      { start: 13352, end: 13357, type: "service", status: "In service" },
      {
        start: 13357,
        end: 13370,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13370, end: 13375, type: "storm", status: "Sailing (storm)" },
      {
        start: 13375,
        end: 13390,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13390, end: 13395, type: "service", status: "In service" },
      {
        start: 13395,
        end: 13410,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13410, end: 13415, type: "storm", status: "Sailing (storm)" },
      {
        start: 13415,
        end: 13435,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13435, end: 13440, type: "service", status: "In service" },
      {
        start: 13440,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 3,
    vessel: "Bulk Carrier C",
    route: "Shenzhen → Seattle",
    timeline: [
      { start: 13348, end: 13353, type: "service", status: "In service" },
      {
        start: 13353,
        end: 13368,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13368, end: 13372, type: "storm", status: "Sailing (storm)" },
      {
        start: 13372,
        end: 13385,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13385, end: 13390, type: "service", status: "In service" },
      {
        start: 13390,
        end: 13405,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13405, end: 13408, type: "storm", status: "Sailing (storm)" },
      {
        start: 13408,
        end: 13425,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13425, end: 13430, type: "service", status: "In service" },
      {
        start: 13430,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 4,
    vessel: "Tanker D",
    route: "Dalian → Oakland",
    timeline: [
      { start: 13351, end: 13356, type: "service", status: "In service" },
      {
        start: 13356,
        end: 13372,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13372, end: 13376, type: "storm", status: "Sailing (storm)" },
      {
        start: 13376,
        end: 13388,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13388, end: 13393, type: "service", status: "In service" },
      {
        start: 13393,
        end: 13408,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13408, end: 13412, type: "storm", status: "Sailing (storm)" },
      {
        start: 13412,
        end: 13428,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13428, end: 13433, type: "service", status: "In service" },
      {
        start: 13433,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 5,
    vessel: "RoRo Ship E",
    route: "Tianjin → Tacoma",
    timeline: [
      { start: 13349, end: 13354, type: "service", status: "In service" },
      {
        start: 13354,
        end: 13369,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13369, end: 13373, type: "storm", status: "Sailing (storm)" },
      {
        start: 13373,
        end: 13387,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13387, end: 13392, type: "service", status: "In service" },
      {
        start: 13392,
        end: 13407,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13407, end: 13411, type: "storm", status: "Sailing (storm)" },
      {
        start: 13411,
        end: 13427,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13427, end: 13432, type: "service", status: "In service" },
      {
        start: 13432,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 6,
    vessel: "Feeder Ship F",
    route: "Qingdao → Portland",
    timeline: [
      { start: 13350, end: 13355, type: "service", status: "In service" },
      {
        start: 13355,
        end: 13371,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13371, end: 13375, type: "storm", status: "Sailing (storm)" },
      {
        start: 13375,
        end: 13389,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13389, end: 13394, type: "service", status: "In service" },
      {
        start: 13394,
        end: 13409,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13409, end: 13413, type: "storm", status: "Sailing (storm)" },
      {
        start: 13413,
        end: 13429,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13429, end: 13434, type: "service", status: "In service" },
      {
        start: 13434,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 7,
    vessel: "ULCV G",
    route: "Xiamen → Vancouver",
    timeline: [
      { start: 13352, end: 13357, type: "service", status: "In service" },
      {
        start: 13357,
        end: 13373,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13373, end: 13377, type: "storm", status: "Sailing (storm)" },
      {
        start: 13377,
        end: 13391,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13391, end: 13396, type: "service", status: "In service" },
      {
        start: 13396,
        end: 13411,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13411, end: 13415, type: "storm", status: "Sailing (storm)" },
      {
        start: 13415,
        end: 13431,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13431, end: 13436, type: "service", status: "In service" },
      {
        start: 13436,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
  {
    id: 8,
    vessel: "Multi-purpose H",
    route: "Guangzhou → San Francisco",
    timeline: [
      { start: 13348, end: 13353, type: "service", status: "In service" },
      {
        start: 13353,
        end: 13369,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13369, end: 13373, type: "storm", status: "Sailing (storm)" },
      {
        start: 13373,
        end: 13386,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13386, end: 13391, type: "service", status: "In service" },
      {
        start: 13391,
        end: 13406,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13406, end: 13410, type: "storm", status: "Sailing (storm)" },
      {
        start: 13410,
        end: 13426,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
      { start: 13426, end: 13431, type: "service", status: "In service" },
      {
        start: 13431,
        end: 13445,
        type: "sailing",
        status: "Sailing (normal conditions)",
      },
    ],
  },
];

const timeRange = { min: 13350, max: 13445 };
const totalWidth = timeRange.max - timeRange.min;

function GanttChart() {
  const getBarColor = (type: string) => {
    switch (type) {
      case "service":
        return "#F5E6A3"; // Yellow/beige for in service
      case "sailing":
        return "#22C55E"; // Green for normal sailing
      case "storm":
        return "#A855F7"; // Purple for storm sailing
      default:
        return "#E5E7EB";
    }
  };

  const getBarPosition = (start: number, end: number) => {
    const left = ((start - timeRange.min) / totalWidth) * 100;
    const width = ((end - start) / totalWidth) * 100;
    return { left: `${left}%`, width: `${width}%` };
  };

  // Generate time labels
  const timeLabels: number[] = [];
  for (let i = timeRange.min; i <= timeRange.max; i += 5) {
    timeLabels.push(i);
  }

  return (
    <div className="h-full bg-slate-800 p-4 rounded-lg">
      <div className="h-full bg-yellow-100 rounded border-2 border-slate-600 relative overflow-hidden">
        {/* Time axis */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-slate-700 flex items-center justify-between px-4 text-white text-xs">
          {timeLabels.map((time) => (
            <span key={time} className="text-xs">
              {time.toLocaleString()}
            </span>
          ))}
        </div>

        {/* Grid lines */}
        <div className="absolute inset-0 bottom-8">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute left-0 right-0 border-b border-yellow-200"
              style={{ top: `${(i / 19) * 100}%` }}
            />
          ))}
          {timeLabels.map((time, index) => (
            <div
              key={time}
              className="absolute top-0 bottom-0 border-l border-yellow-200"
              style={{ left: `${(index / (timeLabels.length - 1)) * 100}%` }}
            />
          ))}
        </div>

        {/* Gantt bars */}
        <div className="absolute inset-0 bottom-8 p-2">
          {ganttData.map((vessel, vesselIndex) => (
            <div
              key={vessel.id}
              className="relative h-12 mb-1"
              style={{ top: `${(vesselIndex / ganttData.length) * 100}%` }}
            >
              {/* Vessel label */}
              <div className="absolute left-2 top-1 text-xs font-medium text-slate-700 z-10">
                {vessel.vessel}
              </div>

              {/* Timeline bars */}
              {vessel.timeline.map((segment, segmentIndex) => {
                const position = getBarPosition(segment.start, segment.end);
                return (
                  <div
                    key={segmentIndex}
                    className="absolute top-0 h-8 rounded-sm border border-slate-400"
                    style={{
                      ...position,
                      backgroundColor: getBarColor(segment.type),
                    }}
                    title={`${segment.status}: ${segment.start} - ${segment.end}`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="absolute bottom-10 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-3 bg-yellow-200 border border-slate-400 rounded-sm"></div>
            <span>In service</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-3 bg-green-500 border border-slate-400 rounded-sm"></div>
            <span>Sailing (normal conditions)</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-3 bg-purple-500 border border-slate-400 rounded-sm"></div>
            <span>Sailing (storm)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LogisticsGanttRoute() {
  return (
    <div className="pt-4 pl-4">
      {/* Header - Supply Chain Simulation Style */}
      <div className="bg-blue-50  rounded-lg p-6 mb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-blue-600">
            Logistics Configuration & Vessel Timeline
          </h1>
        </div>
      </div>
      <Card className="">
        <CardHeader>
          <CardTitle className="text-lg">Vessel Timeline</CardTitle>
        </CardHeader>
        <CardContent className="">
          <div>
            <iframe
              width="100%"
              height="650"
              allow="fullscreen"
              src="https://cloud.anylogic.com/assets/embed?modelId=1247ae62-bbd6-4ee6-b0d2-b67025c81cf5"
            ></iframe>
          </div>
        </CardContent>
      </Card>
      {/* Main Content - Logistics Config Left, Gantt Chart Right */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Logistics Configuration */}
        <Card className="h-[500px]">
          <CardHeader>
            <CardTitle className="text-lg">Route Configuration</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px] overflow-y-auto">
            <Tabs defaultValue="origin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="origin" className="text-sm">
                  Origin
                </TabsTrigger>
                <TabsTrigger value="destination" className="text-sm">
                  Destination
                </TabsTrigger>
              </TabsList>

              <TabsContent value="origin" className="space-y-6">
                {/* Origin Header Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Origin Configuration
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Select defaultValue="china">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="china">
                          <div className="flex items-center gap-2">
                            <span>🇨🇳</span>
                            <span>China</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="city">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="city">City</SelectItem>
                        <SelectItem value="shanghai">Shanghai</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="port">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Port" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="port">Port</SelectItem>
                        <SelectItem value="shanghai-port">
                          Shanghai Port
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Origin Configuration Grid */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Region
                      </Label>
                      <Input
                        className="h-7 text-xs"
                        defaultValue="Asia Pacific"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Min. backhaul distance
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="30%" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Currency
                      </Label>
                      <Select defaultValue="container">
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="container">
                            Container / Pallets...
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Max. backhaul distance
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="30%" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance measure
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="km" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Truck utilization on line haul in LTL
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Road toll
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="0.5" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Max backhaul discount
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Toll proportion
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="20%" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Labor cost
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="150000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance to hub (pickup)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Fuel price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="9.14" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance to hub (delivery)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Semi-trailer purchasing price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="2,50,000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Loading/unloading base duration
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Refrigerator truck purchasing price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="2,50,000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Loading/unloading ramp duration
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Maximum speed
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="65" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Backhaul (% of main haul distance)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Average speed
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="55" />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="destination" className="space-y-6">
                {/* Destination Header Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Destination Configuration
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Select defaultValue="usa">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usa">
                          <div className="flex items-center gap-2">
                            <span>🇺🇸</span>
                            <span>United States</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="city">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="city">City</SelectItem>
                        <SelectItem value="los-angeles">Los Angeles</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select defaultValue="port">
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Port" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="port">Port</SelectItem>
                        <SelectItem value="la-port">Port of LA</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Destination Configuration Grid */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Region
                      </Label>
                      <Input
                        className="h-7 text-xs"
                        defaultValue="North America"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Min. backhaul distance
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="30%" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Currency
                      </Label>
                      <Select defaultValue="container">
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="container">
                            Container / Pallets...
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Max. backhaul distance
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="30%" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance measure
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="miles" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Truck utilization on line haul in LTL
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Road toll
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="0.3" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Max backhaul discount
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Toll proportion
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="15%" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Labor cost
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="180000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance to hub (pickup)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Fuel price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="3.85" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Distance to hub (delivery)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Semi-trailer purchasing price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="3,50,000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Loading/unloading base duration
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Refrigerator truck purchasing price
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="3,80,000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Loading/unloading ramp duration
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Maximum speed
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="70" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Backhaul (% of main haul distance)
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-medium text-blue-600">
                        Average speed
                      </Label>
                      <Input className="h-7 text-xs" defaultValue="60" />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Right Panel - Gantt Chart */}
        <Card >
          <CardHeader>
            <CardTitle className="text-lg">Vessel Timeline</CardTitle>
          </CardHeader>
          <CardContent className="h-[400px]">
            <GanttChart />
          </CardContent>
        </Card>
      </div>


    </div>
  );
}
