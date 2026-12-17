
import MapControls from "./MapControls"

export default function Map() {
  return (
    <section className="surface-panel relative min-h-[600px] overflow-hidden">
      <div id="map" className="absolute inset-0" />
      <MapControls />
    </section>
  )
}
