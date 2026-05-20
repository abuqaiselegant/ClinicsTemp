/* Brightleaf Dental — Services page */
import React from 'react';
import { Icon, Button, Reveal, SectionHeading, ServiceIcon, Photo, PageHeader } from '@/components/ui';
import { SERVICES } from '@/data';

const ServicesPage = ({ openBooking, setBookingService }) => {
  const [active, setActive] = React.useState(SERVICES[0].id);
  const cur = SERVICES.find(s => s.id === active);
  return (
    <div>
      <PageHeader eyebrow="Our services" title="Six specialties. One waiting room." subtitle="Every treatment under one roof, delivered by specialists who collaborate on your care." />

      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
            {SERVICES.map(s => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`p-4 rounded-card border-2 transition-all flex flex-col items-center text-center gap-2 ${active === s.id ? 'border-primary bg-primary/5' : 'border-line hover:border-primary-light bg-white'}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${active === s.id ? 'bg-primary text-white' : 'bg-primary-light/50'}`}>
                  <ServiceIcon kind={s.iconKey} className="w-7 h-7" stroke={active === s.id ? '#fff' : '#4A90C2'} />
                </div>
                <div className="font-semibold t-small">{s.name}</div>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Reveal key={cur.id}>
              <Photo aspect="4/3" tone={cur.id === 'cosmetic' || cur.id === 'dentures' ? 'warm' : 'cool'} label={`${cur.name.toLowerCase()} · clinical photo`} />
            </Reveal>
            <div key={cur.id + 'b'}>
              <div className="t-caption text-accent mb-3">{cur.price}</div>
              <h2 className="t-h2 mb-4">{cur.name}</h2>
              <p className="t-body-lg text-ink-mute mb-6">{cur.long}</p>
              <div className="t-caption text-primary mb-3">What's included</div>
              <ul className="space-y-2.5 mb-8">
                {cur.includes.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-ok/15 text-ok flex items-center justify-center flex-shrink-0 mt-0.5"><Icon.Check className="w-3.5 h-3.5" /></span>
                    <span className="t-body">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" size="lg" onClick={() => { setBookingService(cur); openBooking(); }}>Book {cur.name.split(' ')[0].toLowerCase()} consult</Button>
                <Button variant="secondary" size="lg" href="tel:+14155550188"><Icon.Phone className="w-4 h-4" /> Ask a question</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-beige">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <Reveal><SectionHeading eyebrow="What to expect" title="Your first visit, demystified." /></Reveal>
          <div className="grid md:grid-cols-4 gap-5 mt-14 relative">
            {[
              { t: 'Welcome', b: 'Coffee or tea, a 5-min intake form, and a tour of the operatory before you sit down.' },
              { t: 'Exam', b: 'Digital X-rays, intraoral photos, and a thorough check — explained as we go.' },
              { t: 'Plan', b: 'A written estimate with prioritized options. You take it home. No pressure to decide.' },
              { t: 'Care', b: "When you're ready, we book the right specialist. Most plans wrap in 1–3 visits." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i + 1}>
                <div className="card p-6 h-full">
                  <div className="w-9 h-9 rounded-full bg-accent text-white font-bold flex items-center justify-center mb-4">{i + 1}</div>
                  <div className="t-h4 mb-2">{p.t}</div>
                  <p className="t-body text-ink-mute">{p.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
