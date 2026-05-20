/* Brightleaf Dental — About page */
import React from 'react';
import { Icon, Reveal, SectionHeading, Photo, PageHeader } from '@/components/ui';

const AboutPage = () => (
  <div>
    <PageHeader eyebrow="About Brightleaf" title="Modern dentistry, with the warmth of a family practice." subtitle="Founded in 2010 by Dr. Meera Kapoor with one quiet conviction: a dental visit shouldn't feel like an ordeal. Sixteen years and 10,000 patients later, that's still the whole idea." />

    <section className="py-20 md:py-24 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal><Photo aspect="4/5" tone="warm" label="founder portrait · Dr. Meera Kapoor in clinic" /></Reveal>
        <div>
          <Reveal><div className="t-caption text-primary mb-3">Our story</div></Reveal>
          <Reveal delay={1}><h2 className="t-h2 text-ink mb-5">It started with a chair, a small loan, and a stubborn belief.</h2></Reveal>
          <Reveal delay={2}>
            <div className="space-y-4 t-body-lg text-ink-mute">
              <p>Meera spent her residency watching patients flinch — not at pain, but at being talked over, rushed through, and sent home with a $4,200 bill they didn't quite understand.</p>
              <p>So she built a practice that did the opposite: long appointments, plain-language explanations, written estimates before any tool came out. Word spread fast. Brightleaf grew from one chair to four operatories, then to a full team of specialists, all carrying the same quiet conviction.</p>
              <p>We're still independent. Still family-owned. And still allergic to upselling.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-24 bg-beige">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <Reveal><SectionHeading eyebrow="What we believe" title="Four principles, written on the staff-room wall." /></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {[
            { n: '01', t: 'Honesty over upsell', b: 'We recommend treatments because you need them, not because they pad the invoice. Period.' },
            { n: '02', t: 'Time is care', b: 'Standard cleanings are 45 minutes. New patient visits are 75. Rushing is the enemy of good dentistry.' },
            { n: '03', t: 'No condescension', b: "You're an adult. We explain in plain language, show you the X-ray, and let you decide." },
            { n: '04', t: 'Welcome the anxious', b: 'A third of adults skip the dentist out of fear. We design every interaction to gently undo that.' },
          ].map((p, i) => (
            <Reveal key={p.n} delay={i + 1}>
              <div className="card p-7 h-full">
                <div className="t-caption text-accent mb-3">{p.n}</div>
                <div className="t-h4 mb-2">{p.t}</div>
                <p className="t-body text-ink-mute">{p.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-24 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <Reveal><div className="t-caption text-primary mb-3">The space</div></Reveal>
          <Reveal delay={1}><h2 className="t-h2 mb-5">Designed to feel less like a clinic.</h2></Reveal>
          <Reveal delay={2}>
            <p className="t-body-lg text-ink-mute mb-6">Walk in and you'll find raw oak floors, north-facing windows, and a play nook stocked with picture books. The four operatories sit behind soundproof doors so the waiting area stays library-quiet. Six certifications, one fully accessible building.</p>
          </Reveal>
          <Reveal delay={3}>
            <div className="grid grid-cols-2 gap-3">
              {['ADA Accredited','CDC Compliant','LEED Silver','WCAG AA','GreenDent Certified','HIPAA Secure'].map(c => (
                <div key={c} className="flex items-center gap-2 t-small font-medium text-ink-mute"><Icon.Check className="w-4 h-4 text-ok flex-shrink-0" /> {c}</div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={1}>
          <div className="grid grid-cols-2 gap-4">
            <Photo aspect="3/4" tone="cool" label="reception" />
            <Photo aspect="3/4" tone="warm" label="operatory" className="mt-8" />
            <Photo aspect="3/4" tone="warm" label="play nook" className="-mt-4" />
            <Photo aspect="3/4" tone="cool" label="sterilization lab" className="mt-4" />
          </div>
        </Reveal>
      </div>
    </section>
  </div>
);

export default AboutPage;
