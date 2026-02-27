import React from 'react';
import { motion } from 'motion/react';
import { BRAND } from '../constants';

export const AboutPage = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-8">Om {BRAND.owner}</h1>
            <div className="space-y-6 text-lg text-accent/80 leading-relaxed">
              <p>
                Jeg hjælper små virksomheder med at bygge de digitale systemer, de har brug for, uden at det bliver kompliceret.
              </p>
              <p>
                Min tilgang er enkel: Vi finder det sted, hvor dit flow knækker, og bygger en løsning, der virker fra dag ét. Ingen hype, ingen unødvendig teknik – bare struktur, der får din forretning til at flyde.
              </p>
              <p>
                Med en baggrund i både design og teknologi forstår jeg vigtigheden af, at værktøjer ikke bare virker, men også er til at forstå og bruge i en travl hverdag.
              </p>
            </div>

            <div className="mt-12 space-y-8">
              <h2 className="text-2xl font-bold">Principper</h2>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: "Enkelthed først", text: "Hvis det ikke kan forklares enkelt, er det for komplekst." },
                  { title: "Hurtig eksekvering", text: "Vi bygger MVP'er på dage, ikke måneder." },
                  { title: "Mennesket i centrum", text: "Teknologi skal tjene dig, ikke omvendt." }
                ].map((p, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-1 h-full bg-accent/20 rounded-full" />
                    <div>
                      <h3 className="font-bold mb-1">{p.title}</h3>
                      <p className="text-sm text-accent/60">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sticky top-32"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-surface-dark border border-white/10">
              <img
                src="https://picsum.photos/seed/portrait/800/1200"
                alt={BRAND.owner}
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-8 p-8 bg-bg-2 rounded-2xl border border-white/5">
              <p className="text-sm text-accent/40 uppercase tracking-widest mb-2">Kontakt</p>
              <p className="text-lg font-medium mb-4">ulises@aiq-labs.com</p>
              <a href="https://linkedin.com" className="text-accent hover:text-accent-strong transition-colors">LinkedIn</a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
