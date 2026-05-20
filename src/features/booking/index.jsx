import React from 'react';
import { Icon, Button, ServiceIcon } from '@/components/ui';
import { SERVICES, TIME_SLOTS } from '@/data';

export const BookingModal = ({ open, onClose, initialService = null }) => {
  const [step, setStep] = React.useState(0);
  const [service, setService] = React.useState(initialService);
  const [date, setDate] = React.useState(null);
  const [time, setTime] = React.useState(null);
  const [form, setForm] = React.useState({ name: '', phone: '', email: '', notes: '' });
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setStep(0); setService(initialService); setDate(null); setTime(null);
      setForm({ name: '', phone: '', email: '', notes: '' }); setSubmitted(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open, initialService]);

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const canNext = (step === 0 && service) || (step === 1 && date && time) || (step === 2 && form.name && form.phone);

  const submit = () => {
    setSubmitted(true);
    const dateStr = date ? new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '';
    const msg = `Hi Brightleaf, I'd like to book a ${service?.name} appointment on ${dateStr} at ${time}. Name: ${form.name}, Phone: ${form.phone}${form.email ? ', Email: ' + form.email : ''}${form.notes ? '. Notes: ' + form.notes : ''}.`;
    setTimeout(() => {
      window.open(`https://wa.me/14155550188?text=${encodeURIComponent(msg)}`, '_blank');
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-card-hover w-full max-w-[640px] max-h-[92vh] overflow-y-auto">
        <div className="px-6 md:px-8 pt-6 pb-4 border-b border-line flex items-center justify-between">
          <div>
            <div className="t-caption text-primary">Book an appointment</div>
            <div className="t-h3 mt-1">
              {submitted ? "You're all set!" : ['Choose a service', 'Pick a date & time', 'Your details'][step]}
            </div>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full hover:bg-beige flex items-center justify-center"><Icon.Close className="w-5 h-5" /></button>
        </div>

        {!submitted && (
          <div className="px-6 md:px-8 py-3 flex items-center justify-center gap-2 border-b border-line">
            {[0, 1, 2].map(i => (
              <div key={i} className={`h-2 rounded-full transition-all ${step === i ? 'w-8 bg-accent' : i < step ? 'w-2 bg-primary' : 'w-2 bg-line'}`}></div>
            ))}
          </div>
        )}

        <div className="px-6 md:px-8 py-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-ok/15 flex items-center justify-center mb-5">
                <Icon.Check className="w-8 h-8 text-ok" />
              </div>
              <div className="t-h3 mb-2">Booking request sent</div>
              <p className="text-ink-mute mb-1">We've opened WhatsApp with your details pre-filled.</p>
              <p className="t-small text-ink-mute mb-6">A team member will confirm within 30 minutes during business hours.</p>
              <div className="bg-beige rounded-xl p-4 text-left t-small">
                <div className="flex justify-between py-1"><span className="text-ink-mute">Service</span><span className="font-medium">{service?.name}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-mute">Date</span><span className="font-medium">{date ? new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : ''}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-mute">Time</span><span className="font-medium">{time}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-mute">Name</span><span className="font-medium">{form.name}</span></div>
              </div>
              <a
                href={`mailto:hello@brightleaf.dental?subject=Appointment%20request&body=Service:%20${encodeURIComponent(service?.name || '')}%0ADate:%20${encodeURIComponent(date ? new Date(date).toLocaleDateString() : '')}%20at%20${encodeURIComponent(time || '')}%0AName:%20${encodeURIComponent(form.name)}`}
                className="block mt-4 t-small text-primary hover:underline"
              >
                Or send us an email instead →
              </a>
              <Button variant="primary" size="lg" onClick={onClose} className="mt-6 w-full">Done</Button>
            </div>
          ) : step === 0 ? (
            <div className="grid sm:grid-cols-2 gap-3">
              {SERVICES.map(s => (
                <button key={s.id} onClick={() => setService(s)} className={`text-left p-4 rounded-xl border-2 transition-all ${service?.id === s.id ? 'border-primary bg-primary/5' : 'border-line hover:border-primary-light'}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-full bg-primary-light/50 flex items-center justify-center flex-shrink-0">
                      <ServiceIcon kind={s.iconKey} className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-ink">{s.name}</div>
                      <div className="t-small text-ink-mute mt-0.5">{s.short}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : step === 1 ? (
            <BookingDateTime date={date} setDate={setDate} time={time} setTime={setTime} />
          ) : (
            <div className="space-y-3">
              <label className="block">
                <div className="t-small font-medium mb-1.5">Full name</div>
                <input className="field" placeholder="Maya Fernández" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </label>
              <label className="block">
                <div className="t-small font-medium mb-1.5">Phone</div>
                <input className="field" type="tel" placeholder="(415) 555-0123" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </label>
              <label className="block">
                <div className="t-small font-medium mb-1.5">Email <span className="text-ink-mute font-normal">(optional)</span></div>
                <input className="field" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </label>
              <label className="block">
                <div className="t-small font-medium mb-1.5">Anything we should know? <span className="text-ink-mute font-normal">(optional)</span></div>
                <textarea className="field" rows="3" placeholder="First-time patient, slight dental anxiety, etc." value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}></textarea>
              </label>
            </div>
          )}
        </div>

        {!submitted && (
          <div className="px-6 md:px-8 py-4 border-t border-line flex items-center justify-between gap-3">
            <Button variant="ghost" size="md" onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}>{step === 0 ? 'Cancel' : '← Back'}</Button>
            {step < 2 ? (
              <Button variant="primary" size="md" onClick={() => canNext && setStep(s => s + 1)} className={!canNext ? 'opacity-50 pointer-events-none' : ''}>Continue →</Button>
            ) : (
              <Button variant="primary" size="md" onClick={() => canNext && submit()} className={!canNext ? 'opacity-50 pointer-events-none' : ''}>Confirm via WhatsApp</Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const BookingDateTime = ({ date, setDate, time, setTime }) => {
  const [monthOffset, setMonthOffset] = React.useState(0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const view = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const monthName = view.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDay = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(view.getFullYear(), view.getMonth(), d));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => monthOffset > 0 && setMonthOffset(m => m - 1)} className={`w-8 h-8 rounded-full flex items-center justify-center ${monthOffset > 0 ? 'hover:bg-beige text-ink' : 'text-line cursor-not-allowed'}`}><Icon.ChevLeft className="w-5 h-5" /></button>
        <div className="font-semibold">{monthName}</div>
        <button onClick={() => setMonthOffset(m => m + 1)} className="w-8 h-8 rounded-full hover:bg-beige flex items-center justify-center"><Icon.ChevRight className="w-5 h-5" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1 t-caption text-ink-mute text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) => {
          if (!c) return <div key={i} />;
          const past = c < today;
          const sunday = c.getDay() === 0;
          const disabled = past || sunday;
          const selected = date && c.getTime() === new Date(date).getTime();
          return (
            <button
              key={i}
              disabled={disabled}
              onClick={() => setDate(c.getTime())}
              className={`aspect-square rounded-lg t-small font-medium transition-colors ${
                disabled ? 'text-line cursor-not-allowed' :
                selected ? 'bg-primary text-white' :
                'hover:bg-primary-light/40 text-ink'
              }`}
            >{c.getDate()}</button>
          );
        })}
      </div>
      {date && (
        <div className="mt-5">
          <div className="t-caption text-ink-mute mb-2">Available times</div>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map(t => (
              <button key={t} onClick={() => setTime(t)} className={`py-2.5 rounded-lg border-2 t-small font-medium transition-colors ${time === t ? 'border-primary bg-primary/5 text-primary' : 'border-line hover:border-primary-light'}`}>{t}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
