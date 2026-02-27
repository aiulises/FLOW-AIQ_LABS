import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { PROJECTS } from '../constants';

export const ProjectsPage = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Projekter</h1>
          <p className="text-xl text-accent/60">
            Her er det jeg bygger, tester og forbedrer løbende. En samling af live MVP'er, AI Studio eksperimenter og open source værktøjer.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/40" size={20} />
            <input
              type="text"
              placeholder="Søg i projekter..."
              className="w-full bg-surface-dark border border-white/10 rounded-md h-12 pl-12 pr-4 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button className="bg-surface-dark border border-white/10 px-4 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-white/5 transition-colors">
              <Filter size={16} /> Type
            </button>
            <button className="bg-surface-dark border border-white/10 px-4 rounded-md flex items-center gap-2 text-sm font-medium hover:bg-white/5 transition-colors">
              <Filter size={16} /> Status
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-dark p-8 rounded-2xl border border-white/5 flex flex-col h-full group hover:border-white/20 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold">{project.name}</h3>
                <span className="text-[10px] uppercase font-mono px-2 py-1 bg-white/5 rounded border border-white/10">
                  {project.status}
                </span>
              </div>
              <p className="text-accent/60 mb-8 flex-1">{project.desc}</p>
              <div className="flex gap-4">
                <a href={project.href} target={project.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer" className="text-surface-light font-bold flex items-center gap-2 group-hover:text-accent-strong transition-colors">
                  Åbn <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-bg-2 rounded-3xl border border-white/5 text-center">
          <h2 className="text-2xl font-bold mb-8">Andre ressourcer</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-accent/60 hover:text-accent-strong transition-colors flex items-center gap-2">
              GitHub portfolio <ArrowRight size={14} />
            </a>
            <a href="#" className="text-accent/60 hover:text-accent-strong transition-colors flex items-center gap-2">
              AI Studio MVP links <ArrowRight size={14} />
            </a>
            <a href="https://chatgpt.com/g/g-68bdcefc84688191b48d5e161f3f9c17-nano-product-branding" target="_blank" rel="noreferrer" className="text-accent/60 hover:text-accent-strong transition-colors flex items-center gap-2">
              Mine GPT’er <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
