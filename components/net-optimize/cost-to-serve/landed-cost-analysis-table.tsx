"use client"

import React from "react"

import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"

const tableData = [
  {
    productname: "Palletized_Ale_C",
    profit: -52337098,
    perunitrevenu: 6834720,
    perunitcost: 9076795,
    perunitresearch: 4594718,
    perunitprocess: 3568195,
    perunitworks: 280889,
    perunittranspo: 632693,
  },
  {
    productname: "Palletized_Lager_C",
    profit: -28668503,
    perunitrevenu: 6009680,
    perunitcost: 8765332,
    perunitresearch: 2339021,
    perunitprocess: 3568195,
    perunitworks: 282874,
    perunittranspo: 576234,
  },
  {
    productname: "Palletized_Ale_B",
    profit: 49790286,
    perunitrevenu: 6834720,
    perunitcost: 8542460,
    perunitresearch: 2639439,
    perunitprocess: 2188053,
    perunitworks: 85764,
    perunittranspo: 629204,
  },
  {
    productname: "Palletized_English_IPA_C",
    profit: 60695130,
    perunitrevenu: 9073680,
    perunitcost: 7313363,
    perunitresearch: 2890149,
    perunitprocess: 3568195,
    perunitworks: 269928,
    perunittranspo: 585090,
  },
]

export default function LandedCostAnalysisTable() {
  const [expandedRows, setExpandedRows] = useState<Record<number, boolean>>({})

  const toggleRow = (index: number) => {
    setExpandedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="w-8 px-2 py-3"></th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              productname
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Profit</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunitrevenu
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunitcost
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunitresearch
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunitprocess
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunitworks
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              perunittranspo
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tableData.map((row, index) => (
            <React.Fragment key={index}>
              <tr className="hover:bg-gray-50">
                <td className="px-2 py-4">
                  <button
                    onClick={() => toggleRow(index)}
                    className="text-gray-500 hover:text-gray-700 transition-transform"
                  >
                    {expandedRows[index] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.productname}</td>
                <td
                  className={`px-4 py-4 whitespace-nowrap text-sm font-medium ${
                    row.profit < 0 ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {new Intl.NumberFormat("en-US").format(row.profit)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunitrevenu)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunitcost)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunitresearch)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunitprocess)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunitworks)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Intl.NumberFormat("en-US").format(row.perunittranspo)}
                </td>
              </tr>
              {expandedRows[index] && (
                <tr>
                  <td colSpan={9} className="px-4 py-4 bg-gray-50">
                    <div className="text-sm text-gray-600">
                      <h4 className="font-medium mb-2">Additional Details for {row.productname}</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p>
                            <strong>Gross Margin:</strong>{" "}
                            {(((row.perunitrevenu - row.perunitcost) / row.perunitrevenu) * 100).toFixed(1)}%
                          </p>
                          <p>
                            <strong>Cost Ratio:</strong> {((row.perunitcost / row.perunitrevenu) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p>
                            <strong>Research %:</strong> {((row.perunitresearch / row.perunitcost) * 100).toFixed(1)}%
                          </p>
                          <p>
                            <strong>Process %:</strong> {((row.perunitprocess / row.perunitcost) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
