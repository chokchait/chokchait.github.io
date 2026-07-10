// Portfolio components — Chokchai Tawanrat · AI & Growth Strategist
const { useState, useEffect, useRef } = React;
const cx = (...xs) => xs.filter(Boolean).join(' ');

// ─────────────────────────────────────────────────────────────
// Reveal-on-scroll
// ─────────────────────────────────────────────────────────────
const useReveal = () => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
};
const Reveal = ({ children, delay = 0, as: As = 'div', className = '', ...rest }) => {
  const [ref, shown] = useReveal();
  return (
    <As ref={ref} className={cx('reveal', shown && 'reveal-in', className)} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </As>
  );
};

// ─────────────────────────────────────────────────────────────
// Top nav
// ─────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'how', label: 'How I work' },
  { id: 'services', label: 'Work with me' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Nav = ({ active }) => (
  <nav className="nav">
    <div className="nav-inner">
      <a href="#top" className="nav-brand">
        <span className="nav-mark">CT</span>
        <span className="nav-name">Chokchai&nbsp;Tawanrat</span>
        <span className="nav-role">AI &amp; Growth&nbsp;Strategist</span>
      </a>
      <div className="nav-links">
        {NAV_LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} className={cx('nav-link', active === l.id && 'is-active')}>
            <span className="nav-link-num">0{i + 1}</span>
            <span>{l.label}</span>
          </a>
        ))}
      </div>
      <a href="assets/Chokchai-Tawanrat-Resume.pdf" className="nav-cta" target="_blank" rel="noopener">
        Résumé ↗
      </a>
    </div>
  </nav>
);

// ─────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────
const Hero = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  const bkk = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);

  return (
    <header id="top" className="hero">
      <div className="hero-eyebrow">
        <span className="eyebrow-dot" />
        <span>Portfolio · 2026</span>
        <span className="sep">·</span>
        <span>Bangkok · {bkk} ICT</span>
        <span className="sep">·</span>
        <span><span className="dot-live" /> Open to conversations</span>
      </div>

      <div className="hero-main">
        <div className="hero-text">
          <h1 className="display">
            <span className="d-line">Growth strategist who</span>
            <span className="d-line"><em>actually builds</em> the tools</span>
            <span className="d-line">that scale the growth.</span>
          </h1>
          <p className="hero-lede">
            I lead lifecycle, CRM and AI-powered automation across <strong>six APAC markets</strong>.
            When the off-the-shelf tools don't fit, I design and ship our own:
            a B2B sales platform with auto-prospecting, a multi-channel marketing engine,
            and a project tracker the team actually likes. <strong>100+ people</strong> across
            the company use these systems every day.
          </p>

          <div className="hero-ctas">
            <a href="#work" className="btn-primary">
              <span>See selected work</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#contact" className="btn-ghost">Get in touch</a>
          </div>
        </div>

        <aside className="hero-side">
          <div className="hero-photo">
            <img
              src="assets/headshot.jpg"
              alt="Chokchai Tawanrat — portrait"
              className="hero-photo-img"
            />
          </div>
          <dl className="hero-meta">
            <div><dt>Currently</dt><dd>AI &amp; Growth Strategist <span className="muted">@ FunNow Group</span></dd></div>
            <div><dt>Scope</dt><dd>Eatigo + FunNow · 6 APAC markets</dd></div>
            <div><dt>Focus</dt><dd>CRM · Lifecycle · AI automation</dd></div>
            <div><dt>Based</dt><dd>Bangkok, TH</dd></div>
          </dl>
        </aside>
      </div>

      <Marquee />
    </header>
  );
};

