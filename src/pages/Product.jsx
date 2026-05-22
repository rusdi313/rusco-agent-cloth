import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Product() {
  const [selectedSize, setSelectedSize] = useState('M');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="bg-surface text-primary font-body-md overflow-x-hidden selection:bg-tech-accent selection:text-white">
      <main className="mt-20 pt-stack-lg">
        {/* Product Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left: High-Fidelity Product Visuals */}
          <div className="lg:col-span-7 space-y-stack-md">
            <div className="relative w-full aspect-[1.78] bg-utility-gray overflow-hidden">
              <img alt="Vanguard Shell 01 Detail View" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out" src="/tech_outerwear_1.png" />
              <div className="absolute top-4 left-4 bg-void-black text-white px-3 py-1 font-label-caps text-[10px] tracking-widest">TECHNICAL SPEC / SERIES 01</div>
            </div>
            <div className="grid grid-cols-2 gap-stack-md">
              <div className="aspect-square bg-utility-gray overflow-hidden">
                <img alt="Vanguard Shell 01 Side View" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" src="/tech_outerwear_1.png" />
              </div>
              <div className="aspect-square bg-utility-gray flex items-center justify-center border border-blueprint-line group cursor-pointer overflow-hidden">
                <div className="text-center p-stack-lg group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-4xl mb-stack-sm">view_in_ar</span>
                  <p className="font-label-caps text-label-caps uppercase">View AR Spec</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Product Information */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-stack-lg">
            <header className="space-y-stack-sm">
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary uppercase">VANGUARD SHELL 01</h1>
              <div className="flex items-center justify-between">
                <span className="font-headline-md text-headline-md text-primary">$420.00</span>
                <span className="font-label-caps text-label-caps text-tech-accent">IN STOCK / READY TO SHIP</span>
              </div>
            </header>
            <p className="font-body-md text-secondary leading-relaxed max-w-lg">
              A high-performance technical shell engineered for urban exploration and extreme conditions. Constructed with multi-layered membranes for maximum breathability without compromising structural integrity.
            </p>

            {/* Technical Features Chip Cloud */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-utility-gray text-primary font-label-caps text-[10px] px-3 py-1.5 rounded-sm border border-blueprint-line">GORE-TEX INFINITE SHELL</span>
              <span className="bg-utility-gray text-primary font-label-caps text-[10px] px-3 py-1.5 rounded-sm border border-blueprint-line">THERMAL REGULATION</span>
              <span className="bg-utility-gray text-primary font-label-caps text-[10px] px-3 py-1.5 rounded-sm border border-blueprint-line">MODULAR POCKETS</span>
              <span className="bg-utility-gray text-primary font-label-caps text-[10px] px-3 py-1.5 rounded-sm border border-blueprint-line">LASER-CUT VENTILATION</span>
            </div>

            {/* Size Selector */}
            <div className="space-y-stack-md pt-stack-sm">
              <div className="flex justify-between items-center">
                <label className="font-label-caps text-label-caps text-primary">SELECT SIZE</label>
                <a className="font-label-caps text-label-caps text-tech-accent underline underline-offset-4 hover:opacity-70 transition-opacity" href="#">SIZE GUIDE</a>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`blueprint-border py-4 font-label-caps transition-all ${selectedSize === size
                      ? 'bg-void-black text-white'
                      : 'text-secondary hover:bg-void-black hover:text-white'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-stack-sm pt-stack-md">
              <button className="w-full bg-void-black text-on-primary py-5 font-label-caps text-label-caps tracking-[0.2em] rounded-sm hover:bg-tech-accent transition-colors duration-300 flex justify-center items-center gap-2">
                ADD TO BAG
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              <button className="w-full border border-void-black text-primary py-5 font-label-caps text-label-caps tracking-[0.2em] rounded-sm hover:bg-utility-gray transition-colors duration-300 flex justify-center items-center gap-2">
                <span className="material-symbols-outlined text-sm">archive</span>
                SAVE TO ARCHIVE
              </button>
            </div>

            {/* Technical Details Accordion (Simulation) */}
            <div className="pt-stack-lg border-t border-blueprint-line">
              <div className="group border-b border-blueprint-line py-stack-md cursor-pointer">
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-primary">MATERIALS &amp; CARE</span>
                  <span className="material-symbols-outlined text-secondary group-hover:rotate-180 transition-transform">expand_more</span>
                </div>
                <div className="hidden group-hover:block pt-stack-sm text-secondary font-mono-data text-mono-data space-y-1">
                  <p>Primary: 100% Recycled Technical Polyamide</p>
                  <p>Membrane: PTFE Laminate</p>
                  <p>Wash: Cold, delicate cycle. Do not iron.</p>
                </div>
              </div>
              <div className="group border-b border-blueprint-line py-stack-md cursor-pointer">
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-primary">SHIPPING &amp; RETURNS</span>
                  <span className="material-symbols-outlined text-secondary group-hover:rotate-180 transition-transform">expand_more</span>
                </div>
                <div className="hidden group-hover:block pt-stack-sm text-secondary font-mono-data text-mono-data">
                  <p>Global expedited shipping available. 14-day archival return policy.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Deep Dive / Bento Grid */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-void-black p-stack-lg flex flex-col justify-between aspect-square md:aspect-auto h-[400px]">
              <div className="font-label-caps text-on-primary/60 text-[10px] tracking-widest">CORE TECH 01</div>
              <div>
                <h3 className="font-headline-md text-on-primary mb-stack-sm">ATMOSPHERIC PROTECTION</h3>
                <p className="text-on-primary/80 font-body-md">Engineered to withstand wind speeds up to 120km/h while maintaining zero-leak moisture protection.</p>
              </div>
            </div>
            <div className="bg-utility-gray p-stack-lg flex flex-col justify-between aspect-square md:aspect-auto h-[400px] border border-blueprint-line">
              <div className="font-label-caps text-secondary text-[10px] tracking-widest">DESIGN PHILOSOPHY</div>
              <div>
                <h3 className="font-headline-md text-primary mb-stack-sm">ASYMMETRIC UTILITY</h3>
                <p className="text-secondary font-body-md">Modular pocket systems placed following the natural ergonomic reach of the wearer for rapid access.</p>
              </div>
            </div>
            <div className="bg-tech-accent p-stack-lg flex flex-col justify-between aspect-square md:aspect-auto h-[400px]">
              <div className="font-label-caps text-white/60 text-[10px] tracking-widest">LAB DATA</div>
              <div className="space-y-stack-sm text-white">
                <div className="flex justify-between items-end border-b border-white/20 pb-1">
                  <span className="font-label-caps text-[10px]">WATERPROOF</span>
                  <span className="font-mono-data text-2xl font-bold">20K+</span>
                </div>
                <div className="flex justify-between items-end border-b border-white/20 pb-1">
                  <span className="font-label-caps text-[10px]">BREATHABLE</span>
                  <span className="font-mono-data text-2xl font-bold">15K+</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-label-caps text-[10px]">DURABILITY</span>
                  <span className="font-mono-data text-2xl font-bold">100%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Gear Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-section-gap">
          <h2 className="font-label-caps text-label-caps tracking-[0.3em] text-primary mb-stack-lg">RELATED GEAR</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Product Card 1 */}
            <div className="group cursor-pointer">
              <div className="bg-utility-gray aspect-[3/4] mb-stack-md overflow-hidden relative">
                <img data-alt="A model wearing technical techwear cargo pants in a dark charcoal color, standing in a futuristic industrial setting with sharp architectural lines. The lighting is high-contrast, emphasizing the fabric texture and utility straps. The aesthetic is clean and minimalist, aligning with the brand's precision-engineered visual identity." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/digital_apparel_1.png" />
                <div className="absolute bottom-4 left-4 font-label-caps text-[10px] bg-white px-2 py-1">ARCHIVE</div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-label-caps text-label-caps group-hover:text-tech-accent transition-colors">CARGO 02 PANT</h4>
                  <p className="font-mono-data text-secondary text-xs uppercase">Stealth Grey</p>
                </div>
                <span className="font-label-caps text-label-caps">$280.00</span>
              </div>
            </div>
            {/* Product Card 2 */}
            <div className="group cursor-pointer">
              <div className="bg-utility-gray aspect-[3/4] mb-stack-md overflow-hidden relative">
                <img data-alt="Close up of a technical black jacket with intricate laser-cut ventilation holes and reinforced waterproof zippers. The image is set against a stark white backdrop with soft, diffused studio lighting. The mood is high-end, focusing on the precision of the manufacturing process and the premium quality of the materials used." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/digital_apparel_3.png" />
                <div className="absolute bottom-4 left-4 font-label-caps text-[10px] bg-void-black text-white px-2 py-1">NEW RELEASE</div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-label-caps text-label-caps group-hover:text-tech-accent transition-colors">TITAN MID-LAYER</h4>
                  <p className="font-mono-data text-secondary text-xs uppercase">Obsidian Black</p>
                </div>
                <span className="font-label-caps text-label-caps">$195.00</span>
              </div>
            </div>
            {/* Product Card 3 */}
            <div className="group cursor-pointer">
              <div className="bg-utility-gray aspect-[3/4] mb-stack-md overflow-hidden relative">
                <img data-alt="A minimalist techwear hoodie in a structured, heavy cotton blend, displayed in a clean architectural interior with concrete walls and overhead skylights. The lighting is natural and bright, creating soft shadows. The overall aesthetic is avant-garde and sophisticated, emphasizing the high-performance design of the streetwear garment." className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/digital_apparel_2.png" />
                <div className="absolute bottom-4 left-4 font-label-caps text-[10px] bg-white px-2 py-1">LAB SERIES</div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-label-caps text-label-caps group-hover:text-tech-accent transition-colors">FLUX HOODIE</h4>
                  <p className="font-mono-data text-secondary text-xs uppercase">Cyber White</p>
                </div>
                <span className="font-label-caps text-label-caps">$140.00</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
