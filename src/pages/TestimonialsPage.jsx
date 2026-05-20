import React from 'react';
import { Reveal, SectionHeading, Stars, PageHeader } from '@/components/ui';
import { TESTIMONIALS } from '@/data';

const TestimonialsPage = () => {
  const [filter, setFilter] = React.useState('All');
  const treatments = ['All', ...new Set(TESTIMONIALS.map(t => t.treatment))];
  const filtered = filter === 'All' ? TESTIMONIALS : TESTIMONIALS.filter(t => t.treatment === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Patient stories"
        title="1,240+ five-star reviews. Here are some."
        subtitle="Filter by treatment to see what patients say about specific kinds of care."
      />

      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {treatments.map(t => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-full t-small font-semibold border-2 transition-colors ${filter === t ? 'border-primary bg-primary text-white' : 'border-line bg-white text-ink-mute hover:border-primary-light'}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) + 1}>
                <div className="card p-6 h-full flex flex-col bg-white">
                  <Stars n={t.rating} />
                  <p className="t-body-lg text-ink mt-4 mb-6 flex-1">"{t.quote}"</p>
                  <div className="pt-4 border-t border-line flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{t.name}</div>
                      <div className="t-small text-ink-mute">{t.treatment} patient</div>
                    </div>
                    <div className="t-caption text-primary px-2.5 py-1 bg-primary-light/40 rounded-full">{t.treatment}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-ink-mute">No reviews yet for this treatment — check back soon.</div>
          )}
        </div>
      </section>

      <section className="bg-beige py-16">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
          <Reveal><div className="t-caption text-primary mb-3">Across the web</div></Reveal>
          <Reveal delay={1}><h2 className="t-h2 mb-3">Consistently rated five stars.</h2></Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-3xl mx-auto">
            {[
              { src: 'Google',      score: '4.9', count: '824 reviews' },
              { src: 'Yelp',        score: '5.0', count: '208 reviews' },
              { src: 'Healthgrades', score: '4.8', count: '147 reviews' },
              { src: 'Facebook',    score: '4.9', count: '64 reviews' },
            ].map((r, i) => (
              <Reveal key={r.src} delay={i + 1}>
                <div className="card p-5">
                  <div className="t-caption text-ink-mute">{r.src}</div>
                  <div className="t-h2 text-primary mt-1">{r.score}</div>
                  <div className="t-small text-ink-mute mt-1">{r.count}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
