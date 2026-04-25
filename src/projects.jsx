const PROJECTS = [
  {
    n:'01',
    title:'Doctor',
    emph:'Scheduler',
    meta:'2024 · HEALTHCARE · SUPABASE',
    stack:['react','typescript','supabase','playwright','i18n'],
    href:'https://doctor-scheduler-9mm.pages.dev',
    linkType:'LIVE',
  },
  {
    n:'02',
    title:'AI',
    emph:'Voice Agent',
    meta:'2025 · VOICE · AI',
    stack:['typescript','vapi','twilio','openai','supabase'],
    href:'https://github.com/mido324/ai-voice-agent',
    linkType:'GITHUB',
  },
  {
    n:'03',
    title:'Rafidain',
    emph:'POS',
    meta:'2025 · OFFLINE-FIRST · BILINGUAL',
    stack:['typescript','react','indexeddb','pwa','rtl'],
    href:'https://al-rafidain-pos.pages.dev',
    linkType:'LIVE',
  },
  {
    n:'04',
    title:'Invoice',
    emph:'.app',
    meta:'2024 · BILINGUAL · PDF',
    stack:['react','typescript','jspdf','rtl'],
    href:'https://github.com/mido324/invoice-app',
    linkType:'GITHUB',
  },
  {
    n:'05',
    title:'Linguist',
    emph:'Bridge',
    meta:'2024 · AI · DOCS',
    stack:['react','typescript','gemini','transformers','docx'],
    href:'https://github.com/mido324/linguistbridge-v2',
    linkType:'GITHUB',
  },
];

function FilmCell({ n, title, emph, meta, stack, href, linkType }) {
  const ref = useRef(null);
  const [pct, setPct] = useState(0);
  const [hovered, setHovered] = useState(false);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPct(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${title} ${emph} ${linkType.toLowerCase()} link`}
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <div
        className="cell"
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            fontFamily: 'var(--mono)',
            fontSize: 10,
            letterSpacing: '.2em',
            textTransform: 'uppercase',
            lineHeight: 1,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 180ms ease, color 180ms ease',
            color: hovered ? '#000' : 'var(--saffron)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
        >
          {`↗ ${linkType}`}
        </span>
        <span className="nn">{n}</span>
        <div className="ttl">{title} <em>{emph}</em></div>
        <div className="stack">
          {stack.map(s => <span key={s}>{s}</span>)}
        </div>
        <div className="meta">{meta}</div>
        <span className="scrub" style={{ '--scrub': pct + '%' }} />
        <span className="filmstrip" />
      </div>
    </a>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ position: 'relative' }}>
      <SectionLabel num="03" text="Highlight Reel / `ls projects/`" />
      <div style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'end', gap: 24, marginBottom: 96, maxWidth: 1100 }}>
        <h2 className="reveal" style={{ maxWidth: '14ch' }}>Plays from the <span className="italic">archive.</span></h2>
        <div className="reveal" style={{ fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.22em', color:'var(--ink-dim)', textAlign:'right' }}>
          HOVER A ROW → SCRUB THE TAPE
        </div>
      </div>
      <div className="film reveal">
        {PROJECTS.map(p => <FilmCell key={p.n} {...p} />)}
      </div>
    </section>
  );
}
window.Projects = Projects;
