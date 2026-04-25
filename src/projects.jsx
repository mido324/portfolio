const PROJECTS = [
  { n:'01', title:'Rafidain', emph:'POS', meta:'2025 · OFFLINE-FIRST', stack:['typescript','react','indexeddb','pwa'] },
  { n:'02', title:'Doctor', emph:'Scheduler', meta:'2024 · SUPABASE', stack:['react','postgres','playwright','i18n'] },
  { n:'03', title:'Linguist', emph:'Bridge', meta:'2024 · AI · DOCS', stack:['gemini','transformers','docx','pptx'] },
  { n:'04', title:'Invoice', emph:'.app', meta:'2024 · BILINGUAL · PDF', stack:['react','jspdf','tailwind','rtl'] },
  { n:'05', title:'Solar', emph:'Short', meta:'2025 · REMOTION · 60S', stack:['remotion','typescript','ffmpeg'] },
];

function FilmCell({ n, title, emph, meta, stack }) {
  const ref = useRef(null);
  const [pct, setPct] = useState(0);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPct(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div className="cell" ref={ref} onMouseMove={onMove}>
      <span className="nn">{n}</span>
      <div className="ttl">{title} <em>{emph}</em></div>
      <div className="stack">
        {stack.map(s => <span key={s}>{s}</span>)}
      </div>
      <div className="meta">{meta}</div>
      <span className="scrub" style={{ '--scrub': pct + '%' }} />
      <span className="filmstrip" />
    </div>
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
