import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';

export default function Footer() {
  const { contact } = portfolioConfig;
  const copyrightYear = 2025;

  return (
    <footer className="border-t border-white/10 bg-[#040612] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-slate-200">
            Designed and developed by {portfolioConfig.name}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            &copy; {copyrightYear} {portfolioConfig.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-400 hover:text-white hover:border-cyan-400/40 transition-all"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-400 hover:text-white hover:border-blue-400/40 transition-all"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-400 hover:text-white hover:border-purple-400/40 transition-all"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
