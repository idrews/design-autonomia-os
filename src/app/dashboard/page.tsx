'use client';

import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <nav className="hidden md:flex bg-neutral-950/95 backdrop-blur-xl text-primary font-manrope fixed left-0 top-0 h-full w-72 border-r border-white/5 shadow-2xl flex-col py-6 px-4 z-50">
        <div className="mb-8 px-4">
          <h1 className="text-xl font-bold text-primary mb-2">AUTONOM.IA</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Executive Interface</p>
        </div>

        <button className="bg-primary-container text-on-primary-container font-label-sm text-label-sm uppercase py-3 px-6 rounded-lg mb-8 hover:bg-primary-container/90 transition-colors flex items-center justify-center gap-2">
          <span>➕</span>
          New Initiative
        </button>

        <div className="flex-1 flex flex-col gap-2">
          {[
            { icon: '📊', label: 'Neural Hub', active: false },
            { icon: '🎯', label: 'Strategy', active: true },
            { icon: '🤖', label: 'AI Agents', active: false },
            { icon: '👥', label: 'Mentors', active: false },
            { icon: '💡', label: 'Intelligence', active: false },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                item.active
                  ? 'bg-primary/10 text-primary border-r-4 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t border-white/5 pt-4">
          {[
            { icon: '⚙️', label: 'System Status' },
            { icon: '🚪', label: 'Log Out' },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-200"
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-72 min-h-screen">
        {/* Top Header */}
        <header className="bg-neutral-950/80 backdrop-blur-lg font-manrope text-sm tracking-wide sticky top-0 z-40 flex items-center justify-between px-8 h-16 w-full border-b border-white/10 shadow-[0_0_15px_rgba(255,92,0,0.1)]">
          <div className="flex items-center gap-8 flex-1">
            <h2 className="font-h3 text-on-background">Strategy Orchestration</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:bg-white/5 p-2 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/30 border border-primary"></div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Cognitive Sync', value: '99.9%', trend: '↑ 2.3%' },
                { label: 'Active Agents', value: '42', trend: '↑ 5' },
                { label: 'Latency (ms)', value: '1.2', trend: '↓ 0.3' },
                { label: 'Throughput', value: '2.4K', trend: '↑ 340' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="bg-surface-container border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors"
                >
                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">
                    {metric.label}
                  </p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-h2 text-h2 text-on-background">{metric.value}</h3>
                    <span className="text-secondary text-sm font-semibold">{metric.trend}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Large Card */}
              <div className="lg:col-span-2 bg-surface-container border border-white/5 rounded-xl p-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/5 rounded-full blur-[100px]"></div>
                <div className="relative z-10">
                  <h3 className="font-h2 text-h2 text-on-background mb-4">Executive Neural Hub</h3>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                    Unified orchestration dashboard for real-time AI agent coordination and strategic decision-making at machine speed.
                  </p>
                  <div className="h-64 bg-surface-container-highest/50 rounded-lg border border-white/5 p-4 flex items-end gap-3">
                    {[40, 70, 50, 90, 60, 85, 45].map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-primary-container/80 to-primary-container/20 rounded-t"
                        style={{ height: `${val}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Cards */}
              <div className="space-y-6">
                {[
                  { icon: '⚡', title: 'Execution Speed', desc: 'Real-time response' },
                  { icon: '🎯', title: 'Accuracy', desc: '99.97% precision' },
                  { icon: '🔄', title: 'Resilience', desc: 'Zero-trust verified' },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-surface-container-high/60 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors"
                  >
                    <div className="text-3xl mb-3">{card.icon}</div>
                    <h4 className="font-h3 text-on-background mb-2">{card.title}</h4>
                    <p className="font-body-sm text-on-surface-variant text-sm">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {[
                {
                  title: 'Neural Network Status',
                  items: [
                    { label: 'Model A', status: 'Active', latency: '2.1ms' },
                    { label: 'Model B', status: 'Active', latency: '1.8ms' },
                    { label: 'Model C', status: 'Optimizing', latency: '3.4ms' },
                  ],
                },
                {
                  title: 'Recent Decisions',
                  items: [
                    { label: 'Market Shift Decision', time: '2 min ago' },
                    { label: 'Portfolio Rebalance', time: '15 min ago' },
                    { label: 'Risk Mitigation', time: '1 hour ago' },
                  ],
                },
              ].map((section) => (
                <div
                  key={section.title}
                  className="bg-surface-container border border-white/5 rounded-xl p-6"
                >
                  <h4 className="font-h3 text-on-background mb-4">{section.title}</h4>
                  <div className="space-y-3">
                    {section.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                      >
                        <span className="font-body-md text-on-surface">{item.label}</span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          {item.status || item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
