"use client";

import { useEffect, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const contacts = [
  {
    label: "E-mail",
    value: "ruan.espindola17@gmail.com",
    href: "mailto:ruan.espindola17@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ruanespindola",
    href: "https://www.linkedin.com/in/ruanespindola/",
  },
  {
    label: "GitHub",
    value: "github.com/Ruan-Init",
    href: "https://github.com/Ruan-Init",
  },
];

const experience = [
  {
    role: "Front-End Developer",
    company: "Babu",
    period: "set 2025 – ago 2026 · remoto",
  },
  {
    role: "Suporte N1",
    company: "Hepta Tecnologia",
    period: "set 2023 – jan 2024 · remoto",
    note: "Suporte remoto para contratos com ANA, MAPA e MMA.",
  },
  {
    role: "Suporte N2",
    company: "SONDA",
    period: "ago – set 2023",
  },
  {
    role: "Departamento Pessoal / RH",
    company: "Hepta Tecnologia",
    period: "mar 2015 – out 2021 · 7 anos",
  },
];

function useBrasiliaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "America/Sao_Paulo",
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponível */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="font-mono text-[10px] uppercase tracking-wider text-muted hover:text-gold transition-colors"
    >
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

export default function InteractiveProfile() {
  const ref = useScrollReveal({ delay: 100, threshold: 0.1 });
  const time = useBrasiliaTime();

  return (
    <section id="perfil" ref={ref} className="relative py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-end gap-4 mb-16">
          <span className="font-mono text-gold/50 text-xs tracking-[0.3em] uppercase">01</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            Perfil Interativo
          </h2>
          <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-md sm:ml-8 sm:border-l sm:border-white/10 sm:pl-8">
            Quem sou eu, em poucas linhas — direto, sem enrolação.
          </p>
        </div>

        {/* Terminal */}
        <div className="animate-on-scroll border border-white/10 rounded-xl overflow-hidden bg-surface">
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </span>
            <span className="font-mono text-xs text-muted">ruan@studio — zsh</span>
          </div>

          <div className="px-5 sm:px-7 py-7 font-mono text-sm sm:text-base leading-loose">
            <p className="text-gold">$ whoami</p>
            <dl className="mt-4 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">name</dt>
                <dd className="text-white">Ruan Carlos Espindola da Silva</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">role</dt>
                <dd className="text-white">Desenvolvedor Front-End</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">degree</dt>
                <dd className="text-white">Gestão de RH · UCB (2019–2021)</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">degree</dt>
                <dd className="text-white">Análise e Desenvolvimento de Sistemas · Descomplica (desde 2025)</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">base</dt>
                <dd className="text-white">Brasília, DF — remoto</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">pcd</dt>
                <dd className="text-white">Deficiência física · CID G80.8</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">live</dt>
                <dd className="text-green-400">Aberto a vagas</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-6">
                <dt className="text-muted/60 w-28 shrink-0">local</dt>
                <dd className="text-white">
                  Brasília · BRT UTC-3{time ? ` · ${time}` : ""}
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-muted/70">❯ Aberto a vagas de Front-End, Suporte N1/N2 e Assistente Administrativo.</p>
          </div>
        </div>

        {/* Contacts */}
        <div className="animate-on-scroll mt-8 grid sm:grid-cols-3 gap-4">
          {contacts.map((c) => (
            <div key={c.label} className="border border-white/5 rounded-lg px-5 py-4">
              <p className="font-mono text-[10px] text-muted/50 uppercase tracking-[0.2em] mb-1.5">
                {c.label}
              </p>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-body text-light text-sm hover:text-gold transition-colors break-all"
              >
                {c.value}
              </a>
              <div className="mt-2">
                <CopyButton text={c.value} />
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="animate-on-scroll mt-16">
          <h3 className="font-mono text-[10px] text-gold/50 uppercase tracking-[0.3em] mb-6">
            Experiência
          </h3>
          <ul className="divide-y divide-white/5 border-y border-white/5">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="font-display font-bold text-lg text-white sm:w-72 shrink-0">
                  {job.role}
                </span>
                <span className="font-body text-muted text-sm">
                  {job.company} · {job.period}
                  {job.note ? ` — ${job.note}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
