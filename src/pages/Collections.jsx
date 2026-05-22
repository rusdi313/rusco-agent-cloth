import { Link } from 'react-router-dom';
import Particles from '../components/Particles';
import { useState } from 'react';

export default function Collections() {
  const [viewMode, setViewMode] = useState('grid');
  const [activeFilter, setActiveFilter] = useState(null);

  const toggleFilter = (filter) => {
    setActiveFilter(activeFilter === filter ? null : filter);
  };
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] flex flex-col justify-end px-margin-desktop pb-section-gap overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Particles theme="light" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-white/40 pointer-events-none"></div>
        </div>
        <div className="relative z-10 max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center gap-stack-sm mb-stack-md justify-center md:justify-start">
            <span className="bg-primary text-on-primary font-label-caps text-label-caps px-stack-sm py-1 rounded w-fit mx-auto md:mx-0">NEW RELEASE</span>
            <span className="text-secondary font-mono-data text-mono-data tracking-widest uppercase text-center md:text-left">ID: VANGUARD_01</span>
          </div>
          <h1 className="font-display-xl text-[16vw] sm:text-[12vw] md:text-[120px] mb-stack-md uppercase leading-[1.05] tracking-tight text-center md:text-left break-words">VANGUARD<br />SERIES</h1>
          <p className="font-body-lg max-w-2xl mb-stack-lg">
            Advanced technical systems designed for extreme environments. Featuring proprietary 3-layer laminates and anatomical construction for superior mobility.
          </p>
          <div className="flex space-x-stack-md">
            <button className="bg-primary text-on-primary px-stack-lg py-4 font-label-caps text-label-caps hover:bg-secondary transition-all active:scale-95 rounded">EXPLORE COLLECTION</button>
            <button className="border border-primary text-primary px-stack-lg py-4 font-label-caps text-label-caps hover:bg-surface-container transition-all active:scale-95 rounded">FABRIC TECH</button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 md:top-20 z-40 bg-white/80 backdrop-blur-md border-y border-blueprint-line px-margin-mobile md:px-margin-desktop py-stack-md flex flex-wrap items-center justify-between gap-stack-md">
        <div className="flex items-center space-x-stack-md md:space-x-stack-lg">
          {['CATEGORY', 'SYSTEM TYPE', 'FABRIC TECHNOLOGY'].map((filter) => (
            <div key={filter} className="relative">
              <div 
                className="flex items-center space-x-1 group cursor-pointer"
                onClick={() => toggleFilter(filter)}
              >
                <span className={`font-label-caps text-[10px] md:text-label-caps ${activeFilter === filter ? 'text-primary' : 'text-secondary group-hover:text-primary'} transition-colors`}>{filter}</span>
                <span className={`material-symbols-outlined text-[16px] md:text-[18px] transition-transform duration-300 ${activeFilter === filter ? 'rotate-180 text-primary' : 'text-secondary'}`}>expand_more</span>
              </div>
              
              {/* Dropdown Menu */}
              {activeFilter === filter && (
                <div className="absolute top-full left-0 mt-4 bg-white border border-blueprint-line shadow-lg p-2 min-w-[200px] z-50 flex flex-col gap-1">
                  <span className="font-body-md text-sm text-secondary hover:text-primary cursor-pointer p-2 hover:bg-surface-container transition-colors">Show All</span>
                  <span className="font-body-md text-sm text-secondary hover:text-primary cursor-pointer p-2 hover:bg-surface-container transition-colors">Performance Shells</span>
                  <span className="font-body-md text-sm text-secondary hover:text-primary cursor-pointer p-2 hover:bg-surface-container transition-colors">Base Layers</span>
                  <span className="font-body-md text-sm text-secondary hover:text-primary cursor-pointer p-2 hover:bg-surface-container transition-colors">Modular Accessories</span>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center space-x-stack-md">
          <span className="font-mono-data text-mono-data text-secondary hidden sm:inline-block">ACTIVE PROTOCOLS: 04</span>
          <div className="w-px h-4 bg-blueprint-line hidden sm:block"></div>
          <button 
            className={`material-symbols-outlined p-1 rounded transition-colors ${viewMode === 'grid' ? 'text-primary bg-surface-container' : 'text-secondary hover:bg-surface-container-low'}`} 
            onClick={() => setViewMode('grid')}
          >
            grid_view
          </button>
          <button 
            className={`material-symbols-outlined p-1 rounded transition-colors ${viewMode === 'list' ? 'text-primary bg-surface-container' : 'text-secondary hover:bg-surface-container-low'}`} 
            onClick={() => setViewMode('list')}
          >
            view_agenda
          </button>
        </div>
      </section>

      {/* Collections Grid/List */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap blueprint-grid">
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-12 gap-gutter" : "flex flex-col gap-stack-lg"}>
          {/* Outerwear Large Card */}
          <Link to="/product" className={`${viewMode === 'grid' ? 'md:col-span-8' : 'w-full flex flex-col md:flex-row gap-stack-lg'} group cursor-pointer`}>
            <div className={`relative ${viewMode === 'grid' ? 'aspect-[16/9]' : 'aspect-video md:aspect-square md:w-1/3'} overflow-hidden rounded-lg bg-surface-container mb-stack-md md:mb-0 border border-blueprint-line shrink-0`}>
              <img alt="Technical Outerwear" className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" src="/tech_outerwear_1.png" />
              <div className="absolute top-stack-md right-stack-md flex flex-col items-end gap-1">
                <span className="bg-white/90 backdrop-blur-sm text-primary font-label-caps text-[10px] px-2 py-1 rounded border border-blueprint-line">HARD-SHELL</span>
                <span className="bg-tech-accent text-white font-mono-data text-[9px] px-2 py-0.5 rounded uppercase">3-Layer Laminate</span>
              </div>
            </div>
            <div className={`flex justify-between items-start ${viewMode === 'list' ? 'flex-1 items-center bg-white border border-blueprint-line p-stack-lg rounded-lg' : ''}`}>
              <div>
                <h3 className="font-headline-md text-headline-md text-primary uppercase">OUTERWEAR SYSTEMS</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="font-label-caps text-label-caps text-secondary">DWR FINISH</span>
                  <span className="text-blueprint-line">•</span>
                  <span className="font-label-caps text-label-caps text-secondary">SEAM SEALED</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </div>
          </Link>

          {/* Mid-layers Card */}
          <Link to="/product" className={`${viewMode === 'grid' ? 'md:col-span-4' : 'w-full flex flex-col md:flex-row gap-stack-lg'} group cursor-pointer`}>
            <div className={`relative ${viewMode === 'grid' ? 'aspect-[1/1]' : 'aspect-video md:aspect-square md:w-1/3'} overflow-hidden rounded-lg bg-surface-container mb-stack-md md:mb-0 border border-blueprint-line shrink-0`}>
              <img alt="Technical Mid-layers" className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" src="/digital_apparel_2.png" />
              <div className="absolute bottom-0 left-0 w-full p-stack-md bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-full bg-white text-primary font-label-caps text-label-caps py-3 rounded active:scale-95">VIEW MID-LAYERS</button>
              </div>
              <div className="absolute top-stack-md left-stack-md">
                <span className="bg-surface-container-lowest/80 backdrop-blur-sm text-primary font-mono-data text-[9px] px-2 py-1 rounded border border-blueprint-line uppercase">High-Loft Insulation</span>
              </div>
            </div>
            <div className={viewMode === 'list' ? 'flex-1 flex flex-col justify-center bg-white border border-blueprint-line p-stack-lg rounded-lg' : ''}>
              <h3 className="font-headline-md text-headline-md text-primary uppercase">MID-LAYERS</h3>
              <p className="font-label-caps text-label-caps text-secondary mt-1">MODULAR THERMAL REGULATION</p>
            </div>
          </Link>

          {/* Technical Trousers Card */}
          <Link to="/product" className={`${viewMode === 'grid' ? 'md:col-span-4 mt-stack-lg' : 'w-full flex flex-col md:flex-row gap-stack-lg'} group cursor-pointer`}>
            <div className={`relative ${viewMode === 'grid' ? 'aspect-[3/4]' : 'aspect-video md:aspect-square md:w-1/3'} overflow-hidden rounded-lg bg-surface-container mb-stack-md md:mb-0 border border-blueprint-line shrink-0`}>
              <div className="absolute inset-0 bg-secondary flex items-center justify-center text-center overflow-hidden">
                <img alt="Technical Trousers Detail" className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50 grayscale" src="/digital_apparel_1.png" style={{ filter: "brightness(0.8)" }} />
                <div className="relative z-10 p-stack-lg">
                  <span className="font-label-caps text-label-caps text-white opacity-80 mb-2 block tracking-[0.2em]">KINETIC SERIES</span>
                  <h4 className="font-headline-md text-headline-md text-white uppercase">TECHNICAL TROUSERS</h4>
                  <div className="mt-4 flex flex-col items-center gap-2">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-mono-data px-3 py-1 rounded border border-white/30 uppercase">4-Way Stretch</span>
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-mono-data px-3 py-1 rounded border border-white/30 uppercase">Articulated Knee</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={viewMode === 'list' ? 'flex-1 flex flex-col justify-center bg-white border border-blueprint-line p-stack-lg rounded-lg' : ''}>
              <p className="font-label-caps text-label-caps text-secondary">RE-ENGINEERED MOBILITY</p>
            </div>
          </Link>

          {/* Content Block */}
          <div className="md:col-span-8 flex flex-col justify-center px-stack-lg mt-stack-lg">
            <div className="max-w-md">
              <h2 className="font-headline-lg text-headline-lg mb-stack-md uppercase">SYSTEM OVERRIDE</h2>
              <p className="text-secondary mb-stack-lg font-body-md">Our collection logic follows a modular architecture. Each piece is designed to integrate seamlessly with previous releases, creating a permanent ecosystem of technical apparel.</p>
              <div className="grid grid-cols-2 gap-stack-md">
                <div className="border-l border-tech-accent pl-4">
                  <p className="font-mono-data text-[24px] text-primary">012</p>
                  <p className="font-label-caps text-[10px] text-secondary">MODULAR PIECES</p>
                </div>
                <div className="border-l border-tech-accent pl-4">
                  <p className="font-mono-data text-[24px] text-primary">04</p>
                  <p className="font-label-caps text-[10px] text-secondary">CORE FABRICS</p>
                </div>
              </div>
              <div className="mt-stack-lg space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-tech-accent rounded-full"></div>
                  <span className="font-mono-data text-[12px] text-secondary uppercase tracking-tight">BASE-LAYERS: MERINO/SYNTHETIC HYBRID</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blueprint-line rounded-full"></div>
                  <span className="font-mono-data text-[12px] text-secondary uppercase tracking-tight">ACCESSORIES: MODULAR STORAGE KITS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Lab Section */}
      <section className="bg-primary text-on-primary py-section-gap px-margin-desktop overflow-hidden relative">
        <div className="absolute -right-20 -top-20 opacity-10">
          <span className="material-symbols-outlined text-[400px]" data-icon="biotech">biotech</span>
        </div>
        <div className="max-w-3xl relative z-10">
          <span className="font-label-caps text-label-caps text-on-primary-container mb-stack-sm block">RUSCO LABS</span>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-stack-md uppercase leading-tight">JOIN THE TECHNICAL EVOLUTION.</h2>
          <p className="font-body-lg text-on-primary/70 mb-stack-lg">Early access to archive drops, material innovation reports, and collection previews.</p>
          <form className="flex border-b border-on-primary/30 pb-stack-sm">
            <input className="bg-transparent border-none outline-none flex-grow text-on-primary font-mono-data placeholder:text-on-primary/40 focus:ring-0" placeholder="ENCRYPTED EMAIL ADDRESS" type="email" />
            <button className="font-label-caps text-label-caps group flex items-center" type="submit">
              SUBSCRIBE
              <span className="material-symbols-outlined ml-2 group-hover:translate-x-2 transition-transform" data-icon="arrow_right_alt">arrow_right_alt</span>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
