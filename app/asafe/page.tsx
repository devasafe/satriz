import type { Metadata } from "next";
import { ASAFE, EXPERIENCIA, CASES, COMO_USO_IA, STACK_GRUPOS, CONTACT_EMAIL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Asafe Mota | Desenvolvedor Full Stack e Engenharia com IA",
  description:
    "Portfólio de Asafe Mota, desenvolvedor full stack. Produtos completos no ar, construídos com orquestração de agentes de IA, skills próprias, revisão e testes.",
};

const PLACEHOLDER_BG =
  "radial-gradient(120% 90% at 50% 0%, rgba(255,163,26,0.12), transparent 60%), linear-gradient(180deg, #15120d, #0e0d0c)";

// Frame de navegador (projetos web).
function Shot({ label, url, hint, img, video }: { label: string; url: string; hint?: string; img?: string; video?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-line bg-ink-3 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-2 font-mono text-[11px] text-bone-dim">{url}</span>
      </div>
      {video ? (
        <video src={video} poster={img} autoPlay loop muted playsInline preload="metadata" className="aspect-[16/10] w-full object-cover object-top" />
      ) : img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt={label} className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div className="relative grid aspect-[16/10] place-items-center px-6 text-center" style={{ background: PLACEHOLDER_BG }}>
          <span className="font-display text-2xl font-bold tracking-tight text-bone/70 sm:text-3xl">{label}</span>
          {hint && <span className="absolute bottom-4 font-mono text-[11px] text-bone-dim">{hint}</span>}
        </div>
      )}
    </div>
  );
}

