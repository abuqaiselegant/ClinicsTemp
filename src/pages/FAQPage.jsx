/* Brightleaf Dental — FAQ page */
import React from 'react';
import { Icon, Button, Reveal, PageHeader } from '@/components/ui';
import { FAQ_GROUPS } from '@/data';

const FAQItem = ({ q, a, isOpen, onToggle }) => (
  <div className="acc-item">
    <button className="acc-trigger" onClick={onToggle} aria-expanded={isOpen}>
      <span className="pr-4">{q}</span>
      <span className={`acc-icon ${isOpen ? 'open' : ''} w-8 h-8 rounded-full bg-primary-light/40 text-primary-dark flex items-center justify-center flex-shrink-0`}>
        <Icon.Plus className="w-4 h-4" />
      </span>
    </button>
    <div className={`acc-content ${isOpen ? 'open' : ''}`}>
      <div className="pb-6 pr-12 t-body text-ink-mute leading-relaxed">{a}</div>
    </div>
  </div>
);

const FAQPage = ({ openBooking }) => {
  const [openKey, setOpenKey] = React.useState('Appointments-0');
  return (
    <div>
      <PageHeader eyebrow="FAQ" title="Questions, asked and answered." subtitle="The things patients most often want to know — about appointments, treatments, payments, and emergencies." />

      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-[820px] mx-auto px-6 lg:px-8 space-y-12">
          {FAQ_GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi + 1}>
              <div>
                <div className="t-caption text-primary mb-2">{g.title}</div>
                <h2 className="t-h2 mb-2">{g.title === 'Appointments' ? 'Booking & visits' : g.title === 'Treatments' ? 'During treatment' : g.title === 'Payments & Insurance' ? 'Money matters' : 'Urgent care'}</h2>
                <div className="mt-6">
                  {g.items.map((it, i) => {
                    const k = `${g.title}-${i}`;
                    return <FAQItem key={k} q={it.q} a={it.a} isOpen={openKey === k} onToggle={() => setOpenKey(openKey === k ? null : k)} />;
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 bg-beige">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <div className="card p-10 max-w-2xl mx-auto bg-white">
              <h3 className="t-h2 mb-3">Still wondering?</h3>
              <p className="t-body-lg text-ink-mute mb-6">A 5-minute call beats a 5-day search. Book a free 15-minute consult — phone or in person.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button variant="primary" size="lg" onClick={openBooking}>Book a free consult</Button>
                <Button variant="secondary" size="lg" href="https://wa.me/14155550188" as="a"><Icon.WhatsApp className="w-4 h-4" /> Message us</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
