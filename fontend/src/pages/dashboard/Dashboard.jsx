
import Header from "./components/Header"
import Statistics from "./components/Statistics"
import Map from "./components/Map"

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-background px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8">
        <Header />
        <Statistics />
        <Map />
      </div>
    </main>
  )
}
