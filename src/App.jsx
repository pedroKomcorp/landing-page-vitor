const logos = [
  "NexaStore",
  "BellaCasa Ecom",
  "VittaShop",
  "PrimeOutlet Digital",
  "SulMarket Online"
];

const benefits = [
  {
    title: "100% Dentro da Lei",
    description:
      "Processo documentado, rastreavel e fundamentado. Recuperamos somente o que e realmente devido.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
        <path
          fill="currentColor"
          d="M12 2l7 3v6c0 5.3-3.1 9.6-7 11-3.9-1.4-7-5.7-7-11V5l7-3zm-1 12l5-5-1.4-1.4L11 11.2 9.4 9.6 8 11l3 3z"
        />
      </svg>
    )
  },
  {
    title: "Foco em ICMS e ST",
    description:
      "E-commerce tem particularidades (marketplaces, UF, substituicao tributaria). A analise considera isso.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
        <path
          fill="currentColor"
          d="M12 2c4.4 0 8 3.6 8 8 0 6-8 12-8 12S4 16 4 10c0-4.4 3.6-8 8-8zm0 4.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"
        />
      </svg>
    )
  },
  {
    title: "Sem retrabalho",
    description:
      "Voce envia os documentos; nos organizamos, analisamos e entregamos um relatorio claro para decisao.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7">
        <path
          fill="currentColor"
          d="M6 2h9l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm8 1.5V8h4.5L14 3.5zM7.5 12h9v1.8h-9V12zm0 4h6v1.8h-6V16z"
        />
      </svg>
    )
  }
];

const faqs = [
  {
    question: "Isso pode dar problema com a Receita/SEFAZ?",
    answer:
      "Nao. O processo e 100% legal, com criterios tecnicos, documentacao completa e trilha de auditoria. Recuperamos apenas o que esta comprovadamente pago a mais."
  },
  {
    question: "Meu contador nunca falou disso. Ainda assim faz sentido?",
    answer:
      "Faz, porque a complexidade do e-commerce (marketplaces, mult UF, ST) costuma ficar fora da rotina tradicional. Nossa analise aprofunda o que nao e revisado no dia a dia."
  },
  {
    question: "Como funciona o processo e o que eu preciso enviar?",
    answer:
      "Voce envia notas e apuracoes. Nos fazemos diagnostico, validamos os creditos e entregamos um relatorio claro com base legal. Voce decide se avanca para a recuperacao."
  }
];

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="px-6 pt-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3 text-lime">
            <span className="h-3 w-3 rounded-full bg-lime shadow-glow" />
            <span className="font-display text-sm uppercase tracking-[0.28em]">Credito Legal</span>
          </div>
          <button className="rounded-full border border-lime/30 px-4 py-2 text-sm font-semibold text-lime transition hover:border-lime hover:text-sand">
            Ver como funciona
          </button>
        </div>
      </header>

      <main className="px-6 sm:px-10 lg:px-16">
        <section className="mx-auto grid max-w-6xl items-center gap-10 pb-16 pt-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-3 rounded-full border border-sand/20 bg-sand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand">
              Recuperacao de credito tributario
            </div>
            <h1 className="font-display text-4xl leading-tight text-sand sm:text-5xl">
              Recupere creditos tributarios do seu e-commerce
            </h1>
            <p className="max-w-xl text-lg text-sand/80">
              Analisamos notas e apuracoes, apontamos valores pagos a mais e conduzimos a recuperacao com seguranca
              juridica, 100% legal.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink shadow-glow transition hover:translate-y-[-1px]">
                Quero meu diagnostico
              </button>
              <button className="rounded-full border border-sand/30 px-6 py-3 text-sm font-semibold text-sand transition hover:border-sand">
                Ver como funciona
              </button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-sand/70">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-lime" />
                100% dentro da lei
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-copper" />
                Revisao por especialista tributario
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-up">
            <div className="absolute -left-8 -top-6 h-24 w-24 rounded-full bg-lime/20 blur-2xl animate-pulse-soft" />
            <div className="absolute -right-8 bottom-6 h-24 w-24 rounded-full bg-copper/30 blur-2xl animate-pulse-soft" />
            <div className="glass shadow-highlight relative space-y-5 rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-sand/60">Creditos estimados</p>
                  <p className="font-display text-3xl text-lime">R$ 482k</p>
                </div>
                <div className="rounded-full border border-lime/40 px-3 py-1 text-xs font-semibold text-lime">
                  Risco fiscal: baixo
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "ICMS", value: "38%" },
                  { label: "ST", value: "26%" },
                  { label: "PIS/COFINS", value: "21%" },
                  { label: "Outros", value: "15%" }
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-sand/70">
                      <span>{item.label}</span>
                      <span>{item.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-sand/10">
                      <div
                        className="h-2 rounded-full bg-lime"
                        style={{ width: item.value }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-sand/15 bg-sand/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-sand/60">Linha do tempo</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-sand">
                  {[
                    "Diagnostico",
                    "Validacao",
                    "Recuperacao",
                    "Acompanhamento"
                  ].map((step, index) => (
                    <span
                      key={step}
                      className={`rounded-full border px-3 py-1 ${
                        index === 0 ? "border-lime/50 text-lime" : "border-sand/20"
                      }`}
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="glass shadow-soft absolute -bottom-6 left-10 rounded-2xl px-4 py-3 text-xs text-sand/80 animate-drift">
              Selo: 100% dentro da lei
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl text-sand">E-commerces que recuperaram caixa</h2>
            <p className="max-w-md text-sm text-sand/70">
              Marcas atendidas com processos estruturados e rastreaveis.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {logos.map((logo) => (
              <div
                key={logo}
                className="glass flex items-center justify-center rounded-2xl px-4 py-6 text-sm font-semibold text-sand/80"
              >
                {logo}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl py-16">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-lime">Diferenciais</p>
              <h2 className="font-display text-3xl text-sand">
                Recuperacao segura, focada em e-commerce
              </h2>
              <p className="text-sand/70">
                Analise especializada, comunicacao clara e processo transparente do inicio ao acompanhamento.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="glass flex h-full flex-col gap-4 rounded-2xl p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-sand">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-sand/70">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-lime">FAQ</p>
              <h2 className="mt-3 font-display text-3xl text-sand">Respostas transparentes, sem promessas irreais</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="glass group rounded-2xl p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-sand">
                    {faq.question}
                    <span className="ml-4 text-lime transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-sand/70">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl rounded-3xl border border-sand/10 bg-sand/5 p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-2xl text-sand">
                Mais caixa, menos imposto e paz para crescer.
              </h3>
              <div className="mt-3 text-sm text-sand/70">
                Diagnostico inicial para entender se ha creditos. Atendimento em todo o Brasil.
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink shadow-glow">
                Agendar analise
              </button>
              <div className="text-xs text-sand/60">
                Sem promessas irreais: mostramos numeros e base legal.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
