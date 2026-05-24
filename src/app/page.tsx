import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <div className="flex-1 max-w-6xl mx-auto px-4 py-20 w-full">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="font-h1 text-h1 text-on-background mb-6">
            ✨ AUTONOM.IA Executive Neural Interface
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-3xl mx-auto">
            Complete Atomic Design System powered by the Executive Neural Interface design language. 19+ Production-Ready Components with Dark Theme, Glassmorphism, and AI-First aesthetics.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/landing"
              className="bg-primary-container text-white px-8 py-3 rounded font-label-sm text-label-sm hover:bg-primary-container/90 transition-colors"
            >
              View Landing Page
            </Link>
            <Link
              href="/dashboard"
              className="bg-surface-container border border-outline text-on-background px-8 py-3 rounded font-label-sm text-label-sm hover:bg-surface-container-high transition-colors"
            >
              Explore Dashboard
            </Link>
            <Link
              href="/demo"
              className="bg-tertiary-container/20 border border-tertiary text-tertiary px-8 py-3 rounded font-label-sm text-label-sm hover:bg-tertiary-container/40 transition-colors"
            >
              Component Library
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: '⚛️ 8 Atoms',
              desc: 'Primitive components: Button, Input, Text, Badge, Tag, Skeleton, Divider, Avatar',
            },
            {
              title: '🧬 6 Molecules',
              desc: 'Composed components: Card, Alert, InputField, ButtonGroup, Breadcrumb, Tooltip',
            },
            {
              title: '🏛️ 3 Organisms',
              desc: 'Complex components: Header, Sidebar, Modal with full functionality',
            },
            {
              title: '📚 2 Templates',
              desc: 'Page layouts: DashboardTemplate, AuthTemplate ready to use',
            },
            {
              title: '🎨 210+ Tokens',
              desc: 'Design tokens: colors, typography, spacing, radius, shadows, transitions',
            },
            {
              title: '✅ Production Ready',
              desc: 'TypeScript strict, Tailwind integrated, fully accessible, responsive',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-surface-container border border-white/5 rounded-xl p-6 hover:border-white/10 transition-colors"
            >
              <h3 className="font-h3 text-on-background mb-2">{feature.title}</h3>
              <p className="font-body-md text-on-surface-variant">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Design System Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-surface-container border border-white/5 rounded-xl p-8">
            <h2 className="font-h2 text-h2 text-on-background mb-4">🎨 Design Language</h2>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li>• <span className="text-primary">Electric Orange</span> Primary Color</li>
              <li>• <span className="text-secondary-fixed">Neon Green</span> Secondary Accents</li>
              <li>• <span className="text-tertiary">Royal Blue</span> Data Visualization</li>
              <li>• Sophisticated Dark Theme with Tonal Layers</li>
              <li>• Glassmorphism with Backdrop Blur Effects</li>
              <li>• 4px Baseline Grid & Perfect Alignment</li>
            </ul>
          </div>

          <div className="bg-surface-container border border-white/5 rounded-xl p-8">
            <h2 className="font-h2 text-h2 text-on-background mb-4">✍️ Typography</h2>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li>• <span className="font-h3 font-manrope">Manrope</span> for Headings (modern, balanced)</li>
              <li>• <span className="font-body-md font-inter">Inter</span> for Body Text (legible in data)</li>
              <li>• 6 Typography Scales: Display, Heading, Body, Label, Caption, Code</li>
              <li>• Generous Line Heights for Readability</li>
              <li>• Tracking Control for Hierarchy</li>
              <li>• Optimized for Extended Sessions</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-surface-container-high/50 backdrop-blur-lg border border-white/10 rounded-2xl p-12 text-center">
          <h2 className="font-h2 text-h2 text-on-background mb-3">Ready to Build?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Explore the full design system with interactive components, patterns, and implementation guidelines.
          </p>
          <Link
            href="/demo"
            className="inline-block bg-primary-container text-white px-8 py-4 rounded font-label-sm text-label-sm hover:bg-primary-container/90 transition-colors"
          >
            Open Component Library →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-neutral-950 py-8 px-4 text-center text-on-surface-variant">
        <p className="font-body-md">© 2024 AUTONOM.IA. Executive Neural Interface Design System.</p>
      </footer>
    </div>
  );
}
