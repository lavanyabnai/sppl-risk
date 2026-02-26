"use client"

// Waterfall chart data - each item represents a step in the waterfall
const waterfallData = [
  {
    name: "DEOS",
    value: 52337098,
    displayValue: "52,337,098",
    isStart: true,
    color: "#374151", // Dark gray for starting value
  },
  {
    name: "Product A",
    value: -52337098,
    displayValue: "-52,337,098",
    isStart: false,
    color: "#06b6d4", // Cyan for losses
  },
  {
    name: "Product B",
    value: -31173823,
    displayValue: "-31,173,823",
    isStart: false,
    color: "#06b6d4",
  },
  {
    name: "Product C",
    value: -28526482,
    displayValue: "-28,526,482",
    isStart: false,
    color: "#06b6d4",
  },
  {
    name: "Product D",
    value: -16416576,
    displayValue: "-16,416,576",
    isStart: false,
    color: "#06b6d4",
  },
  {
    name: "Product E",
    value: -672279,
    displayValue: "-672,279",
    isStart: false,
    color: "#06b6d4",
  },
]



// Custom component to render the waterfall bars
function WaterfallBars() {
  return (
    <div className="relative h-full w-full">
      {/* Waterfall bars */}
      <div className="relative h-full flex items-end justify-around px-4 pb-8">
        {waterfallData.map((item) => {
          const maxValue = Math.max(...waterfallData.map((d) => Math.abs(d.value)))
          const barHeight = (Math.abs(item.value) / maxValue) * 200 // Max height of 200px

          return (
            <div key={item.name} className="flex flex-col items-center relative">
              {/* Value label above bar */}
              <div className="mb-2 text-xs font-medium text-gray-700 text-center">{item.displayValue}</div>

              {/* Bar */}
              <div
                className="relative"
                style={{
                  width: item.isStart ? "60px" : "80px",
                  height: `${barHeight}px`,
                  backgroundColor: item.color,
                  borderRadius: item.isStart ? "4px" : "0px",
                }}
              >
                {/* Value inside bar for larger bars */}
                {barHeight > 40 && (
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-medium">
                    {item.displayValue}
                  </div>
                )}
              </div>

              {/* Product name below bar */}
              <div className="mt-2 text-xs text-gray-600 text-center max-w-16">{item.name}</div>
            </div>
          )
        })}
      </div>

      {/* Y-axis labels */}
      <div className="absolute left-0 inset-y-0 w-16 flex flex-col justify-between py-4 text-xs text-gray-500">
        <div>60M</div>
        <div>50M</div>
        <div>40M</div>
        <div>30M</div>
        <div>20M</div>
        <div>10M</div>
        <div>0</div>
      </div>
    </div>
  )
}

export default function LossByProductChart() {
  return (
    <div className="h-full w-full">
      <WaterfallBars />
    </div>
  )
}
