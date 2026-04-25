function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'mohammed.alfoazi@protonmail.com';
  const copy = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    showToast('EMAIL COPIED — GG');
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="contact" style={{ position:'relative', paddingBottom: 0 }}>
      <SectionLabel num="04" text="Final Whistle / `./contact.sh`" />
      <div className="reveal" style={{ textAlign:'center', padding:'40px 0 80px' }}>
        <div style={{ fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.3em', color:'var(--saffron)', marginBottom:24 }}>
          90' + 4'  ·  FULL TIME
        </div>
        <h2 style={{ fontSize:'clamp(48px, 7.5vw, 140px)', lineHeight:1.02 }}>
          Let's <span className="italic">cook</span><br/>
          <span style={{ fontFamily:'var(--display)', letterSpacing:'.04em' }}>SOMETHING SERIOUS.</span>
        </h2>
        <div style={{ marginTop:80, display:'flex', justifyContent:'center', gap:16, flexWrap:'wrap' }}>
          <button onClick={copy} className="btn primary"><span>{copied?'COPIED ✓':'COPY EMAIL'}</span><span className="arrow">→</span></button>
          <a href="https://github.com/mido324" target="_blank" rel="noreferrer" className="btn"><span>GITHUB / @MIDO324</span><span className="arrow">↗</span></a>
        </div>
        <div style={{ marginTop:32, fontFamily:'var(--mono)', fontSize:12, color:'var(--ink-dim)' }}>{email}</div>
      </div>

      <CreditsRoll />

      <div style={{
        borderTop:'1px solid var(--line)', padding:'22px 6vw',
        display:'flex', justifyContent:'space-between', alignItems:'center', gap:18, flexWrap:'wrap',
        fontFamily:'var(--mono)', fontSize:10, letterSpacing:'.22em', color:'var(--ink-dim)',
      }}>
        <span>© MMXXVI · MOHAMMED ALFOAZI</span>
        <span style={{color:'var(--term)'}}>● BUILT IN VIM. SHIPPED FROM A TERMINAL.</span>
        <span>HALA MADRID · VIVA ESPAÑA</span>
      </div>
    </section>
  );
}

const CREDITS = [
  { role:'WRITTEN & DIRECTED BY', name:'MOHAMMED ALFOAZI' },
  { role:'PRODUCED BY', name:'A FOUNTAIN OF COFFEE' },
  { role:'CINEMATOGRAPHY', name:'CSS GRID & TRANSFORM' },
  { role:'SCORE', name:'MECHANICAL KEYBOARD, FF.' },
  { role:'EDITED IN', name:'NEOVIM (BTW)' },
  { role:'HEAD COACH', name:'CARLO ANCELOTTI' },
  { role:'STARTING XI', name:'TS · RS · PY · GO · NODE · NEXT · PG · DOCKER · K8S · LINUX · NVIM' },
  { role:'TROPHIES', name:'⚽ × ∞' },
  { role:'SPECIAL THANKS', name:'THE TERMINAL, THE BERNABÉU, THE BIG SCREEN' },
  { role:'FILMED ON LOCATION', name:'EVERYWHERE WITH WIFI' },
  { role:'NO CLUB BADGES WERE HARMED', name:'IN THE MAKING OF THIS FILM' },
];

function CreditsRoll() {
  const [paused, setPaused] = useState(false);
  return (
    <div onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} style={{
      height: 360, overflow:'hidden', position:'relative',
      background:'linear-gradient(180deg, var(--bg) 0%, transparent 12%, transparent 88%, var(--bg) 100%), #000',
      borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)',
    }}>
      <div style={{ animation:'credits-scroll 38s linear infinite', animationPlayState: paused?'paused':'running', padding:'30px 0' }}>
        {[...CREDITS, ...CREDITS].map((c,i)=>(
          <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 12px 1fr', gap:24, padding:'18px 6vw', alignItems:'baseline' }}>
            <div style={{ textAlign:'right', fontFamily:'var(--mono)', fontSize:12, letterSpacing:'.22em', color:'var(--ink-dim)' }}>{c.role}</div>
            <div style={{ color:'var(--saffron)', fontSize:12 }}>·</div>
            <div style={{ fontFamily:'var(--serif)', fontSize:24, color:'var(--ink)' }}>{c.name}</div>
          </div>
        ))}
      </div>
      <style>{`@keyframes credits-scroll{from{transform:translateY(100%)}to{transform:translateY(-100%)}}`}</style>
    </div>
  );
}
window.Contact = Contact;
