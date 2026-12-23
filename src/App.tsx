import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Sun,
  Moon,
  Github,
  Linkedin,
  GraduationCap,
  Mail,
  Menu,
  X,
  Search,
  Check,
  FileText,
  Copy,
  Languages,
  Plus,
  Minus,
} from 'lucide-react'
import { Art, Connect, Fusion, Lab, Spectrum } from './Graphics'
import { links, jobs, papers, work, type Project } from './data'

const sections = ['home', 'work', 'publications', 'experience', 'contact']
const out = { target: '_blank', rel: 'noopener noreferrer' }
function save(k: string, v: string) {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* Private browsing */
  }
}
function preference(k: string) {
  try {
    return localStorage.getItem(k)
  } catch {
    return null
  }
}
function Social({ zh }: { zh: boolean }) {
  return (
    <div className="social">
      {(
        [
          [Github, 'GitHub', links.github],
          [Linkedin, 'LinkedIn', links.linkedin],
          [GraduationCap, 'Google Scholar', links.scholar],
          [Mail, zh ? '发送邮件' : 'Email', 'mailto:' + links.email],
        ] as const
      ).map(([Icon, label, href]) => (
        <a
          key={label}
          href={href}
          title={label}
          aria-label={label}
          {...(href.startsWith('https') ? out : {})}
        >
          <Icon size={23} strokeWidth={1.8} />
        </a>
      ))}
    </div>
  )
}
function Heading({ children }: { children: ReactNode }) {
  return (
    <h2>
      <span className="plus" aria-hidden="true" />
      {children}
    </h2>
  )
}
function Detail({
  p,
  zh,
  close,
}: {
  p: Project
  zh: boolean
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    document.body.classList.add('locked')
    return () => {
      d.close()
      document.body.classList.remove('locked')
    }
  }, [])
  return (
    <dialog
      aria-labelledby="project-name"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="inside">
        <button
          className="close"
          onClick={close}
          aria-label={zh ? '关闭' : 'Close'}
        >
          <X size={20} />
        </button>
        <div className={'art ' + p.id}>
          <Art id={p.id} />
        </div>
        <div className="detail">
          <div className="meta">{p.meta}</div>
          <h2 id="project-name">{p.name}</h2>
          <p>{p.text}</p>
          {p.id === 'mango' && <Fusion zh={zh} />}
          {p.id === 'melon' && <Spectrum zh={zh} />}
          {p.id === 'pokemon' && <Connect zh={zh} />}
          {p.url && (
            <a href={p.url} {...out} className="primary">
              {p.kind === 1
                ? zh
                  ? '阅读论文'
                  : 'Read paper'
                : !p.url.includes('github.com')
                  ? zh
                    ? '访问项目网站'
                    : 'Visit website'
                  : zh
                    ? '在 GitHub 查看'
                    : 'View on GitHub'}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

function Papers({
  zh,
  all,
  expand,
}: {
  zh: boolean
  all: boolean
  expand: (v: boolean) => void
}) {
  const [q, query] = useState('')
  const [year, select] = useState('')
  const filtered = papers.filter(
    (p) =>
      (!year || year === p.year) &&
      [p.title, p.authors, p.venue, p.year]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  return (
    <section id="publications">
      <div className="section-head">
        <Heading>{zh ? '论文' : 'Publications'}</Heading>
        <a className="text-link" href={links.scholar} {...out}>
          Google Scholar <ArrowUpRight size={16} />
        </a>
      </div>
      {all && (
        <div className="filters">
          <label>
            <Search size={17} />
            <input
              type="search"
              aria-label={zh ? '搜索论文' : 'Search publications'}
              placeholder={
                zh
                  ? '按标题、作者或期刊搜索'
                  : 'Search titles, authors or venues'
              }
              value={q}
              onChange={(e) => query(e.target.value)}
            />
          </label>
          <select
            aria-label={zh ? '年份' : 'Year'}
            onChange={(e) => select(e.target.value)}
            value={year}
          >
            <option value="">{zh ? '所有年份' : 'All years'}</option>
            {[...new Set(papers.map((p) => p.year))].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
      )}
      <div aria-live="polite">
        {(all ? filtered : papers.slice(0, 3)).map((p) => (
          <article key={p.url} className="paper">
            <span className="year">{p.year}</span>
            <div>
              <a href={p.url} {...out}>
                {p.title}
                <ArrowUpRight size={19} />
              </a>
              <div className="venue">
                {p.venue}
                {p.url === links.melon ? ' · Spotlight' : ''}
              </div>
              {all && (
                <div className="authors">
                  {p.authors.split('Jiaqing Zhang').map((s, i) => (
                    <span key={i}>
                      {i !== 0 && <strong>Jiaqing Zhang</strong>}
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
        {all && !filtered.length && (
          <p>
            {zh ? '没有匹配的论文。' : 'No matching publications.'}{' '}
            <button
              className="text-link"
              onClick={() => {
                query('')
                select('')
              }}
            >
              {zh ? '重置' : 'Clear filters'}
            </button>
          </p>
        )}
      </div>
      <button
        className="more"
        aria-expanded={all}
        onClick={() => {
          if (all) location.hash = 'publications'
          expand(!all)
          query('')
          select('')
          if (all) document.getElementById('publications')?.scrollIntoView()
        }}
      >
        {all
          ? zh
            ? '收起论文'
            : 'Show fewer papers'
          : zh
            ? '查看全部 ' + papers.length + ' 篇论文'
            : 'Browse all ' + papers.length + ' papers'}
        {all ? <Minus size={16} /> : <Plus size={16} />}
      </button>
    </section>
  )
}

export default function App() {
  const [zh, lang] = useState(false),
    [light, theme] = useState(false),
    [menu, toggle] = useState(false)
  const [active, highlight] = useState('home'),
    [category, choose] = useState(0),
    [more, show] = useState(false),
    [all, expand] = useState(false)
  const [detail, display] = useState(''),
    [copied, copy] = useState(false)
  const projects = work(zh)
  const current = projects.find((p) => p.id === detail)
  const labels = zh
    ? ['首页', '作品', '论文', '经历', '联系']
    : ['Home', 'Work', 'Publications', 'Experience', 'Contact']
  const filters = zh
    ? ['全部', '研究', '项目']
    : ['All', 'Research', 'Projects']
  useEffect(() => {
    lang(preference('jz-lang') === 'zh')
    theme(preference('jz-theme') === 'light')
    const onScroll = () => {
      const top = window.innerHeight * 0.28
      const end =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 3
      highlight(
        end
          ? 'contact'
          : sections
              .filter(
                (s) =>
                  document.getElementById(s)!.getBoundingClientRect().top <=
                  top,
              )
              .pop() || 'home',
      )
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') toggle(false)
    }
    const route = () => {
      const hash = location.hash.slice(1)
      if (hash === 'archive') expand(true)
      if (projects.some((p) => p.id === hash)) display(hash)
      if (hash === 'archive' || hash === 'work-all') {
        if (hash === 'work-all') show(true)
        requestAnimationFrame(() =>
          document
            .getElementById(hash === 'archive' ? 'publications' : 'work')
            ?.scrollIntoView(),
        )
      }
    }
    route()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', route)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', route)
    }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
  }, [light, zh])
  const open = (id: string) => {
    if (id === 'publications') {
      expand(true)
      location.hash = 'publications'
      document.getElementById('publications')?.scrollIntoView()
    } else display(id)
  }
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(links.email)
      copy(true)
      setTimeout(() => copy(false), 2200)
    } catch {
      window.prompt(zh ? '复制邮箱' : 'Copy email', links.email)
    }
  }
  return (
    <>
      <a className="skip" href="#work">
        {zh ? '跳转到作品' : 'Skip to work'}
      </a>
      <header>
        <div className="wrap bar">
          <a
            className="brand"
            href="#home"
            onClick={() => toggle(false)}
            aria-label="Jiaqing Zhang"
          >
            <img src="./jz.svg" alt="" width="39" height="28" />
            <span />
          </a>
          <nav id="nav" className={menu ? 'open' : ''}>
            {sections.map((s, i) => (
              <a
                href={'#' + s}
                aria-current={s === active ? 'location' : undefined}
                key={s}
                onClick={() => toggle(false)}
              >
                {labels[i]}
              </a>
            ))}
          </nav>
          <div className="utils">
            <button
              aria-label={zh ? 'English' : '切换到中文'}
              title={zh ? 'English' : '中文'}
              onClick={() => {
                lang(!zh)
                save('jz-lang', zh ? 'en' : 'zh')
              }}
            >
              <Languages size={19} />
            </button>
            <button
              aria-label={
                light
                  ? zh
                    ? '深色模式'
                    : 'Dark mode'
                  : zh
                    ? '浅色模式'
                    : 'Light mode'
              }
              onClick={() => {
                theme(!light)
                save('jz-theme', light ? 'dark' : 'light')
              }}
            >
              {light ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              className="menu"
              aria-label={zh ? '切换导航' : 'Toggle navigation'}
              aria-controls="nav"
              aria-expanded={menu}
              onClick={() => toggle(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap" onClick={() => toggle(false)}>
        <div id="home" className="hero">
          <div className="intro">
            <a className="status" href="#contact">
              <i />
              {zh ? '2027 年 5 月起寻求全职机会' : 'Open to work from May 2027'}
            </a>
            <h1>
              Jiaqing Zhang<span>.</span>
            </h1>
            <div className="role">
              {zh ? '人工智能研究者与工程师' : 'AI Researcher & Engineer'}
            </div>
            <p>
              {zh ? (
                <>
                  我是<strong>佛罗里达大学</strong>
                  博士候选人，研究重症监护中的多模态学习，平时喜欢开发各种神奇的小玩意儿。
                </>
              ) : (
                <>
                  I’m a PhD candidate at the{' '}
                  <strong>University of Florida</strong>. I build multimodal AI
                  for critical care and open-source AI
                  agents tools.
                </>
              )}
            </p>
            <div className="actions">
              <a href={links.resume} className="primary" {...out}>
                <FileText size={18} />
                {zh ? '查看简历' : 'View résumé'}
                <ArrowUpRight size={17} />
              </a>
              <Social zh={zh} />
            </div>
          </div>
          <Lab zh={zh} open={open} />
        </div>
        <section id="work">
          <div className="section-head">
            <Heading>{zh ? '精选作品' : 'Selected work'}</Heading>
            <div
              className="tabs"
              role="group"
              aria-label={zh ? '筛选作品' : 'Filter work'}
            >
              {filters.map((f, i) => (
                <button
                  key={i}
                  aria-pressed={category === i}
                  onClick={() => {
                    choose(i)
                    show(false)
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="cards">
            {projects
              .filter((p) => !category || p.kind === category)
              .slice(0, more ? undefined : 3)
              .map((p) => (
                <button
                  key={p.id}
                  className="card"
                  aria-haspopup="dialog"
                  onClick={() => open(p.id)}
                >
                  <span className={'art ' + p.id}>
                    <Art id={p.id} />
                  </span>
                  <span className="copy">
                    <span className="meta">{p.meta}</span>
                    <span className="name">
                      {p.name}
                      <ArrowUpRight size={20} />
                    </span>
                    <span className="desc">{p.summary}</span>
                  </span>
                </button>
              ))}
          </div>
          {!category && (
            <button
              className="more"
              aria-expanded={more}
              onClick={() => {
                show(!more)
                if (more) document.getElementById('work')?.scrollIntoView()
              }}
            >
              {more
                ? zh
                  ? '收起'
                  : 'Show less'
                : zh
                  ? '查看所有作品'
                  : 'View all work'}
              {more ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
            </button>
          )}
        </section>
        <Papers zh={zh} all={all} expand={expand} />
        <section id="experience">
          <div className="section-head">
            <Heading>{zh ? '工作经历' : 'Experience'}</Heading>
            <a className="text-link" href={links.resume} {...out}>
              {zh ? '简历' : 'Résumé'} <ArrowUpRight size={16} />
            </a>
          </div>
          {jobs.map((j, i) => (
            <details className="job" key={j[1]} open={i === 0}>
              <summary>
                <span className="year">
                  {zh ? j[0].replace('Present', '至今') : j[0]}
                </span>
                <img
                  className="logo"
                  alt=""
                  src={
                    './logo-' +
                    (j[1].includes('Tencent')
                      ? 'tencent'
                      : j[1].includes('IBM')
                        ? 'ibm'
                        : 'uf') +
                    '.svg'
                  }
                  width="88"
                  height="42"
                />
                <span>
                  <strong>{j[zh ? 4 : 1]}</strong>
                  <span>{j[zh ? 5 : 2]}</span>
                </span>
                <Plus size={19} />
              </summary>
              <p>{j[zh ? 6 : 3]}</p>
            </details>
          ))}
        </section>
        <section id="contact">
          <Heading>{zh ? '联系我' : 'Get in touch'}</Heading>
          <p>
            {zh
              ? '我在寻找 2027 年 5 月开始的全职机会，方向是机器学习工程和应用研究。欢迎聊聊工作、科研或开源合作。'
              : 'I’m looking for full-time roles in ML engineering and applied research starting in May 2027. I’d also love to hear about research collaborations and open-source projects.'}
          </p>
          <div className="email">
            <a href={'mailto:' + links.email}>{links.email}</a>
            <button
              onClick={copyAddress}
              aria-label={zh ? '复制邮箱' : 'Copy email'}
            >
              {copied ? <Check size={19} /> : <Copy size={19} />}
            </button>
            <small role="status">{copied && (zh ? '已复制' : 'Copied')}</small>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© 2026 Jiaqing Zhang</span>
        <Social zh={zh} />
        <a href="#home" aria-label={zh ? '返回顶部' : 'Back to top'}>
          <ArrowUp size={19} />
        </a>
      </footer>
      {current && (
        <Detail
          p={current}
          zh={zh}
          close={() => {
            if (projects.some((p) => location.hash === '#' + p.id))
              history.replaceState(
                null,
                '',
                location.pathname + location.search + '#work',
              )
            display('')
          }}
        />
      )}
    </>
  )
}
