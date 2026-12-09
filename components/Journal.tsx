"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const notes = [
  {
    number: "01",
    date: "dez 2026",
    title: "Como construí 5 projetos em Next.js 16",
    summary:
      "Cinco projetos em Next.js 16 com TypeScript e Tailwind — do e-commerce ao chat com IA — com Docker e deploy no Vercel. Um de cada tipo, para mostrar na prática o que eu sei fazer.",
    tags: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    number: "02",
    date: "dez 2026",
    title: "De RH para desenvolvimento: o que 7 anos de Departamento Pessoal me ensinaram sobre software",
    summary:
      "Sete anos de DP e RH na Hepta me ensinaram a ler processos, documentar rotinas e pensar em quem usa o sistema. Hoje isso vira código mais claro e produto mais útil.",
    tags: ["Carreira", "RH", "Produto"],
  },
  {
    number: "03",
    date: "dez 2026",
    title: "Suporte N1/N2 remoto para ANA, MAPA e MMA",
    summary:
      "Atendimento remoto a contratos de órgãos federais, com triagem, registro e resolução de problemas no dia a dia dos usuários — e muita paciência para explicar tecnologia em linguagem simples.",
    tags: ["Suporte", "Remoto", "Atendimento"],
  },
];

export default function Journal() {
  const ref = useScrollReveal({ delay: 100, threshold: 0.1 });

  return (
    <section id="diario" ref={ref} className="relative py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-end gap-4 mb-16">
          <span className="font-mono text-gold/50 text-xs tracking-[0.3em] uppercase">04</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            Diário de Engenharia
          </h2>
          <p className="font-body text-muted text-sm sm:text-base max-w-md sm:ml-8 sm:border-l sm:border-white/10 sm:pl-8">
            Notas práticas sobre o que eu construo, como eu trabalho e o que aprendi no caminho.
          </p>
        </div>

        {/* Notes */}
        <div className="space-y-1">
          {notes.map((note) => (
            <article
              key={note.number}
              className="animate-on-scroll group border-b border-white/5 py-8 first:pt-0"
            >
              <div className="flex items-baseline gap-4 sm:gap-8">
                <span className="font-mono text-xs text-gold/50 shrink-0">{note.number}</span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-muted/50 uppercase tracking-[0.2em] mb-2">
                    {note.date}
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug mb-3">
                    {note.title}
                  </h3>
                  <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-2xl mb-4">
                    {note.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] text-muted/70 px-2 py-0.5 border border-white/10 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
