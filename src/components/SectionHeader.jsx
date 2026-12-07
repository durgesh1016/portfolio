import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const { ref, isVisible } = useScrollReveal();

  const alignmentClasses =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div
      ref={ref}
      className={`flex flex-col max-w-2xl mb-12 md:mb-16 transition-all duration-700 ${alignmentClasses} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-mono font-medium tracking-wider uppercase rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
