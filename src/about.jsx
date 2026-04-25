function About() {
  return (
    <section id="about" style={{ position: 'relative' }}>
      <SectionLabel num="01" text="The Pre-Match Interview" />
      <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap: 80, alignItems:'start' }}>
        <div className="reveal">
          <h2>I write code <br/>like a <span className="italic">no.&nbsp;10</span><br/>
            <span style={{ fontFamily:'var(--display)', letterSpacing:'.04em' }}>WEARS THE BAND.</span>
          </h2>
          <div style={{ marginTop:36, display:'grid', gap:18, fontFamily:'var(--mono)', fontSize:14, lineHeight:1.65, color:'var(--ink-dim)', maxWidth:620 }}>
            <p><span style={{color:'var(--term)'}}>{`>`}</span> Ex football player. Linguist. Programmer.</p>
            <p><span style={{color:'var(--term)'}}>{`>`}</span> I am Mohammed Alfoazi, and I build software with the same mindset I brought to football: discipline, focus, and execution under pressure. The pitch taught me how to read movement, make decisions fast, and stay consistent when the game gets hard.</p>
            <p><span style={{color:'var(--term)'}}>{`>`}</span> Language gave me another edge. As a linguist, I care about clarity, nuance, and meaning. That shows up in my work through clean interfaces, bilingual experiences, and products that communicate well with real users.</p>
            <p><span style={{color:'var(--term)'}}>{`>`}</span> Today, I combine both worlds in code. I design and ship practical web apps, AI-powered tools, and systems that are fast, reliable, and built for everyday use. I am here to build products that perform, communicate, and deliver.</p>
          </div>

          <div className="reveal" style={{
            marginTop:48, padding:'36px 40px', border:'1px solid var(--line)',
            position:'relative', background:'linear-gradient(135deg, rgba(91,45,142,.18), rgba(10,21,84,.4))',
          }}>
            <div style={{ position:'absolute', top:-10, left:24, background:'var(--bg)', padding:'0 12px', fontFamily:'var(--mono)', fontSize:10, letterSpacing:'.3em', color:'var(--saffron)' }}>
              EST. SHOT — INT. TERMINAL — NIGHT
            </div>
            <div style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--term)' }}>
              <div>{`alfoazi@dev:~$ cat /etc/me.conf`}</div>
              <div style={{ marginTop:14, color:'var(--ink)', fontFamily:'var(--serif)', fontSize:22, fontStyle:'italic', lineHeight:1.4 }}>
                "The boring code wins matches. The clever code wins highlight reels. I try to ship both."
              </div>
              <div style={{ marginTop:12, color:'var(--ink-dim)' }}>{`# saved.`}</div>
            </div>
          </div>
        </div>

        <div className="reveal" style={{ display:'grid', gap:18, position:'sticky', top:100 }}>
          <Stat k="Years on the pitch" v="8+" sub="shipping production code" />
          <Stat k="Languages" v="11" sub="incl. arabic, english, c, py, rs" />
          <Stat k="UCL trophies" v="∞" sub="vicariously, via the club" />
          <Stat k="Editor" v="nvim" sub="with no apologies" />
          <Stat k="Status" v="OPEN TO TRANSFERS" sub="contracts considered" highlight />
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v, sub, highlight }) {
  return (
    <div style={{
      border:'1px solid '+(highlight?'var(--saffron)':'var(--line)'),
      padding:'20px 22px',
      background: highlight ? 'rgba(255,200,87,.08)' : 'rgba(7,9,20,.4)',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ fontFamily:'var(--mono)', fontSize:10, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--ink-dim)' }}>{k}</div>
      <div style={{ fontFamily:'var(--display)', fontSize:44, color: highlight?'var(--saffron)':'var(--ink)', letterSpacing:'.02em', lineHeight:1, marginTop:6 }}>{v}</div>
      {sub && <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--ink-dim)', marginTop:8 }}>{sub}</div>}
    </div>
  );
}
window.About = About;
