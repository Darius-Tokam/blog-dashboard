"use client";

import type { SVGProps } from "react";
import { Plug } from "lucide-react";

export type ConnectorExample = {
  client: string;
  prompt: string;
  tool: "gridar_list_sites" | "gridar_list_keywords" | "gridar_gsc_queries" | "gridar_site_seo_score";
  answer: string;
  details: { title: string; detail: string }[];
};

type ConnectorMockupProps = ConnectorExample & {
  Logo: (p: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

export function ConnectorMockup({
  client,
  Logo,
  prompt,
  tool,
  answer,
  details,
}: ConnectorMockupProps) {
  return (
    <div className="mockup-root relative mx-auto w-full max-w-2xl">
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes mockIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes mockPulse { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
@media (prefers-reduced-motion: no-preference) {
  .mock-step { animation: mockIn .6s cubic-bezier(.16,1,.3,1) backwards; }
  .mock-dot { animation: mockPulse 2s ease-in-out infinite; }
}`,
        }}
      />

      {/* Lueur sous la fenetre */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 -bottom-6 -z-10 h-24 rounded-full bg-emerald-500/20 blur-[60px]"
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-sm">
        {/* Barre de titre */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
          <div className="flex items-center gap-2 text-zinc-300">
            <Logo className="h-4 w-4" />
            <span className="text-sm font-medium">{client}</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1">
            <span className="mock-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-medium text-emerald-300">
              Exemple fictif
            </span>
          </div>
        </div>

        <div className="space-y-4 p-4 md:p-5">
          {/* Question de l'utilisateur */}
          <div className="mock-step flex justify-end" style={{ animationDelay: "0.05s" }}>
            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.07] px-4 py-2.5 text-sm text-zinc-100">
              {prompt}
            </div>
          </div>

          {/* Appel de l'outil Gridar */}
          <div className="mock-step" style={{ animationDelay: "0.35s" }}>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.07] bg-black/30 px-3 py-2.5">
              <Plug className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <code className="min-w-0 font-mono text-xs text-zinc-300 [overflow-wrap:anywhere]">
                {tool}
              </code>
            </div>
          </div>

          {/* Reponse de l'IA */}
          <div className="mock-step space-y-3" style={{ animationDelay: "0.65s" }}>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                <Logo className="h-3 w-3 text-zinc-400" />
              </div>
              <div className="min-w-0 flex-1 text-sm leading-relaxed text-zinc-300">
                {answer}
              </div>
            </div>

            <div className="ml-9 space-y-2">
              {details.map((p, i) => (
                <div
                  key={p.title}
                  className="mock-step flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5"
                  style={{ animationDelay: `${0.85 + i * 0.12}s` }}
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-zinc-100">
                      {p.title}
                    </div>
                    <div className="text-xs leading-relaxed text-zinc-400">
                      {p.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
