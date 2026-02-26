"use client"

import { useEffect, useRef } from "react"
import { Chart, registerables } from "chart.js"

Chart.register(...registerables)

const customerData = {
  labels: Array.from({ length: 50 }, (_, i) => `Customer ${i + 1}`),
  datasets: [
    {
      data: Array.from({ length: 50 }, () => Math.random() * 1000000 - 200000),
      backgroundColor: (context: any) => {
        const value = context.parsed.y
        return value < 0 ? "#FF7043" : value < 100000 ? "#FFD54F" : "#66BB6A"
      },
      borderWidth: 0,
      borderRadius: 6,
    },
  ],
}

export default function ProfitabilityByCustomerChart() {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }

      const ctx = chartRef.current.getContext("2d")
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: "bar",
          data: customerData,
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                grid: {
                  display: false,
                },
                border: {
                  display: false,
                },
                ticks: {
                  autoSkip: false,
                  maxRotation: 90,
                  minRotation: 90,
                  font: {
                    size: 8,
                  },
                },
              },
              y: {
                grid: {
                  display: false,
                },
                border: {
                  display: false,
                },
                ticks: {
                  display: false,
                },
              },
            },
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                titleColor: "#333",
                bodyColor: "#333",
                borderColor: "#ddd",
                borderWidth: 1,
                padding: 10,
                callbacks: {
                  label: (context) => {
                    return `Profit: ${new Intl.NumberFormat("en-US").format(context.parsed.y ?? 0)}`
                  },
                },
              },
            },
          },
        })
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [])

  return (
    <div className="h-48">
      <canvas ref={chartRef}></canvas>
    </div>
  )
}
