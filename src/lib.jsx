const { useState, useEffect, useRef, useMemo, useCallback } = React;

window.showToast = function(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.showToast._t);
  window.showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
};

window.useReveal = function() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
};

window.useMatchClock = function() {
  const [t, setT] = useState({ m: 0, s: 0, half: 1 });
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const sec = Math.floor((Date.now() - start) / 1000);
      const total = sec % (90 * 60);
      setT({ m: Math.floor(total / 60), s: total % 60, half: total < 45 * 60 ? 1 : 2 });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
};

window.useKonami = function(cb) {
  useEffect(() => {
    const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let i = 0;
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[i]) { i++; if (i === seq.length) { cb(); i = 0; } }
      else { i = (k === seq[0] ? 1 : 0); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cb]);
};

window.SectionLabel = function({ num, text }) {
  return (
    <div className="section-label">
      <span className="num">{num}</span>
      <span>/</span>
      <span>{text}</span>
    </div>
  );
};
