import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContentRow from './components/ContentRow';

const portfolioItems = {
  featured: [
    {
      id: 1,
      title: "Gambit Wall Art",
      image: "/gambit_wall_art.png",
      category: "Character Design"
    },
    {
      id: 2,
      title: "Yolei Treats Package Design",
      image: "/product-design.jpg",
      category: "Product Design"
    },
    {
      id: 3,
      title: "I Am Enough Tank",
      image: "/i-am-enough-tank.jpg",
      category: "Apparel Design"
    },
    {
      id: 4,
      title: "Home Sweet Bakery",
      image: "/bakery-wall-art.jpg",
      category: "Wall Art"
    }
  ],
  design: [
    {
      id: 5,
      title: "Yolei Treats Branding",
      image: "/product-design.jpg",
      category: "Brand Identity"
    },
    {
      id: 6,
      title: "Bakery Kitchen Decor",
      image: "/bakery-wall-art.jpg",
      category: "Custom Design"
    },
    {
      id: 7,
      title: "Product Packaging",
      image: "/slider_template-1.jpg",
      category: "Package Design"
    }
  ],
  art: [
    {
      id: 8,
      title: "Gambit: Remember It",
      image: "/gambit_wall_art.png",
      category: "Digital Art"
    },
    {
      id: 9,
      title: "Typography Collection",
      image: "/i-am-enough-tank.jpg",
      category: "Lettering"
    },
    {
      id: 10,
      title: "Custom Wall Art",
      image: "/bakery-wall-art.jpg",
      category: "Illustration"
    }
  ],
  products: [
    {
      id: 11,
      title: "Nut-Free Snack Packaging",
      image: "/product-design.jpg",
      category: "CPG Design"
    },
    {
      id: 12,
      title: "Apparel Graphics",
      image: "/i-am-enough-tank.jpg",
      category: "Fashion Design"
    },
    {
      id: 13,
      title: "Brand Templates",
      image: "/slider_template-1.jpg",
      category: "Template Design"
    }
  ]
};

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      <Hero
        title="Tony Rodriguez"
        description="Creative designer and artist specializing in brand identity, product design, wall art, and custom illustrations. Bringing bold ideas to life through design."
        image="/gambit_wall_art.png"
      />

      <div className="pb-20 -mt-32 relative z-10">
        <ContentRow title="Featured Work" items={portfolioItems.featured} />
        <ContentRow title="Design Projects" items={portfolioItems.design} />
        <ContentRow title="Art & Illustration" items={portfolioItems.art} />
        <ContentRow title="Product Design" items={portfolioItems.products} />
      </div>

      <footer className="bg-black border-t border-teal-900/20 py-20 px-8 md:px-16 relative z-10 atmospheric-texture">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-stone-400 text-sm mb-4 dune-subtitle">Services</h3>
              <ul className="space-y-3 text-stone-600 text-sm">
                <li className="hover:text-teal-400 cursor-pointer transition">Brand Design</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Product Design</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Wall Art</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Illustration</li>
              </ul>
            </div>
            <div>
              <h3 className="text-stone-400 text-sm mb-4 dune-subtitle">Portfolio</h3>
              <ul className="space-y-3 text-stone-600 text-sm">
                <li className="hover:text-teal-400 cursor-pointer transition">Featured Work</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Recent Projects</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Client Work</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Personal Art</li>
              </ul>
            </div>
            <div>
              <h3 className="text-stone-400 text-sm mb-4 dune-subtitle">About</h3>
              <ul className="space-y-3 text-stone-600 text-sm">
                <li className="hover:text-teal-400 cursor-pointer transition">Bio</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Process</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Contact</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Collaboration</li>
              </ul>
            </div>
            <div>
              <h3 className="text-stone-400 text-sm mb-4 dune-subtitle">Connect</h3>
              <ul className="space-y-3 text-stone-600 text-sm">
                <li className="hover:text-teal-400 cursor-pointer transition">Instagram</li>
                <li className="hover:text-teal-400 cursor-pointer transition">LinkedIn</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Email</li>
                <li className="hover:text-teal-400 cursor-pointer transition">Newsletter</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-teal-950/40 pt-10 mt-10">
            <div className="text-stone-700 text-xs flex flex-col md:flex-row items-center justify-between gap-4">
              <p>&copy; 2024 Tony Rodriguez. All Rights Reserved.</p>
              <div className="flex items-center gap-2 text-stone-700 dune-subtitle">
                <span>Crafted with Vision</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
