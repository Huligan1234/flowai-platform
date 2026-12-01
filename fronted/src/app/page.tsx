const features = [
  ['Workflow Builder', 'Automations visually — triggers, actions and conditions.'],
  ['AI Assistant', 'Use AI to help design and run your workflows.'],
  ['Integrations', 'Connect Telegram, webhooks and other services.'],
  ['Execution History', 'Monitor runs, statuses and errors.'],
];
export default function Home() {
  return <main className="min-h-screen px-6 py-10 md:px-16">
    <nav className="mx-auto flex max-w-6xl items-center justify-between">
      <div className="text-2xl font-bold tracking-tight">Flow<span className="text-cyan-400">AI</span></div>
      <span className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">MVP Preview</span>
    </nav>
    <section className="mx-auto max-w-6xl py-24">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[.25em] text-cyan-400">AI Automation Platform</p>
      <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Barcha avtomatlashtirishlaringiz <span className="text-cyan-400">bir joyda.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">FlowAI yordamida workflow yarating, Telegram botlarni ulang va AI asosidagi jarayonlarni boshqaring.</p>
      <div className="mt-10 flex flex-wrap gap-3"><a href="#features" className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950">Imkoniyatlarni ko‘rish</a><a href="https://supabase.com" className="rounded-xl border border-slate-700 px-6 py-3">Backend sozlash</a></div>
    </section>
    <section id="features" className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
      {features.map(([title, description]) => <article key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 leading-7 text-slate-400">{description}</p></article>)}
    </section>
    <footer className="mx-auto mt-24 max-w-6xl border-t border-slate-800 pt-6 text-sm text-slate-500">FlowAI · Uzbek · English · Русский</footer>
  </main>;
}
