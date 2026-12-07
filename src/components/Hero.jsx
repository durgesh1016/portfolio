import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import SmartImage from './SmartImage';

export default function Hero() {
  const { contact, images } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 scroll-mt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-cyan-500/15 blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/25 text-xs sm:text-sm font-medium text-cyan-300 mb-6 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span>MCA Student at BIT Mesra • Open to Software &amp; AI/ML Roles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Durgesh Tiwari
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-xl font-mono font-medium text-cyan-200/90">
              {portfolioConfig.roleTitle}
            </p>

            <p className="mt-6 text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {portfolioConfig.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:brightness-110 shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={portfolioConfig.resumeUrl}
                download={portfolioConfig.resumeFileName}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-100 glass-card hover:bg-white/10 hover:border-cyan-400/40 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Quick Social Links */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect
              </span>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Durgesh Tiwari GitHub profile"
                className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Durgesh Tiwari LinkedIn profile"
                className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-400/40 transition-all hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Go to Contact section"
                className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-purple-400/40 transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image with Coding Backdrop & Glowing Border */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[370px]">
              {/* Soft Ambient Aura */}
              <div
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-500/20 to-purple-500/25 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Decorative Code Frame Behind */}
              <div
                className="hidden sm:block absolute -inset-3 rounded-full border border-dashed border-cyan-400/20 pointer-events-none"
                aria-hidden="true"
              />

              {/* Circular Glowing Border Container */}
              <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 shadow-2xl shadow-cyan-500/20">
                <div className="rounded-full overflow-hidden bg-[#070b1a] aspect-square">
                  <SmartImage
                    src={images.profile.src}
                    alt={images.profile.alt}
                    placeholderKey="profile"
                    placeholderPath={images.profile.placeholderPath}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full rounded-full"
                    imgClassName="rounded-full object-center scale-150 origin-[50%_42%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