const Marquee = () => {
  const items = [
    'Claude Code', 'n8n', 'CleverTap', 'Braze', 'Supabase', 'Lovable', 'OpenAI', 'Apify',
    'Lifecycle segmentation', 'A/B testing', 'Predictive cohorts',
    'Auto cold outreach', 'AI content generation', 'Slack workflows',
    'Push · Email · In-app · WhatsApp', 'CLTV growth',
  ];
  const seq = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {seq.map((it, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-bullet">◇</span>{it}
          </span>
        ))}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// NOW — what I'm working on this quarter
// ─────────────────────────────────────────────────────────────
const Now = () => (
  <section id="now" className="section section-now">
    <div className="now-inner">
      <Reveal className="section-label" as="div">
        <span className="label-bar" />
        <span>Now · Q3 2026</span>
      </Reveal>
      <Reveal as="h2" className="now-headline" delay={60}>
        Leading AI &amp; growth across the <em>FunNow Group</em>, overseeing both Eatigo and FunNow business units.
      </Reveal>
      <div className="now-grid">
        <Reveal className="now-card" delay={80}>
          <div className="now-card-k">Rolling out</div>
          <div className="now-card-v">A custom B2B sales platform that replaces the legacy CRM with auto-prospecting and AI outreach.</div>
        </Reveal>
        <Reveal className="now-card" delay={140}>
          <div className="now-card-k">Scaling</div>
          <div className="now-card-v">A group-wide marketing automation engine: push, email, video, blog and in-app, generated and shipped at multi-market speed.</div>
        </Reveal>
        <Reveal className="now-card" delay={200}>
          <div className="now-card-k">Shipping</div>
          <div className="now-card-v">A homegrown project tracker: Kanban, Gantt and docs with an AI scribe wired into Slack.</div>
        </Reveal>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────
// Selected Work
// ─────────────────────────────────────────────────────────────
const projects = [
  {
    id: 'b2b-sales-platform',
    num: '01',
    year: '2025–26',
    title: 'B2B Sales Platform',
    subtitle: 'A custom CRM with built-in lead generation and AI-powered cold outreach.',
    role: 'AI & Growth strategist · Product owner',
    stack: ['Claude Code', 'Supabase', 'Lovable / Vite', 'OpenAI', 'Lead enrichment APIs', 'E-contract integration'],
    outcomes: [
      ['Replaces', 'legacy SaaS CRM (Zoho)'],
      ['Scope', 'lead gen → outreach → pipeline → contract'],
      ['Speed', 'merchant added in under 3 minutes'],
      ['Built by', 'me: strategy, schema, UI, automations'],
    ],
    body: 'The sales team needed something Zoho couldn\'t do: turn the top of the funnel from a manual list into an always-on engine. I designed and shipped a platform that ingests prospects, enriches them with AI, fans out personalised cold outreach across email and chat channels, and follows every reply all the way to e-signature, in one tool, owned by us, built around how the team actually sells.',
    highlights: [
      'Auto-prospecting pipeline pulls fresh leads, enriches with AI, and dedupes against the existing book of business.',
      'Cold outreach sequences (1-4 touches) generated by AI, sent across email + chat, with reply sentiment auto-classified.',
      'Persona-aware UI: BD/Sales rep, country lead, lead-gen manager, and sales-ops each see the slice they need.',
      'BD adds a merchant from Google in under 3 minutes, scrape to live. Used daily across 6 markets.',
      'Replaces a paid SaaS contract with a tool that fits the workflow instead of bending it.',
    ],
    preview: 'salesFlow',
    tags: ['B2B', 'Sales CRM', 'AI pipeline', 'Lead gen'],
    caseStudy: 'https://github.com/chokchait/automation-case-studies/blob/main/01-lead-gen-agent.md',
  },
  {
    id: 'marketing-automation',
    num: '02',
    year: '2024–26',
    title: 'Marketing Automation Engine',
    subtitle: 'Group-level lifecycle and content engine across 7 APAC markets.',
    role: 'Lifecycle Growth Manager → AI & Growth Strategist',
    stack: ['n8n', 'CleverTap', 'Claude Code', 'CDP segmentation', 'AI content generation', 'A/B framework', 'Internal admin tooling'],
    outcomes: [
      ['Markets', 'TH · TW · MY · SG · PH · HK · JP'],
      ['Channels', 'push · email · in-app · video · blog'],
      ['Time saved', '≈84 hours handed back every month'],
      ['Built by', 'me: strategy, automation, AI content'],
    ],
    body: 'When you run lifecycle for two brands across seven markets, manual campaign production breaks. I rebuilt the engine end-to-end: AI generates first-draft copy and creative variants for every channel, an internal admin handles set-up and scheduling, and CleverTap orchestrates the journeys. The team now operates at multi-market speed without scaling headcount.',
    highlights: [
      'Channel coverage: push notifications, EDM, in-app pop-ups, short-form video scripts, and blog content all generated and routed from one place.',
      'AI does first-draft copy + localisation per market; humans review and approve. Campaign setup went from hours to minutes.',
      'Predictive segmentation (CLTV tier · churn risk · dormancy) drives every send: relevance, not volume.',
      'Runs 2+ push campaigns a day per market, roughly 400 a month before counting EDM and banners.',
      'Hands the team back about 84 hours of manual setup a month, around 12 hours per market.',
      'Internal admin replaces vendor tooling for set-up and asset routing.',
    ],
    preview: 'channels',
    tags: ['Lifecycle', 'CRM', 'AI content', 'APAC'],
    caseStudy: 'https://github.com/chokchait/automation-case-studies/blob/main/02-campaign-auto-setup.md',
  },
  {
    id: 'project-tracker',
    num: '03',
    year: '2025',
    title: 'Project Tracker',
    subtitle: 'Jira + Notion, rebuilt for one team that needed both.',
    role: 'Builder · PM · designer',
    stack: ['Claude Code', 'Supabase', 'React + TS', 'Slack integration', 'OpenAI summariser', 'Gantt + Kanban + Doc'],
    outcomes: [
      ['Replaces', 'two SaaS subscriptions'],
      ['Views', 'Kanban · Gantt · Doc'],
      ['Adoption', 'team picked it up on day one'],
    ],
    body: 'Jira was too rigid for how we plan, Notion too loose for how we execute. I built a single tool with Kanban for the daily flow, a Gantt for the quarter ahead, and docs for the context behind every task, synced two-way with Slack so status updates happen where the team already talks. An AI scribe writes the Friday recap; PMs edit, never draft.',
    highlights: [
      'Three views on one source of truth: Kanban for daily, Gantt for the roadmap, Docs for context.',
      'Slack two-way sync: status flips in the tool when a thread resolves; updates flow back to the channel.',
      'AI scribe drafts the weekly recap from activity logs, so PMs spend minutes on it, not hours.',
      'Cancelled two SaaS subscriptions on rollout.',
    ],
    preview: 'tracker',
    tags: ['Internal tool', 'PM ops', 'AI scribe'],
  },
];

const Work = () => (
  <section id="work" className="section">
    <Reveal className="section-head" as="div">
      <div className="section-label">
        <span className="label-bar" />
        <span>Selected work</span>
      </div>
      <h2 className="section-title">
        Three systems I built. Each one replaces a tool, a workflow, or both.
      </h2>
    </Reveal>

    <div className="work-list">
      {projects.map((p, i) => <ProjectCard key={p.id} p={p} idx={i} />)}
    </div>
  </section>
);

const ProjectCard = ({ p, idx }) => (
  <Reveal as="article" className="project" delay={idx * 60}>
    <header className="project-header">
      <div className="project-num">{p.num}</div>
      <div className="project-headline">
        <div className="project-meta-line">
          <span className="project-year">{p.year}</span>
          <span className="project-tags">
            {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
          </span>
        </div>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-sub">{p.subtitle}</p>
      </div>
    </header>

    <div className="project-grid">
      <div className="project-preview">
        {p.preview === 'salesFlow' && <SalesFlowPreview />}
        {p.preview === 'channels' && <ChannelsPreview />}
        {p.preview === 'tracker' && <TrackerPreview />}
      </div>

      <div className="project-copy">
        <dl className="project-outcomes">
          {p.outcomes.flatMap(([k, v]) => [
            <dt key={k + '-k'}>{k}</dt>,
            <dd key={k + '-v'}>{v}</dd>,
          ])}
        </dl>

        <p className="project-body-text">{p.body}</p>

        <div className="project-section-label">What it does</div>
        <ul className="project-highlights">
          {p.highlights.map((h, i) => (
            <li key={i}><span className="hl-bullet">·</span><span>{h}</span></li>
          ))}
        </ul>

        <div className="project-section-label">Stack</div>
        <div className="project-stack">
          {p.stack.map(s => <span key={s} className="chip">{s}</span>)}
        </div>

        {p.caseStudy && (
          <a href={p.caseStudy} target="_blank" rel="noopener" className="project-case-link">
            Read the build story ↗
          </a>
        )}
      </div>
    </div>
  </Reveal>
);

// ─────────────────────────────────────────────────────────────
// Project previews
// ─────────────────────────────────────────────────────────────
const SalesFlowPreview = () => {
  const steps = [
    { k: '01', name: 'Discover', sub: 'auto-prospect by region + segment' },
    { k: '02', name: 'Enrich', sub: 'AI fills gaps · scores fit' },
    { k: '03', name: 'Outreach', sub: 'AI-written, multi-channel, sequenced' },
    { k: '04', name: 'Reply', sub: 'sentiment auto-classified' },
    { k: '05', name: 'Pipeline', sub: 'Cold → Warm → Hot → Won' },
    { k: '06', name: 'Contract', sub: 'e-sign + onboarding' },
  ];
  return (
    <div className="preview preview-flow">
      <div className="preview-head">
        <span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" />
        <span className="preview-title">b2b-sales-platform · lead → contract</span>
      </div>
      <div className="flow-list">
        {steps.flatMap((s, i) => {
          const items = [
            <div key={s.k} className="flow-step">
              <div className="flow-step-k">{s.k}</div>
              <div className="flow-step-name">{s.name}</div>
              <div className="flow-step-sub">{s.sub}</div>
            </div>,
          ];
          if (i < steps.length - 1) {
            items.push(<div key={s.k + '-arrow'} className="flow-arrow">→</div>);
          }
          return items;
        })}
      </div>
      <div className="preview-foot">
        <span className="ai-dot" /> AI is active at every step: enrichment · copy · reply classification
      </div>
    </div>
  );
};

const ChannelsPreview = () => {
  const channels = [
    { name: 'Push', icon: '◉', desc: 'segmented, time-zoned' },
    { name: 'Email', icon: '✉', desc: 'EDM + transactional' },
    { name: 'In-app', icon: '◇', desc: 'pop-ups + nudges' },
    { name: 'Video', icon: '▶', desc: 'short-form scripts' },
    { name: 'Blog', icon: '¶', desc: 'long-form content' },
  ];
  const markets = ['TH', 'TW', 'MY', 'SG', 'PH', 'HK', 'JP'];
  return (
    <div className="preview preview-channels">
      <div className="preview-head">
        <span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" />
        <span className="preview-title">marketing-automation · group · 7 markets</span>
      </div>
      <div className="channels-section">
        <div className="ch-section-label">Channels</div>
        <div className="channels-grid">
          {channels.map(c => (
            <div key={c.name} className="channel">
              <span className="channel-icon">{c.icon}</span>
              <span className="channel-name">{c.name}</span>
              <span className="channel-desc">{c.desc}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="channels-section">
        <div className="ch-section-label">Markets</div>
        <div className="markets-row">
          {markets.map(m => <span key={m} className="market-pill">{m}</span>)}
        </div>
      </div>
      <div className="channels-section">
        <div className="ch-section-label">Pipeline</div>
        <div className="pipeline-row">
          <span className="pipe-step">AI draft</span>
          <span className="pipe-arrow">→</span>
          <span className="pipe-step">Human review</span>
          <span className="pipe-arrow">→</span>
          <span className="pipe-step">Internal admin</span>
          <span className="pipe-arrow">→</span>
          <span className="pipe-step pipe-step-active">CleverTap dispatch</span>
        </div>
      </div>
    </div>
  );
};

const TrackerPreview = () => {
  const [tab, setTab] = useState('board');
  return (
    <div className="preview preview-tracker">
      <div className="preview-head">
        <span className="preview-dot" /><span className="preview-dot" /><span className="preview-dot" />
        <span className="preview-title">project-tracker · {tab}</span>
      </div>
      <div className="tracker-tabs">
        {['board', 'gantt', 'doc'].map(t => (
          <button key={t} className={cx('tracker-tab', tab === t && 'is-active')} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
        <span className="tracker-slack">
          <span className="slack-dot" /> Slack synced
        </span>
      </div>
      {tab === 'board' && <TrackerBoard />}
      {tab === 'gantt' && <TrackerGantt />}
      {tab === 'doc' && <TrackerDoc />}
      <div className="tracker-foot">
        <span className="ai-dot" /> AI scribe: <em>"3 tasks moved to Done this week. Draft recap ready."</em>
      </div>
    </div>
  );
};

const TrackerBoard = () => {
  const cols = [
    { name: 'Backlog', items: [{ t: 'Push CTR experiment', tag: 'CRM' }, { t: 'Cohort tier v3', tag: 'data' }] },
    { name: 'In progress', items: [{ t: 'Outreach seq A/B', tag: 'AI', active: true }, { t: 'PDP funnel review', tag: 'eng' }] },
    { name: 'Review', items: [{ t: 'Voucher mechanics doc', tag: 'PM' }] },
    { name: 'Done', items: [{ t: 'Weekly recap (AI)', tag: 'AI' }] },
  ];
  return (
    <div className="tr-grid">
      {cols.map(c => (
        <div key={c.name} className="tr-col">
          <div className="tr-col-h"><span>{c.name}</span><span className="tr-count">{c.items.length}</span></div>
          {c.items.map((it, i) => (
            <div key={i} className={cx('tr-card', it.active && 'is-active')}>
              <div className="tr-card-t">{it.t}</div>
              <div className="tr-card-tag">{it.tag}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

const TrackerGantt = () => {
  const rows = [
    { name: 'Sales platform v2', start: 0, len: 8, color: 'accent' },
    { name: 'Push automation', start: 1, len: 4, color: 'ink' },
    { name: 'Content engine', start: 3, len: 6, color: 'accent' },
    { name: 'AI scribe rollout', start: 5, len: 3, color: 'ink' },
    { name: 'Q3 planning', start: 9, len: 2, color: 'accent' },
  ];
  const weeks = 12;
  return (
    <div className="gantt">
      <div className="gantt-header">
        {Array.from({ length: weeks }).map((_, i) => (
          <span key={i} className="gantt-week">W{i + 1}</span>
        ))}
      </div>
      {rows.map(r => (
        <div key={r.name} className="gantt-row">
          <span className="gantt-name">{r.name}</span>
          <div className="gantt-track">
            <div
              className={cx('gantt-bar', `gantt-bar-${r.color}`)}
              style={{ left: `${(r.start / weeks) * 100}%`, width: `${(r.len / weeks) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const TrackerDoc = () => (
  <div className="doc">
    <div className="doc-h">Q2 — Growth memo</div>
    <div className="doc-meta">Updated 2 hrs ago · 3 collaborators</div>
    <div className="doc-block doc-h2"># Bets this quarter</div>
    <div className="doc-block">Ship the new sales platform to <strong>TH and TW</strong>, retire Zoho by end of quarter.</div>
    <div className="doc-block doc-h2"># Lifecycle priorities</div>
    <div className="doc-block">— Push CTR lift via AI-generated subject lines<br/>— Reactivate dormant cohort (90d+)<br/>— In-app pop-up sequence for new users</div>
    <div className="doc-tag">Linked tasks: <span className="chip chip-sm">+12</span></div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// How I Work
// ─────────────────────────────────────────────────────────────
const How = () => {
  const steps = [
    { n: '01', t: 'Listen for the friction', d: 'I start where the team is wasting time. The cost is usually not money: it\'s context-switching, manual production, or tools that don\'t fit how they actually work.' },
    { n: '02', t: 'Strategy first, system second', d: 'Lifecycle, funnel, retention: the strategy comes from data, not vibes. Segments, cohorts, A/B logic. Then I design the system that delivers it.' },
    { n: '03', t: 'AI is a coworker, not magic', d: 'I treat AI as a junior teammate: brief it well, review its output, give it the parts that don\'t need judgement. The team keeps the judgement.' },
    { n: '04', t: 'Build what you can\'t buy', d: 'I lean on SaaS where it\'s good. When the off-the-shelf option breaks our workflow, I design and ship our own, with Claude Code as my primary build partner plus Supabase, prompts, and webhooks.' },
    { n: '05', t: 'Measure what matters', d: 'CLTV, retention, conversion, activation. If a campaign or system doesn\'t move one of those, it\'s not interesting yet.' },
  ];
  return (
    <section id="how" className="section">
      <Reveal className="section-head" as="div">
        <div className="section-label"><span className="label-bar" /><span>How I work</span></div>
        <h2 className="section-title">Strategy → system → measurement. <em>In that order.</em></h2>
      </Reveal>

      <div className="how-list">
        {steps.map((s, i) => (
          <Reveal key={s.n} as="div" className="how-step" delay={i * 60}>
            <div className="how-n">{s.n}</div>
            <div className="how-body">
              <h3 className="how-t">{s.t}</h3>
              <p className="how-d">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────
// Services — side automation projects
// ─────────────────────────────────────────────────────────────
const services = [
  {
    k: '01',
    t: 'Automation audit',
    d: 'We walk through how your team actually works and find the workflows eating the most hours. You get a short build plan with honest effort estimates. Useful even if you build it without me.',
  },
  {
    k: '02',
    t: 'Workflow builds',
    d: 'n8n pipelines that connect your CRM, sheets, email, LINE or WhatsApp. Scraping, dedup, enrichment, notifications: the unglamorous plumbing that gives your team their hours back.',
  },
  {
    k: '03',
    t: 'AI agents & internal tools',
    d: 'Slack bots your team can self-serve from, and small internal tools that replace SaaS you barely use. Built with Claude Code and Supabase, handed over with docs.',
  },
];

const Services = () => (
  <section id="services" className="section">
    <Reveal className="section-head" as="div">
      <div className="section-label"><span className="label-bar" /><span>Work with me</span></div>
      <h2 className="section-title">
        I take on a small number of automation projects <em>on the side</em>.
      </h2>
    </Reveal>

    <div className="svc-grid">
      {services.map((s, i) => (
        <Reveal key={s.k} as="div" className="svc-card" delay={i * 60}>
          <div className="svc-k">{s.k}</div>
          <h3 className="svc-t">{s.t}</h3>
          <p className="svc-d">{s.d}</p>
        </Reveal>
      ))}
    </div>

    <Reveal as="div" className="svc-foot" delay={200}>
      <p className="svc-note">
        The systems above are the portfolio: same stack, same patterns, sized to your team.
        Deeper write-ups live in my <a href="https://github.com/chokchait/automation-case-studies" target="_blank" rel="noopener" className="svc-link">case studies</a>.
        How it runs: you describe the friction, we scope it on a short call, I build and hand over with docs. You own everything at the end.
      </p>
      <a href="mailto:chokchai.tawanrat@gmail.com?subject=Automation%20project" className="btn-primary">Tell me about your workflow</a>
    </Reveal>
  </section>
);

// ─────────────────────────────────────────────────────────────
// Experience
// ─────────────────────────────────────────────────────────────
const experiences = [
  {
    company: 'FunNow Group',
    location: 'Bangkok',
    role: 'Senior Business Partner, AI Growth & Strategy',
    period: 'Oct 2025 — Present',
    note: 'Group-level, overseeing Eatigo + FunNow business units',
    bullets: [
      'Lead AI-powered growth across the group: lifecycle, CRM, internal tooling, and sales operations. The systems are used by 100+ people across the company.',
      'Built a custom B2B sales platform with Claude Code, replacing the legacy CRM with auto-prospecting and AI outreach. BD adds a merchant in under 3 minutes.',
      'Scaled multi-channel marketing automation (push · email · in-app · video · blog) across 7 APAC markets. About 84 hours of manual setup handed back every month.',
      'Built an internal project tracker (Kanban + Gantt + Doc) with AI summaries, now used team-wide.',
    ],
  },
  {
    company: 'Eatigo',
    location: 'Bangkok',
    role: 'Lifecycle Growth Manager',
    period: 'Aug 2024 — Oct 2025',
    bullets: [
      'Led end-to-end lifecycle across 7 APAC markets (activation, retention, monetization, reactivation) to grow CLTV.',
      'Ran lifecycle automation, predictive segmentation, and personalised engagement in CleverTap.',
      'Designed CRM programs: gamification, loyalty, and voucher mechanics tuned by A/B testing.',
      'Used AI to scale content production and improve segmentation accuracy.',
    ],
  },
  {
    company: 'Lazada',
    location: 'Bangkok',
    role: 'Thailand CRM Lead',
    period: 'Apr 2024 — Jul 2024',
    bullets: [
      'Owned CRM for Thailand\'s non-paid traffic: strategy, planning, execution, iterative optimization.',
      'Ran A/B tests to lift CTR / CR and retention KPIs.',
      'Mentored the team on segmentation logic and personalised messaging.',
    ],
  },
  {
    company: 'Lazada',
    location: 'Bangkok',
    role: 'Product Operations Associate',
    period: 'Jan 2024 — Apr 2024',
    bullets: [
      'Worked with product devs in UAT to improve the Product Detail Page.',
      'Conversion analysis to lift CVR through funnel + content optimization.',
      'Ran the Reviewer Incentive Program to grow review volume.',
    ],
  },
  {
    company: 'Lazada',
    location: 'Bangkok',
    role: 'CRM Associate',
    period: 'Aug 2022 — Dec 2023',
    bullets: [
      'Owned customer communications end-to-end, brief to deployment.',
      'A/B tested content for message relevance and engagement.',
      'Personalised messaging across the journey; owned Thailand CRM KPIs.',
    ],
  },
  {
    company: 'Central Department Store',
    location: 'Bangkok',
    role: 'Content Marketing Project Manager',
    period: 'Sep 2021 — Aug 2022',
    bullets: [
      'Managed SKU migration across online and offline channels for data accuracy and digital UX.',
      'Improved warranty modules on Central Online via content restructure.',
    ],
  },
  {
    company: 'Central Department Store',
    location: 'Bangkok',
    role: 'Content Traffic Department Manager',
    period: 'Jun 2021 — Sep 2021',
    bullets: [
      'Led daily ops and cross-team coordination for on-time delivery.',
      'Improved process visibility through structured tracking.',
    ],
  },
  {
    company: 'Central Department Store',
    location: 'Bangkok',
    role: 'Content Marketing Coordinator',
    period: 'Mar 2021 — Jun 2021',
    bullets: [
      'Coordinated SKU data, production schedules, and QC with stakeholders.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="section">
    <Reveal className="section-head" as="div">
      <div className="section-label"><span className="label-bar" /><span>Experience</span></div>
      <h2 className="section-title">Seven years across APAC retail, e-commerce, and growth tech.</h2>
    </Reveal>

    <div className="timeline">
      {experiences.map((e, i) => (
        <Reveal key={i} as="div" className="tl-item" delay={i * 30}>
          <div className="tl-period"><span>{e.period}</span></div>
          <div className="tl-marker">
            <span className="tl-dot" />
            <span className="tl-line" />
          </div>
          <div className="tl-content">
            <div className="tl-head">
              <h3 className="tl-role">{e.role}</h3>
              <div className="tl-co">{e.company} <span className="tl-loc">· {e.location}</span></div>
              {e.note && <div className="tl-note">{e.note}</div>}
            </div>
            <ul className="tl-bullets">
              {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal className="edu-row" as="div">
      <div className="edu-label">Education</div>
      <div className="edu-body">
        <strong>BSc Psychology</strong>, Srinakharinwirot University · 2013–2017
      </div>
    </Reveal>
  </section>
);

// ─────────────────────────────────────────────────────────────
// Skills
// ─────────────────────────────────────────────────────────────
const skillGroups = [
  { name: 'CRM & Engagement', items: ['CleverTap', 'Braze', 'Marketing Automation', 'Segmentation', 'Personalization', 'Journey Mapping', 'Retention Strategy', 'Loyalty & Voucher Mechanics', 'Predictive Modeling', 'Lifecycle Optimization'] },
  { name: 'AI & Automation', items: ['Claude Code', 'n8n', 'Claude (Sonnet/Opus)', 'OpenAI API', 'Prompt design', 'AI content generation', 'Reply classification', 'Auto-prospecting pipelines', 'AI summarisers'] },
  { name: 'Data & Analytics', items: ['A/B Testing', 'Funnel Optimization', 'Cohort Tracking', 'Behavioral Analysis', 'KPI Frameworks', 'Tableau', 'SQL (basics)', 'Google Analytics'] },
  { name: 'Build / Tools', items: ['Claude Code', 'n8n', 'Supabase', 'Lovable', 'Apify', 'CDP', 'CMS', 'Slack workflows', 'Webhooks', 'Internal admin tooling'] },
  { name: 'Channels', items: ['Push', 'Email / EDM', 'In-app', 'Short-form video', 'Long-form blog', 'WhatsApp', 'LINE'] },
  { name: 'Soft', items: ['Cross-functional leadership', 'Project management', 'Communication', 'Problem solving'] },
];

const Skills = () => (
  <section className="section">
    <Reveal className="section-head" as="div">
      <div className="section-label"><span className="label-bar" /><span>Skills</span></div>
      <h2 className="section-title">The toolkit: <em>strategy</em>, <em>AI ops</em>, and <em>building</em>.</h2>
    </Reveal>
    <div className="skills-grid">
      {skillGroups.map((g, i) => (
        <Reveal key={g.name} as="div" className="skill-group" delay={i * 50}>
          <div className="skill-head">
            <span className="skill-num">0{i + 1}</span>
            <span className="skill-name">{g.name}</span>
          </div>
          <div className="skill-items">
            {g.items.map(it => <span key={it} className="chip chip-sm">{it}</span>)}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────────────────────
const Contact = () => (
  <section id="contact" className="section section-contact">
    <div className="contact-inner">
      <Reveal className="section-label" as="div">
        <span className="label-bar" />
        <span>Contact</span>
      </Reveal>
      <Reveal as="h2" className="contact-display">
        Got a CRM problem worth automating?<br/>
        <em>Let's talk.</em>
      </Reveal>
      <Reveal as="div" className="contact-grid" delay={100}>
        <a href="mailto:chokchai.tawanrat@gmail.com" className="contact-card">
          <div className="contact-k">Email</div>
          <div className="contact-v">chokchai.tawanrat@gmail.com</div>
          <div className="contact-arrow">↗</div>
        </a>
        <a href="tel:+66626914625" className="contact-card">
          <div className="contact-k">Phone</div>
          <div className="contact-v">062 691 4625</div>
          <div className="contact-arrow">↗</div>
        </a>
        <a href="https://www.linkedin.com/in/chokchai-tawanrat-4199081a9/" target="_blank" rel="noopener" className="contact-card">
          <div className="contact-k">LinkedIn</div>
          <div className="contact-v">in/chokchai-tawanrat</div>
          <div className="contact-arrow">↗</div>
        </a>
        <a href="https://github.com/chokchait" target="_blank" rel="noopener" className="contact-card">
          <div className="contact-k">GitHub</div>
          <div className="contact-v">github.com/chokchait</div>
          <div className="contact-arrow">↗</div>
        </a>
        <a href="assets/Chokchai-Tawanrat-Resume.pdf" target="_blank" rel="noopener" className="contact-card" style={{ gridColumn: '1 / -1' }}>
          <div className="contact-k">Résumé</div>
          <div className="contact-v">PDF · updated Jul 2026</div>
          <div className="contact-arrow">↓</div>
        </a>
      </Reveal>
    </div>
    <footer className="footer">
      <span>© 2026 Chokchai Tawanrat</span>
      <span>Designed &amp; built · Bangkok</span>
    </footer>
  </section>
);

// ─────────────────────────────────────────────────────────────
// Active section
// ─────────────────────────────────────────────────────────────
const useActiveSection = () => {
  const [active, setActive] = useState('top');
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.id);
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
};

// ─────────────────────────────────────────────────────────────
// Tweaks — palettes + fonts
// ─────────────────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "noir-amber",
  "fontPair": "newsreader-geist",
  "showMarquee": true
}/*EDITMODE-END*/;

const PALETTES = {
  'cream-coral': {
    '--bg': 'oklch(97% 0.012 75)',
    '--bg-2': 'oklch(94% 0.018 72)',
    '--surface': 'oklch(99% 0.006 80)',
    '--ink': 'oklch(20% 0.018 50)',
    '--ink-2': 'oklch(40% 0.018 50)',
    '--ink-3': 'oklch(60% 0.012 60)',
    '--rule': 'oklch(86% 0.015 70)',
    '--accent': 'oklch(60% 0.16 32)',
    '--accent-ink': 'oklch(99% 0 0)',
  },
  'paper-ink': {
    '--bg': 'oklch(98% 0.004 90)',
    '--bg-2': 'oklch(95% 0.006 90)',
    '--surface': 'oklch(99.5% 0.002 90)',
    '--ink': 'oklch(15% 0.01 270)',
    '--ink-2': 'oklch(38% 0.01 270)',
    '--ink-3': 'oklch(60% 0.008 270)',
    '--rule': 'oklch(87% 0.005 270)',
    '--accent': 'oklch(45% 0.18 260)',
    '--accent-ink': 'oklch(99% 0 0)',
  },
  'sage-forest': {
    '--bg': 'oklch(96% 0.012 130)',
    '--bg-2': 'oklch(93% 0.018 130)',
    '--surface': 'oklch(99% 0.006 130)',
    '--ink': 'oklch(18% 0.02 150)',
    '--ink-2': 'oklch(38% 0.02 150)',
    '--ink-3': 'oklch(58% 0.015 145)',
    '--rule': 'oklch(85% 0.018 140)',
    '--accent': 'oklch(48% 0.13 155)',
    '--accent-ink': 'oklch(98% 0 0)',
  },
  'noir-amber': {
    '--bg': 'oklch(15% 0.012 60)',
    '--bg-2': 'oklch(20% 0.014 60)',
    '--surface': 'oklch(20% 0.012 60)',
    '--ink': 'oklch(95% 0.008 70)',
    '--ink-2': 'oklch(78% 0.008 70)',
    '--ink-3': 'oklch(58% 0.008 70)',
    '--rule': 'oklch(30% 0.012 60)',
    '--accent': 'oklch(78% 0.16 75)',
    '--accent-ink': 'oklch(18% 0.012 60)',
  },
};

const FONT_PAIRS = {
  'newsreader-geist': {
    '--font-display': '"Newsreader", Georgia, serif',
    '--font-body': '"Geist", "Inter", system-ui, sans-serif',
    '--font-mono': '"Geist Mono", ui-monospace, monospace',
  },
  'instrument-geist': {
    '--font-display': '"Instrument Serif", Georgia, serif',
    '--font-body': '"Geist", "Inter", system-ui, sans-serif',
    '--font-mono': '"Geist Mono", ui-monospace, monospace',
  },
  'all-geist': {
    '--font-display': '"Geist", system-ui, sans-serif',
    '--font-body': '"Geist", system-ui, sans-serif',
    '--font-mono': '"Geist Mono", ui-monospace, monospace',
  },
  'all-mono': {
    '--font-display': '"Geist Mono", ui-monospace, monospace',
    '--font-body': '"Geist Mono", ui-monospace, monospace',
    '--font-mono': '"Geist Mono", ui-monospace, monospace',
  },
};

const applyTokens = (paletteKey, fontKey) => {
  const root = document.documentElement;
  const palette = PALETTES[paletteKey] || PALETTES['cream-coral'];
  const font = FONT_PAIRS[fontKey] || FONT_PAIRS['newsreader-geist'];
  Object.entries(palette).forEach(([k, v]) => root.style.setProperty(k, v));
  Object.entries(font).forEach(([k, v]) => root.style.setProperty(k, v));
  root.setAttribute('data-mode', paletteKey === 'noir-amber' ? 'dark' : 'light');
};

// ─────────────────────────────────────────────────────────────
// App
// ─────────────────────────────────────────────────────────────
const App = () => {
  const active = useActiveSection();
  const [t, setTweak] = window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];

  useEffect(() => { applyTokens(t.palette, t.fontPair); }, [t.palette, t.fontPair]);

  return (
    <div style={{ display: 'contents' }}>
      <Nav active={active} />
      <Hero />
      <Now />
      <Work />
      <How />
      <Services />
      <Experience />
      <Skills />
      <Contact />

      {window.TweaksPanel && (
        <window.TweaksPanel>
          <window.TweakSection label="Palette" />
          <window.TweakRadio
            label="Tone"
            value={t.palette}
            onChange={(v) => setTweak('palette', v)}
            options={[
              { value: 'cream-coral', label: 'Cream · coral' },
              { value: 'paper-ink', label: 'Paper · ink' },
              { value: 'sage-forest', label: 'Sage · forest' },
              { value: 'noir-amber', label: 'Noir · amber' },
            ]}
          />
          <window.TweakSection label="Typography" />
          <window.TweakRadio
            label="Font pair"
            value={t.fontPair}
            onChange={(v) => setTweak('fontPair', v)}
            options={[
              { value: 'newsreader-geist', label: 'Newsreader · Geist' },
              { value: 'instrument-geist', label: 'Instrument · Geist' },
              { value: 'all-geist', label: 'All Geist (sans)' },
              { value: 'all-mono', label: 'All mono' },
            ]}
          />
          <window.TweakSection label="Display" />
          <window.TweakToggle
            label="Marquee strip"
            value={t.showMarquee}
            onChange={(v) => setTweak('showMarquee', v)}
          />
        </window.TweaksPanel>
      )}
      <style>{`.marquee { display: ${t.showMarquee ? 'block' : 'none'}; }`}</style>
    </div>
  );
};

window.PortfolioApp = App;
