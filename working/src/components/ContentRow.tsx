import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentItem {
  id: number;
  title: string;
  image: string;
  category: string;
}

interface ContentRowProps {
  title: string;
  items: ContentItem[];
}

export default function ContentRow({ title, items }: ContentRowProps) {
  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById(`row-${title}`);
    if (container) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-20 group relative z-10">
      <div className="flex items-center gap-4 mb-8 px-8 md:px-16">
        <h2 className="text-2xl text-stone-300 dune-title tracking-widest" style={{ fontWeight: '300' }}>
          {title}
        </h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-teal-900/30 via-teal-800/20 to-transparent ml-6" />
      </div>

      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-black to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-10 h-10 text-teal-700/60" />
        </button>

        <div
          id={`row-${title}`}
          className="flex gap-6 overflow-x-scroll scrollbar-hide px-8 md:px-16 scroll-smooth"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-80 md:w-96 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:z-20"
            >
              <div className="relative group/item poster-border transition-all bg-black/60 backdrop-blur-sm overflow-hidden atmospheric-texture">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 md:h-64 object-cover opacity-60 group-hover/item:opacity-75 transition-opacity"
                  style={{
                    mixBlendMode: 'luminosity',
                    filter: 'saturate(0.7) contrast(1.2) brightness(0.85)'
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-teal-950/20 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />

                <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover/item:translate-y-0 transition-transform">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-stone-300 text-base mb-2 dune-subtitle">
                        {item.title}
                      </p>
                      <p className="text-stone-600 text-xs tracking-wide">{item.category}</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover/item:opacity-100 transition-opacity">
                  <div className="text-[10px] text-teal-400/80 bg-black/80 px-3 py-1.5 border border-teal-900/40 backdrop-blur-sm dune-subtitle">
                    VIEW
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-black to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-10 h-10 text-teal-700/60" />
        </button>
      </div>
    </div>
  );
}
