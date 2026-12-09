"use client";

import { useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const featured = [
  {
    name: "NextStore",
    description: "E-commerce em Next.js 16 — catálogo, carrinho e páginas de produto.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://nextstore-rouge.vercel.app",
    image: "https://nextstore-rouge.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/nextstore",
  },
  {
    name: "Pulseboard",
    description: "Dashboard de SaaS com KPIs, gráficos e tabela de clientes.",
    tech: ["Next.js", "Recharts", "TypeScript"],
    url: "https://pulseboard-ashy-tau.vercel.app",
    image: "https://pulseboard-ashy-tau.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/pulseboard",
  },
  {
    name: "Taskflow",
    description: "Quadro Kanban com autenticação e gestão de tarefas.",
    tech: ["Next.js", "Prisma", "TypeScript"],
    url: "https://taskflow-dusky-alpha.vercel.app",
    image: "https://taskflow-dusky-alpha.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/taskflow",
  },
  {
    name: "AskDev AI",
    description: "Chat com IA para perguntas sobre desenvolvimento.",
    tech: ["Next.js", "TypeScript"],
    url: "https://askdev-ai.vercel.app",
    image: "https://askdev-ai.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/askdev-ai",
  },
  {
    name: "DevJobs Board",
    description: "Quadro de vagas para desenvolvedores.",
    tech: ["Next.js", "TypeScript"],
    url: "https://devjobs-board-ashen.vercel.app",
    image: "https://devjobs-board-ashen.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/devjobs-board",
  },
  {
    name: "Kalango Café",
    description:
      "Loja virtual de cafés especiais com área do cliente, clube de assinatura e painel de gestão.",
    tech: ["React", "TypeScript", "Vite"],
    url: "https://kalango-one.vercel.app",
    image: "https://kalango-one.vercel.app/og-image.png",
    github: "https://github.com/Ruan-Init/Kalango",
  },
];

const more = [
  {
    name: "PMS Enterprise",
    description: "Dashboard de gestão empresarial com projetos em tempo real.",
    tech: ["React", "Next.js"],
    url: "https://pms-enterprise-v2.vercel.app/dashboard",
    image: "https://pms-enterprise-v2.vercel.app/og-image.png",
  },
  {
    name: "Kainde Tecnologia",
    description:
      "Empresa de soluções em TI, infraestrutura de redes e desenvolvimento de software, em Brasília/DF.",
    tech: ["Next.js", "TypeScript"],
    url: "https://www.kainde.com.br",
    image: "https://www.kainde.com.br/images/logoprincipal.png",
  },
];

function ProjectPreview({ src, alt, thumb = false }: { src: string; alt: string; thumb?: boolean }) {
  const [failed, setFailed] = useState(false);
  const fallback = (
    <div className="aspect-[1200/630] bg-surface flex items-center justify-center">
      <span className="font-display font-extrabold text-4xl text-gold/40">{alt.charAt(0)}</span>
    </div>
  );
  const img = (
    <Image
      src={src}
      alt={`Prévia do projeto ${alt}`}
      width={1200}
      height={630}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[1200/630] w-full object-cover"
    />
  );
  if (thumb) {
    return (
      <div className="w-full sm:w-44 shrink-0 overflow-hidden rounded-lg border border-white/5">
        {failed ? fallback : img}
      </div>
    );
  }
  return failed ? fallback : img;
}

export default function Projects() {
  const ref = useScrollReveal({ delay: 100, threshold: 0.05 });

  return (
    <section id="trabalhos" ref={ref} className="relative py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-end gap-4 mb-16">
          <span className="font-mono text-gold/50 text-xs tracking-[0.3em] uppercase">03</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            Trabalhos Selecionados
          </h2>
          <p className="font-body text-muted text-sm sm:text-base max-w-md sm:ml-8 sm:border-l sm:border-white/10 sm:pl-8">
            Projetos reais, no ar — cada um resolve um problema de verdade.
          </p>
        </div>

        {/* Featured grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <article
              key={project.name}
              className="animate-on-scroll group border border-white/5 rounded-2xl overflow-hidden hover:border-gold/20 transition-colors duration-300"
            >
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${project.name}`}>
                <ProjectPreview src={project.image} alt={project.name} />
              </a>
              <div className="p-6">
                <h3 className="font-display font-bold text-2xl text-white mb-2">{project.name}</h3>
                <p className="font-body text-muted text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] text-muted/70 px-2 py-0.5 border border-white/10 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-gold hover:text-white transition-colors"
                  >
                    Visit Live ↗
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-muted hover:text-gold transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* More projects */}
        <div className="animate-on-scroll mt-16">
          <h3 className="font-mono text-[10px] text-gold/50 uppercase tracking-[0.3em] mb-6">
            Mais projetos
          </h3>
          <ul className="divide-y divide-white/5 border-y border-white/5">
            {more.map((project) => (
              <li key={project.name} className="py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar ${project.name}`}
                  className="block"
                >
                  <ProjectPreview src={project.image} alt={project.name} thumb />
                </a>
                <div className="min-w-0 flex-1">
                  <h4 className="font-display font-bold text-xl text-white">{project.name}</h4>
                  <p className="font-body text-muted text-sm mt-1">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] text-muted/70 px-2 py-0.5 border border-white/10 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-gold hover:text-white transition-colors shrink-0"
                >
                  Visit Live ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
