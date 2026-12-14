import { Link } from 'react-router-dom';
import { profile, products, portfolioProjects, useCases } from '../data/site.js';
import { blogs } from '../data/blog.js';
import ProjectCard from '../components/ProjectCard.jsx';
import { ProductWindow, ResultCard, AppFrame, FxCard } from '../components/ProductUI.jsx';

const faqs = [
  { q: 'What do you build?', a: 'AI products: RAG pipelines, LangGraph agents and the web and mobile apps around them. My flagship is an AI News Aggregator called InsightStream; CareerAI and DocGPT are recent examples too.' },
  { q: 'Who do you work with?', a: 'Teams shipping software that real people use. I have worked on the Vodafone Idea app at national scale and at smaller teams building their first AI product.' },
  { q: 'Can you take a product from idea to production?', a: 'Yes. Discovery, architecture, backend, frontend, deployment and evaluation. I use FastAPI, LangGraph and React, and I write the tests and docs too.' },
  { q: 'Do you work freelance or full-time?', a: 'Both. I take freelance product builds and longer full-time or contract roles. Tell me the timeline and I will say what fits.' },
  { q: 'Where are you based?', a: 'Pune, India. I work with teams across time zones.' }
];

export default function Home() {
  return (
    <div className="page">
      {/* HERO — product window collage */}
      <section className="hero hero--collage" id="top" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">AI products and RAG systems for real teams</h1>
              <p className="t-lead hero__lead">I am {profile.name}, a GenAI engineer in Pune. I build document-aware assistants, agents and SaaS apps, and take them from first commit to production.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href={`mailto:${profile.email}`}>Hire me</a>
                <Link className="btn btn--secondary" to="/products">See the products</Link>
              </div>
              <p className="hero__proof"><span className="dot" aria-hidden="true" />Systems I helped build are used by 10M+ people.</p>
            </div>
            <div className="hero__art span-6 start-7" role="img" aria-label="AI News Aggregator story feed and an open article with its AI summary">
              <div className="ly-piece ly-piece--main"><ProductWindow /></div>
              <div className="ly-piece ly-piece--note"><ResultCard /></div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PRODUCT, BIG */}
      <section className="section" id="insightstream" aria-labelledby="insightstream-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Flagship product</p>
            <h2 id="insightstream-h">AI News Aggregator. The signal, not the noise.</h2>
            <p className="lede">InsightStream pulls AI stories from RSS feeds and YouTube, writes short LLM summaries, sorts them into topics and sends a personalized email digest at 08:00. You read what matters; the crawler does the rest.</p>
          </div>
          <AppFrame />
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--primary" to="/products/insightstream">See how it works</Link>
            <a className="btn btn--secondary" href="https://ai-news-insightstream.vercel.app/" target="_blank" rel="noreferrer">Open the live app</a>
          </div>
        </div>
      </section>

      {/* FEATURES — different layout from the app frame */}
      <section className="section section--surface" id="features" aria-labelledby="features-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">What it does</p>
            <h2 id="features-h">Four jobs the aggregator takes off your plate.</h2>
          </div>
          <div className="grid open-cards">
            <article className="card card--open span-6">
              <h3>Multi-source ingestion</h3>
              <p>Pulls new stories from RSS feeds and YouTube channels on a daily schedule — no tabs to check.</p>
              <div className="panel"><FxCard title="Ingested" value="18 today" note="9 sources · 5 YouTube" bars={[{ label: 1, w: '72%' }, { label: 2, w: '90%' }, { label: 3, w: '58%' }]} barLabel="Sources" /></div>
            </article>
            <article className="card card--open span-6">
              <h3>AI summaries & topics</h3>
              <p>Every item gets a short summary, a clear title and a category from an LLM, with the source kept.</p>
              <div className="panel"><FxCard title="Summaries" value="READY" note="Title · bullets · category" /></div>
            </article>
            <article className="card card--open span-6">
              <h3>Personalized email digest</h3>
              <p>Subscribers get one clean email with only the topics they follow, sent in their own timezone.</p>
              <div className="panel"><FxCard title="Digest" value="08:00" note="Matched to 3 topics" bars={[{ label: 1, w: '88%' }, { label: 2, w: '64%' }, { label: 3, w: '76%' }]} barLabel="Topics" /></div>
            </article>
            <article className="card card--open span-6">
              <h3>Accounts & scheduling</h3>
              <p>JWT sign-in, subscription management and APScheduler jobs, deployed with Docker on Render.</p>
              <div className="panel"><FxCard title="Scheduler" value="DAILY" note="JWT · APScheduler · Docker" bars={[{ label: 1, w: '82%' }, { label: 2, w: '48%' }]} barLabel="Jobs" /></div>
            </article>
          </div>
        </div>
      </section>

      {/* DEALT MOMENT — word-highlight */}
      <section className="section statement" data-moment="word-highlight" aria-label="How I work">
        <div className="wrap">
          <p className="t-label">How I work</p>
          <p className="mo-wh__text">I build software that ships to production, not demos that stay in a <strong>notebook</strong>. Every product here has real users, a live link and code you can read.</p>
        </div>
      </section>

      {/* USE CASES */}
      <section className="section section--surface usecase" id="work" aria-labelledby="work-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Expertise</p>
            <h2 id="work-h">The kinds of software I build.</h2>
            <p className="lede">Six areas, all grounded in systems that run in production today.</p>
          </div>
          <div className="card-grid-3">
            {useCases.map((u) => (
              <article className="card" key={u.id}>
                <span className="ic" aria-hidden="true">{u.icon}</span>
                <h3>{u.title}</h3>
                <p>{u.desc}</p>
                <span className="ex">{u.example}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section" id="numbers" aria-labelledby="numbers-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">At a glance</p>
            <h2 id="numbers-h">A decade of building and shipping.</h2>
          </div>
          <div className="stats-row">
            {profile.stats.map((s) => (
              <div className="stat-cell" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="section section--surface" id="portfolio" aria-labelledby="portfolio-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Selected work</p>
            <h2 id="portfolio-h">Enterprise and open-source projects.</h2>
            <p className="lede">From a national telecom super-app to open-source RAG tooling.</p>
          </div>
          <div className="card-grid-3">
            {portfolioProjects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 'var(--s-6)' }}>
            <Link className="btn btn--secondary" to="/portfolio">See the full portfolio</Link>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="section" id="blog" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="section-head">
            <p className="t-label">Writing</p>
            <h2 id="blog-h">Notes on agents, RAG and evaluation.</h2>
            <p className="lede">Published on Medium. Plain accounts of what works in production.</p>
          </div>
          <div className="blog-layout">
            <article className="blog-feature">
              <div className="blog-feature__art" aria-hidden="true">GEN_AI</div>
              <h3>{blogs[0].title}</h3>
              <p>{blogs[0].excerpt}</p>
              <div className="mono muted" style={{ fontSize: 'var(--t-small)' }}>{blogs[0].date} · {blogs[0].readingTime} read · {blogs[0].claps} claps</div>
              <a className="link" href={`https://medium.com/@dev_shivam_thakur/${blogs[0].slug}`} target="_blank" rel="noreferrer">Read on Medium</a>
            </article>
            <div className="blog-list">
              {blogs.slice(1, 4).map((b) => (
                <a key={b.slug} href={`https://medium.com/@dev_shivam_thakur/${b.slug}`} target="_blank" rel="noreferrer">
                  <span className="meta"><span>{b.date}</span><span>{b.readingTime} read</span></span>
                  <h4>{b.title}</h4>
                  <p>{b.excerpt.slice(0, 120)}{b.excerpt.length > 120 ? '…' : ''}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--surface" id="faq" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="faq-wrap">
            <div className="section-head">
              <p className="t-label">Questions</p>
              <h2 id="faq-h">Before you get in touch.</h2>
              <p className="lede">Still unsure? <Link className="link" to="/contact">Send a message</Link>.</p>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <div className="faq__item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
