export default function Home() {
  const navigation = [
    { label: "WORKS", href: "#works" },
    { label: "PROCESS", href: "#process" },
    { label: "ABOUT", href: "#about" },
    { label: "CONTACT", href: "#contact" },
  ];

  const trustMetrics = [
    { label: "制作・改善プロジェクト", value: "18+" },
    { label: "平均初回提案スピード", value: "48h" },
    { label: "継続改善率", value: "92%" },
    { label: "平均CVR改善幅", value: "+24%" },
  ];

  const featuredWork = {
    name: "SaaS LP Revamp",
    role: "Lead Frontend / UX設計",
    period: "2025.04 - 2025.06",
    result: "CVR +38%、直帰率 -21%",
    stack: "Next.js / TypeScript / GA4",
    challenge:
      "資料請求フォームの離脱率が高く、広告投資に対する成果が伸び悩んでいた。",
    summary:
      "訴求の順序を再設計し、スクロールごとに意思決定情報を配置。計測設計を同時実装して改善サイクルを短縮。",
    kpis: ["CVR +38%", "直帰率 -21%", "平均滞在 +43秒"],
  };

  const otherWorks = [
    {
      name: "D2C Commerce Refresh",
      role: "Design Engineer",
      period: "2025.09 - 2025.11",
      result: "売上 +24%、表示速度 1.9x",
      stack: "Next.js / Shopify / Edge",
      summary: "商品訴求の情報密度を整理し、購入導線を最短化。",
    },
    {
      name: "Recruiting Brand Site",
      role: "Planner / Frontend",
      period: "2025.01 - 2025.03",
      result: "応募完了率 +31%",
      stack: "Next.js / CMS / A/B Test",
      summary: "候補者体験を軸にしたストーリー構成とUIを構築。",
    },
  ];

  const processSteps = [
    {
      title: "診断",
      text: "ビジネス目標、現状KPI、競合を30分で棚卸しして課題を定義。",
      deliverable: "課題マップ",
    },
    {
      title: "設計",
      text: "情報設計と導線をワイヤー化し、訴求の優先順位を確定。",
      deliverable: "ワイヤーフレーム",
    },
    {
      title: "実装",
      text: "Next.jsで高速実装し、GA4イベントと計測タグを同時導入。",
      deliverable: "本番デプロイ",
    },
    {
      title: "改善",
      text: "公開後の行動データをもとに、週次で改善優先度を更新。",
      deliverable: "改善レポート",
    },
  ];

  const skillGroups = [
    {
      title: "Build",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      title: "Measure",
      items: ["GA4", "A/B Testing", "Search Console", "KPI Design"],
    },
    {
      title: "Automate",
      items: ["Node.js", "API Design", "GitHub Actions", "CMS Integration"],
    },
    {
      title: "Narrative",
      items: ["Figma", "Storyboarding", "Copy Direction", "Case Study Writing"],
    },
  ];

  return (
    <div className="site-shell">
      <div className="blob blob-orange" />
      <div className="blob blob-teal" />
      <div className="texture-layer" />

      <header className="site-header">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#" className="wordmark">
            CASE STUDY FOCUS
          </a>
          <nav className="desktop-nav hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="desktop-link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 pb-16">
        <nav className="mobile-nav md:hidden">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="mobile-chip">
              {item.label}
            </a>
          ))}
        </nav>

        <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-14 pt-14 md:grid-cols-[1.12fr_0.88fr] md:px-8 md:pb-16 md:pt-20">
          <div className="reveal rise-1">
            <p className="section-tag">FRONTEND ENGINEER / DESIGN PARTNER</p>
            <h1 className="hero-title">
              伝わるだけじゃなく、
              <br />
              ちゃんと成果が出る
              <br />
              LPをつくる。
            </h1>
            <p className="hero-lead">
              採用・問い合わせ・購入など、ゴールに直結する体験を設計して実装します。
              企画段階から公開後の改善まで、同じ担当者として並走します。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="audience-pill">B2B SaaS</span>
              <span className="audience-pill">D2C</span>
              <span className="audience-pill">採用広報</span>
              <span className="audience-pill">最短2週間ローンチ</span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#works" className="cta-primary">
                代表案件をみる
              </a>
              <a href="#contact" className="cta-secondary">
                相談の流れを確認する
              </a>
            </div>
          </div>

          <aside className="paper-card reveal rise-2 rounded-[28px] p-5 md:p-7">
            <div className="studio-window">
              <div className="studio-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="studio-body">
                <p className="studio-kicker">LIVE CASE SNAPSHOT</p>
                <p className="studio-title">SaaS LP Revamp / 2025 Q2</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="metric-tile">
                    <p className="metric-label">CVR</p>
                    <p className="metric-value">+38%</p>
                  </div>
                  <div className="metric-tile">
                    <p className="metric-label">Bounce</p>
                    <p className="metric-value">-21%</p>
                  </div>
                  <div className="metric-tile">
                    <p className="metric-label">LCP</p>
                    <p className="metric-value">1.7s</p>
                  </div>
                  <div className="metric-tile">
                    <p className="metric-label">Cycle</p>
                    <p className="metric-value">6週</p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--paper-deep)] p-4">
                  <p className="text-xs text-[var(--ink-soft)]">
                    「要件定義 + ワイヤー + 実装 + 計測」をワンストップで実施
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8">
          <div className="trust-band reveal rise-3">
            {trustMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="trust-value">{metric.value}</p>
                <p className="trust-label">{metric.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--ink-soft)]">
            実績集計期間: 2025年1月〜2026年1月 / 自社・受託案件の公開可能データのみ掲載
          </p>
        </section>

        <section id="works" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="section-tag">FEATURED WORKS</p>
            <h2 className="section-title">成果の出た案件を、先に見せます</h2>
          </div>

          <article className="work-feature paper-card reveal rise-1 rounded-[30px] p-6 md:p-8">
            <div className="work-visual">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent-teal)]">
                PRIMARY CASE
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{featuredWork.name}</h3>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">{featuredWork.period}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featuredWork.kpis.map((kpi) => (
                  <span key={kpi} className="kpi-chip">
                    {kpi}
                  </span>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border border-[var(--line)] bg-white/80 p-4">
                <p className="text-xs text-[var(--ink-soft)]">課題</p>
                <p className="mt-1 text-sm leading-7">{featuredWork.challenge}</p>
              </div>
            </div>
            <div className="work-copy">
              <p className="text-sm font-medium text-[var(--accent-teal)]">{featuredWork.role}</p>
              <p className="mt-4 text-base leading-8 text-[var(--ink-soft)]">{featuredWork.summary}</p>
              <div className="mt-7 space-y-3">
                <p className="text-sm">
                  <span className="text-[var(--ink-soft)]">Result:</span> {featuredWork.result}
                </p>
                <p className="text-sm">
                  <span className="text-[var(--ink-soft)]">Stack:</span> {featuredWork.stack}
                </p>
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-coral)]"
              >
                同様の改善を相談する
                <span aria-hidden>→</span>
              </a>
            </div>
          </article>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {otherWorks.map((work, index) => (
              <article
                key={work.name}
                className={`paper-card reveal rounded-[26px] p-6 ${index === 0 ? "rise-2" : "rise-3"}`}
              >
                <p className="text-sm font-medium text-[var(--accent-teal)]">{work.role}</p>
                <h3 className="mt-2 text-2xl font-semibold">{work.name}</h3>
                <p className="mt-1 text-xs text-[var(--ink-soft)]">{work.period}</p>
                <p className="mt-4 text-sm leading-7 text-[var(--ink-soft)]">{work.summary}</p>
                <div className="mt-5 space-y-2 text-sm">
                  <p>
                    <span className="text-[var(--ink-soft)]">Result:</span> {work.result}
                  </p>
                  <p>
                    <span className="text-[var(--ink-soft)]">Stack:</span> {work.stack}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="section-tag">PROCESS</p>
            <h2 className="section-title">速く回せる改善プロセス</h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className={`process-card paper-card reveal rounded-[24px] p-5 ${
                  index % 2 === 0 ? "rise-1" : "rise-2"
                }`}
              >
                <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-coral)]">
                  STEP {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-soft)]">{step.text}</p>
                <p className="mt-4 inline-flex rounded-full bg-[var(--paper-deep)] px-3 py-1 text-xs text-[var(--ink-soft)]">
                  Deliverable: {step.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8">
            <p className="section-tag">SKILLS & STACK</p>
            <h2 className="section-title">設計と実装を切り離さない</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className={`paper-card reveal rounded-[24px] p-6 ${index === 0 ? "rise-1" : "rise-2"}`}
              >
                <h3 className="font-display text-3xl">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            <article className="paper-card reveal rise-1 rounded-[28px] p-7 md:p-9">
              <p className="section-tag">ABOUT</p>
              <h2 className="section-title mt-3">価値観と強み</h2>
              <p className="mt-5 text-base leading-8 text-[var(--ink-soft)]">
                派手な演出より、成果に効く情報設計を優先します。
                ただし見た目は妥協せず、第一印象で「任せたい」と思えるサイトを設計します。
              </p>
              <div className="mt-7 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl bg-[var(--paper-deep)] p-4">
                  <p className="text-sm font-semibold">課題理解</p>
                  <p className="mt-2 text-xs leading-6 text-[var(--ink-soft)]">
                    相談時点で曖昧な要件を、意思決定できる粒度まで整理します。
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--paper-deep)] p-4">
                  <p className="text-sm font-semibold">実装品質</p>
                  <p className="mt-2 text-xs leading-6 text-[var(--ink-soft)]">
                    運用時に更新しやすく、崩れにくい構造を標準化しています。
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--paper-deep)] p-4">
                  <p className="text-sm font-semibold">改善運用</p>
                  <p className="mt-2 text-xs leading-6 text-[var(--ink-soft)]">
                    公開後の計測結果をもとに、優先度を明確にして改善を継続します。
                  </p>
                </div>
              </div>
            </article>

            <aside className="paper-card reveal rise-2 rounded-[28px] p-7 md:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-[var(--accent-coral)]">WORK STYLE</p>
              <blockquote className="mt-4 font-display text-3xl leading-tight">
                「作って終わり」ではなく、
                <br />
                「数字が動くまで」
              </blockquote>
              <p className="mt-6 text-sm leading-7 text-[var(--ink-soft)]">
                仕様が固まっていない段階から、短いサイクルで叩き台を出します。
                まずは現状と目標だけ共有してもらえれば十分です。
              </p>
              <div className="mt-8 rounded-2xl border border-[var(--line)] bg-white/70 p-4 text-sm">
                対応範囲: 要件整理 / ワイヤー / デザイン実装 / 計測設計 / 改善提案
              </div>
            </aside>
          </div>
        </section>

        <section id="contact" className="mx-auto w-full max-w-6xl px-5 pb-8 pt-12 md:px-8">
          <div className="contact-wrap">
            <div>
              <p className="section-tag">CONTACT</p>
              <h2 className="section-title mt-3">まずは3つだけ教えてください</h2>
              <ul className="mt-6 space-y-3 text-sm text-[var(--ink-soft)]">
                <li>1. 目的（例: 問い合わせを増やしたい）</li>
                <li>2. 期限（例: 4週間以内に公開したい）</li>
                <li>3. 現状の課題（例: 離脱率が高い）</li>
              </ul>
              <p className="mt-6 text-sm text-[var(--ink-soft)]">
                要件が固まっていなくても問題ありません。初回は課題整理から始めます。
              </p>
            </div>
            <div className="rounded-[24px] border border-[var(--line)] bg-white/70 p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent-teal)]">GET IN TOUCH</p>
              <div className="mt-5 flex flex-col gap-3">
                <a href="mailto:hello@example.com" className="contact-btn-primary">
                  メールで相談する
                </a>
                <a
                  href="https://github.com/ko-nagai-0801/portfolio-lp"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-btn-secondary"
                >
                  GitHubで実装を見る
                </a>
                <a href="https://x.com/" target="_blank" rel="noreferrer" className="contact-btn-secondary">
                  Xで連絡する
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] px-5 py-8 text-center text-xs text-[var(--ink-soft)] md:px-8">
        © {new Date().getFullYear()} Case Study Focus Portfolio
      </footer>
    </div>
  );
}
