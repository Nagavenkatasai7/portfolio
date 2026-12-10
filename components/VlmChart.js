'use client';

import { useEffect, useRef, useState } from 'react';

// Titles, captions and numbers all come from vlmResults in content/profile.js.
// The first view's second row and the second view's first row are the "low" bars.
export default function VlmChart({ data }) {
  const views = Object.keys(data);
  const [view, setView] = useState(views[0]);
  const [ready, setReady] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setReady(true);
        io.disconnect();
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const { rows, title, caption } = data[view];
  const lowRow = view === views[0] ? 1 : 0;
  const diff = rows[1].value - rows[0].value;

  return (
    <figure className="viz" ref={ref}>
      <div className="viz-head">
        <figcaption className="viz-title">{title}</figcaption>
        <div className="seg" role="group" aria-label="Choose result">
          {views.map((key) => (
            <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>
              {data[key].button}
            </button>
          ))}
        </div>
      </div>
      <div className="hbars">
        {rows.map((r, i) => (
          <div key={r.label}>
            <div className="hbar-label">
              <span>{r.label}</span>
              <strong>{r.value}%</strong>
            </div>
            <div className="hbar-track" role="img" aria-label={`${r.label}: ${r.value}% accuracy`}>
              <div
                className={`hbar-fill${i === lowRow ? ' low' : ''}`}
                style={{ width: ready ? `${r.value}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
      <span className={`delta ${diff < 0 ? 'down' : 'up'}`}>
        {diff < 0 ? '▼' : '▲'} {Math.abs(diff).toFixed(1)} points
      </span>
      <p className="viz-caption">{caption}</p>
    </figure>
  );
}
