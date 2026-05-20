import React from 'react';

export const Icon = {
  Star: ({ filled = true, ...p }) => (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" {...p}>
      <path d="M12 2.5l2.92 6.6 7.08.65-5.4 4.85 1.65 7.1L12 17.9l-6.25 3.8 1.65-7.1L2 9.75l7.08-.65L12 2.5z" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  ChevLeft:  (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>),
  ChevRight: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>),
  ChevDown:  (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>),
  Plus:      (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  WhatsApp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M17.6 14.3c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-1 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.4c.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.4.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/>
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
    </svg>
  ),
  Menu:     (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M4 6h16M4 12h16M4 18h16"/></svg>),
  Close:    (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>),
  Calendar: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>
    </svg>
  ),
  Search:    (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>),
  Facebook:  (p) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M22 12a10 10 0 1 0-11.6 9.9V14.9H8v-3h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v6.9A10 10 0 0 0 22 12z"/></svg>),
  Instagram: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>),
  Twitter:   (p) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18.244 2H21l-6.52 7.46L22 22h-6.91l-4.61-6.04L4.6 22H1.84l7-8L2 2h7.09l4.18 5.55L18.24 2zm-1.21 18h1.6L7.04 4h-1.7l11.7 16z"/></svg>),
};

export const ServiceIcon = ({ kind, className = 'w-7 h-7', stroke = '#4A90C2' }) => {
  const common = { fill: 'none', stroke, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const accent = '#F5915A';
  if (kind === 'tooth') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M10 5c-3 0-5 2.5-5 6 0 2.5 1 4 1.5 6S7 21 7.5 24s2 4 3 4 1.7-1.5 2-4 .8-4 1.5-4 1.2 1.5 1.5 4 1 4 2 4 2.5-1 3-4 .5-5 1-7 1.5-3.5 1.5-6c0-3.5-2-6-5-6-2 0-3 1-5 1s-3-1-5-1z"/>
      <circle cx="22" cy="9" r="1.2" fill={accent} stroke="none"/>
    </svg>
  );
  if (kind === 'sparkle') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M16 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/>
      <path d="M24 18l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" stroke={accent}/>
    </svg>
  );
  if (kind === 'brace') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M5 13c0 4 5 7 11 7s11-3 11-7"/>
      <rect x="8" y="11" width="3" height="3" rx="0.5"/>
      <rect x="14" y="11" width="3" height="3" rx="0.5"/>
      <rect x="20" y="11" width="3" height="3" rx="0.5"/>
      <path d="M5 13h22" stroke={accent}/>
    </svg>
  );
  if (kind === 'implant') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M11 4c-2 0-3 1-3 3v3h16V7c0-2-1-3-3-3-1.5 0-2 1-5 1s-3.5-1-5-1z"/>
      <path d="M14 11l-1 17M18 11l1 17"/>
      <path d="M12 16h8M12 20h8M12 24h8" stroke={accent}/>
    </svg>
  );
  if (kind === 'root') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M11 5c-3 0-5 2-5 5 0 2 1 3 1 5 0 1-1 2-1 4 0 5 4 9 5 9s1-2 1-5 1-5 2-5 2 2 2 5 0 5 1 5 5-4 5-9c0-2-1-3-1-4 0-2 1-3 1-5 0-3-2-5-5-5-2 0-3 1-5 1s-1-1-1-1z" fill="none"/>
      <circle cx="16" cy="11" r="1.5" fill={accent} stroke="none"/>
    </svg>
  );
  if (kind === 'dentures') return (
    <svg viewBox="0 0 32 32" className={className} {...common}>
      <path d="M5 14c0 5 5 11 11 11s11-6 11-11c0-2-2-3-4-3H9c-2 0-4 1-4 3z"/>
      <path d="M11 13v3M14 13v3M17 13v3M20 13v3"/>
      <path d="M9 19c2 2 5 3 7 3s5-1 7-3" stroke={accent}/>
    </svg>
  );
  return null;
};

