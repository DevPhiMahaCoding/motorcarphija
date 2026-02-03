/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

export default function Home() {
  const accent = "#bcff00";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main 
        className="relative w-full bg-black scroll-smooth"
        style={{ color: '#ffffff', fontFamily: 'var(--font-kanit), sans-serif' }}
    >
      {/* SECTION 1: HERO EDITORIAL */}
      <section id="home" className="relative w-full h-screen overflow-hidden flex flex-col justify-between p-12 pt-32 md:pt-12">
        <div className="absolute inset-0 grid-lines opacity-20 z-0 px-20 pointer-events-none" />
        
        {/* Enhanced Sticky Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 transition-all duration-300">
          <div className="px-6 md:px-12 py-6 flex justify-between items-center">
            {/* Logo/Brand */}
            <div className="flex flex-col z-50">
              <h2 className="text-xl md:text-2xl font-black uppercase italic leading-none" style={{ letterSpacing: '-0.05em' }}>
                DEV CODING PHIJA
              </h2>
              <span className="text-[10px] md:text-[14px] tracking-[0.3em] md:tracking-[0.5em] text-accent font-black ml-1 mt-1">
                DEV PHIMAHA // CODING
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-12 font-bold uppercase text-[10px] tracking-[0.4em]">
              {[
                { name: "Home", href: "#home" },
                { name: "Collection", href: "#collection" },
                { name: "About", href: "#about" },
                { name: "Projects", href: "#projects" },
                { name: "Contact", href: "#contact" }
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="hover:text-accent transition-all duration-300 relative group" 
                  style={{ color: 'inherit' }}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden z-50 flex flex-col gap-1.5 w-8 h-8 justify-center items-center group"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span 
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''} group-hover:bg-accent`}
              ></span>
              <span 
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''} group-hover:bg-accent`}
              ></span>
              <span 
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''} group-hover:bg-accent`}
              ></span>
            </button>
          </div>

          {/* Mobile Menu */}
          <div 
            className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-white/10 transition-all duration-500 overflow-hidden ${
              mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {[
                { name: "Home", href: "#home" },
                { name: "Collection", href: "#collection" },
                { name: "About", href: "#about" },
                { name: "Projects", href: "#projects" },
                { name: "Contact", href: "#contact" }
              ].map((item, idx) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-2xl font-black uppercase tracking-wider hover:text-accent transition-all duration-300 hover:translate-x-4"
                  style={{ 
                    animationDelay: `${idx * 50}ms`,
                    animation: mobileMenuOpen ? 'slideIn 0.3s ease-out forwards' : 'none'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Top Segment: VER */}
        <div className="z-10 mt-20 md:mt-16 group cursor-default">
          <h1 
            className="font-black uppercase select-none leading-[0.75] transition-transform duration-700 group-hover:scale-[1.01]" 
            style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em' }}
          >
            PHIAJA
          </h1>
        </div>

        {/* Middle Segment: TI + Portrait Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full max-w-7xl flex items-center justify-center">
                <h1 
                    className="absolute z-10 font-black uppercase select-none opacity-80 mix-blend-screen" 
                    style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em', right: '10%', top: '20%' }}>
                    DEV
                </h1>
                <div className="relative z-20 w-[60vw] md:w-[32vw] aspect-3/4 pointer-events-auto shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden border border-white/5 group">
                    <img 
                      src="https://scontent.fbkk5-7.fna.fbcdn.net/v/t39.30808-6/578577971_25032114679730451_6937980719873658758_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGfO-vLeOg64rBvaM1OzUTWdGK8rd8gr8N0Yryt3yCvwwDJpuIzwdMsWlrab1Az_z_0EY8qrsC2sbYdtkmiIvYz&_nc_ohc=q0jeF3arErYQ7kNvwG9bhjL&_nc_oc=Adn6OzdFbRGaogAgoFUwBEMyoOjFyLO-10B9AG-YvQlZY_R0Xvbw4k4vyj_LrRjynymfYJr9mtcpxfrismhlHxMb&_nc_zt=23&_nc_ht=scontent.fbkk5-7.fna&_nc_gid=BCgGuQFNuLVxdMCYKRqdnA&oh=00_AfsBd7Ra9CXn1Xr38h4kyN8cgkrbVYqkXpI1acECD1eXjw&oe=698791BD" 
                      alt="Luxury Suit Selection" 
                    />
                </div>
            </div>
        </div>

        {/* Bottom Segment: CAL */}
        <div className="flex flex-col md:flex-row justify-between items-end z-10">
          <div className="flex flex-col gap-4 mb-4 ml-4 self-start md:self-end">
            <div className="flex items-center gap-4 opacity-40 mb-2 font-mono">
                <span className="text-[11px] font-black tracking-[0.5em] uppercase text-accent">
                  BESPOKE ARCHIVE
                </span>
                <div className="w-16 h-px bg-accent/30"></div>
            </div>
            {["The Double-Breasted Cut", "Textured Flannel Works", "Peak Lapel Geometry"].map((item, idx) => (
                <a key={idx} href="#" className="text-[11px] uppercase tracking-[0.4em] font-black text-white/50
                hover:text-accent hover:translate-x-3 transition-all duration-300 block">
                    {item}
                </a>
            ))}
          </div>
          <div className="relative group">
            <h1 
                className="font-black uppercase select-none leading-[0.75]" 
                style={{ fontSize: '22vw', color: accent, letterSpacing: '-0.08em' }}
            >
                NARYKA 
            </h1>
            <div className="absolute bottom-0 right-0 py-8 pr-4">
                <span className="text-[10px] opacity-40 tracking-[0.5em] uppercase font-black">
                </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE COLLECTION 2.0 (Horizontal Gallery) */}
      <section id="collection" className="relative w-full min-h-screen bg-[#0a0a0a] py-32 px-12 border-t border-white/5 overflow-hidden">
        <div className="container mx-auto">
            <div className="flex flex-col mb-20">
                <div className="flex items-center gap-6 mb-4">
                    <span className="text-accent font-black text-[12px] tracking-[0.6em] uppercase">
                      Season Series 2026
                    </span>
                    <div className="flex-1 h-px bg-white/10"></div>
                </div>
                <h2 className="text-[10vw] font-black tracking-tighter uppercase leading-none italic">
                  The New 
                  <br/><span className="text-accent underline decoration-4 underline-offset-8">
                    Standard
                  </span>
                </h2>
            </div>
            
            {/* Horizontal Scroll Gallery */}
            <div className="flex gap-12 overflow-x-auto pb-20 no-scrollbar snap-x snap-mandatory">
                {[
                    { id: "01", title: "Midnight Charcoal", fabric: "Italian Wool", img: "https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/576912612_24991964320412154_1608368688949849504_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFRakIqAlNlhZ681OKqBMFxctMW4_hLyY9y0xbj-EvJjy_WhJFhTSD9m17DyH_3GZdPDljcAb4LraFeuatbTykT&_nc_ohc=BShLgPq--MIQ7kNvwF2d_2q&_nc_oc=AdlJiIpyZ89G0EijSCzV-iwLo5i_jnQYB78GmQS829RewztqIAf6FEdN_wUrIC4fP0a1reMxX8B1X_3HqWwAIdKQ&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=NAX15uk-6xKlg2OM77EZ1Q&oh=00_AfvhsfHQNJCVUe6ZqdFfxS7jiafDexvcUfTrMZNOFGbHiw&oe=69879D84" },
                    { id: "02", title: "Forest Textured", fabric: "Scottish Tweed", img: "https://scontent.fbkk5-4.fna.fbcdn.net/v/t39.30808-6/573271447_24991964220412164_7432473082940552969_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHFsIs0EXWdJFmAG9N9nMZ1IlhzrDkXTIgiWHOsORdMiO4-IB6xVLmBkFcAF4ZAfk2aGtDE9ucdIyQeMrRiQY3a&_nc_ohc=vWTSYc25t-sQ7kNvwHdmbHW&_nc_oc=Adl3TLvBTmJQ_zRetyk5-ZFTXl7gmGZoJ4P8Yv-fqhi-_UX27YsI0CETEymdmsvWM_z_0xwDfd-VFFAmZTmX4xxa&_nc_zt=23&_nc_ht=scontent.fbkk5-4.fna&_nc_gid=5OOgUmVv1BvbcwmNBlwYVg&oh=00_AftZ_QMUDHvNkHIdPpgHPIohSV9xuDuRAYooAwje459i-w&oe=69878A68" },
                    { id: "03", title: "Autumn Ochre", fabric: "Premium Velvet", img: "https://scontent.fbkk5-6.fna.fbcdn.net/v/t39.30808-6/574098114_24950899117852008_1914673044790293630_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHROh_X6o1Hboz_rXLMunyzcNMEzKeadRtw0wTMp5p1G1aFuo5UeSu5lv9ANIJIhDXm-99R366IwwiPMx_TTcgB&_nc_ohc=oaxf8kKrBMYQ7kNvwHwJzEU&_nc_oc=AdmIkVjCQwtTFHkuFTDQ6G3bhZF3fD771c00GCNsiIAvHQhPi-nJdCp5vuV6QkmRu3ZMT0xz1bLqv-WSU8_yZOYX&_nc_zt=23&_nc_ht=scontent.fbkk5-6.fna&_nc_gid=DWLu2KyaBBxOltogBOGrEw&oh=00_AfsTZ66gUQl0_4M2NXE5Jcdg8PrTPW8_UlYfEHQ4M6dr3A&oe=69879E13" },
                    { id: "04", title: "Classic Navy", fabric: "Merino Blend", img: "https://scontent.fbkk5-4.fna.fbcdn.net/v/t39.30808-6/562403622_24839024262372828_375502645776090870_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFYnHkSZDNmyKutfhX7f9ICRxB80P2YTEJHEHzQ_ZhMQjv_JQ58FGSGsLGTCDWPO5E8NwSYxMuIgE6cTrQZEvE7&_nc_ohc=7qcUko_0m0AQ7kNvwH_d1n7&_nc_oc=AdkfFPHWsHDMnnX0ROZYSpNMFoBumICuwE-qbZSqqW2K44EZEr9RwZcNbDJxvZjVGpylbFcPS70q7hsQbpmCpuET&_nc_zt=23&_nc_ht=scontent.fbkk5-4.fna&_nc_gid=C7vmDnW6wTFMvvYJq37egw&oh=00_AftuJhll8pgwsa2fnNiBfuwkCG9-FUQeePpw5DUa4QNncw&oe=69879F5E"}
                ].map((item, idx) => (
                    <div key={idx} className="flex-none w-[80vw] md:w-[25vw] snap-center group">
                        <div className="relative aspect-3/4 mb-8 overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute top-6 left-6 flex flex-col items-start">
                                <span className="bg-accent text-black font-black px-2 py-1 text-[10px] tracking-widest mb-1">{item.id}</span>
                                <span className="text-[8px] font-bold text-white tracking-[0.3em] uppercase opacity-60">
                                  Archive Selection
                                </span>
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
                <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">DEV CODER SOFTWARE ENGINEER</h2>
                <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                    <a href="#" className="hover:text-accent">Instagram</a>
                    <a href="#" className="hover:text-accent">Lookbook</a>
                    <a href="#" className="hover:text-accent">Vimeo</a>
                </div>
            </div>
            <div className="flex items-center gap-6">
                 <span className="text-[10px] font-black tracking-[0.5em] opacity-30 uppercase">
                  &copy; 2026 DEV PHIMAHA CODING // DEVPHIJA // SOFTWARE ENGINEER  
                 </span>
            </div>
      </footer>

      {/* Decorative Fixed Markers */}
      <div className="fixed left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left z-20 pointer-events-none flex gap-20 text-[9px] font-black uppercase tracking-[0.6em] opacity-20">
           <span>01 / MEASURE</span>
           <span>02 / CUT</span>
           <span>03 / STITCH</span>
           <span>04 / RELEASE</span>
      </div>

      <div className="fixed bottom-10 left-12 flex items-center gap-6 opacity-10 z-30 bg-black/50 backdrop-blur-sm px-4 py-1 rounded-full border border-white/5">
        <div className="w-12 h-px bg-accent"></div>
        <span className="text-[10px] font-black tracking-[0.5em] uppercase">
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
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </main>
  );
}
