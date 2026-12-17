
const statistics = [
  { label: "Airports", value: "—" },
  { label: "Flight routes", value: "—" },
  { label: "Countries", value: "—" },
  { label: "Active flights", value: "—" },
]

export default function Statistics() {
  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statistics.map((stat) => (
        <div key={stat.label} className="surface-panel p-4">
          <p className="text-sm text-muted">{stat.label}</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground">
            {stat.value}
          </h2>
        </div>
      ))}
    </section>
  )
}