export const Button = ({ variant = 'primary', size = 'md', pill = false, as = 'button', href, onClick, className = '', children, type = 'button' }) => {
  const cls = `btn btn-${variant} btn-${size} ${pill ? 'btn-pill' : ''} no-tap-highlight ${className}`;
  if (as === 'a' || href) return <a href={href || '#'} onClick={onClick} className={cls}>{children}</a>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
};

export const SectionHeading = ({ eyebrow, title, subtitle, align = 'center', light = false }) => {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && <div className={`t-caption mb-3 ${light ? 'text-white/80' : 'text-primary'}`}>{eyebrow}</div>}
      <h2 className={`t-h2 mb-4 ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {subtitle && <p className={`t-body-lg ${light ? 'text-white/85' : 'text-ink-mute'}`}>{subtitle}</p>}
    </div>
  );
};

export const Reveal = ({ delay = 0, as: Tag = 'div', className = '', children, ...rest }) => {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setShown(true); return; }
    if (!window.IntersectionObserver) { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const delayCls = delay ? `reveal-delay-${delay}` : '';
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${delayCls} ${className}`} {...rest}>{children}</Tag>;
};

export const Stars = ({ n = 5, total = 5 }) => (
  <div className="stars">
    {Array.from({ length: total }).map((_, i) => (
      <Icon.Star key={i} filled={i < n} />
    ))}
  </div>
);

export const Photo = ({ aspect = '4/3', tone = 'cool', label = 'photo', className = '', rounded = 'rounded-card' }) => (
  <div
    className={`photo-placeholder ${tone === 'warm' ? 'warm' : ''} ${rounded} ${className}`}
    style={{ aspectRatio: aspect }}
    aria-label={label}
    role="img"
  >
    <div className="label">{label}</div>
  </div>
);

export const Portrait = ({ tone = 'a', initials = '', square = true, className = '' }) => (
  <div
    className={`portrait-ph ${tone} ${square ? 'rounded-2xl' : 'rounded-full'} ${className}`}
    style={{ aspectRatio: '1', fontSize: '32px' }}
  >
    <span style={{ textShadow: '0 2px 6px rgba(0,0,0,0.15)' }}>{initials}</span>
  </div>
);

export const StatCounter = ({ value, suffix = '', label, delay = 0 }) => {
  const ref = React.useRef(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const start = performance.now() + delay;
        const dur = 1500;
        const tick = (t) => {
          const p = Math.min(1, Math.max(0, (t - start) / dur));
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.floor(eased * value));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, delay]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-white tracking-tight">{n.toLocaleString()}<span className="text-accent">{suffix}</span></div>
      <div className="t-caption text-white/85 mt-2">{label}</div>
    </div>
  );
};

export const Logo = ({ light = false, size = 28 }) => (
  <div className="flex items-center gap-2.5">
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M16 4c-3 0-5 1.5-7 1.5S6 4 4 4v8c0 8 5 15 12 16 7-1 12-8 12-16V4c-2 0-3 1.5-5 1.5S19 4 16 4z" fill={light ? '#fff' : '#4A90C2'} opacity={light ? 0.18 : 0.14}/>
      <path d="M11 12c0-2 1.5-3 3-3s2 1 2 1 0-1 2-1 3 1 3 3c0 3-3 4-3 7" stroke={light ? '#fff' : '#4A90C2'} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="22" cy="10" r="1.5" fill="#F5915A"/>
    </svg>
    <span className={`font-bold tracking-tight ${light ? 'text-white' : 'text-ink'}`} style={{ fontSize: 18 }}>Brightleaf</span>
  </div>
);

export const PageHeader = ({ eyebrow, title, subtitle }) => (
  <section className="bg-beige pt-32 pb-12 md:pt-40 md:pb-16 border-b border-line">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
      <Reveal><div className="t-caption text-primary mb-3">{eyebrow}</div></Reveal>
      <Reveal delay={1}><h1 className="t-h1 text-ink" style={{ textWrap: 'balance' }}>{title}</h1></Reveal>
      {subtitle && <Reveal delay={2}><p className="t-body-lg text-ink-mute mt-5 max-w-2xl mx-auto">{subtitle}</p></Reveal>}
    </div>
  </section>
);
