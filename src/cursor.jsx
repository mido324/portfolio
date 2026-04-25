function Cursor({ style }) {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(true);
  const scaleRef = useRef(1);

  useEffect(() => {
    if (style === 'off') { document.body.classList.remove('cursor-custom'); return; }
    document.body.classList.add('cursor-custom');
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; setHidden(false); };
    const onDown = () => { scaleRef.current = 0.82; };
    const onUp = () => { scaleRef.current = 1; };
    const onLeave = () => setHidden(true);
    addEventListener('mousemove', onMove);
    addEventListener('mousedown', onDown);
    addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    let raf;
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (ref.current) {
        ref.current.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%) scale(${scaleRef.current})`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', onMove);
      removeEventListener('mousedown', onDown);
      removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('cursor-custom');
    };
  }, [style]);

  if (style === 'off') return null;
  return (
    <div
      ref={ref}
      className="cursor"
      style={{
        opacity: hidden ? 0 : 0.82,
        transition: 'opacity .2s ease',
        mixBlendMode: style === 'ball' ? 'difference' : 'normal',
      }}
    >
      {style === 'ball' && (
        <svg width="34" height="34" viewBox="0 0 34 34">
          <circle cx="17" cy="17" r="15" fill="#fff" stroke="#000" strokeWidth="1" />
          <polygon points="17,9 23,13 21,20 13,20 11,13" fill="#0a0a0a" />
        </svg>
      )}
      {style === 'crosshair' && (
        <svg width="44" height="44" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="18" fill="none" stroke="#ffc857" strokeWidth="1" />
          <circle cx="22" cy="22" r="3" fill="#ffc857" />
          <line x1="22" y1="0" x2="22" y2="14" stroke="#ffc857" strokeWidth="1" />
          <line x1="22" y1="30" x2="22" y2="44" stroke="#ffc857" strokeWidth="1" />
          <line x1="0" y1="22" x2="14" y2="22" stroke="#ffc857" strokeWidth="1" />
          <line x1="30" y1="22" x2="44" y2="22" stroke="#ffc857" strokeWidth="1" />
        </svg>
      )}
      {style === 'caret' && (
        <svg width="14" height="22" viewBox="0 0 14 22">
          <rect x="2" y="0" width="2" height="22" fill="#39ff7a" />
          <rect x="0" y="0" width="6" height="2" fill="#39ff7a" />
          <rect x="0" y="20" width="6" height="2" fill="#39ff7a" />
        </svg>
      )}
    </div>
  );
}
window.Cursor = Cursor;
