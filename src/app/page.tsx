export default function Home() {
  const navigation = [
    { label: "Works", href: "#works" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const trustMetrics = [
    { label: "制作・改善プロジェクト", value: "18+" },
    { label: "平均初動スピード", value: "7日" },
    { label: "継続改善率", value: "92%" },
    { label: "主要対応領域", value: "企画〜実装" },
  ];

  const featuredWorks = [
    {
      name: "SaaS LP Revamp",
      role: "Lead Frontend / UI設計",
      result: "CVR +38%、直帰率 -21%",
      stack: "Next.js / TypeScript / GA4",
      summary: "フォーム導線を再設計し、離脱ポイントを段階的に改善。",
    },
    {
      name: "D2C Commerce Refresh",
      role: "Design Engineer",
      result: "売上 +24%、表示速度 1.9x",
      stack: "Next.js / Shopify / Edge",
      summary: "商品訴求の情報密度を整理し、購入導線を最短化。",
    },
    {
      name: "Recruiting Brand Site",
      role: "Planner / Frontend",
      result: "応募完了率 +31%",
      stack: "Next.js / CMS / A/B Test",
      summary: "候補者体験を軸にしたストーリー構成とUIを構築。",
    },
  ];

  const processSteps = [
    {
      title: "課題の解像度を上げる",
      text: "ビジネス目標と現状KPIを整理し、改善仮説を言語化します。",
    },
    {
      title: "体験と情報設計",
      text: "導線設計と優先順位を決め、ワイヤーで意思決定を速くします。",
    },
    {
      title: "実装と検証",
      text: "Next.jsで高速実装し、計測イベントを同時に組み込みます。",
    },
    {
      title: "継続改善",
      text: "公開後のデータを見ながら、小さく速く改善を繰り返します。",
    },
  ];

  const skillGroups = [
    {
      title: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Data & Growth",
      items: ["GA4", "A/B Testing", "Search Console", "KPI Design"],
    },
    {
      title: "Backend / Infra",
      items: ["Node.js", "API Design", "Vercel", "GitHub Actions"],
    },
    {
      title: "Design Tools",
      items: ["Figma", "FigJam", "Notion", "Storytelling"],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[var(--text-1)]">
      <div className="aurora aurora-cyan" />
      <div className="aurora aurora-lime" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070d1ccc] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#" className="font-mono text-sm tracking-[0.18em] text-[var(--accent-cyan)]">
            CASE STUDY FIRST
          </a>
          <nav className="hidden items-center gap-7 text-sm text-[var(--text-2)] md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors duration-200 hover:text-[var(--accent-lime)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div className="fade-up">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[var(--accent-cyan)]">
              FRONTEND ENGINEER / DESIGN PARTNER
            </p>
            <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
              成果につながる
              <br />
              Web体験を
              <br />
              設計・実装する。
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--text-2)] md:text-lg">
              ビジュアルの強さとビジネス成果を両立させることを重視しています。
              LP制作から改善運用まで、一貫して伴走します。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#works"
                className="rounded-full bg-[var(--accent-lime)] px-7 py-3 text-sm font-semibold text-[#041022] transition-transform duration-300 hover:-translate-y-0.5"
              >
                制作実績を見る
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-[var(--text-1)] transition-colors duration-300 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                プロジェクトを相談する
              </a>
            </div>
          </div>

          <div className="panel fade-up delay-1 rounded-3xl p-6 md:p-8">
            <p className="text-xs tracking-[0.14em] text-[var(--accent-cyan)]">FEATURE SNAPSHOT</p>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-[#0f1834] p-4">
                <p className="text-xs text-[var(--text-2)]">現在注力していること</p>
                <p className="mt-2 text-xl font-semibold">高速LP改善とUI最適化</p>
              </div>
              <div className="rounded-2xl bg-[#101a38] p-4">
                <p className="text-xs text-[var(--text-2)]">得意な進め方</p>
                <p className="mt-2 text-xl font-semibold">要件定義から公開後改善まで</p>
              </div>
              <div className="rounded-2xl bg-[#111d3d] p-4">
                <p className="text-xs text-[var(--text-2)]">主な技術</p>
                <p className="mt-2 text-xl font-semibold">Next.js / TypeScript / Vercel</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8">
          <div className="panel fade-up delay-2 grid gap-4 rounded-3xl p-6 sm:grid-cols-2 md:grid-cols-4">
            {trustMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-3xl font-semibold text-[var(--accent-cyan)]">{metric.value}</p>
                <p className="mt-1 text-sm text-[var(--text-2)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="works" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-cyan)]">
              FEATURED WORKS
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">代表案件</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredWorks.map((work) => (
              <article
                key={work.name}
                className="panel rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-sm text-[var(--accent-cyan)]">{work.role}</p>
                <h3 className="mt-2 text-2xl font-semibold">{work.name}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--text-2)]">{work.summary}</p>
                <div className="mt-6 space-y-2 text-sm">
                  <p>
                    <span className="text-[var(--text-2)]">Result:</span> {work.result}
                  </p>
                  <p>
                    <span className="text-[var(--text-2)]">Stack:</span> {work.stack}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-cyan)]">PROCESS</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">進め方</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="panel rounded-3xl p-5">
                <p className="font-mono text-xs text-[var(--accent-lime)]">STEP {index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-2)]">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-cyan)]">
              SKILLS & STACK
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">技術領域</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="panel rounded-3xl p-6">
                <h3 className="text-2xl font-semibold">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/20 px-3 py-1 text-sm text-[var(--text-2)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="panel rounded-3xl p-7 md:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-cyan)]">ABOUT</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">価値観と強み</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              <article>
                <h3 className="text-xl font-semibold">課題理解の速さ</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-2)]">
                  表層の要望ではなく、成果に必要な本質課題を見つけることを重視します。
                </p>
              </article>
              <article>
                <h3 className="text-xl font-semibold">実装の再現性</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-2)]">
                  運用時に壊れにくい構成で設計し、更新しやすい実装を徹底します。
                </p>
              </article>
              <article>
                <h3 className="text-xl font-semibold">改善の継続力</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-2)]">
                  公開して終わりではなく、データに基づいた改善サイクルを回し続けます。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 md:px-8">
          <div className="panel rounded-3xl p-8 md:p-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-cyan)]">CONTACT</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">新規制作・改善相談を受付中です</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-2)]">
              LP制作、既存サイトの改善、フロントエンド実装の支援まで対応します。
              まずは要件が曖昧でも問題ありません。現状を整理するところからご一緒します。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:hello@example.com"
                className="rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-semibold text-[#041022] transition-transform duration-300 hover:-translate-y-0.5"
              >
                メールで相談
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                GitHub
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                X
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-[var(--text-2)] md:px-8">
        © {new Date().getFullYear()} Case Study First Portfolio
      </footer>
    </div>
  );
}
