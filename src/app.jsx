function App() {
  const clock = useMatchClock();
  useReveal();
  useKonami(useCallback(() => {
    document.body.classList.add('konami-flash');
    setTimeout(() => document.body.classList.remove('konami-flash'), 800);
    showToast('🐧⚽🎬  KONAMI UNLOCKED — HALA MADRID');
  }, []));

  const mm = String(clock.m).padStart(2, '0');
  const ss = String(clock.s).padStart(2, '0');

  return (
    <>
      <div className="chrome">
        <div className="seg">
          <span><span className="dot" />ALFOAZI.DEV</span>
          <span>·</span>
          <span>v1.0.0-stable</span>
        </div>
        <div className="seg">
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>
        <div className="seg">
          <span>{clock.half === 1 ? '1ST HALF' : '2ND HALF'}</span>
          <span className="clock"><b style={{color:'var(--saffron)'}}>{mm}:{ss}</b>'</span>
        </div>
      </div>

      <Hero />

      <div className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 2 }).flatMap((_, i) => [
            <span key={`a${i}`}><b>NOW PLAYING</b> Mohammed Alfoazi — Portfolio v1</span>,
            <span key={`b${i}`}><b>+</b> Available for senior IC / staff roles</span>,
            <span key={`c${i}`}><b>→</b> ./ build with care, ship with confidence</span>,
            <span key={`d${i}`}><b>★</b> typescript · rust · python · linux · postgres</span>,
            <span key={`e${i}`}><b>⚽</b> Hala Madrid y nada más</span>,
            <span key={`f${i}`}><b>$</b> sudo make cool-things</span>,
            <span key={`g${i}`}><b>📼</b> hover any project to scrub the tape</span>,
          ])}
        </div>
      </div>

      <About />
      <Skills />
      <Projects />
      <Contact />

      <Cursor style="ball" />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
