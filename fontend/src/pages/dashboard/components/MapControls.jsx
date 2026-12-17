
import { Plus, Minus, RotateCcw } from "lucide-react"

export default function MapControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className="absolute right-4 top-4 flex flex-col gap-2">
      <button onClick={onZoomIn} className="map-">
        <Plus size={18} />control
      </button>

      <button onClick={onZoomOut} className="map-control">
        <Minus size={18} />
      </button>

      <button onClick={onReset} className="map-control">
        <RotateCcw size={16} />
      </button>
    </div>
  )
}
