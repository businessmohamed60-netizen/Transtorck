import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { t } = useLocale();
  const contacts = [
    { icon: Phone, title: t('contact.phone'), value: '+212 6 00 00 00 00', href: 'tel:+212600000000' },
    { icon: Mail, title: t('contact.email'), value: 'contact@transtork.com', href: 'mailto:contact@transtork.com' },
    { icon: MapPin, title: t('contact.address'), value: t('contact.addressValue'), href: undefined },
  ];

  return (
    <>
      <div className="bg-deep pb-14 pt-28 text-white lg:pt-36"><div className="mx-auto max-w-site px-4 sm:px-6"><h1 className="text-3xl font-extrabold lg:text-4xl">{t('contact.title')}</h1><p className="mt-2 text-white/75">{t('contact.description')}</p></div></div>
      <div className="mx-auto grid max-w-site gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="grid content-start gap-4">{contacts.map((contact) => <div key={contact.title} className="flex items-start gap-4 rounded-2xl border border-grey bg-white p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mech/10 text-mech"><contact.icon size={20} /></span><div><h2 className="text-sm font-bold text-graph">{contact.title}</h2>{contact.href ? <a href={contact.href} className="text-sm text-mute hover:text-mech">{contact.value}</a> : <p className="text-sm text-mute">{contact.value}</p>}</div></div>)}</div>
        <div className="rounded-3xl border border-grey bg-white p-7 shadow-lg shadow-deep/5 lg:p-9">
          {sent ? <div className="animate-fade-in py-14 text-center"><p className="text-xl font-extrabold text-mech">{t('contact.sent')}</p><p className="mt-2 text-sm text-mute">{t('contact.sentHint')}</p><button onClick={() => setSent(false)} className="mt-6 rounded-full border-[1.5px] border-mech px-6 py-2.5 text-sm font-bold text-mech transition hover:bg-mech hover:text-white">{t('contact.sendAnother')}</button></div> : <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label className="grid gap-1.5 text-sm font-semibold text-graph">{t('contact.name')}<input required className="rounded-xl border-[1.5px] border-[#cfd9d3] px-4 py-2.5 font-normal focus:border-mech focus:outline-none" /></label><label className="grid gap-1.5 text-sm font-semibold text-graph">{t('contact.email')}<input required type="email" className="rounded-xl border-[1.5px] border-[#cfd9d3] px-4 py-2.5 font-normal focus:border-mech focus:outline-none" /></label><label className="grid gap-1.5 text-sm font-semibold text-graph sm:col-span-2">{t('contact.subject')}<input required className="rounded-xl border-[1.5px] border-[#cfd9d3] px-4 py-2.5 font-normal focus:border-mech focus:outline-none" /></label><label className="grid gap-1.5 text-sm font-semibold text-graph sm:col-span-2">{t('contact.message')}<textarea required rows={6} className="rounded-xl border-[1.5px] border-[#cfd9d3] px-4 py-2.5 font-normal focus:border-mech focus:outline-none" /></label><button className="inline-flex items-center justify-center gap-2 rounded-full bg-mech px-8 py-3 font-bold text-white transition hover:bg-deep sm:col-span-2 sm:justify-self-start"><Send size={16} /> {t('contact.send')}</button></form>}
        </div>
      </div>
    </>
  );
}
