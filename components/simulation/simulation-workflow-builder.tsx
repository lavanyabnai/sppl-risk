"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
  ConnectionLineType,
  Panel,
  ReactFlowInstance,
} from "reactflow"
import "reactflow/dist/style.css"
import { SimulationNodeSidebar } from "./simulation-node-sidebar"
import { SimulationNode } from "./simulation-node"
import { SimulationToolbar } from "./simulation-toolbar"
import { NodePropertiesPanel } from "./node-properties-panel"

interface NodeProperties {
  arrivalRate?: number
  interArrivalTime?: number
  batchSize?: number
  priority?: number
  capacity?: number
  processingTime?: number
  resourceName?: string
  cost?: number
  transportTime?: number
  distance?: number
  speed?: number
  condition?: string
  trueProbability?: number
  falseProbability?: number
  delayTime?: number
  variability?: number
  delayType?: string
  collectStatistics?: boolean
  throughputTarget?: number
}

interface NodeMethods {
  onArrival?: string
  validation?: string
  onSeize?: string
  onRelease?: string
  onStart?: string
  onComplete?: string
  onEnter?: string
  onExit?: string
}

// Define custom node types
const nodeTypes: NodeTypes = {
  simulationNode: SimulationNode,
}

// Initial nodes for the unloading process
const initialNodes: Node[] = [
  {
    id: "1",
    type: "simulationNode",
    position: { x: 100, y: 100 },
    data: {
      label: "sourceTruckToUnload",
      type: "source",
      icon: "Truck",
      properties: {
        arrivalRate: 1193,
        interArrivalTime: 5,
        batchSize: 1,
        priority: 1,
      },
      methods: {
        onArrival: "console.log('Truck arrived');",
        validation: "return entity.type === 'truck';",
      },
    },
  },
  {
    id: "2",
    type: "simulationNode",
    position: { x: 300, y: 100 },
    data: {
      label: "seizeUnloadingDock",
      type: "resource",
      icon: "Square",
      properties: {
        capacity: 30,
        processingTime: 2,
        resourceName: "UnloadingDock",
        cost: 50,
      },
      methods: {
        onSeize: "resource.utilization++;",
        onRelease: "resource.utilization--;",
      },
    },
  },
  {
    id: "3",
    type: "simulationNode",
    position: { x: 500, y: 100 },
    data: {
      label: "moveToUnloadTurnPoint",
      type: "process",
      icon: "ArrowRight",
      properties: {
        processingTime: 0,
        transportTime: 3,
        distance: 50,
        speed: 10,
      },
      methods: {
        onStart: "entity.startTime = simulation.currentTime;",
        onComplete: "entity.moveTime = simulation.currentTime - entity.startTime;",
      },
    },
  },
]

// Initial edges
const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
]

export default function SimulationWorkflowBuilder() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [reactFlowInstance, setReactFlowInstance] = useState(null)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(false)

  // Handle connections between nodes
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true, type: "smoothstep" }, eds)),
    [setEdges],
  )

  // Handle node selection
  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
    setShowPropertiesPanel(true)
  }, [])

  // Handle dropping a new node onto the canvas
  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault()

      if (!reactFlowWrapper.current || !reactFlowInstance) return

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      const type = event.dataTransfer.getData("application/reactflow/type")
      const label = event.dataTransfer.getData("application/reactflow/label")
      const icon = event.dataTransfer.getData("application/reactflow/icon")

      if (typeof type === "undefined" || !type) {
        return
      }

      const position = (reactFlowInstance as any).project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      })

      // Default properties based on node type
      const defaultProperties = getDefaultProperties(type)
      const defaultMethods = getDefaultMethods(type)

      const newNode = {
        id: `node-${Date.now()}`,
        type: "simulationNode",
        position,
        data: {
          label: label || `New ${type}`,
          type,
          icon,
          properties: defaultProperties,
          methods: defaultMethods,
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [reactFlowInstance, setNodes],
  )

  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
  }, [])

  // Update node properties
  const updateNodeProperties = useCallback(
    (nodeId: string, properties: NodeProperties, methods: NodeMethods) => {
      setNodes((nds) =>
        nds.map((node) => (node.id === nodeId ? { ...node, data: { ...node.data, properties, methods } } : node)),
      )
    },
    [setNodes],
  )

  return (
    <div className="h-screen w-full flex flex-col">
      <SimulationToolbar />
      <div className="flex flex-1 overflow-hidden">
        <SimulationNodeSidebar />
        <ReactFlowProvider>
          <div className="flex-1 h-full" ref={reactFlowWrapper}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onInit={(instance: ReactFlowInstance) => setReactFlowInstance(instance as any)}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              connectionLineType={ConnectionLineType.SmoothStep}
              fitView
              snapToGrid
              snapGrid={[15, 15]}
            >
              <Controls />
              <Background />
              <Panel position="top-right">
                <div className="flex gap-2">
                  <button className="bg-white border rounded px-2 py-1 text-sm">Run Simulation</button>
                  <button className="bg-white border rounded px-2 py-1 text-sm">Statistics</button>
                  <button className="bg-white border rounded px-2 py-1 text-sm">Export Model</button>
                </div>
              </Panel>
            </ReactFlow>
          </div>
        </ReactFlowProvider>
        {showPropertiesPanel && selectedNode && (
          <NodePropertiesPanel
            node={selectedNode}
            onClose={() => setShowPropertiesPanel(false)}
            onUpdate={updateNodeProperties}
          />
        )}
      </div>
    </div>
  )
}

// Helper functions for default properties
function getDefaultProperties(type: string) {
  switch (type) {
    case "source":
      return {
        arrivalRate: 100,
        interArrivalTime: 5,
        batchSize: 1,
        priority: 1,
      }
    case "process":
      return {
        processingTime: 10,
        capacity: 1,
        cost: 10,
        efficiency: 1.0,
      }
    case "resource":
      return {
        capacity: 5,
        processingTime: 15,
        resourceName: "Resource",
        cost: 25,
      }
    case "decision":
      return {
        condition: "entity.priority > 5",
        trueProbability: 0.7,
        falseProbability: 0.3,
      }
    case "delay":
      return {
        delayTime: 5,
        variability: 0.1,
        delayType: "fixed",
      }
    case "sink":
      return {
        collectStatistics: true,
        throughputTarget: 1000,
      }
    default:
      return {}
  }
}

function getDefaultMethods(type: string) {
  switch (type) {
    case "source":
      return {
        onArrival: "console.log('Entity arrived');",
        validation: "return true;",
      }
    case "process":
      return {
        onStart: "entity.startTime = simulation.currentTime;",
        onComplete: "entity.processTime = simulation.currentTime - entity.startTime;",
      }
    case "resource":
      return {
        onSeize: "resource.utilization++;",
        onRelease: "resource.utilization--;",
      }
    default:
      return {
        onEnter: "// Custom logic here",
        onExit: "// Custom logic here",
      }
  }
}
