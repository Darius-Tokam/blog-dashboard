import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ExampleProps = {
  title: string;
  steps: [string, string, string];
  children?: React.ReactNode;
  next: string;
  href: string;
};

export function ToolExample({ title, steps, children, next, href }: ExampleProps) {
  return (
    <section id="exemple" aria-labelledby="titre-exemple" className="mx-auto max-w-5xl scroll-mt-24 px-5 pb-20">
      <p className="text-sm font-medium text-emerald-400">Exemple fictif au Québec</p>
      <h2 id="titre-exemple" className="mt-3 max-w-2xl text-balance text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl"
        style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
        {title}
      </h2>
      <ol className="my-8 grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <li key={i} className="border-t border-white/15 pt-4 text-base leading-relaxed text-zinc-300">
            <span aria-hidden="true" className="mb-2 block text-sm font-semibold text-emerald-400">0{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      {children}
      <Link href={href} className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-emerald-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 active:scale-[0.97] motion-safe:transition-transform">
        {next} <ArrowRight aria-hidden className="size-4 shrink-0" />
      </Link>
    </section>
  );
}
