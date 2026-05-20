import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Icon, Logo, Button } from '@/components/ui';
import { SERVICES } from '@/data';

const NAV_ITEMS = [
  { path: '/',            label: 'Home' },
  { path: '/about',       label: 'About' },
  { path: '/services',    label: 'Services' },
  { path: '/team',        label: 'Our Team' },
  { path: '/faq',         label: 'FAQ' },
  { path: '/contact',     label: 'Contact' },
];

export const Navbar = ({ openBooking }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => { setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'header-blur shadow-[0_2px_12px_rgba(31,58,77,0.06)]' : 'bg-transparent'}`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <Link to="/" onClick={close} className="no-tap-highlight"><Logo /></Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 text-[15px] font-medium rounded-lg transition-colors ${isActive ? 'text-primary' : 'text-ink hover:text-primary'}`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && <div className="h-[2px] bg-primary rounded-full mt-0.5" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+14155550188" className="flex items-center gap-2 text-ink-mute hover:text-ink t-small font-medium">
            <Icon.Phone className="w-4 h-4" /> (415) 555-0188
          </a>
          <Button variant="primary" size="md" onClick={openBooking}>Book Now</Button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <Icon.Close className="w-6 h-6" /> : <Icon.Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-beige border-t border-line">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `text-left py-3 px-3 rounded-lg ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-ink'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button variant="primary" size="md" onClick={() => { openBooking(); setMobileOpen(false); }} className="mt-3">Book Now</Button>
          </div>
        </div>
      )}
    </header>
  );
};

export const EmergencyStrip = () => (
  <div className="bg-err text-white">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20"><Icon.Phone className="w-5 h-5" /></span>
        <div>
          <div className="font-semibold text-[17px]">Dental emergency? We're here 24/7.</div>
          <div className="text-white/85 t-small">Average pickup time: under 15 minutes, any day of the year.</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <a href="tel:+14155550911" className="bg-white text-err font-semibold px-5 py-2.5 rounded-btn hover:bg-white/90 transition-colors flex items-center gap-2"><Icon.Phone className="w-4 h-4" /> (415) 555-0911</a>
        <a href="https://wa.me/14155550911" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white font-semibold px-5 py-2.5 rounded-btn hover:opacity-95 flex items-center gap-2"><Icon.WhatsApp className="w-4 h-4" /> WhatsApp</a>
      </div>
    </div>
  </div>
);

export const Footer = ({ openBooking }) => (
  <footer className="bg-ink text-white/85">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
      <div className="col-span-2 md:col-span-1">
        <Logo light />
        <p className="mt-4 text-white/70 t-small leading-relaxed">Warm, modern dentistry for the whole family. Trusted by over 10,000 patients across the Bay Area since 2010.</p>
        <div className="flex gap-2 mt-5">
          <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"><Icon.Facebook className="w-4 h-4" /></a>
          <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"><Icon.Instagram className="w-4 h-4" /></a>
          <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"><Icon.Twitter className="w-4 h-4" /></a>
        </div>
      </div>

      <div>
        <div className="t-caption text-white mb-4">Quick links</div>
        <ul className="space-y-2.5 t-small">
          {NAV_ITEMS.filter(n => n.path !== '/').map(item => (
            <li key={item.path}>
              <Link to={item.path} className="hover:text-white text-white/70" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="t-caption text-white mb-4">Services</div>
        <ul className="space-y-2.5 t-small">
          {SERVICES.map(s => (
            <li key={s.id}>
              <Link to="/services" className="hover:text-white text-white/70" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="t-caption text-white mb-4">Visit us</div>
        <ul className="space-y-3 t-small text-white/80">
          <li className="flex gap-2.5"><Icon.Pin className="w-4 h-4 mt-0.5 text-primary-light flex-shrink-0" /><span>284 Maple Avenue<br />San Francisco, CA 94110</span></li>
          <li className="flex gap-2.5"><Icon.Phone className="w-4 h-4 mt-0.5 text-primary-light flex-shrink-0" /><a href="tel:+14155550188" className="hover:text-white">(415) 555-0188</a></li>
          <li className="flex gap-2.5"><Icon.Mail className="w-4 h-4 mt-0.5 text-primary-light flex-shrink-0" /><a href="mailto:hello@brightleaf.dental" className="hover:text-white">hello@brightleaf.dental</a></li>
          <li className="flex gap-2.5"><Icon.Clock className="w-4 h-4 mt-0.5 text-primary-light flex-shrink-0" /><span>Mon–Fri 8am–7pm<br />Sat 9am–3pm</span></li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 t-small text-white/60">
        <div>© 2026 Brightleaf Dental. All rights reserved.</div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Accessibility</a>
          <span className="text-white/30">·</span>
          <span>Designed by <span className="text-white/80 font-medium">Synkris</span></span>
        </div>
      </div>
    </div>
  </footer>
);

export const WhatsAppFloat = () => {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setShow(true), 800); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return (
    <a
      href="https://wa.me/14155550188?text=Hi%20Brightleaf%2C%20I%27d%20like%20to%20book%20an%20appointment"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat on WhatsApp"
    >
      <Icon.WhatsApp className="w-7 h-7" />
    </a>
  );
};
