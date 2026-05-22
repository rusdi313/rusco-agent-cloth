import { useEffect, useRef } from 'react';
import Particles from '../components/Particles';

export default function Lab() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Adjust canvas resolution to match display size to avoid blurry lines
    const updateCanvasSize = () => {
      canvas.width = canvas.offsetWidth || 300;
      canvas.height = canvas.offsetHeight || 128; // 32 Tailwind spacing
    };
    
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const drawChart = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#0066FF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      
      for (let i = 0; i < canvas.width; i += 10) {
        const y = (canvas.height / 2) + Math.sin(i * 0.05 + Date.now() * 0.002) * 20;
        ctx.lineTo(i, y);
      }
      ctx.stroke();
      
      animationFrameId = requestAnimationFrame(drawChart);
    };
    drawChart();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  return (
    <main className="pt-0"> {/* The hero section has pt-20 to account for navbar */}
      {/* Hero Section */}
      <section className="reveal-on-scroll min-h-[80vh] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Particles theme="light" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-white/40 pointer-events-none"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <p className="font-label-caps text-label-caps text-tech-accent mb-stack-md tracking-[0.2em] uppercase text-center break-words">RESEARCH & DEVELOPMENT [V.4.02]</p>
          <h1 className="font-display-xl text-[10vw] sm:text-[8vw] md:text-[100px] mb-stack-lg tracking-tighter uppercase text-primary text-center break-words w-full">THE FUTURE CANVAS</h1>
          <p className="font-body-lg text-body-lg text-on-secondary-container max-w-2xl mx-auto mb-stack-lg text-center">
            The RUSCO Lab is a clinical exploration of material performance. We dissect the boundaries of textile engineering to create garments that defy environmental constraints.
          </p>
          <div className="flex items-center gap-stack-sm mb-stack-md border border-blueprint-line px-4 py-2 bg-white/50 backdrop-blur-sm rounded-sm">
            <span className="w-2 h-2 bg-tech-accent rounded-full animate-pulse"></span>
            <span className="font-mono-data text-mono-data text-secondary">SYSTEM ACTIVE // CALIBRATING</span>
          </div>
        </div>
        
        {/* Animated Data Strip */}
        <div className="absolute bottom-0 left-0 w-full h-12 bg-primary flex items-center overflow-hidden whitespace-nowrap">
          <div className="flex animate-[marquee_20s_linear_infinite] font-mono-data text-mono-data text-white/40 uppercase gap-20">
            <span>Fabric.Density: 240gsm [Stable]</span>
            <span>Hydrostatic.Head: 28,000mm [Optimal]</span>
            <span>Breathability: 40,000g/m2/24h [Peak]</span>
            <span>Tensile.Strength: 1200N [Verified]</span>
            <span>Fabric.Density: 240gsm [Stable]</span>
            <span>Hydrostatic.Head: 28,000mm [Optimal]</span>
          </div>
        </div>
      </section>

      {/* Core Technologies Section */}
      <section className="reveal-on-scroll py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
          <div className="md:col-span-4 md:sticky md:top-32 mb-stack-lg md:mb-0">
            <span className="font-label-caps text-label-caps text-secondary">01 // MATERIALS</span>
            <h2 className="font-headline-lg text-headline-lg mb-stack-md text-primary">Core <br/> Technologies</h2>
            <p className="font-body-lg text-body-lg text-secondary mb-stack-lg">Every RUSCO garment is a composition of world-class components, integrated through precision laser-cutting and ultrasonic welding.</p>
            <div className="flex flex-wrap gap-stack-sm">
              <span className="px-stack-md py-1 border border-blueprint-line font-label-caps text-label-caps text-primary">RIPSTOP</span>
              <span className="px-stack-md py-1 border border-blueprint-line font-label-caps text-label-caps text-primary">DYNEEMA</span>
              <span className="px-stack-md py-1 border border-blueprint-line font-label-caps text-label-caps text-primary">GRAPHENE</span>
            </div>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter">
            {/* Gore-Tex Card */}
            <div className="group bg-white border border-blueprint-line p-stack-lg hover:border-tech-accent transition-colors duration-500">
              <div className="flex justify-between items-start mb-stack-lg">
                <span className="font-mono-data text-mono-data text-tech-accent">TECH_ID: GT-01</span>
                <span className="material-symbols-outlined text-secondary group-hover:text-tech-accent transition-colors">water_drop</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-stack-sm text-primary">GORE-TEX Pro</h3>
              <p className="font-body-md text-body-md text-secondary mb-stack-lg">Optimized for extreme breathability and rugged durability. The 3-layer construction ensures total wind and waterproof protection in high-alpine conditions.</p>
              <div className="h-1 bg-surface-container w-full overflow-hidden">
                <div className="h-full bg-primary w-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </div>
            
            {/* YKK Card */}
            <div className="group bg-white border border-blueprint-line p-stack-lg hover:border-tech-accent transition-colors duration-500">
              <div className="flex justify-between items-start mb-stack-lg">
                <span className="font-mono-data text-mono-data text-tech-accent">TECH_ID: YK-02</span>
                <span className="material-symbols-outlined text-secondary group-hover:text-tech-accent transition-colors">lock</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-stack-sm text-primary">YKK AquaGuard</h3>
              <p className="font-body-md text-body-md text-secondary mb-stack-lg">The world standard for moisture exclusion. Featuring a PU coating on the reverse side of the zipper to provide water repellency for technical gear.</p>
              <div className="h-1 bg-surface-container w-full overflow-hidden">
                <div className="h-full bg-primary w-3/4 group-hover:w-full transition-all duration-700"></div>
              </div>
            </div>
            
            {/* Custom Fabrication Card */}
            <div className="group bg-primary text-white p-stack-lg md:col-span-2 flex flex-col md:flex-row justify-between gap-stack-lg">
              <div className="max-w-md">
                <h3 className="font-headline-md text-headline-md mb-stack-sm text-on-primary">R_PROPRIETARY_01</h3>
                <p className="font-body-md text-body-md text-on-primary-container">Our in-house developed membrane combining bio-based polymers with 4-way stretch, offering unprecedented mobility without sacrificing armor-like protection.</p>
              </div>
              <div className="flex flex-col justify-end items-end gap-stack-sm">
                <span className="font-mono-data text-mono-data text-white/50">DATA_SET_AVAILABLE</span>
                <button className="bg-white text-black px-stack-lg py-stack-md font-label-caps text-label-caps hover:bg-tech-accent hover:text-white transition-all active:scale-95">VIEW WHITE PAPER</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Protocols Section */}
      <section className="reveal-on-scroll bg-void-black text-white py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 scanline opacity-10 pointer-events-none"></div>
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-stack-lg gap-stack-md">
            <div>
              <span className="font-label-caps text-label-caps text-tech-accent">STRESS ANALYSIS</span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary">Testing Protocols</h2>
            </div>
            <div className="font-mono-data text-mono-data text-white/40 border-l border-white/20 pl-stack-md">
              ENVIRONMENTAL CHAMBER: ACTIVE<br/>
              TEMP: -40°C // HUMIDITY: 98%<br/>
              TIME ELAPSED: 482:12:05
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Main Image Area */}
            <div className="md:col-span-7 relative aspect-square overflow-hidden group">
              <img alt="Robotic testing equipment" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/tech_core_1.png"/>
              {/* Overlay Technical UI */}
              <div className="absolute inset-0 flex flex-col justify-between p-stack-lg">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 border-t border-l border-tech-accent"></div>
                  <div className="w-16 h-16 border-t border-r border-tech-accent"></div>
                </div>
                <div className="flex justify-center">
                  <div className="bg-tech-accent/20 backdrop-blur-md px-stack-lg py-stack-sm border border-tech-accent/50 flex items-center gap-stack-md">
                    <span className="w-3 h-3 bg-error rounded-full animate-ping"></span>
                    <span className="font-mono-data text-mono-data">WEAR_TESTING_SEQUENCE: PHASE_B</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div className="w-16 h-16 border-b border-l border-tech-accent"></div>
                  <div className="w-16 h-16 border-b border-r border-tech-accent"></div>
                </div>
              </div>
            </div>
            
            {/* Technical Data Sidebar */}
            <div className="md:col-span-5 flex flex-col gap-stack-lg">
              <div className="border border-white/10 p-stack-lg bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-stack-sm mb-stack-md">
                  <span className="material-symbols-outlined text-tech-accent">precision_manufacturing</span>
                  <span className="font-label-caps text-label-caps text-on-primary">ABRASION CYCLES</span>
                </div>
                <div className="flex items-baseline gap-stack-sm mb-stack-sm">
                  <span className="font-display-xl text-5xl font-extrabold tracking-tighter text-on-primary">100k+</span>
                  <span className="font-mono-data text-white/60">MARTINDALE SCALE</span>
                </div>
                <p className="font-body-md text-body-md text-white/60">Standard fabrics fail at 20,000 cycles. RUSCO Lab fabrics are verified for 100,000+ before visible fiber degradation.</p>
              </div>
              
              <div className="border border-white/10 p-stack-lg bg-white/5 backdrop-blur-sm">
                <div className="flex items-center gap-stack-sm mb-stack-md">
                  <span className="material-symbols-outlined text-tech-accent">thermostat</span>
                  <span className="font-label-caps text-label-caps text-on-primary">THERMAL TOLERANCE</span>
                </div>
                <canvas ref={canvasRef} className="w-full h-32 mb-stack-md"></canvas>
                <p className="font-body-md text-body-md text-white/60">Testing material structural integrity from -60°C cryogenic exposure to +80°C heat blasts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Innovation Section */}
      <section className="reveal-on-scroll py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <h2 className="font-headline-lg text-headline-lg mb-section-gap text-center text-primary">Experimental Archive</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-auto md:h-[600px]">
          <div className="md:col-span-2 md:row-span-2 bg-surface-container border border-blueprint-line p-stack-lg flex flex-col justify-between hover:bg-white transition-colors cursor-crosshair group">
            <span className="font-mono-data text-mono-data text-secondary">ARCHIVE_NO: 772-B</span>
            <div>
              <h3 className="font-headline-md text-headline-md mb-stack-sm text-primary">Shape Memory Alloys</h3>
              <p className="font-body-md text-body-md text-secondary">Integrating nitinol filaments into cuff structures for dynamic fit adjustment based on body heat.</p>
            </div>
            <div className="w-full h-1 bg-blueprint-line relative overflow-hidden">
              <div className="absolute inset-0 bg-tech-accent translate-x-[-70%] group-hover:translate-x-0 transition-transform duration-1000"></div>
            </div>
          </div>
          
          <div className="bg-white border border-blueprint-line p-stack-lg flex flex-col gap-stack-md">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            <h4 className="font-label-caps text-label-caps text-primary">PHOTOLUMINESCENCE</h4>
            <p className="font-mono-data text-xs text-secondary">Exploration of long-decay glowing pigments for low-light safety in urban navigation.</p>
          </div>
          
          <div className="bg-primary text-white p-stack-lg flex flex-col justify-end">
            <h4 className="font-headline-md text-headline-md mb-stack-sm text-on-primary">1.5kg</h4>
            <p className="font-label-caps text-label-caps text-white/60">AVG. SYSTEM WEIGHT</p>
          </div>
          
          <div className="md:col-span-2 bg-white border border-blueprint-line p-stack-lg flex flex-col md:flex-row justify-between items-center gap-stack-lg">
            <div className="max-w-sm">
              <h3 className="font-headline-md text-headline-md mb-stack-sm text-primary">The 'Hologram' Mesh</h3>
              <p className="font-body-md text-body-md text-secondary">A multi-layered micro-mesh that shifts color based on the viewer's angle, mimicking digital chromatic aberration.</p>
            </div>
            <div className="w-32 h-32 rounded-full border-4 border-dashed border-blueprint-line flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <span className="material-symbols-outlined text-4xl text-primary">data_exploration</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