// Mockup de celular (moldura CSS). Toca o vídeo cru dentro do device; ou img/placeholder.
function Phone({ label, hint, img, video }: { label: string; hint?: string; img?: string; video?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 blur-[90px]"
        style={{ background: "radial-gradient(circle at 50% 30%, #ffa31a, transparent 60%)" }}
      />
      <div className="rounded-[2.6rem] border-[3px] border-line bg-ink-3 p-2.5 shadow-2xl shadow-black/60">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink" style={{ aspectRatio: "9 / 19.5" }}>
          <div className="absolute left-1/2 top-2.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink-3" />
          {video ? (
            <video src={video} poster={img} autoPlay loop muted playsInline preload="metadata" className="h-full w-full object-cover object-top" />
          ) : img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} alt={label} className="h-full w-full object-cover object-top" />
          ) : (
            <div className="grid h-full w-full place-items-center px-4 text-center" style={{ background: PLACEHOLDER_BG }}>
              <span className="font-display text-xl font-bold tracking-tight text-bone/70">{label}</span>
              {hint && <span className="absolute bottom-6 font-mono text-[10px] text-bone-dim">{hint}</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AsafePage() {
  const flagship = CASES.find((c) => c.flagship);
  const others = CASES.filter((c) => !c.flagship);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #ffa31a 0%, transparent 70%)" }}
        />
        <div className="shell grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span
              className="rise inline-flex items-center gap-2 rounded-full border border-flush/40 bg-flush/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-flush"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-flush" />
              {ASAFE.disponivel}
            </span>
            <h1
              className="rise mt-7 font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.4rem]"
              style={{ animationDelay: "0.12s" }}
            >
              {ASAFE.nome}
            </h1>
            <p
              className="rise mt-3 font-display text-xl font-semibold text-flush sm:text-2xl"
              style={{ animationDelay: "0.16s" }}
            >
              {ASAFE.papel}
            </p>
            <p
              className="rise mt-6 max-w-md text-base leading-relaxed text-bone-dim sm:text-lg"
              style={{ animationDelay: "0.22s" }}
            >
              {ASAFE.pitch}
            </p>
            <p className="rise mt-5 font-mono text-sm text-flush" style={{ animationDelay: "0.26s" }}>
              {ASAFE.techline}
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.32s" }}>
              <a href={ASAFE.curriculo} className="rounded-full bg-flush px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone">
                Baixar currículo
              </a>
              <a href={ASAFE.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone">
                GitHub
              </a>
              <a href={ASAFE.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "0.36s" }}>
            <Phone label="DROP" img={flagship?.img} video={flagship?.video} hint="print do app aqui" />
          </div>
        </div>
      </section>

      {/* COMO USO IA */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <p className="eyebrow">Engenharia com IA</p>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">Como orquestro agentes</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {COMO_USO_IA.map((i) => (
              <div key={i.titulo}>
                <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl">{i.titulo}</h3>
                <p className="mt-3 text-bone-dim">{i.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <p className="eyebrow">Experiência</p>
          <div className="mt-10 border-t border-line">
            {EXPERIENCIA.map((e) => (
              <div key={e.org} className="grid gap-2 border-b border-line py-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{e.org}</h3>
                  <p className="mt-1 text-sm text-flush">{e.papel}</p>
                  <p className="mt-1 font-mono text-xs text-bone-dim">{e.periodo}</p>
                </div>
                <p className="max-w-xl text-bone-dim">{e.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASES */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <p className="eyebrow">Projetos selecionados</p>
          <h2 className="mt-5 max-w-lg font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Cada projeto, o que <span className="text-flush">eu</span> construí.
          </h2>

          {/* Flagship */}
          {flagship && (
            <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {flagship.mobile ? (
                <Phone label={flagship.nome} hint={flagship.tipo.toLowerCase()} img={flagship.img} video={flagship.video} />
              ) : (
                <Shot label={flagship.nome} url="drop.app" hint={flagship.tipo.toLowerCase()} img={flagship.img} video={flagship.video} />
              )}
              <div>
                {flagship.status && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-flush/40 bg-flush/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-flush">
                    <span className="h-1.5 w-1.5 rounded-full bg-flush" />
                    {flagship.status}
                  </span>
                )}
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{flagship.nome}</h3>
                <p className="mt-1 text-flush">{flagship.tipo}</p>
                <p className="mt-4 max-w-md text-bone-dim">{flagship.desafios}</p>

                <p className="eyebrow mt-7">Meu papel</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {flagship.papel.map((p) => (
                    <span key={p} className="rounded-md border border-line bg-ink px-2.5 py-1 text-xs text-bone">{p}</span>
                  ))}
                </div>

                <p className="eyebrow mt-6">Stack</p>
                <p className="mt-3 font-mono text-xs text-bone-dim">{flagship.stack.join("  ·  ")}</p>

                {flagship.href && (
                  <div className="mt-8">
                    <a href={flagship.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-flush px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone">
                      Ver projeto ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Grid dos demais */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {others.map((c) => (
              <article key={c.nome} className="overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-bone-dim/40">
                <Shot label={c.nome} url={c.nome.toLowerCase().split(" ")[0]} img={c.img} video={c.video} />
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-xl font-bold tracking-tight">{c.nome}</h4>
                    {c.status ? (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-flush">{c.status}</span>
                    ) : (
                      <span className="font-mono text-xs text-bone-dim">{c.ano}</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-flush">{c.tipo}</p>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{c.desafios}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.stack.slice(0, 5).map((s) => (
                      <span key={s} className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-bone-dim">{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <p className="eyebrow">Stack</p>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">Ferramentas do dia a dia</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GRUPOS.map((g) => (
              <div key={g.label}>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-bone-dim">{g.label}</p>
                <p className="mt-3 font-display text-lg font-medium leading-relaxed tracking-tight sm:text-xl">
                  {g.items.join("  ·  ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell">
          <p className="eyebrow">Sobre</p>
          <p className="mt-6 max-w-2xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            Desenvolvedor full stack com produtos <span className="text-flush">rodando em produção</span>. Tecnólogo em Desenvolvimento Full Stack pela Estácio, concluído em dez/2026. Busco um time de produto para construir com IA e com critério de engenharia.
          </p>
        </div>
      </section>

      {/* CONTATO */}
      <section className="border-t border-line py-24 text-center md:py-32">
        <div className="shell">
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Vamos construir<br /><span className="text-flush">juntos?</span>
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-full bg-flush px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone">
              {CONTACT_EMAIL}
            </a>
            <a href={ASAFE.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone">GitHub</a>
            <a href={ASAFE.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone">LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
