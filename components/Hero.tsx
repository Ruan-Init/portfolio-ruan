"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6">
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-gold/20 bg-gold/[0.04] rounded-full px-5 py-2 mb-8">
          <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
          <span className="font-mono text-[10px] text-gold/80 tracking-[0.2em] uppercase">
            Aberto a vagas
          </span>
        </div>

        {/* Name */}
        <p className="font-mono text-xs sm:text-sm text-muted tracking-[0.25em] uppercase mb-6">
          Ruan Carlos Espindola da Silva — Brasília, DF
        </p>

        {/* Title */}
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight mb-8">
          <span className="text-white">Desenvolvedor</span>
          <br />
          <span className="gradient-text">Front-End.</span>
        </h1>

        {/* Subtitle */}
        <p className="font-body text-muted text-lg sm:text-xl max-w-xl leading-relaxed mb-10">
          Interfaces rápidas. Código limpo. Experiência que converte.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#trabalhos"
            className="group inline-flex items-center gap-2 bg-gold text-bg font-display font-bold px-8 py-4 rounded-lg text-sm tracking-wide hover:bg-gold/90 transition-colors duration-300"
          >
            Ver trabalhos
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/ruanespindola/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/10 text-light font-display font-medium px-8 py-4 rounded-lg text-sm tracking-wide hover:border-gold/50 hover:text-gold transition-colors duration-300"
          >
            Baixar CV
          </a>
        </div>
      </div>
    </section>
  );
}
