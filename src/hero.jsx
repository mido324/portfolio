function Hero() {
  const [cmd, setCmd] = useState('');
  const [history, setHistory] = useState([
    { type: 'sys', text: '~ alfoazi@portfolio:~$ welcome' },
    { type: 'out', text: 'type `help` to list commands. or just scroll.' },
  ]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const runCmd = (raw) => {
    const c = raw.trim(); if (!c) return;
    const k = c.toLowerCase();
    let out = '';
    if (k === 'help') out = 'available: help, whoami, ls, skills, projects, contact, sudo, kickoff, clear, neofetch, vim, exit';
    else if (k === 'whoami') out = 'mohammed alfoazi — engineer, madridista, terminal native.';
    else if (k === 'ls') out = 'about/   skills/   projects/   contact/   .secrets/';
    else if (k === 'skills') { out = 'navigating to /skills…'; setTimeout(()=>document.getElementById('skills')?.scrollIntoView({behavior:'smooth'}),200); }
    else if (k === 'projects') { out = 'navigating to /projects…'; setTimeout(()=>document.getElementById('projects')?.scrollIntoView({behavior:'smooth'}),200); }
    else if (k === 'contact') { out = 'navigating to /contact…'; setTimeout(()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}),200); }
    else if (k.startsWith('sudo')) out = '[sudo] password for alfoazi:\nthree failed login attempts. nice try.';
    else if (k === 'kickoff') { out = '⚽ KICKOFF — match resumed.'; scrollTo({top:0,behavior:'smooth'}); }
    else if (k === 'clear') { setHistory([]); return; }
    else if (k === 'neofetch') out =
`       _,met$$$$$gg.
    ,g$$$$$$$$$$$$$$$P.        OS:     Arch (i use it btw)
  ,g$$P"     """Y$$.".          Host:   alfoazi.dev
 ,$$P'              \`$$$.       Kernel: 6.8.10-rt
',$$P       ,ggs.     \`$$b:    Uptime: ~26 years
\`d$$'     ,$P"'   .    $$$     Shell:  zsh
 $$P      d$'     ,    $$P     Lang:   ts/py/rs/go
 $$:      $$.   -    ,d$$'    Editor: nvim
 $$;      Y$b._   _,d$P'      Team:   Real Madrid CF`;
    else if (k === 'vim') out = 'opening vim… (just kidding. you can leave.)';
    else if (k === 'exit') out = 'logout\nthere is no exit. only the next match.';
    else out = `bash: ${c}: command not found. try \`help\`.`;
    setHistory(h => [...h, { type:'in', text:c }, { type:'out', text:out }]);
  };

  return (
    <section id="hero" style={{ padding: 0, minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div className="pitch-frame"></div>
      <div className="hero-wrap">
        <div className="hero-grid">
          <div className="reveal in">
            <div style={{ fontFamily:'var(--mono)', fontSize: 11, letterSpacing:'.3em', color:'var(--saffron)', marginBottom: 18 }}>
              KICK-OFF · 19:45 LOCAL · ESTADIO BERNABÉU
            </div>
            <div className="kickoff">
              MOHAMMED<br/>
              <span className="accent">ALFOAZI</span>
            </div>
            <div className="kickoff-sub">
              engineer · <span style={{color:'var(--saffron)'}}>madridista</span> · terminal native
            </div>
            <div style={{ marginTop: 36, display:'flex', gap: 14, flexWrap:'wrap' }}>
              <a href="#projects" className="btn primary"><span>VIEW PROJECTS</span><span className="arrow">→</span></a>
              <a href="#contact" className="btn"><span>./CONTACT.SH</span><span className="arrow">↗</span></a>
            </div>
          </div>

          <div className="reveal in term-box" onClick={()=>inputRef.current?.focus()}>
            <div className="term-head">
              <div className="dots">
                <span style={{background:'#ff5f56'}}/><span style={{background:'#ffbd2e'}}/><span style={{background:'#27c93f'}}/>
              </div>
              <div>alfoazi@portfolio · zsh</div>
              <div>{'⌘ ⏎'}</div>
            </div>
            <div className="term-body" ref={scrollRef}>
              {history.map((h,i)=>(
                <div key={i} className={h.type}>
                  {h.type === 'in' ? <span><span style={{color:'var(--term)'}}>$ </span>{h.text}</span> : h.text}
                </div>
              ))}
            </div>
            <div className="term-input">
              <span>$</span>
              <input ref={inputRef} value={cmd} autoFocus
                onChange={e=>setCmd(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'){ runCmd(cmd); setCmd(''); } }}
                placeholder="type `help`..." />
              <span className="blink" style={{color:'var(--term)'}}>▍</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
