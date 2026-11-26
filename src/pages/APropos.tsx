import { Link } from 'react-router-dom';
import { useLocale } from '@/context/LocaleContext';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cog,
  Factory,
  Globe2,
  Handshake,
  Lightbulb,
  FlaskConical,
  ShieldCheck,
  Target,
  Users,
  Wrench,
} from 'lucide-react';



export default function APropos() {
  const { t } = useLocale();
  const highlights = [
    { value: '600+', label: t('about.stat.references') },
    { value: '24', label: t('about.stat.families') },
    { value: '15 ans', label: t('about.stat.experience') },
    { value: '48 h', label: t('about.stat.shipping') },
  ];
  const pillars = [
    { icon: Target, title: t('about.mission.title'), text: t('about.mission.text') },
    { icon: Cog, title: t('about.expertise.title'), text: t('about.expertise.text') },
    { icon: Users, title: t('about.network.title'), text: t('about.network.text') },
  ];
  const capabilities = [
    { icon: Wrench, title: t('about.capability.identify.title'), text: t('about.capability.identify.text') },
    { icon: ShieldCheck, title: t('about.capability.repair.title'), text: t('about.capability.repair.text') },
    { icon: BarChart3, title: t('about.capability.decide.title'), text: t('about.capability.decide.text') },
    { icon: Handshake, title: t('about.capability.relation.title'), text: t('about.capability.relation.text') },
  ];
  const commitments = [t('about.commitment1'), t('about.commitment2'), t('about.commitment3'), t('about.commitment4')];

  return (
    <>
      <section className="relative min-h-[560px] overflow-hidden bg-deep pb-20 pt-28 text-white lg:min-h-[620px] lg:pb-24 lg:pt-36">
        <img
          src="/TRANSTORK__Global_R&D_and_Manufacturing.png"
          alt="Expertise mondiale de TRANSTORK avec recherche et développement au Royaume-Uni et fabrication en Chine"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-mech/80 via-mech/45 to-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-transparent to-deep/20" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-1 w-2/5 bg-lime" />
        <div className="relative mx-auto max-w-site px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-lime">
              <Globe2 size={15} /> {t('about.heroBadge')}
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {t('about.heroTitle')}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              {t('about.heroText')}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/catalogue"
              className="group inline-flex items-center gap-2 rounded-xl bg-lime px-6 py-3.5 text-sm font-extrabold text-deep transition hover:-translate-y-0.5 hover:bg-[#b0dc57]"
            >
              {t('about.catalogue')} <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              {t('about.contactTeam')}
            </Link>
          </div>
        </div>
      </section>

      <main>
        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('about.visionLabel')}</span>
              <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold uppercase leading-tight tracking-tight text-graph lg:text-5xl">
                {t('about.visionTitle')}
              </h2>
            </div>
            <p className="text-base leading-8 text-mute">{t('about.visionText')}</p>
          </div>

          <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-3xl border border-grey bg-white shadow-xl shadow-deep/5 sm:grid-cols-4">
            {highlights.map((highlight, index) => (
              <div key={highlight.label} className={`p-5 sm:p-7 ${index > 0 ? 'border-l border-grey' : ''}`}>
                <div className="font-display text-3xl font-bold text-mech sm:text-4xl">{highlight.value}</div>
                <p className="mt-2 text-sm leading-6 text-mute">{highlight.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-soft py-14 lg:py-20">
          <div className="mx-auto max-w-site px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('about.guidanceLabel')}</span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('about.guidanceTitle')}</h2>
              <p className="mt-4 leading-7 text-mute">{t('about.guidanceText')}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {pillars.map((pillar) => (
                <article key={pillar.title} className="rounded-2xl border border-grey bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-deep/10">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-mech/10 text-mech">
                    <pillar.icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-graph">{pillar.title}</h3>
                  <p className="mt-3 leading-7 text-mute">{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-14">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-deep shadow-2xl shadow-deep/15">
              <img
                src="/TRANSTORK__Global_R&D_and_Manufacturing copy.png"
                alt={t('about.internationalTitle')}
                className="h-full w-full object-contain object-center"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent px-6 pb-6 pt-20 text-white">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-deep/50 px-3 py-1.5 text-xs font-bold text-lime backdrop-blur-sm">
                  <Factory size={14} /> {t('about.internationalTitle')}
                </span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('about.internationalLabel')}</span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-graph lg:text-4xl">{t('about.internationalTitle')}</h2>
              <p className="mt-5 leading-8 text-mute">{t('about.internationalText1')}</p>
              <p className="mt-4 leading-8 text-mute">{t('about.internationalText2')}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-grey bg-white p-4">
                  <Lightbulb className="text-mech" size={20} />
                  <p className="mt-3 text-sm font-bold text-graph">{t('about.design')}</p>
                  <p className="mt-1 text-xs leading-5 text-mute">{t('about.designText')}</p>
                </div>
                <div className="rounded-xl border border-grey bg-white p-4">
                  <ShieldCheck className="text-mech" size={20} />
                  <p className="mt-3 text-sm font-bold text-graph">{t('about.manufacturing')}</p>
                  <p className="mt-1 text-xs leading-5 text-mute">{t('about.manufacturingText')}</p>
                </div>
                <div className="rounded-xl border border-grey bg-white p-4">
                  <Globe2 className="text-mech" size={20} />
                  <p className="mt-3 text-sm font-bold text-graph">{t('about.partnerships')}</p>
                  <p className="mt-1 text-xs leading-5 text-mute">{t('about.partnershipsText')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-deep py-14 text-white lg:py-20">
          <div className="mx-auto grid max-w-site gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14">
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/20">
              <img src="/TRANSTORK_Automotive_Testing_Laboratory.png" alt={t('about.labTitle')} className="aspect-[4/3] h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent px-6 pb-6 pt-20">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-deep/60 px-3 py-1.5 text-xs font-bold text-lime backdrop-blur-sm"><FlaskConical size={14} /> {t('about.labBadge')}</span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-lime">{t('about.labLabel')}</span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white lg:text-4xl">{t('about.labTitle')}</h2>
              <p className="mt-5 leading-8 text-white/70">{t('about.labText')}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[t('about.labPerformance'), t('about.labDurability'), t('about.labQuality')].map((item) => <div key={item} className="rounded-xl border border-white/15 bg-white/[0.06] p-4 text-sm font-bold text-white"><CheckCircle2 className="mb-3 text-lime" size={19} />{item}</div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-site px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('about.valueLabel')}</span>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-graph lg:text-4xl">{t('about.valueTitle')}</h2>
              </div>
              <p className="max-w-md leading-7 text-mute">{t('about.valueText')}</p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((capability) => (
                <article key={capability.title} className="group rounded-2xl border border-grey bg-[#f8faf8] p-6 transition duration-300 hover:-translate-y-1 hover:border-mech/30 hover:bg-white hover:shadow-xl hover:shadow-deep/10">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-mech/10 text-mech transition group-hover:bg-lime/20">
                    <capability.icon size={23} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold leading-tight text-graph">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-mute">{capability.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-site px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-8 rounded-3xl border border-grey bg-soft p-7 lg:grid-cols-[.9fr_1.1fr] lg:p-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mech">{t('about.commitmentLabel')}</span>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-graph">{t('about.commitmentTitle')}</h2>
              <p className="mt-4 leading-7 text-mute">{t('about.commitmentText')}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {commitments.map((commitment) => (
                <li key={commitment} className="flex gap-3 rounded-xl border border-grey bg-white p-4 text-sm font-medium leading-6 text-graph">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-mech" size={19} />
                  <span>{commitment}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-mech to-deep p-8 text-white lg:p-14">
            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-lime/20 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-lime">{t('about.ctaLabel')}</span>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight lg:text-4xl">{t('about.ctaTitle')}</h2>
                <p className="mt-4 max-w-xl leading-7 text-white/80">{t('about.ctaText')}</p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-deep transition hover:bg-[#b0dc57]"
              >
                {t('about.ctaButton')} <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
