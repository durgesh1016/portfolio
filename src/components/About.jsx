import { BrainCircuit, Code2, GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import SmartImage from './SmartImage';

const focusPillars = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    detail: 'Building responsive React interfaces and RESTful backends with Node.js, Express, and MongoDB.',
    color: 'text-cyan-400',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    detail: 'Designing practical NLP, recommendation, and classification workflows in Python and Scikit-learn.',
    color: 'text-purple-400',
  },
  {
    icon: GraduationCap,
    title: 'CS Fundamentals',
    detail: 'Grounded in Data Structures, Algorithms, DBMS, OOP, Operating Systems, and Computer Networks.',
    color: 'text-blue-400',
  },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();
  const { about } = portfolioConfig.images;

  return (
    <section id="about" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Crafting Practical Software & Intelligent Systems"
          subtitle="Focused on clean engineering, continuous learning, and solving real-world problems."
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Left: Workspace / About Image */}
          <div className="lg:col-span-5">
            <div className="relative group">
              <div
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-purple-500/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative glass-card p-2.5 rounded-3xl">
                <SmartImage
                  src={about.src}
                  alt={about.alt}
                  placeholderKey="about"
                  placeholderPath={about.placeholderPath}
                  className="aspect-[4/3] w-full rounded-2xl"
                  imgClassName="rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Right: About Bio & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {portfolioConfig.aboutDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {focusPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-center mb-3.5">
                      <Icon className={`w-5 h-5 ${pillar.color}`} aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
