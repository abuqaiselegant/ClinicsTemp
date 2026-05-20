/* Brightleaf Dental — Contact page */
import React from 'react';
import { Icon, Button, Reveal, PageHeader } from '@/components/ui';
import { SERVICES } from '@/data';

const ContactPage = () => {
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', service: 'general', message: '' });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name';
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = 'Please enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Please enter a phone number';
    if (!form.message.trim()) errs.message = "Tell us what you're looking for";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  return (
    <div>
      <PageHeader eyebrow="Get in touch" title="We'd love to meet you." subtitle="Book online, send a message, or just stop by — we keep coffee on for walk-ins." />

      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2">
            <div>
              <h2 className="t-h2 mb-2">Visit us</h2>
              <p className="t-body-lg text-ink-mute mb-8">Five minutes from the 24th St BART. Free 90-minute parking out back.</p>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0"><Icon.Pin className="w-5 h-5 text-primary-dark" /></div>
                  <div><div className="font-semibold">Address</div><div className="t-body text-ink-mute">284 Maple Avenue<br />San Francisco, CA 94110</div></div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0"><Icon.Phone className="w-5 h-5 text-primary-dark" /></div>
                  <div><div className="font-semibold">Phone</div><a href="tel:+14155550188" className="t-body text-ink-mute hover:text-primary">(415) 555-0188</a></div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0"><Icon.WhatsApp className="w-5 h-5 text-primary-dark" /></div>
                  <div><div className="font-semibold">WhatsApp</div><a href="https://wa.me/14155550188" className="t-body text-ink-mute hover:text-primary">+1 (415) 555-0188</a></div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0"><Icon.Mail className="w-5 h-5 text-primary-dark" /></div>
                  <div><div className="font-semibold">Email</div><a href="mailto:hello@brightleaf.dental" className="t-body text-ink-mute hover:text-primary">hello@brightleaf.dental</a></div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0"><Icon.Clock className="w-5 h-5 text-primary-dark" /></div>
                  <div><div className="font-semibold">Hours</div><div className="t-body text-ink-mute">Mon–Fri  8:00 AM – 7:00 PM<br />Sat       9:00 AM – 3:00 PM<br />Sun       Emergency only</div></div>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={1} className="lg:col-span-3">
            <div className="card p-7 md:p-9 bg-white">
              <div className="t-caption text-primary mb-2">Send a message</div>
              <h3 className="t-h3 mb-6">Or use the booking form — whichever's easier.</h3>
              {sent ? (
                <div className="py-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-ok/15 flex items-center justify-center mb-4"><Icon.Check className="w-8 h-8 text-ok" /></div>
                  <div className="t-h4 mb-2">Message sent</div>
                  <p className="t-body text-ink-mute">We'll be in touch within one business day. Thanks, {form.name.split(' ')[0]}!</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label>
                      <div className="t-small font-medium mb-1.5">Full name</div>
                      <input className="field" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Maya Fernández" />
                      {errors.name && <div className="t-small text-err mt-1">{errors.name}</div>}
                    </label>
                    <label>
                      <div className="t-small font-medium mb-1.5">Phone</div>
                      <input className="field" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} placeholder="(415) 555-0123" />
                      {errors.phone && <div className="t-small text-err mt-1">{errors.phone}</div>}
                    </label>
                  </div>
                  <label className="block">
                    <div className="t-small font-medium mb-1.5">Email</div>
                    <input className="field" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="you@example.com" />
                    {errors.email && <div className="t-small text-err mt-1">{errors.email}</div>}
                  </label>
                  <label className="block">
                    <div className="t-small font-medium mb-1.5">Service of interest</div>
                    <select className="field" value={form.service} onChange={e => setForm(f => ({...f, service: e.target.value}))}>
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                      <option value="other">Something else</option>
                    </select>
                  </label>
                  <label className="block">
                    <div className="t-small font-medium mb-1.5">Message</div>
                    <textarea className="field" rows="4" value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="Tell us a little about what you're looking for..."></textarea>
                    {errors.message && <div className="t-small text-err mt-1">{errors.message}</div>}
                  </label>
                  <Button variant="primary" size="lg" type="submit" className="w-full">Send message</Button>
                  <p className="t-small text-ink-mute text-center">We reply within 1 business day. For urgent care, call our 24/7 line.</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mt-16">
          <Reveal>
            <div className="card overflow-hidden">
              <div className="relative" style={{ aspectRatio: '21/9' }}>
                <div className="absolute inset-0 bg-primary-light/30" style={{ backgroundImage: `repeating-linear-gradient(0deg, rgba(74,144,194,0.10) 0 1px, transparent 1px 60px), repeating-linear-gradient(90deg, rgba(74,144,194,0.10) 0 1px, transparent 1px 60px), linear-gradient(135deg, #DCE8F2 0%, #E8DDD0 100%)` }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white px-5 py-3 rounded-full shadow-card flex items-center gap-2 t-small font-medium text-ink-mute">
                      <Icon.Pin className="w-4 h-4 text-err" /> Map embed · 284 Maple Avenue, SF
                    </div>
                  </div>
                  <div className="absolute" style={{ left: '52%', top: '48%' }}>
                    <div className="relative">
                      <div className="absolute inset-0 bg-err/40 rounded-full animate-ping" style={{ width: 32, height: 32 }}></div>
                      <div className="w-8 h-8 rounded-full bg-err border-4 border-white shadow-lg flex items-center justify-center">
                        <Icon.Pin className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
