import React from 'react';
import { Reveal, Photo, Portrait, PageHeader } from '@/components/ui';
import { POSTS } from '@/data';

const BlogPage = () => {
  const [cat, setCat] = React.useState('All');
  const [open, setOpen] = React.useState(null);
  const cats = ['All', ...new Set(POSTS.map(p => p.category))];
  const filtered = cat === 'All' ? POSTS : POSTS.filter(p => p.category === cat);

  if (open) {
    return (
      <div>
        <PageHeader eyebrow={open.category} title={open.title} subtitle={open.excerpt} />
        <section className="py-16 bg-surface">
          <div className="max-w-[760px] mx-auto px-6 lg:px-8">
            <button onClick={() => setOpen(null)} className="link-slide t-small mb-8 inline-block">← Back to all articles</button>
            <Photo aspect="16/9" tone={open.photoTone === 'b' || open.photoTone === 'd' ? 'warm' : 'cool'} label={`hero photo · ${open.category.toLowerCase()}`} className="mb-8" />
            <div className="flex items-center gap-4 t-small text-ink-mute mb-8">
              <span>{open.date}</span>
              <span>·</span>
              <span>{open.readTime} read</span>
            </div>
            <div className="space-y-5 t-body-lg text-ink leading-relaxed">
              <p className="t-body-lg font-medium text-ink">There's a lot of confident, confidently-wrong advice floating around about dental care. Some of it is harmless folk wisdom. Some of it actively damages enamel, gums, or both.</p>
              <p>Here's our quick guide to separating signal from noise — written by a working dentist with 18 years on the chairside, not by a content marketer chasing keywords.</p>
              <h3 className="t-h3 mt-8 mb-2">The most stubborn myth</h3>
              <p>Most people have heard at least one of these from a friend, an aunt, or a TikTok video. We hear them every week in the operatory. Let's walk through them, one at a time, with the actual evidence.</p>
              <p>The good news: the truth is usually simpler than the myth. The simpler answer is almost always brushing twice, flossing once, seeing your dentist twice a year, and not using your teeth as scissors.</p>
              <h3 className="t-h3 mt-8 mb-2">When to actually worry</h3>
              <p>If something is bleeding, sensitive, or visibly different for more than 10 days, book a visit. Most issues caught early are 30-minute fixes. The same issue six months in becomes a multi-visit ordeal.</p>
              <p>That's the whole secret of preventive dentistry, really. Show up early, ask questions, and trust your gut when something feels off.</p>
            </div>
            <div className="mt-12 pt-8 border-t border-line">
              <div className="t-caption text-primary mb-2">Written by</div>
              <div className="flex items-center gap-4">
                <Portrait tone="a" initials="MK" square className="w-14 h-14" />
                <div>
                  <div className="font-semibold">Dr. Meera Kapoor</div>
                  <div className="t-small text-ink-mute">Lead Dentist · DDS, MSc Prosthodontics</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="The journal"
        title="Smart, no-jargon dental advice."
        subtitle="Articles written by our dentists. No SEO content farms, no AI-generated fluff — just things we actually want patients to know."
      />

      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full t-small font-semibold border-2 transition-colors ${cat === c ? 'border-primary bg-primary text-white' : 'border-line bg-white text-ink-mute hover:border-primary-light'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) + 1}>
                <article
                  onClick={() => { setOpen(p); window.scrollTo({ top: 0 }); }}
                  className="card card-hover overflow-hidden h-full cursor-pointer"
                >
                  <Photo aspect="16/10" tone={p.photoTone === 'b' || p.photoTone === 'd' ? 'warm' : 'cool'} label={`article · ${p.category.toLowerCase()}`} rounded="rounded-none" />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="t-caption text-primary px-2.5 py-1 bg-primary-light/40 rounded-full">{p.category}</span>
                      <span className="t-small text-ink-mute">{p.readTime} read</span>
                    </div>
                    <div className="t-h4 mb-2 leading-snug" style={{ textWrap: 'balance' }}>{p.title}</div>
                    <p className="t-body text-ink-mute">{p.excerpt}</p>
                    <div className="t-small text-ink-mute mt-4 pt-4 border-t border-line">{p.date}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
