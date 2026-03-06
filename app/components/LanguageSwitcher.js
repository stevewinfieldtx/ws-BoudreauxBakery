'use client';
import { useState, useRef, useEffect } from 'react';
import { useLang, LANGUAGES } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, switchLang, mounted } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!mounted) {
    // SSR placeholder — same size, no content flash
    return (
      <div style={{ width: 72, height: 36, border: '1px solid rgba(201,169,98,0.3)', borderRadius: 6 }} />
    );
  }

  const current = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', zIndex: 1000 }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Select language"
        aria-expanded={open}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(201,169,98,0.45)',
          borderRadius: 6, padding: '6px 10px', cursor: 'pointer',
          color: '#F5F5F3', fontSize: 12, fontWeight: 700,
          letterSpacing: '0.06em', fontFamily: 'inherit',
          transition: 'background 0.2s, border-color 0.2s',
          backdropFilter: 'blur(6px)',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,169,98,0.12)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
      >
        <span style={{ fontSize: 15, lineHeight: 1 }}>{current.flag}</span>
        <span style={{ color: '#C9A962', fontWeight: 800, fontSize: 12 }}>{current.label}</span>
        <span style={{
          fontSize: 9, color: '#C9A962', marginLeft: 1,
          transition: 'transform 0.2s',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          display: 'inline-block',
        }}>▾</span>
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', right: 0,
          background: '#0e0e0e', border: '1px solid rgba(201,169,98,0.35)',
          borderRadius: 8, overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(0,0,0,0.7)',
          minWidth: 155,
        }}>
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              onClick={() => { switchLang(l.code); setOpen(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 9,
                width: '100%', background: 'transparent', border: 'none',
                padding: '9px 13px', cursor: 'pointer',
                color: '#F5F5F3', fontSize: 12, textAlign: 'left',
                fontFamily: 'inherit',
                borderLeft: l.code === lang ? '3px solid #C9A962' : '3px solid transparent',
                background: l.code === lang ? 'rgba(201,169,98,0.1)' : 'transparent',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (l.code !== lang) e.currentTarget.style.background = 'rgba(201,169,98,0.06)'; }}
              onMouseLeave={e => { if (l.code !== lang) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 15 }}>{l.flag}</span>
              <span style={{ color: '#C9A962', fontWeight: 800, width: 24, fontSize: 12 }}>{l.label}</span>
              <span style={{ color: '#999', fontSize: 11 }}>{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
