import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon, Button, Reveal, SectionHeading, ServiceIcon, Stars, Photo, Portrait, StatCounter } from '@/components/ui';
import { SERVICES, DOCTORS, TESTIMONIALS, POSTS } from '@/data';

const HomeHero = ({ openBooking }) => {
  const [parallaxY, setParallaxY] = React.useState(0);
  const [widget, setWidget] = React.useState({ date: '', service: 'general' });
  React.useEffect(() => {
    const onScroll = () => setParallaxY(Math.min(window.scrollY * 0.4, 200));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-beige">
      <div className="absolute inset-0" style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}>
        <div className="photo-placeholder warm absolute inset-0" style={{ borderRadius: 0 }}>
          <div className="label" style={{ position: 'absolute', right: 24, bottom: 24 }}>HERO PHOTO · clinic interior · warm patient–doctor moment</div>
        </div>
      </div>
      <div className="absolute inset-0 hero-overlay"></div>
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <Reveal as="div" className="t-caption text-primary-dark inline-flex items-center gap-2 px-3 py-1.5 bg-white/70 rounded-full border border-primary-light/60">
            <span className="w-1.5 h-1.5 rounded-full bg-ok inline-block"></span> Now welcoming new patients
          </Reveal>
          <Reveal as="h1" delay={1} className="t-hero text-ink mt-5">Smiles that last <span className="text-primary">a lifetime.</span></Reveal>
          <Reveal as="p" delay={2} className="t-body-lg text-ink-mute mt-5 max-w-lg">
            Family dentistry that feels less like a clinic and more like coming home. Modern care, gentle hands, and same-day appointments — right in the heart of San Francisco.
          </Reveal>
          <Reveal as="div" delay={3} className="mt-7 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={openBooking}>Book Appointment <Icon.Arrow className="w-4 h-4" /></Button>
            <Button variant="secondary" size="lg" href="tel:+14155550188"><Icon.Phone className="w-4 h-4" /> (415) 555-0188</Button>
          </Reveal>
          <Reveal as="div" delay={4} className="mt-10 flex items-center gap-6 flex-wrap">
            <div className="flex -space-x-2">
              {['a','b','c','e'].map((t,i) => <div key={i} className={`portrait-ph ${t} w-10 h-10 rounded-full border-2 border-beige`} style={{ fontSize: 13 }}>{['MK','RM','JO','SL'][i]}</div>)}
            </div>
            <div>
              <div className="flex items-center gap-1.5"><Stars n={5} /> <span className="font-semibold text-ink">4.9</span></div>
              <div className="t-small text-ink-mute">From 1,240+ Google reviews</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={3} className="lg:col-span-5">
          <div className="card p-6 md:p-7 bg-white">
            <div className="t-caption text-primary mb-2">Quick check</div>
            <div className="t-h3 mb-5">Find your next opening</div>
            <div className="space-y-3">
              <label className="block">
                <div className="t-small font-medium mb-1.5 flex items-center gap-1.5"><Icon.Calendar className="w-4 h-4 text-primary" /> Preferred date</div>
                <input type="date" className="field" value={widget.date} onChange={e => setWidget(w => ({...w, date: e.target.value}))} />
              </label>
              <label className="block">
                <div className="t-small font-medium mb-1.5">Service</div>
                <select className="field" value={widget.service} onChange={e => setWidget(w => ({...w, service: e.target.value}))}>
                  {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </label>
              <Button variant="primary" size="lg" onClick={openBooking} className="w-full mt-1">Check availability</Button>
              <div className="text-center t-small text-ink-mute pt-1">Or <a href="https://wa.me/14155550188" className="text-primary font-semibold hover:underline">message us on WhatsApp</a></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const ServicesSnapshot = ({ goService }) => (
  <section className="bg-surface py-24 md:py-28">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
      <Reveal><SectionHeading eyebrow="What we do" title="Care for every stage of life" subtitle="Six specialized services under one roof — from your child's first cleaning to advanced cosmetic transformations." /></Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) + 1}>
            <div className="card card-hover p-7 h-full cursor-pointer" onClick={goService}>
              <div className="w-14 h-14 rounded-full bg-primary-light/50 flex items-center justify-center mb-5">
                <ServiceIcon kind={s.iconKey} className="w-8 h-8" />
              </div>
              <div className="t-h4 mb-2">{s.name}</div>
              <p className="t-body text-ink-mute mb-4">{s.short}</p>
              <span className="link-slide t-small">Learn more →</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => {
  const points = [
    { title: 'Modern, gentle equipment', body: 'Digital scanners, intraoral cameras, and quiet electric handpieces — comfort built in.' },
    { title: 'Same-day appointments', body: 'Hold-open slots every weekday for urgent and walk-in needs.' },
    { title: 'Genuinely family-friendly', body: 'A waiting nook for kids, weekend hours, and dentists who actually like working with children.' },
    { title: 'Insurance, sorted', body: 'We accept most major PPO plans and verify your coverage before any treatment — free, every time.' },
  ];
  return (
    <section className="bg-beige py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="relative">
            <Photo aspect="4/5" tone="cool" label="illustration · families & teeth · warm sky-blue palette" />
            <div className="absolute -bottom-5 -right-5 hidden md:block bg-white rounded-card shadow-card p-4 max-w-[220px]">
              <div className="flex items-center gap-2 mb-1"><Icon.Check className="w-4 h-4 text-ok" /> <span className="font-semibold t-small">Painless promise</span></div>
              <p className="t-small text-ink-mute">96% of patients describe their visit as "comfortable" or better.</p>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal><SectionHeading eyebrow="Why Brightleaf" title="A clinic that feels different the moment you walk in." subtitle="No clipboards. No chemical smell. Just thoughtful care from people who'll learn your name." align="left" /></Reveal>
          <div className="mt-8 space-y-5">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i + 1}>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/60 text-primary-dark flex items-center justify-center flex-shrink-0">
                    <Icon.Check className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink mb-0.5">{p.title}</div>
                    <p className="t-body text-ink-mute">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatsStrip = () => (
  <section className="bg-primary py-20">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-10">
      <Reveal><StatCounter value={15} suffix="+" label="Years of practice" /></Reveal>
      <Reveal delay={1}><StatCounter value={10000} suffix="+" label="Happy patients" /></Reveal>
      <Reveal delay={2}><StatCounter value={6} label="Specialized services" /></Reveal>
      <Reveal delay={3}><StatCounter value={98} suffix="%" label="Satisfaction rate" /></Reveal>
    </div>
  </section>
);

const DoctorsHighlight = ({ goTeam }) => (
  <section className="bg-surface py-24 md:py-28">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <Reveal><SectionHeading eyebrow="Meet the team" title="Doctors who actually listen." subtitle="Every Brightleaf dentist completes a six-month residency in patient communication before they ever pick up a tool." align="left" /></Reveal>
        <Reveal delay={1}><button onClick={goTeam} className="link-slide">Meet the full team →</button></Reveal>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DOCTORS.slice(0, 3).map((d, i) => (
          <Reveal key={d.id} delay={i + 1}>
            <div className="card card-hover overflow-hidden h-full">
              <Portrait tone={d.portrait} initials={d.initials} square className="rounded-none" />
              <div className="p-6">
                <div className="t-caption text-accent">{d.role}</div>
                <div className="t-h4 mt-1">{d.name}</div>
                <div className="t-small text-ink-mute mt-0.5">{d.creds}</div>
                <p className="t-body text-ink-mute mt-3">{d.bio}</p>
                <button onClick={goTeam} className="link-slide mt-4 inline-block t-small">View profile →</button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialCarousel = () => {
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [perView, setPerView] = React.useState(3);
  React.useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const max = TESTIMONIALS.length - perView;
  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx(i => (i >= max ? 0 : i + 1)), 5000);
    return () => clearInterval(t);
  }, [paused, max]);
  return (
    <section className="bg-beige py-24 md:py-28" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <Reveal><SectionHeading eyebrow="In their words" title="Real patients. Real smiles." subtitle="A few of the 1,240+ five-star reviews from across Google, Yelp, and Healthgrades." /></Reveal>
        <div className="mt-12 overflow-hidden">
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(calc(-${idx} * (100% / ${perView})))` }}>
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="px-3 flex-shrink-0" style={{ width: `${100/perView}%` }}>
                <div className="card p-7 h-full bg-white flex flex-col">
                  <Stars n={t.rating} />
                  <p className="t-body-lg text-ink mt-4 mb-6 leading-relaxed flex-1">"{t.quote}"</p>
                  <div className="pt-4 border-t border-line flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-ink">{t.name}</div>
                      <div className="t-small text-ink-mute">{t.treatment} patient</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mt-8">
          <button onClick={() => setIdx(i => Math.max(0, i - 1))} className="w-11 h-11 rounded-full bg-white border border-line hover:border-primary flex items-center justify-center"><Icon.ChevLeft className="w-5 h-5" /></button>
          <div className="flex gap-1.5">
            {Array.from({ length: max + 1 }).map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`h-2 rounded-full transition-all ${idx === i ? 'w-8 bg-accent' : 'w-2 bg-line'}`}></button>
            ))}
          </div>
          <button onClick={() => setIdx(i => Math.min(max, i + 1))} className="w-11 h-11 rounded-full bg-white border border-line hover:border-primary flex items-center justify-center"><Icon.ChevRight className="w-5 h-5" /></button>
        </div>
      </div>
    </section>
  );
};

const BlogPreview = () => (
  <section className="bg-surface py-24 md:py-28">
    <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
        <Reveal><SectionHeading eyebrow="From the journal" title="Smart, no-jargon dental advice." align="left" /></Reveal>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {POSTS.slice(0, 3).map((p, i) => (
          <Reveal key={p.id} delay={i + 1}>
            <article className="card card-hover overflow-hidden h-full cursor-pointer">
              <Photo aspect="16/10" tone={i % 2 ? 'warm' : 'cool'} label={`article photo · ${p.category.toLowerCase()}`} rounded="rounded-none" />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="t-caption text-primary px-2.5 py-1 bg-primary-light/40 rounded-full">{p.category}</span>
                  <span className="t-small text-ink-mute">{p.readTime} read</span>
                </div>
                <div className="t-h4 mb-2 leading-snug">{p.title}</div>
                <p className="t-body text-ink-mute">{p.excerpt}</p>
                <div className="t-small text-ink-mute mt-4">{p.date}</div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const HomePage = ({ openBooking }) => {
  const navigate = useNavigate();
  return (
    <div>
      <HomeHero openBooking={openBooking} />
      <ServicesSnapshot goService={() => navigate('/services')} />
      <WhyChooseUs />
      <StatsStrip />
      <DoctorsHighlight goTeam={() => navigate('/team')} />
      <TestimonialCarousel />
      <BlogPreview />
    </div>
  );
};

export default HomePage;
