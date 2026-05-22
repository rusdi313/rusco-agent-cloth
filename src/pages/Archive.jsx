import { useState } from 'react';
import Particles from '../components/Particles';

export default function Archive() {
  const [activeYear, setActiveYear] = useState('2024');

  const years = ['2024', '2023', '2022', '2021', '2020', 'ORIGIN'];

  return (
    <main className="pt-20">
      {/* Intro Hero Section */}
      <section className="reveal-on-scroll min-h-[70vh] flex flex-col justify-center px-margin-mobile md:px-margin-desktop pt-section-gap border-b border-blueprint-line relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Particles theme="light" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-white/40 pointer-events-none"></div>
        </div>
        <div className="relative z-10 max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center gap-stack-sm mb-stack-md justify-center md:justify-start">
            <span className="bg-primary text-on-primary font-label-caps text-label-caps px-2 py-1 w-fit mx-auto md:mx-0">ARCHIVE 01</span>
            <span className="text-secondary font-mono-data text-mono-data uppercase tracking-widest text-center md:text-left">Est. 2018</span>
          </div>
          <h1 className="font-display-xl text-[8vw] sm:text-[6vw] md:text-[80px] uppercase leading-[1.05] tracking-tight mb-stack-lg text-center md:text-left break-words w-full">The History of Resilience</h1>
          <p className="font-body-lg text-body-lg text-secondary max-w-2xl text-center md:text-left">
            An iterative evolution of hardware and textile engineering. The RUSCO archive documents our pursuit of the 'Uncompromising Shield'—tracing the evolution of specific garment silhouettes from early structural shells to current fabric patents.
          </p>
        </div>

        {/* Secondary Brand Anchor (Stats) */}
        <div className="mt-section-gap grid grid-cols-2 md:grid-cols-4 border-t border-blueprint-line">
          <div className="p-stack-lg border-r border-blueprint-line">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">SILHOUETTE ITERATIONS</span>
            <span className="font-headline-md text-headline-md">1,248+</span>
          </div>
          <div className="p-stack-lg border-r md:border-r border-blueprint-line">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">FABRIC PATENTS</span>
            <span className="font-headline-md text-headline-md">14</span>
          </div>
          <div className="p-stack-lg border-r border-blueprint-line">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">FIELD TESTS</span>
            <span className="font-headline-md text-headline-md">24K HRS</span>
          </div>
          <div className="p-stack-lg">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">ACTIVE COMPONENTS</span>
            <span className="font-headline-md text-headline-md">89</span>
          </div>
        </div>
      </section>

      {/* Timeline Navigation */}
      <div className="sticky top-16 md:top-20 bg-white/90 backdrop-blur-md z-40 border-b border-blueprint-line overflow-x-auto custom-scrollbar">
        <div className="flex px-margin-mobile md:px-margin-desktop h-16 items-center gap-stack-lg min-w-max">
          <span className="font-label-caps text-label-caps text-primary mr-4">TIMELINE</span>
          {years.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`font-mono-data text-mono-data px-4 h-full flex items-center transition-colors ${activeYear === year
                ? 'text-primary border-b-2 border-primary'
                : 'text-secondary hover:text-primary'
                }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Archive Content (Asymmetric Grid) */}
      <section className="reveal-on-scroll px-margin-mobile md:px-margin-desktop py-section-gap grid grid-cols-1 md:grid-cols-12 gap-x-gutter gap-y-section-gap items-start max-w-container-max mx-auto">
        {/* Item 1: Large Featured */}
        <div className="md:col-span-8 group">
          <div className="relative overflow-hidden bg-surface-container border border-blueprint-line aspect-[4/3] md:aspect-[16/9]">
            <img alt="Technical shell blueprint" className="w-full h-full object-cover blueprint-filter hover:grayscale-0 transition-all duration-700" src="/tech_archive_1.png" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white px-3 py-1 font-label-caps text-label-caps">PROTOTYPE 01</span>
            </div>
          </div>
          <div className="mt-stack-lg grid grid-cols-1 md:grid-cols-2 gap-stack-lg border-b border-blueprint-line pb-stack-lg">
            <div>
              <h2 className="font-headline-md text-headline-md uppercase mb-2">AGY CLI-CORE / SHELL</h2>
              <p className="font-body-md text-body-md text-secondary">The foundational silhouette of our weather-proofing architecture. An iterative evolution of hardware and textile engineering built on the principle of modular atmospheric shielding.</p>
            </div>
            <div className="flex flex-col gap-2 bg-utility-gray p-4">
              <div className="flex justify-between border-b border-blueprint-line pb-1">
                <span className="font-label-caps text-label-caps text-secondary">ID CODE</span>
                <span className="font-mono-data text-mono-data">RU-2024-X1</span>
              </div>
              <div className="flex justify-between border-b border-blueprint-line pb-1">
                <span className="font-label-caps text-label-caps text-secondary">MATERIAL</span>
                <span className="font-mono-data text-mono-data">RIPSTOP V2</span>
              </div>
              <div className="flex justify-between">
                <span className="font-label-caps text-label-caps text-secondary">TEMP RANGE</span>
                <span className="font-mono-data text-mono-data">-20°C / +45°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Item 2: Small Sidebar */}
        <div className="md:col-span-4">
          <div className="border border-blueprint-line p-stack-lg bg-surface-container-lowest">
            <h3 className="font-label-caps text-label-caps text-tech-accent mb-4">MUSEUM LOG 042</h3>
            <p className="font-body-md text-body-md mb-stack-lg">"The challenge was never just protection. It was mobility under duress. We had to rethink the garment silhouette from zero to allow for unhindered joint articulation." — Lead Designer</p>
            <div className="h-[1px] w-full bg-blueprint-line mb-stack-lg"></div>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="font-mono-data text-mono-data text-secondary">01</span>
                <span className="font-body-md text-body-md">Thermal Bonding v4.1 Integration</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-mono-data text-mono-data text-secondary">02</span>
                <span className="font-body-md text-body-md">Laser-Cut Ventilation Array</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Item 3: Secondary Featured */}
        <div className="md:col-span-5 group">
          <div className="relative overflow-hidden bg-surface-container border border-blueprint-line aspect-square">
            <img alt="Technology core prototype" className="w-full h-full object-cover blueprint-filter hover:grayscale-0 transition-all duration-700" src="/tech_core_1.png" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black text-white px-3 py-1 font-label-caps text-label-caps">PROTOTYPE 02</span>
            </div>
          </div>
          <div className="mt-stack-lg">
            <span className="font-label-caps text-label-caps text-secondary block mb-2">MODULE 02</span>
            <h2 className="font-headline-md text-headline-md uppercase mb-2">AGY INTEGRATED JACKET</h2>
            <p className="font-body-md text-body-md text-secondary">The first iteration of smart textile integration within a technical jacket silhouette. Biometric feedback loops for active thermal regulation.</p>
          </div>
        </div>

        {/* Item 4: Wide Specs */}
        <div className="md:col-span-7">
          <div className="p-stack-lg border-l-4 border-primary bg-utility-gray">
            <h4 className="font-label-caps text-label-caps mb-4">TECHNICAL SPECIFICATIONS : ARCHIVE_02</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-md font-mono-data text-mono-data">
              <div className="flex flex-col">
                <span className="text-secondary text-[10px] uppercase mb-1">Weight Distribution</span>
                <span className="text-primary">Optimized for 12kg carry</span>
              </div>
              <div className="flex flex-col">
                <span className="text-secondary text-[10px] uppercase mb-1">Tensile Strength</span>
                <span className="text-primary">850N/50mm</span>
              </div>
              <div className="flex flex-col">
                <span className="text-secondary text-[10px] uppercase mb-1">Breathability</span>
                <span className="text-primary">20,000 g/m²/24h</span>
              </div>
              <div className="flex flex-col">
                <span className="text-secondary text-[10px] uppercase mb-1">Water Column</span>
                <span className="text-primary">15,000mm</span>
              </div>
            </div>
          </div>
          <div className="mt-stack-lg flex gap-stack-md">
            <button className="bg-primary text-on-primary px-6 py-3 font-label-caps text-label-caps flex items-center gap-2 group cursor-pointer active:scale-95">
              DOWNLOAD WHITE PAPER
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <button className="border border-primary text-primary px-6 py-3 font-label-caps text-label-caps cursor-pointer active:scale-95">
              VIEW PROTOTYPES
            </button>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="reveal-on-scroll py-section-gap px-margin-mobile md:px-margin-desktop bg-primary text-on-primary text-center">
        <span className="font-label-caps text-label-caps text-on-primary/60 mb-stack-md block text-center">FUTURE ITERATIONS</span>
        <h2 className="font-display-xl text-[14vw] sm:text-[10vw] md:text-[120px] uppercase leading-[1.05] tracking-tight mb-stack-lg text-center break-words w-full">Join the Lab</h2>
        <div className="max-w-xl mx-auto mb-stack-lg">
          <p className="font-body-lg text-body-lg text-on-primary/80">Become a technical tester and get early access to experimental drops and archive pieces.</p>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-stack-md">
          <input className="bg-transparent border border-on-primary/30 px-6 py-4 font-mono-data text-on-primary placeholder:text-on-primary/40 focus:border-tech-accent focus:ring-0 outline-none w-full md:w-80" placeholder="ENTER ACCESS CODE (EMAIL)" type="email" />
          <button className="bg-white text-black px-10 py-4 font-label-caps text-label-caps hover:bg-tech-accent hover:text-white transition-colors">AUTHORIZE</button>
        </div>
      </section>
    </main>
  );
}
