import { Link } from 'react-router-dom';
import Particles from '../components/Particles';

export default function Home() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="reveal-on-scroll min-h-[80vh] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Particles theme="light" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-white/40 pointer-events-none"></div>
        </div>
        <div className="relative z-10 max-w-4xl">
          <p className="font-label-caps text-label-caps text-tech-accent mb-stack-md tracking-[0.2em] uppercase">Autumn / Winter 2024</p>
          <h1 className="font-display-xl text-[14vw] sm:text-[10vw] md:text-[120px] mb-stack-lg leading-[1.05] tracking-tight break-words">RUSCO<br />AGENT CLOTH</h1>
          <p className="font-body-lg text-body-lg text-on-secondary-container max-w-2xl mx-auto mb-stack-lg">
            Experience liftoff with next-generation agentic apparel. Precision engineered for the movement of the digital era, where utility meets avant-garde minimalism.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-stack-md">
            <Link to="/collections"><button className="bg-primary text-on-primary px-8 py-4 font-label-caps text-label-caps rounded-[4px] hover:bg-tech-accent transition-colors duration-300">Shop The Collection</button></Link>
            <Link to="/archive"><button className="border border-blueprint-line px-8 py-4 font-label-caps text-label-caps rounded-[4px] hover:border-primary transition-colors duration-300">Explore Archive</button></Link>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="reveal-on-scroll px-margin-mobile md:px-margin-desktop pb-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Technical Outerwear */}
          <div className="md:col-span-8 group relative overflow-hidden bg-utility-gray border border-blueprint-line aspect-[16/9] md:aspect-auto md:h-[600px] flex items-end p-stack-lg">
            <img alt="Technical Outerwear Display" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" src="/tech_outerwear_1.png" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="relative z-10 text-white">
              <span className="font-label-caps text-label-caps text-tech-accent mb-2 block">SERIES 01</span>
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-2">Technical Outerwear</h3>
              <p className="font-body-md text-body-md max-w-md opacity-80 mb-stack-md">Engineered with ripstop membrane and integrated thermal regulation for uncompromising performance.</p>
              <button className="font-label-caps text-label-caps border-b border-white pb-1 hover:text-tech-accent hover:border-tech-accent transition-all">View Specifications</button>
            </div>
          </div>

          {/* Modular Essentials */}
          <div className="md:col-span-4 group relative overflow-hidden bg-white border border-blueprint-line p-stack-lg flex flex-col justify-between">
            <div>
              <span className="font-label-caps text-label-caps text-on-tertiary-container mb-2 block">UTILITY</span>
              <h3 className="font-headline-md text-headline-md">Modular Essentials</h3>
              <p className="font-body-md text-body-md mt-stack-sm text-on-secondary-container">Adaptive layers designed to transition from digital workstations to urban environments.</p>
            </div>
            <div className="mt-stack-lg overflow-hidden h-64 relative bg-surface-container">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display-xl opacity-5 select-none">RUSCO</span>
              </div>
              <img alt="Modular Essentials Close-up" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/digital_apparel_2.png" />
            </div>
          </div>

          {/* Lab Series */}
          <div className="md:col-span-4 group relative overflow-hidden bg-void-black border border-blueprint-line p-stack-lg flex flex-col justify-between text-white">
            <div>
              <span className="font-label-caps text-label-caps text-tech-accent mb-2 block">EXPERIMENTAL</span>
              <h3 className="font-headline-md text-headline-md">Lab Series</h3>
              <p className="font-body-md text-body-md mt-stack-sm opacity-60">Prototype silhouettes testing the boundaries of fabric technology and agentic design.</p>
            </div>
            <div className="mt-stack-lg flex justify-end">
              <button className="material-symbols-outlined text-4xl group-hover:translate-x-2 transition-transform duration-300">arrow_forward</button>
            </div>
          </div>

          {/* Lifestyle Integration */}
          <div className="md:col-span-8 group relative overflow-hidden border border-blueprint-line aspect-[16/9] flex items-center p-stack-lg">
            <img alt="Lifestyle Integration Shot" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 transition-all duration-700" src="/tech_archive_1.png" />
            <div className="relative z-10">
              <h3 className="font-display-xl text-headline-lg-mobile md:text-headline-lg max-w-lg leading-tight mb-stack-md">Built for the <br />agent-first era.</h3>
              <button className="bg-primary text-on-primary px-8 py-3 font-label-caps text-label-caps hover:bg-tech-accent transition-colors">Our Philosophy</button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="reveal-on-scroll bg-white py-section-gap px-margin-mobile md:px-margin-desktop">
        <div className="flex justify-between items-end mb-stack-lg border-b border-blueprint-line pb-stack-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">LATEST RELEASES</h2>
            <p className="text-on-secondary-container mt-2">New arrivals from the ARCHIVE 2.0 collection.</p>
          </div>
          <Link to="/product" className="font-label-caps text-label-caps text-tech-accent hover:underline">View All Collection</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          {/* Product 1 */}
          <Link to="/product" className="group cursor-pointer">
            <div className="aspect-[3/4] bg-surface-container overflow-hidden mb-stack-md relative">
              <div className="absolute top-4 right-4 bg-primary text-white font-label-caps text-[10px] px-2 py-1 z-10">LIMITED</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product" src="/tech_outerwear_1.png" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-label-caps text-label-caps uppercase text-on-surface">Vanguard Shell 01</h4>
                <p className="text-on-secondary-container text-xs mt-1">Gore-Tex Infinite / Obsidian</p>
              </div>
              <span className="font-mono-data text-mono-data">$420.00</span>
            </div>
          </Link>

          {/* Product 2 */}
          <Link to="/product" className="group cursor-pointer">
            <div className="aspect-[3/4] bg-surface-container overflow-hidden mb-stack-md relative">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product" src="/digital_apparel_2.png" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-label-caps text-label-caps uppercase text-on-surface">Kinetic Midlayer</h4>
                <p className="text-on-secondary-container text-xs mt-1">Tech-Wool / Charcoal</p>
              </div>
              <span className="font-mono-data text-mono-data">$285.00</span>
            </div>
          </Link>

          {/* Product 3 */}
          <Link to="/product" className="group cursor-pointer">
            <div className="aspect-[3/4] bg-surface-container overflow-hidden mb-stack-md relative">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product" src="/digital_apparel_1.png" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-label-caps text-label-caps uppercase text-on-surface">System Pant 2.0</h4>
                <p className="text-on-secondary-container text-xs mt-1">Waterproof Stretch / Black</p>
              </div>
              <span className="font-mono-data text-mono-data">$350.00</span>
            </div>
          </Link>

          {/* Product 4 */}
          <Link to="/product" className="group cursor-pointer">
            <div className="aspect-[3/4] bg-surface-container overflow-hidden mb-stack-md relative">
              <div className="absolute top-4 right-4 bg-tech-accent text-white font-label-caps text-[10px] px-2 py-1 z-10">LAB EXCLUSIVE</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Product" src="/digital_apparel_3.png" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-label-caps text-label-caps uppercase text-on-surface">Orbital Scarf</h4>
                <p className="text-on-secondary-container text-xs mt-1">Heat-Mapping Mesh / Blue</p>
              </div>
              <span className="font-mono-data text-mono-data">$120.00</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="reveal-on-scroll bg-void-black py-section-gap px-margin-mobile md:px-margin-desktop text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, #0066FF 0%, transparent 70%)' }}></div>
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg mb-stack-md">Download the Archive Intelligence.</h2>
          <p className="font-body-lg text-body-lg opacity-60 mb-stack-lg">Join the collective to receive early access to Lab Series drops, technical documentation, and exclusive invitations to archive showcases.</p>
          <form className="flex flex-col md:flex-row gap-gutter">
            <input className="bg-transparent border-b border-white/20 focus:border-tech-accent outline-none py-4 px-0 w-full font-label-caps text-label-caps transition-all" placeholder="ENTER YOUR EMAIL" type="email" />
            <button className="bg-white text-void-black px-12 py-4 font-label-caps text-label-caps hover:bg-tech-accent hover:text-white transition-all whitespace-nowrap" type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
