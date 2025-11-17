export default function HomePage() {
  return (
    <div className="py-8">
      <header className="mb-8">
        <h1 className="text-5xl font-extrabold flex items-center gap-3">
          <span>🌈</span> EmoCare
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mt-3">
          Track stress, heart rate, GSR, temperature and emotional patterns using AI-powered insights and realtime IoT.
        </p>
      </header>

      <section className="mb-12">
        <a href="/analytics" className="inline-block text-cyan-300 underline">View Analytics →</a>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-semibold">✨ Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-bold">📡 Real-Time Sensor Monitoring</h3>
            <p className="text-slate-300 mt-2">Live stream simulation of heart rate, GSR and SpO₂ from devices.</p>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-bold">📈 Weekly & Monthly Analytics</h3>
            <p className="text-slate-300 mt-2">Trends, averages and peaks to detect unusual patterns.</p>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-bold">🤖 AI Stress Detection</h3>
            <p className="text-slate-300 mt-2">Simple AI predictor (explainable) that flags risk periods.</p>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-bold">🔔 Instant Alerts</h3>
            <p className="text-slate-300 mt-2">Email / on-screen alert mock when stress goes high.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
