"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const groups = [
  {
    category: "Frontend",
    items: [
      { name: "React", note: "Interfaces com componentes" },
      { name: "Next.js 16", note: "App Router e SSR" },
      { name: "TypeScript", note: "Tipagem em toda a interface" },
      { name: "Tailwind CSS", note: "Estilização utilitária" },
      { name: "JavaScript", note: "Base da stack" },
      { name: "HTML / CSS", note: "Semântico e acessível" },
    ],
  },
  {
    category: "CMS e ferramentas",
    items: [
      { name: "WordPress", note: "Sites e lojas" },
      { name: "WooCommerce", note: "E-commerce" },
      { name: "Git / GitHub", note: "Versionamento" },
    ],
  },
];

export default function TechMatrix() {
  const ref = useScrollReveal({ delay: 80, threshold: 0.1 });

  return (
    <section id="tech" ref={ref} className="relative py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-end gap-4 mb-16">
          <span className="font-mono text-gold/50 text-xs tracking-[0.3em] uppercase">02</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            Tech Matrix
          </h2>
          <p className="font-body text-muted text-sm sm:text-base max-w-md sm:ml-8 sm:border-l sm:border-white/10 sm:pl-8">
            O toolkit de front-end que uso para transformar ideias em produto.
          </p>
        </div>

        {/* Matrix */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {groups.map((group) => (
            <div
              key={group.category}
              className="animate-on-scroll border border-white/5 rounded-2xl p-8 hover:border-gold/15 transition-colors duration-300"
            >
              <h3 className="font-mono text-[10px] text-gold/40 uppercase tracking-[0.3em] mb-8">
                {group.category}
              </h3>
              <ul className="space-y-5">
                {group.items.map((tech) => (
                  <li key={tech.name}>
                    <p className="font-body text-light text-sm">{tech.name}</p>
                    <p className="font-body text-muted/70 text-xs mt-0.5">{tech.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
