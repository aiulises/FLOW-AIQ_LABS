import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, SERVICES } from '../constants';
import { Link } from 'react-router-dom';

export const LandingPage = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/architecture/1920/1080?blur=2"
            alt="Architectural background"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/60 to-bg" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4">AIQ Labs</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-[1.1]">
              FLOW SYSTEM
            </h1>
            <p className="text-xl md:text-2xl text-accent/80 mb-8 leading-relaxed">
              Vi bygger små digitale systemer der skaber overblik, automatisk opfølgning og mere ro i hverdagen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://calendar.app.google/MUnZ2tgKPHUAPTKFA"
                target="_blank" rel="noreferrer"
                className="bg-surface-light text-bg px-8 py-4 rounded-md font-bold text-lg hover:bg-accent transition-all flex items-center justify-center gap-2"
              >
                Book 15 min intro <ArrowRight size={20} />
              </a>
              <Link
                to="/projekter"
                className="border border-white/20 text-surface-light px-8 py-4 rounded-md font-bold text-lg hover:bg-white/5 transition-all flex items-center justify-center"
              >
                Se projekter
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/10 pt-8">
              {[
                { label: "Små MVP’er", hint: "hurtigt og konkret" },
                { label: "Automation", hint: "mindre manuelt rod" },
                { label: "AI sparring", hint: "klar retning" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-display font-bold text-lg">{item.label}</span>
                  <span className="text-sm text-accent/50">{item.hint}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Flow */}
      <section id="flow" className="bg-surface-light text-bg section-gap">
        <div className="container-custom">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Hvad betyder Flow System</h2>
            <p className="text-lg text-muted-on-light leading-relaxed">
              Flow betyder at tingene hænger sammen. Fra forespørgsel til aftale, levering og betaling. Uden at du skal holde alt i hovedet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl">
            {[
              {
                title: "Mindre rod",
                text: "Ét sted at finde det vigtigste."
              },
              {
                title: "Mere fremdrift",
                text: "Næste skridt er tydeligt."
              },
              {
                title: "Mere ro",
                text: "Du ved hvad der mangler."
              }
            ].map((block, i) => (
              <div key={i} className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">{block.title}</h3>
                <p className="text-muted-on-light">{block.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Who */}
      <section className="bg-bg-2 section-gap">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="max-w-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">For hvem</h2>
              <p className="text-lg text-accent/80 mb-8 leading-relaxed">
                For små selvstændige og små teams, som vil have kontrol uden at blive tekniske.
              </p>
              <div className="p-6 bg-surface-dark rounded-xl border border-white/5">
                <p className="text-sm text-accent/60 uppercase tracking-widest mb-3">Eksempler</p>
                <p className="text-lg font-medium">Klinik, Salon, Håndværk, UGC, Creator, Konsulent.</p>
              </div>
              <p className="mt-8 text-accent/60 text-lg">
                Du behøver ikke forstå AI. Du skal bare forstå din hverdag.
              </p>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://picsum.photos/seed/minimal/800/800"
                alt="Minimalist workspace"
                className="w-full h-full object-cover grayscale opacity-60"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-bg section-gap">
        <div className="container-custom">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Sådan arbejder vi</h2>
            <p className="text-lg text-accent/80 leading-relaxed">
              Vi starter småt. Vi gør det konkret. Vi bygger én ting der virker. Og først derefter skalerer vi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
            {[
              {
                name: "1. Klarhed",
                text: "Vi finder flaskehalsen."
              },
              {
                name: "2. MVP",
                text: "Vi bygger en lille løsning."
              },
              {
                name: "3. Automatik",
                text: "Vi kobler værktøjer sammen."
              },
              {
                name: "4. Ro og vækst",
                text: "Vi måler og forbedrer uden støj."
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col gap-3 p-6 bg-surface-dark rounded-xl border border-white/5">
                <span className="text-accent font-display font-bold text-lg">{step.name}</span>
                <p className="text-base text-accent/60 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="sparring" className="bg-surface-light text-bg section-gap">
        <div className="container-custom">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">Sparring og byg</h2>
            <p className="text-lg text-muted-on-light">Vælg et niveau. Vi holder det enkelt.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mb-16">
            {SERVICES.map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-black/5 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3">{service.name}</h3>
                <p className="text-muted-on-light mb-8 text-base leading-relaxed">{service.desc}</p>
                
                <ul className="space-y-3 mb-8 flex-1">
                  {service.delivery.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted-on-light font-medium">
                      <span className="text-bg mt-0.5">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <span className="text-sm text-muted-on-light block mb-1">Pris</span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-display font-bold">{service.price}</span>
                    {service.priceNormal && (
                      <span className="text-muted-on-light/50 line-through text-sm">{service.priceNormal}</span>
                    )}
                  </div>
                </div>
                <a
                  href={service.href}
                  target="_blank" rel="noreferrer"
                  className="w-full bg-bg text-surface-light h-14 flex items-center justify-center rounded-md font-bold hover:bg-bg-2 transition-all"
                >
                  {service.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vault Access */}
      <section className="bg-bg-2 section-gap">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto bg-surface-dark p-8 md:p-12 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4">Flow Vault</h2>
              <p className="text-lg text-accent/80 mb-8">
                Adgang til AI værktøjer, GPT'er, videoer og videnbank.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "AI Studio apps",
                  "GPT værktøjer",
                  "MVP bibliotek",
                  "PDF materialer",
                  "Video forklaringer",
                  "Podcast læring",
                  "NotebookLM vidensbank"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-accent/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-72 shrink-0 bg-bg p-6 rounded-2xl border border-white/5">
              <h3 className="font-bold mb-4 text-center">Vælg adgang</h3>
              <div className="space-y-3 mb-6">
                {["1 måned", "2 måneder", "3 måneder"].map((duration, i) => (
                  <div key={i} className="p-3 rounded-lg border border-white/10 text-center text-sm text-accent/80 hover:border-accent/50 cursor-pointer transition-colors">
                    {duration}
                  </div>
                ))}
              </div>
              <a
                href="https://vault.aiq-labs.com/login"
                target="_blank" rel="noreferrer"
                className="w-full bg-surface-light text-bg h-12 flex items-center justify-center rounded-md font-bold hover:bg-accent transition-all"
              >
                Få adgang
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="bg-bg section-gap">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6">Flow Drift</h2>
              <p className="text-xl text-accent/80 mb-6">
                Sikkerhed og vedligehold så dit AI værktøj fortsætter med at virke.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Teknisk vedligehold",
                  "AI model opdateringer",
                  "Prompt justering",
                  "Små forbedringer",
                  "Stabil drift"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-accent/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-dark p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
              <div className="mb-8">
                <span className="text-sm text-accent/60 block mb-2">Flow Drift</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display font-bold">300 kr</span>
                  <span className="text-accent/60">/ måned</span>
                </div>
                <span className="text-sm text-accent/40 mt-2 block">Ingen binding</span>
              </div>
              
              <a
                href="https://buy.stripe.com/YOUR_SUBSCRIPTION_LINK"
                target="_blank" rel="noreferrer"
                className="w-full border border-white/20 text-surface-light h-14 flex items-center justify-center rounded-md font-bold hover:bg-white/5 transition-all"
              >
                Tilføj Flow Drift
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface-light text-bg section-gap border-t border-black/5">
        <div className="container-custom max-w-2xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-12">System Status & Integrationer</h2>
          <div className="p-6 bg-bg rounded-2xl border border-white/10 text-surface-light mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-wider">Google Calendar API</span>
              </div>
              <span className="text-xs text-emerald-400/80 font-mono">CONNECTED</span>
            </div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-wider">Google Meet API</span>
              </div>
              <span className="text-xs text-emerald-400/80 font-mono">CONNECTED</span>
            </div>
            <div className="pt-6 border-t border-white/10">
              <p className="text-sm text-accent/60 italic">
                "Self-healing" backend overvåger alle API kald. Hvis en forbindelse fejler, genoprettes den automatisk.
              </p>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-12">Spørgsmål</h2>
          <div className="space-y-8">
            {[
              {
                q: "Skal jeg være teknisk",
                a: "Nej. Du forklarer din hverdag. Jeg oversætter det til system."
              },
              {
                q: "Er det kun til én branche",
                a: "Nej. Metoden er den samme. Løsningen tilpasses din forretning."
              },
              {
                q: "Hvordan starter vi",
                a: "Book en gratis intro. Vi vælger én ting at starte med."
              }
            ].map((item, i) => (
              <div key={i} className="border-b border-black/5 pb-8">
                <h3 className="text-xl font-bold mb-3">{item.q}?</h3>
                <p className="text-muted-on-light text-lg">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
