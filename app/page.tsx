/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/jsx-no-comment-textnodes */
"use client";

export default function Home() {
  const accent = "#bcff00";

  return (
    <main 
        className="relative w-full bg-black scroll-smooth"
        style={{ color: '#ffffff', fontFamily: 'var(--font-kanit), sans-serif' }}
    >
      {/* SECTION 1: HERO EDITORIAL */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between p-12">
        <div className="absolute inset-0 grid-lines opacity-20 z-0 px-20 pointer-events-none" />
        
        {/* Header */}
        <header className="absolute top-0 left-0 w-full z-50 px-12 py-10 flex justify-between items-center">
            <div className="flex flex-col">
            <h2 className="text-2xl font-black uppercase italic leading-none" style={{ letterSpacing: '-0.05em' }}>vertical</h2>
            <span className="text-[8px] tracking-[0.5em] text-accent font-black ml-1 mt-1">ATELIER // COUTURE</span>
            </div>
            <nav className="flex gap-12 font-bold uppercase text-[10px] tracking-[0.4em]">
            {["Collection", "Atelier", "Archive", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-accent transition-all duration-300 relative group" style={{ color: 'inherit' }}>
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
            ))}
            </nav>
        </header>

        {/* Top Segment: VER */}
        <div className="z-10 mt-20 md:mt-16 group cursor-default">
          <h1 
            className="font-black uppercase select-none leading-[0.75] transition-transform duration-700 group-hover:scale-[1.01]" 
            style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em' }}
          >
            VER
          </h1>
          <div className="flex items-center gap-4 -mt-6 ml-2">
            <span className="text-[10px] opacity-60 font-black tracking-[0.3em]">SERIES / 01 &mdash; THE MODERN SUIT</span>
            <div className="h-px w-24 bg-accent opacity-30"></div>
          </div>
        </div>

        {/* Middle Segment: TI + Portrait Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full max-w-7xl flex items-center justify-center">
                <h1 
                    className="absolute z-10 font-black uppercase select-none opacity-80 mix-blend-screen" 
                    style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em', right: '10%', top: '20%' }}
                >
                    TI
                </h1>
                <div className="relative z-20 w-[60vw] md:w-[32vw] aspect-3/4 pointer-events-auto shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden border border-white/5 group">
                    <img 
                      src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=2574&auto=format&fit=crop" 
                      alt="Luxury Suit Selection" 
                      className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                    />
                    <div className="absolute top-12 -right-16 z-30 bg-black/90 backdrop-blur-md p-10 border-l-4 border-accent shadow-2xl max-w-[320px]">
                        <p className="text-white font-black text-2xl md:text-3xl leading-none uppercase italic mb-4">
                            Precision <br/>
                            <span style={{ color: accent }}>is the soul of</span> <br/>
                            <span className="opacity-30">true elegance</span>
                        </p>
                        <div className="mt-8 flex flex-col pt-4 border-t border-white/10 text-right">
                            <span style={{ color: accent, fontWeight: 900, fontSize: '11px', letterSpacing: '0.4em' }}>VERTICAL COUTURE</span>
                            <span className="opacity-40 text-[9px] uppercase mt-1 tracking-widest font-bold">Est. 2026 / Milan</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Bottom Segment: CAL */}
        <div className="flex flex-col md:flex-row justify-between items-end z-10">
          <div className="flex flex-col gap-4 mb-4 ml-4 self-start md:self-end">
            <div className="flex items-center gap-4 opacity-40 mb-2 font-mono">
                <span className="text-[11px] font-black tracking-[0.5em] uppercase text-accent">BESPOKE ARCHIVE</span>
                <div className="w-16 h-px bg-accent/30"></div>
            </div>
            {["The Double-Breasted Cut", "Textured Flannel Works", "Peak Lapel Geometry"].map((item, idx) => (
                <a key={idx} href="#" className="text-[11px] uppercase tracking-[0.4em] font-black text-white/50 hover:text-accent hover:translate-x-3 transition-all duration-300 block">
                    {item}
                </a>
            ))}
          </div>
          <div className="relative group">
            <h1 
                className="font-black uppercase select-none leading-[0.75]" 
                style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em' }}
            >
                CAL
            </h1>
            <div className="absolute bottom-0 right-0 py-8 pr-4">
                <span className="text-[10px] opacity-40 tracking-[0.5em] uppercase font-black">2026 // FW COLLECTION</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE COLLECTION 2.0 (Horizontal Gallery) */}
      <section id="collection" className="relative w-full min-h-screen bg-[#0a0a0a] py-32 px-12 border-t border-white/5 overflow-hidden">
        <div className="container mx-auto">
            <div className="flex flex-col mb-20">
                <div className="flex items-center gap-6 mb-4">
                    <span className="text-accent font-black text-[12px] tracking-[0.6em] uppercase">Season Series 2.0</span>
                    <div className="flex-1 h-px bg-white/10"></div>
                </div>
                <h2 className="text-[10vw] font-black tracking-tighter uppercase leading-none italic">The New <br/><span className="text-accent underline decoration-4 underline-offset-8">Standard</span></h2>
            </div>
            
            {/* Horizontal Scroll Gallery */}
            <div className="flex gap-12 overflow-x-auto pb-20 no-scrollbar snap-x snap-mandatory">
                {[
                    { id: "01", title: "Midnight Charcoal", fabric: "Italian Wool", img: "https://images.unsplash.com/photo-1594932224030-94517309fadc?q=80&w=2564&auto=format&fit=crop" },
                    { id: "02", title: "Forest Textured", fabric: "Scottish Tweed", img: "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?q=80&w=2574&auto=format&fit=crop" },
                    { id: "03", title: "Autumn Ochre", fabric: "Premium Velvet", img: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=2574&auto=format&fit=crop" },
                    { id: "04", title: "Classic Navy", fabric: "Merino Blend", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2574&auto=format&fit=crop" }
                ].map((item, idx) => (
                    <div key={idx} className="flex-none w-[80vw] md:w-[25vw] snap-center group">
                        <div className="relative aspect-3/4 mb-8 overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute top-6 left-6 flex flex-col items-start">
                                <span className="bg-accent text-black font-black px-2 py-1 text-[10px] tracking-widest mb-1">{item.id}</span>
                                <span className="text-[8px] font-bold text-white tracking-[0.3em] uppercase opacity-60">Archive Selection</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 px-2">
                             <div className="flex justify-between items-end">
                                <h3 className="text-xl font-black uppercase tracking-tight group-hover:text-accent transition-colors">{item.title}</h3>
                                <span className="text-[9px] font-mono text-white/30">2026.02</span>
                             </div>
                             <p className="text-[10px] tracking-[0.4em] text-white/40 uppercase font-black">{item.fabric}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Decorative Background Text */}
        <div className="absolute right-0 bottom-20 translate-x-[20%] text-[20vw] font-black italic text-white/2 uppercase select-none pointer-events-none">
            Couture
        </div>
      </section>

      {/* Footer Details */}
      <footer className="relative w-full py-20 px-12 bg-black border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col gap-2 lowercase italic opacity-20 hover:opacity-100 transition-opacity">
                <p>Designed in Milan</p>
                <p>Crafted in Florence</p>
                <p>Released Worldwide</p>
            </div>
            <div className="flex flex-col items-center">
                <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">Vertical</h2>
                <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                    <a href="#" className="hover:text-accent">Instagram</a>
                    <a href="#" className="hover:text-accent">Lookbook</a>
                    <a href="#" className="hover:text-accent">Vimeo</a>
                </div>
            </div>
            <div className="flex items-center gap-6">
                 <span className="text-[10px] font-black tracking-[0.5em] opacity-30 uppercase">&copy; 2026 VERTICAL ATELIER</span>
            </div>
      </footer>

      {/* Decorative Fixed Markers */}
      <div className="fixed left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left z-20 pointer-events-none flex gap-20 text-[9px] font-black uppercase tracking-[0.6em] opacity-20">
           <span>01 / MEASURE</span>
           <span>02 / CUT</span>
           <span>03 / STITCH</span>
           <span>04 / RELEASE</span>
      </div>

      <div className="fixed bottom-10 left-12 flex items-center gap-6 opacity-30 z-30 bg-black/50 backdrop-blur-sm px-4 py-1 rounded-full border border-white/5">
        <div className="w-12 h-px bg-accent"></div>
        <span className="text-[10px] font-black tracking-[0.5em] uppercase">
           // MILAN // FW26
        </span>
      </div>

      <style jsx global>{`
        .grid-lines {
          background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 25% 100%;
        }
        .text-accent { color: #bcff00 !important; }
        .bg-accent { background-color: #bcff00 !important; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </main>
  );
}
