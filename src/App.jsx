import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { Navbar, Footer, EmergencyStrip, WhatsAppFloat } from '@/components/layout';
import { BookingModal } from '@/features/booking';
import { useTweaks } from '@/hooks/useTweaks';
import { PALETTES, STYLE_PRESETS, TWEAK_DEFAULTS } from '@/config/theme';

import { TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakToggle, TweakButton } from '@/dev/TweaksPanel';

import HomePage         from '@/pages/HomePage';
import AboutPage        from '@/pages/AboutPage';
import ServicesPage     from '@/pages/ServicesPage';
import TeamPage         from '@/pages/TeamPage';
import FAQPage          from '@/pages/FAQPage';
import ContactPage      from '@/pages/ContactPage';
import BlogPage         from '@/pages/BlogPage';
import TestimonialsPage from '@/pages/TestimonialsPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App = () => {
  const location = useLocation();
  const [bookingOpen, setBookingOpen] = React.useState(false);
  const [bookingService, setBookingService] = React.useState(null);
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const openBooking = (service = null) => {
    setBookingService(service);
    setBookingOpen(true);
  };

  React.useEffect(() => {
    const p = PALETTES.primary[tweaks.primaryPalette] || PALETTES.primary.sky;
    const a = PALETTES.accent[tweaks.accentPalette]   || PALETTES.accent.orange;
    const bg = PALETTES.bg[tweaks.background]         || PALETTES.bg.beige;
    const root = document.documentElement;
    root.style.setProperty('--primary',       p.d);
    root.style.setProperty('--primary-light', p.l);
    root.style.setProperty('--primary-dark',  p.dk);
    root.style.setProperty('--accent',        a.d);
    root.style.setProperty('--accent-dark',   a.dk);
    root.style.setProperty('--background',    bg);
    document.body.style.backgroundColor = bg;
    const sectionBg = tweaks.background === 'white' ? '#F4F8FC' : bg;
    let style = document.getElementById('palette-overrides');
    if (!style) { style = document.createElement('style'); style.id = 'palette-overrides'; document.head.appendChild(style); }
    style.textContent = `
      .text-primary       { color: ${p.d}  !important; }
      .text-primary-dark  { color: ${p.dk} !important; }
      .text-primary-light { color: ${p.l}  !important; }
      .bg-primary         { background-color: ${p.d}  !important; }
      .bg-primary-light   { background-color: ${p.l}  !important; }
      .bg-primary-dark    { background-color: ${p.dk} !important; }
      .border-primary     { border-color: ${p.d}  !important; }
      .border-primary-light { border-color: ${p.l} !important; }
      .text-accent        { color: ${a.d}  !important; }
      .bg-accent          { background-color: ${a.d}  !important; }
      .border-accent      { border-color: ${a.d}  !important; }
      body, body.bg-beige { background-color: ${bg} !important; }
      section.bg-beige, .bg-beige:not(body) { background-color: ${sectionBg} !important; }
      .header-blur        { background-color: ${bg}D9 !important; }
      .stars              { color: ${a.d}  !important; }
      .btn-primary        { background: ${a.d}  !important; }
      .btn-primary:hover  { background: ${a.dk} !important; }
      .btn-secondary      { color: ${p.d}  !important; border-color: ${p.d}  !important; }
      .btn-secondary:hover { background: ${p.d} !important; color: #fff !important; }
      .link-slide         { color: ${p.d}  !important; }
    `;
  }, [tweaks.primaryPalette, tweaks.accentPalette, tweaks.background]);

  return (
    <>
      <ScrollToTop />
      <Navbar openBooking={openBooking} />

      <main key={location.pathname} className="page-enter page-enter-active">
        <Routes>
          <Route path="/"             element={<HomePage openBooking={openBooking} />} />
          <Route path="/about"        element={<AboutPage />} />
          <Route path="/services"     element={<ServicesPage openBooking={openBooking} setBookingService={setBookingService} />} />
          <Route path="/team"         element={<TeamPage />} />
          <Route path="/faq"          element={<FAQPage openBooking={openBooking} />} />
          <Route path="/contact"      element={<ContactPage />} />
          <Route path="/blog"         element={<BlogPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="*"             element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {tweaks.showEmergencyStrip && <EmergencyStrip />}
      <Footer openBooking={openBooking} />
      {tweaks.showWhatsAppFloat && <WhatsAppFloat />}

      <BookingModal
        open={bookingOpen}
        onClose={() => { setBookingOpen(false); setBookingService(null); }}
        initialService={bookingService}
      />

      {import.meta.env.DEV && (
        <TweaksPanel title="Tweaks">
          <TweakSection title="Style preset">
            <TweakRadio label="Vibe" value={tweaks.stylePreset} onChange={v => {
              const preset = STYLE_PRESETS[v] || STYLE_PRESETS.family;
              setTweak({ stylePreset: v, ...preset });
            }} options={[
              { value: 'family', label: 'Family · warm' },
              { value: 'clinic', label: 'Clinic · blue & white' },
            ]} />
          </TweakSection>
          <TweakSection title="Palette">
            <TweakRadio label="Primary" value={tweaks.primaryPalette} onChange={v => setTweak({ primaryPalette: v, stylePreset: 'custom' })} options={[
              { value: 'sky',    label: 'Sky' },
              { value: 'teal',   label: 'Teal' },
              { value: 'indigo', label: 'Indigo' },
              { value: 'forest', label: 'Forest' },
            ]} />
            <TweakSelect label="Accent / CTA" value={tweaks.accentPalette} onChange={v => setTweak({ accentPalette: v, stylePreset: 'custom' })} options={[
              { value: 'orange',     label: 'Orange' },
              { value: 'coral',      label: 'Coral' },
              { value: 'amber',      label: 'Amber' },
              { value: 'rose',       label: 'Rose' },
              { value: 'clinicblue', label: 'Clinic blue' },
            ]} />
            <TweakSelect label="Background" value={tweaks.background} onChange={v => setTweak({ background: v, stylePreset: 'custom' })} options={[
              { value: 'beige', label: 'Beige (warm)' },
              { value: 'cream', label: 'Cream' },
              { value: 'paper', label: 'Paper' },
              { value: 'mint',  label: 'Mint' },
              { value: 'white', label: 'Pure white' },
            ]} />
          </TweakSection>
          <TweakSection title="Layout">
            <TweakToggle label="Emergency strip"  checked={tweaks.showEmergencyStrip} onChange={v => setTweak('showEmergencyStrip', v)} />
            <TweakToggle label="Floating WhatsApp" checked={tweaks.showWhatsAppFloat}  onChange={v => setTweak('showWhatsAppFloat', v)} />
          </TweakSection>
          <TweakSection title="Quick actions">
            <TweakButton onClick={() => openBooking()}>Open booking modal</TweakButton>
          </TweakSection>
        </TweaksPanel>
      )}
    </>
  );
};

export default App;
