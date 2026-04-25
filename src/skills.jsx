const SKILLS_GROUPS = [
  { half: '1ST HALF', name: 'Languages', items: [
    { n:'TypeScript', p:95, tag:'CAPTAIN' },
    { n:'Python', p:90, tag:'STARTING XI' },
  ]},
  { half: '2ND HALF', name: 'Systems', items: [
    { n:'Linux / Arch', p:96, tag:'BTW' },
    { n:'Postgres', p:88, tag:'STARTING XI' },
    { n:'Redis', p:74, tag:'ROTATION' },
  ]},
  { half: 'EXTRA TIME', name: 'Frontend', items: [
    { n:'React', p:92, tag:'STARTING XI' },
    { n:'React Native', p:80, tag:'STARTING XI' },
    { n:'Redux', p:82, tag:'STARTING XI' },
    { n:'Next.js', p:84, tag:'ROTATION' },
    { n:'CSS / Tailwind', p:88, tag:'STARTING XI' },
    { n:'WebGL / Canvas', p:62, tag:'BENCH' },
  ]},
  { half: 'PENALTIES', name: 'Tooling', items: [
    { n:'Neovim', p:99, tag:'GOAT' },
    { n:'Git', p:90, tag:'CAPTAIN' },
    { n:'CI / GitHub Actions', p:82, tag:'STARTING XI' },
    { n:'Bash / zsh', p:86, tag:'STARTING XI' },
  ]},
];

function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setVisible(true)), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="skills" ref={ref} style={{ position: 'relative' }}>
      <SectionLabel num="02" text="Tactical Setup / Match Stats" />
      <h2 className="reveal">The <span className="italic">starting</span> XI.</h2>

      {SKILLS_GROUPS.map((g) => (
        <div key={g.name} className="reveal" style={{ marginTop: 56 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', borderBottom:'1px solid var(--line)', paddingBottom: 12 }}>
            <div style={{ fontFamily:'var(--display)', fontSize: 32, letterSpacing:'.04em' }}>{g.name}</div>
            <div style={{ fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.22em', color:'var(--saffron)' }}>{g.half}</div>
          </div>
          <div className="scoreboard">
            {g.items.map((it, i) => (
              <div className="row" key={it.n}>
                <span className="num">{String(i+1).padStart(2,'0')}</span>
                <span className="name">{it.n}</span>
                <span className="pct">{it.p}</span>
                <span className="bar"><i style={{ '--w': visible ? `${it.p}%` : '0%' }} /></span>
                <span className="tag">{it.tag}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="neofetch reveal">
        <div>
          <h4>./neofetch --me</h4>
          <ul>
            <li>os: arch (i use it btw)</li>
            <li>shell: zsh + tmux</li>
            <li>editor: neovim</li>
            <li>wm: hyprland</li>
            <li>kit: home, white, no.10</li>
          </ul>
        </div>
        <div>
          <h4>./formation</h4>
          <ul>
            <li>4–3–3, possession-based</li>
            <li>build-out from the back</li>
            <li>press as a unit</li>
            <li>finish in the back of the net</li>
            <li>hala madrid y nada más</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
window.Skills = Skills;
