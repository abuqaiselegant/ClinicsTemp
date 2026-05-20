/* Brightleaf Dental — Team page */
import React from 'react';
import { Reveal, SectionHeading, Portrait, PageHeader } from '@/components/ui';
import { DOCTORS } from '@/data';

const TeamPage = () => (
  <div>
    <PageHeader eyebrow="Our team" title="Meet the dentists who'll learn your name." subtitle="Specialists who collaborate on your care — and a support team who somehow remember everyone's coffee order." />

    <section className="py-16 md:py-20 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {DOCTORS.map((d, i) => (
          <Reveal key={d.id} delay={(i % 2) + 1}>
            <div className="card overflow-hidden">
              <div className="grid grid-cols-5">
                <div className="col-span-2">
                  <Portrait tone={d.portrait} initials={d.initials} square className="rounded-none h-full" />
                </div>
                <div className="col-span-3 p-6">
                  <div className="t-caption text-accent">{d.role}</div>
                  <div className="t-h4 mt-1">{d.name}</div>
                  <div className="t-small text-ink-mute mt-0.5">{d.creds}</div>
                  <p className="t-body text-ink-mute mt-3 leading-relaxed">{d.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {d.treats.map(t => <span key={t} className="t-small px-2.5 py-1 bg-primary-light/40 text-primary-dark rounded-full font-medium">{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="py-20 bg-beige">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <Reveal><SectionHeading eyebrow="The wider team" title="Hygienists, assistants, front-desk magicians." /></Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
          {[
            { name: 'Lina Park', role: 'Lead Hygienist', tone: 'a', i: 'LP' },
            { name: 'Marcus Bell', role: 'Hygienist', tone: 'c', i: 'MB' },
            { name: 'Aisha Rahman', role: 'Dental Assistant', tone: 'b', i: 'AR' },
            { name: 'Tomás Reyes', role: 'Dental Assistant', tone: 'd', i: 'TR' },
            { name: 'Greta Holm', role: 'Office Manager', tone: 'e', i: 'GH' },
            { name: 'Kenji Nakamura', role: 'Patient Coordinator', tone: 'a', i: 'KN' },
          ].map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) + 1}>
              <div className="text-center">
                <Portrait tone={p.tone} initials={p.i} square className="mb-3" />
                <div className="font-semibold t-small">{p.name}</div>
                <div className="t-small text-ink-mute">{p.role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default TeamPage;
