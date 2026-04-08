import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  description: string;
  image: string;
}

export default function Hero({ title, description, image }: HeroProps) {
  return (
    <div className="relative h-screen w-full pt-16 cinematic-overlay">
      <div className="absolute inset-0 atmospheric-texture" />

      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-30"
          style={{
            mixBlendMode: 'luminosity',
            filter: 'saturate(0.7) contrast(1.2) brightness(0.9)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-950/40 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-teal-950/20" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center px-8 md:px-16 text-center z-10">
        <div className="mb-6 dune-subtitle text-teal-400/60 mist-effect">
          <span>It Begins</span>
        </div>

        <h1 className="text-7xl md:text-9xl mb-8 text-stone-300 dune-title" style={{
          lineHeight: '1',
          fontWeight: '200'
        }}>
          {title}
        </h1>

        <div className="mb-10 max-w-2xl">
          <p className="text-base md:text-lg text-stone-400/90 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button className="group flex items-center justify-center gap-3 bg-teal-900/20 text-teal-400/90 px-10 py-4 border border-teal-700/30 hover:bg-teal-900/30 hover:border-teal-600/50 transition atmospheric-glow backdrop-blur-sm">
            <span className="dune-subtitle">View Portfolio</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center justify-center gap-3 bg-transparent text-stone-400 px-10 py-4 border border-stone-700/30 hover:border-stone-600/50 hover:text-stone-300 transition backdrop-blur-sm">
            <span className="dune-subtitle">Contact</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-xs text-stone-600 dune-subtitle">
          <span>Design</span>
          <span className="text-teal-800">•</span>
          <span>Art</span>
          <span className="text-teal-800">•</span>
          <span>Vision</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent" />
    </div>
  );
}
