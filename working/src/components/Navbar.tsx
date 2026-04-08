export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-teal-900/20 bg-black/80 backdrop-blur-md atmospheric-texture">
      <div className="flex items-center justify-between px-8 md:px-16 py-5 relative z-10">
        <div className="flex items-center gap-12">
          <h1 className="text-xl md:text-2xl text-stone-300 dune-title tracking-widest" style={{ fontWeight: '300' }}>
            Tony Rodriguez
          </h1>
          <div className="hidden md:flex gap-8 text-xs dune-subtitle">
            <a href="#" className="text-stone-500 hover:text-teal-400 transition px-2 py-1">
              Home
            </a>
            <a href="#" className="text-stone-500 hover:text-teal-400 transition px-2 py-1">
              Design
            </a>
            <a href="#" className="text-stone-500 hover:text-teal-400 transition px-2 py-1">
              Art
            </a>
            <a href="#" className="text-stone-500 hover:text-teal-400 transition px-2 py-1">
              Products
            </a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-xs text-stone-600 dune-subtitle">
            <span>Portfolio</span>
          </div>
        </div>
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-teal-900/30 to-transparent"></div>
    </nav>
  );
}
