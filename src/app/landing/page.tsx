'use client';

import Link from 'next/link';
import { Button, Text } from '@/components';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-8 h-16 w-full bg-neutral-950/80 backdrop-blur-lg border-b border-white/10 shadow-[0_0_15px_rgba(255,92,0,0.1)]">
        <div className="flex items-center gap-6">
          <span className="text-2xl font-black tracking-tighter text-primary font-h2">
            AUTONOM.IA
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-manrope text-sm tracking-wide">
          <a href="#" className="text-primary border-b-2 border-primary pb-1">
            Insights
          </a>
          <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Orchestration
          </a>
          <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Network
          </a>
          <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
            Archives
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="hover:bg-white/5 p-2 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="hover:bg-white/5 p-2 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-8 overflow-hidden min-h-[819px] flex items-center">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tertiary-container/10 rounded-full blur-[120px]"></div>
          </div>

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-label-sm text-label-sm text-primary tracking-widest uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                Neural Orchestration Protocol
              </span>
              <h1 className="font-h1 text-h1 text-on-background mb-8">
                Liderança Orquestradora<br />
                na Era <span className="text-primary-container">AI-First</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl">
                A AUTONOM.IA redefine a tomada de decisão executiva. Combinando inteligência artificial profunda com arquiteturas cognitivas distribuídas para antecipar, adaptar e executar em velocidade de máquina.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/demo">
                  <Button className="bg-primary-container text-white hover:bg-primary-container/90">
                    Iniciar Integração
                  </Button>
                </Link>
                <button className="border border-outline text-on-background px-8 py-4 rounded font-label-sm text-label-sm hover:bg-surface-variant transition-colors bg-surface-container/50 backdrop-blur-sm flex items-center justify-center gap-2">
                  Explorar Arquitetura
                </button>
              </div>
            </div>

            {/* Hero Image with Floating Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(255,92,0,0.15)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-highest/90 to-transparent z-10"></div>
                <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-32 h-32 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5a4 4 0 100-8 4 4 0 000 8z" />
                    </svg>
                    <p className="text-on-surface-variant">Neural Network Orchestration</p>
                  </div>
                </div>

                {/* Floating Status Card */}
                <div className="absolute bottom-8 left-8 right-8 bg-surface-container-high/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 z-20">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-label-sm text-label-sm text-secondary-fixed">Status do Sistema</span>
                    <svg className="w-5 h-5 text-secondary-fixed" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="font-body-md text-sm text-on-surface-variant">Sinergia Cognitiva</span>
                      <span className="font-h3 text-sm text-on-background">99.9%</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="font-body-md text-sm text-on-surface-variant">Latência Operacional</span>
                      <span className="font-h3 text-sm text-on-background">1.2ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Authority Section */}
        <section className="py-24 px-8 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-h2 text-h2 text-on-background mb-4">
                Architectural Authority
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Estruturas rígidas para decisões fluidas. Uma fundação resiliente desenhada para o volume e velocidade dos dados contemporâneos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Bento Cards */}
              {[
                {
                  title: 'Orquestração Neural Central',
                  description: 'O hub principal onde todas as instâncias de IA convergem. Processamento paralelo de múltiplos fluxos de dados estratégicos para uma visão unificada de 360 graus do panorama corporativo.',
                  icon: '🧠',
                  span: 'md:col-span-2',
                },
                {
                  title: 'Protocolos de Resiliência',
                  description: 'Arquitetura zero-trust com validação criptográfica contínua de todos os agentes de IA na rede.',
                  icon: '🔐',
                },
                {
                  title: 'Escalabilidade Dinâmica',
                  description: 'Alocação de recursos em tempo real baseada na demanda preditiva do processamento cognitivo.',
                  icon: '⚡',
                },
                {
                  title: 'Telemetria Executiva',
                  description: 'Painéis de controle imersivos que traduzem dados complexos em insights acionáveis com clareza cristalina e latência mínima.',
                  icon: '📊',
                  span: 'md:col-span-2',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className={`${card.span || ''} bg-surface-container border border-white/5 rounded-xl p-8 relative overflow-hidden hover:border-white/10 transition-colors`}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-[80px]"></div>
                  <div className="text-4xl mb-6 relative z-10">{card.icon}</div>
                  <h3 className="font-h3 text-h3 text-on-background mb-4 relative z-10">
                    {card.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cognitive Synergy Section */}
        <section className="py-24 px-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIGZpbGw9InJnYigyMjYsIDIzNiwgMjU2KSIvPjwvc3ZnPg==)' }}></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-h2 text-h2 text-on-background mb-4">
                Cognitive Synergy
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Múltiplos agentes de IA operando em uníssono. A inteligência isolada é limitada; a inteligência orquestrada é invencível.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Treinamento Contínuo',
                  description: 'Modelos fundacionais que se adaptam em tempo real aos padrões emergentes de mercado.',
                  icon: '🎓',
                },
                {
                  title: 'Comunicação Inter-Agentes',
                  description: 'Protocolos semânticos que permitem a troca instantânea de hipóteses entre diferentes IA.',
                  icon: '💬',
                },
                {
                  title: 'Governança Autônoma',
                  description: 'Regras de negócio traduzidas em restrições de sistema invioláveis durante a execução.',
                  icon: '⚖️',
                },
                {
                  title: 'Síntese Preditiva',
                  description: 'Antecipação de cenários baseada em simulações quânticas de alta fidelidade.',
                  icon: '🔮',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-high/60 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="text-4xl mb-6">{card.icon}</div>
                  <h4 className="font-h3 text-lg text-on-background mb-2">
                    {card.title}
                  </h4>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 bg-neutral-950 py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-on-surface">AUTONOM.IA</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 font-manrope text-xs font-medium uppercase tracking-widest text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Protocol
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Security Standards
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Neural API
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Contact Support
          </a>
        </div>
        <p className="font-manrope text-xs font-medium uppercase tracking-widest text-on-surface-variant">
          © 2024 AUTONOM.IA Neural Orchestration. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
