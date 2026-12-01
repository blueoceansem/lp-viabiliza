import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, BarChart3, Bot, Brain, CalendarClock, Check, ChevronDown, CreditCard, FileSpreadsheet,
  LineChart, ShieldCheck, Sparkles, Timer, TrendingDown, Upload, UserRound, Wallet, Zap,
} from "lucide-react";
import logo from "@/assets/logo-white.png.asset.json";
import neico from "@/assets/client-neico.webp.asset.json";
import shopfisio from "@/assets/client-shopfisio.webp.asset.json";
import sambatech from "@/assets/client-sambatech.webp.asset.json";
import martins from "@/assets/client-martins.png.asset.json";
import umv from "@/assets/client-umv.webp.asset.json";
import { Reveal } from "@/components/lp/reveal";
import { brl, calcularSobra, precoAnualMensal } from "@/lib/finance";

const TITLE = "Viabiliza — Descubra quanto sobra de lucro na sua empresa";
const TRIAL_DAYS = 7;
const DESC = `A Viabiliza transforma seus extratos em DRE e fluxo de caixa com IA. Teste grátis por ${TRIAL_DAYS} dias.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA_TEXT = `Começar meus ${TRIAL_DAYS} dias grátis`;
const AVISO = "Cartão necessário. Nada será cobrado durante o teste.";

function Cta({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <a href="#planos" className="btn-lime group">
        {CTA_TEXT}
        <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
      </a>
      <p className="mt-3 flex items-center gap-2 text-sm opacity-80">
        <CreditCard className="size-4" /> {AVISO}
      </p>
    </div>
  );
}

function Index() {
  return (
    <main className="overflow-x-clip font-sans">
      <Header />
      <Hero />
      <Clientes />
      <Calculadora />
      <Problema />
      <ComoFunciona />
      <Recursos />
      <Confianca />
      <Planos />
      <Faq />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <img src={logo.url} alt="Viabiliza" className="h-7 w-auto" />
        <nav className="hidden items-center gap-8 text-sm text-navy-foreground/85 md:flex">
          <a href="#como-funciona" className="hover:text-lime">Como funciona</a>
          <a href="#recursos" className="hover:text-lime">Recursos</a>
          <a href="#planos" className="hover:text-lime">Planos</a>
          <a href="#duvidas" className="hover:text-lime">Dúvidas</a>
        </nav>
        <a href="#planos" className="btn-outline-light text-sm">Teste grátis</a>
      </div>
    </header>
  );
}

const indicadores = [
  { v: "60%", l: "menos tempo de gestão", i: Timer },
  { v: "3×", l: "mais crédito aprovado", i: TrendingDown },
  { v: "+10", l: "setores atendidos", i: BarChart3 },
  { v: "R$ 10 mi", l: "em recebíveis antecipados", i: Wallet },
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pb-24 pt-36 text-navy-foreground lg:pb-32 lg:pt-44">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-royal/40 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-soft px-4 py-1.5 text-xs font-medium text-lime">
              <Sparkles className="size-4 animate-wiggle" /> DRE e fluxo de caixa com IA
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] md:text-5xl lg:text-[3.4rem]">
              Empresário, sua empresa fatura. <span className="text-lime">Mas quanto sobra de lucro?</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg font-light text-navy-foreground/85">
              A Viabiliza transforma seus extratos em DRE e fluxo de caixa com IA e mostra para onde o seu dinheiro está indo.
            </p>
            <p className="mt-4 font-medium">Teste grátis por {TRIAL_DAYS} dias. Depois, planos a partir de R$ 99/mês.</p>
          </Reveal>
          <Reveal delay={300}>
            <Cta className="mt-8" />
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {indicadores.map(({ v, l, i: Icon }) => (
                <div key={l} className="rounded-2xl border border-navy-foreground/10 bg-navy-soft/60 p-4">
                  <Icon className="mb-2 size-5 text-lime animate-floaty" />
                  <div className="text-2xl font-bold text-lime">{v}</div>
                  <div className="text-xs leading-snug text-navy-foreground/75">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <PainelDre />
        </Reveal>
      </div>
    </section>
  );
}

function PainelDre() {
  const linhas = [
    ["Receita bruta", "R$ 248.600", ""],
    ["(-) Impostos", "R$ 19.880", "neg"],
    ["(-) Custos (CMV)", "R$ 112.340", "neg"],
    ["= Lucro bruto", "R$ 116.380", "sub"],
    ["(-) Despesas operacionais", "R$ 78.920", "neg"],
    ["= Resultado líquido", "R$ 37.460", "total"],
  ];
  const barras = [42, 58, 50, 72, 64, 86];
  return (
    <div className="relative mx-auto max-w-lg">
      <span className="absolute -left-6 top-10 size-5 rounded-full bg-lime animate-floaty" />
      <span className="absolute -right-3 bottom-16 size-3 rounded-full bg-lime animate-floaty [animation-delay:1s]" />
      <span className="absolute -bottom-6 left-24 size-8 rounded-full bg-sky/70 animate-floaty [animation-delay:2s]" />
      <div className="absolute -right-8 -top-10 hidden size-40 rounded-full bg-lime sm:block" />
      <div className="relative rounded-3xl bg-card p-6 text-card-foreground shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Painel Viabiliza</p>
            <p className="font-semibold">DRE · Outubro</p>
          </div>
          <span className="rounded-full bg-lime/20 px-3 py-1 text-xs font-semibold text-lime-dark">Margem 15,1%</span>
        </div>
        <div className="mb-5 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl bg-teal p-3 text-accent-foreground"><p>Entradas</p><p className="font-bold">R$ 248,6 mil</p></div>
          <div className="rounded-xl bg-orange p-3 text-accent-foreground"><p>Saídas</p><p className="font-bold">R$ 211,1 mil</p></div>
          <div className="rounded-xl bg-royal p-3 text-accent-foreground"><p>Saldo</p><p className="font-bold">R$ 37,5 mil</p></div>
        </div>
        <ul className="space-y-2 text-sm">
          {linhas.map(([n, v, t]) => (
            <li key={n} className={`flex justify-between rounded-lg px-3 py-1.5 ${t === "total" ? "bg-navy font-semibold text-navy-foreground" : t === "sub" ? "bg-mist font-medium" : ""}`}>
              <span>{n}</span>
              <span className={t === "neg" ? "text-destructive" : ""}>{v}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex h-20 items-end gap-2 border-t pt-3">
          {barras.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-sky animate-grow" style={{ height: `${h}%`, animationDelay: `${i * 120 + 400}ms` }} />
          ))}
        </div>
      </div>
      <div className="absolute -bottom-8 -left-6 flex items-center gap-3 rounded-2xl bg-card p-3 pr-5 text-card-foreground shadow-card animate-floaty [animation-delay:1.5s]">
        <span className="grid size-10 place-items-center rounded-full bg-lime text-navy"><Bot className="size-5" /></span>
        <div className="text-xs"><p className="font-semibold">Consultor-IA</p><p className="text-muted-foreground">Suas despesas subiram 8%</p></div>
      </div>
    </div>
  );
}

function Clientes() {
  const logos = [
    { name: "Neico", url: neico.url },
    { name: "Shopfisio", url: shopfisio.url },
    { name: "Sambatech", url: sambatech.url },
    { name: "Martins", url: martins.url },
    { name: "UMV", url: umv.url },
    { name: "Invest Minas", url: "/logos/invest-minas.png" },
    { name: "Grupo Elo", url: "/logos/grupo-elo.jpg" },
    { name: "Senhor Sorriso Odontologia", url: "/logos/senhor-sorriso.png" },
    { name: "Grupo Avva", url: "/logos/grupo-avva.jpg" },
    { name: "Grupo TechBiz", url: "/logos/grupo-techbiz.svg" },
    { name: "V4 Company", url: "/logos/v4-company.png" },
    { name: "Expandir Franquias", url: "/logos/expandir-franquias.jpg" },
    { name: "Al Sultan", url: "/logos/al-sultan.png" },
    { name: "Floresta em Pé", url: "/logos/floresta-em-pe.jpg" },
    { name: "Wama Diagnóstica", url: "/logos/wama.jpg" },
    { name: "VDM Acabamentos & Tintas", url: "/logos/vdm.jpg" },
    { name: "Vida Veda", url: "/logos/vida-veda.webp" },
  ];
  return (
    <section className="bg-mist py-16">
      <Reveal>
        <h2 className="px-6 text-center text-2xl font-semibold md:text-3xl">
          Empresas que já organizam seus números com a Viabiliza
        </h2>
      </Reveal>
      <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee [animation-duration:82s] motion-reduce:w-full motion-reduce:animate-none">
          {[false, true].map((duplicate) => (
            <div
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={
                duplicate
                  ? "flex shrink-0 items-center gap-20 pr-20 motion-reduce:hidden"
                  : "flex shrink-0 items-center gap-20 pr-20 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-8 motion-reduce:px-10"
              }
            >
              {logos.map(({ name, url }) => (
                <img
                  key={name}
                  src={url}
                  alt={duplicate ? "" : name}
                  className="h-12 w-auto object-contain grayscale transition hover:grayscale-0"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampoValor({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5 flex items-center rounded-xl border border-input bg-background px-4 focus-within:ring-2 focus-within:ring-ring">
        <span className="text-muted-foreground">R$</span>
        <input inputMode="numeric" value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))} placeholder="0" className="w-full bg-transparent px-2 py-3 outline-none" />
      </div>
    </label>
  );
}

function Calculadora() {
  const [f, setF] = useState("100000");
  const [c, setC] = useState("55000");
  const [d, setD] = useState("30000");
  const [res, setRes] = useState<ReturnType<typeof calcularSobra> | null>(null);
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <span className="grid size-14 place-items-center rounded-2xl bg-lime text-navy animate-pulse-ring"><Wallet className="size-7" /></span>
          <h2 className="mt-6 text-3xl font-bold md:text-4xl">Quanto sobra do seu faturamento?</h2>
          <p className="mt-4 text-lg text-muted-foreground">Informe seu faturamento mensal, custos e despesas para visualizar uma estimativa do resultado.</p>
        </Reveal>
        <Reveal delay={150}>
          <form
            onSubmit={(e) => { e.preventDefault(); setRes(calcularSobra(+f || 0, +c || 0, +d || 0)); }}
            className="rounded-3xl border bg-card p-8 shadow-card"
          >
            <div className="space-y-4">
              <CampoValor label="Faturamento mensal" value={f} onChange={setF} />
              <CampoValor label="Custos mensais" value={c} onChange={setC} />
              <CampoValor label="Despesas mensais" value={d} onChange={setD} />
            </div>
            <button type="submit" className="btn-lime mt-6 w-full">Calcular quanto sobra</button>
            {res && (
              <div className={`mt-6 rounded-2xl p-5 animate-in fade-in zoom-in-95 ${res.sobra >= 0 ? "bg-navy text-navy-foreground" : "bg-destructive text-destructive-foreground"}`}>
                <p className="text-sm opacity-80">Sobra estimada por mês</p>
                <p className="text-3xl font-bold">{brl(res.sobra)}</p>
                <p className="mt-1 text-sm">Margem de {res.margem.toFixed(1).replace(".", ",")}% do faturamento</p>
              </div>
            )}
            <p className="mt-4 text-center text-xs text-muted-foreground">Estimativa baseada nos valores informados.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const dores = [
  { i: TrendingDown, t: "Você vende o mês inteiro, mas não sabe quanto ficou", d: "Depois de pagar fornecedores, folha e despesas, sobra menos do que esperava. Sem os números organizados, fica difícil entender o que consumiu sua margem." },
  { i: CalendarClock, t: "A conta vence e o saldo não cobre", d: "O dinheiro entrou, outros pagamentos saíram e você só percebe o aperto quando precisa pagar uma obrigação." },
  { i: FileSpreadsheet, t: "O expediente acaba, mas a planilha continua", d: "Você abre o extrato, procura cada lançamento e classifica as movimentações na mão. O tempo que deveria usar para gerir a empresa fica preso na conferência." },
];

function Problema() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-royal/40 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal><h2 className="text-center text-4xl font-bold md:text-5xl">Faturar não é <span className="text-lime">lucrar.</span></h2></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {dores.map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={k * 120}>
              <div className="group h-full rounded-3xl border border-navy-foreground/10 bg-navy-soft/70 p-8 transition hover:-translate-y-1 hover:border-lime/60">
                <span className="grid size-14 place-items-center rounded-full bg-lime text-navy transition group-hover:scale-110">
                  <Icon className="size-7 animate-wiggle" style={{ animationDelay: `${k * 400}ms` }} />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                <p className="mt-3 font-light text-navy-foreground/80">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const passos = [
  { i: Upload, t: "Importe seus extratos.", d: "Reúna as movimentações financeiras da sua empresa." },
  { i: Brain, t: "Deixe a IA organizar os números.", d: "A Viabiliza transforma os dados em DRE, fluxo de caixa e indicadores." },
  { i: LineChart, t: "Entenda os números antes de decidir.", d: "Conte com o Consultor-IA e, conforme o plano, um especialista financeiro." },
];

function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><h2 className="mx-auto max-w-2xl text-center text-3xl font-bold md:text-4xl">Do extrato à visão do seu resultado em 3 passos.</h2></Reveal>
        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-lime md:block" />
          {passos.map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={k * 150} className="relative text-center">
              <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-card shadow-card">
                <Icon className="size-8 text-royal animate-floaty" style={{ animationDelay: `${k * 500}ms` }} />
                <span className="absolute -right-1 -top-1 grid size-8 place-items-center rounded-full bg-lime text-sm font-bold text-navy">{k + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const recursos = [
  { i: BarChart3, t: "DRE e margens", d: "Veja como receitas, custos e despesas compõem o resultado da empresa.", c: "bg-teal" },
  { i: LineChart, t: "Fluxo de caixa projetado", d: "Visualize entradas e saídas previstas para se preparar para os próximos pagamentos.", c: "bg-orange" },
  { i: Bot, t: "Consultor-IA", d: "Pergunte sobre seus números e receba explicações para apoiar suas decisões.", c: "bg-sky" },
  { i: UserRound, t: "Consultor humano", d: "No plano Controle, tenha uma hora mensal com um especialista financeiro para discutir suas dúvidas e prioridades.", c: "bg-royal" },
];

function Recursos() {
  return (
    <section id="recursos" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><h2 className="mx-auto max-w-3xl text-center text-3xl font-bold md:text-4xl">Entenda o que reduz seu lucro e o que aperta seu caixa.</h2></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {recursos.map(({ i: Icon, t, d, c }, k) => (
            <Reveal key={t} delay={k * 100}>
              <div className="group flex h-full gap-5 rounded-3xl border bg-card p-8 transition hover:-translate-y-1 hover:shadow-card">
                <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${c} text-accent-foreground transition group-hover:rotate-6 group-hover:scale-110`}>
                  <Icon className="size-7" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Confianca() {
  const itens = [
    { i: Zap, t: "Tecnologia", d: "A IA organiza extratos em DRE e fluxo de caixa." },
    { i: UserRound, t: "Gente", d: "Especialistas financeiros para orientar suas decisões." },
    { i: ShieldCheck, t: "Seus dados, só seus", d: "Cada empresa só enxerga os próprios dados, com login e permissão por usuário." },
  ];
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-navy-foreground">
      <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-lime/20" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal><h2 className="mx-auto max-w-2xl text-center text-3xl font-bold md:text-4xl">Tecnologia para organizar. <span className="text-lime">Gente para orientar.</span></h2></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {itens.map(({ i: Icon, t, d }, k) => (
            <Reveal key={t} delay={k * 120} className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-lime text-navy animate-pulse-ring"><Icon className="size-8" /></span>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 font-light text-navy-foreground/80">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const planos = [
  { n: "Básico", p: 99, d: "DRE, fluxo de caixa e relatórios com IA.", f: ["DRE e margens", "Fluxo de caixa projetado", "Relatórios com IA"] },
  { n: "Plus", p: 149.9, d: "Tudo do Básico + Consultor-IA.", f: ["Tudo do Básico", "Consultor-IA"], destaque: true },
  { n: "Controle", p: 399.9, d: "Tudo do Plus + uma hora por mês com consultor financeiro.", f: ["Tudo do Plus", "1 hora/mês com consultor financeiro"] },
];

function Planos() {
  const [anual, setAnual] = useState(false);
  return (
    <section id="planos" className="bg-mist py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal><h2 className="mx-auto max-w-3xl text-center text-3xl font-bold md:text-4xl">Descubra quanto sobra. Teste a Viabiliza por {TRIAL_DAYS} dias grátis.</h2></Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mt-8 flex w-fit rounded-full bg-card p-1 shadow-card">
            {[["Mensal", false], ["Anual · 2 meses grátis", true]].map(([l, v]) => (
              <button key={String(l)} onClick={() => setAnual(v as boolean)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${anual === v ? "bg-navy text-navy-foreground" : "text-muted-foreground"}`}>{l as string}</button>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {planos.map((pl, k) => {
            const preco = anual ? precoAnualMensal(pl.p) : pl.p;
            return (
              <Reveal key={pl.n} delay={k * 120}>
                <div className={`relative flex h-full flex-col rounded-3xl p-8 transition hover:-translate-y-1 ${pl.destaque ? "bg-navy text-navy-foreground shadow-card md:scale-105" : "border bg-card"}`}>
                  {pl.destaque && <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-lime px-4 py-1 text-xs font-bold text-navy">Mais escolhido</span>}
                  <h3 className="text-xl font-semibold">{pl.n}</h3>
                  <p className="mt-4"><span className="text-4xl font-bold">{brl(preco)}</span><span className="opacity-70">/mês</span></p>
                  <p className="mt-1 h-5 text-xs opacity-70">{anual ? `cobrado anualmente: ${brl(pl.p * 10)}` : ""}</p>
                  <p className="mt-4 opacity-85">{pl.d}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {pl.f.map((x) => <li key={x} className="flex gap-2"><Check className="size-5 shrink-0 text-lime" />{x}</li>)}
                  </ul>
                  <a href="#planos" className="btn-lime mt-8 w-full text-sm">{CTA_TEXT}</a>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground"><CreditCard className="size-4" />{AVISO}</p>
      </div>
    </section>
  );
}

const faqs = [
  ["Preciso entender de finanças?", "Não. A IA organiza os dados e ajuda você a compreender os números da empresa."],
  ["Meus dados ficam seguros?", "Cada empresa só enxerga os próprios dados, com login e permissão por usuário."],
  ["Quanto tempo dura o teste?", `Você pode testar a Viabiliza gratuitamente por ${TRIAL_DAYS} dias.`],
  ["Preciso cadastrar um cartão?", "Sim. O cartão é necessário para começar, mas nada será cobrado durante o teste."],
  ["E se eu cancelar?", "Se cancelar durante o teste, nada é cobrado. Depois, você pode cancelar quando quiser."],
  ["Quanto tempo leva para ver o DRE?", "Assim que você importa os extratos, a IA organiza os números e monta seu DRE."],
  ["Qual plano escolher?", "Quer só ver os números? Básico. Quer tirar dúvidas com a IA? Plus. Quer conversar com um especialista todo mês? Controle."],
  ["Todos os planos incluem consultoria humana?", "Não. O plano Controle inclui uma hora mensal com um consultor financeiro."],
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal><h2 className="text-center text-3xl font-bold md:text-4xl">Dúvidas rápidas</h2></Reveal>
        <div className="mt-12 space-y-3">
          {faqs.map(([q, a], k) => (
            <Reveal key={q} delay={k * 50}>
              <div className={`rounded-2xl border transition ${open === k ? "border-lime bg-mist" : "bg-card"}`}>
                <button onClick={() => setOpen(open === k ? null : k)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                  {q}
                  <ChevronDown className={`size-5 shrink-0 text-lime-dark transition-transform ${open === k ? "rotate-180" : ""}`} />
                </button>
                {open === k && <p className="px-5 pb-5 text-muted-foreground animate-in fade-in slide-in-from-top-1">{a}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold md:text-4xl">Sua empresa fatura. <span className="text-lime">Descubra quanto sobra.</span></h2>
          <Cta className="mt-8 flex flex-col items-center" />
        </Reveal>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-navy-foreground/70 md:flex-row">
          <img src={logo.url} alt="Viabiliza" className="h-6 w-auto" />
          <p>© {new Date().getFullYear()} Viabiliza. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
