import React, { useEffect, useRef, useState } from 'react';  
import {  
  Play,  
  TrendingUp,  
  BarChart3,  
  Smartphone,  
  Tablet,  
  Video,  
  Layers,  
  Wand2,  
  ArrowRight,  
  MonitorPlay,  
  MessageSquare,  
  ChevronRight,  
  Sparkles,  
  Send  
} from 'lucide-react';  
  
// --- Custom CSS for Marquee and Smooth Scroll ---  
const CustomStyles = () => (  
  <style dangerouslySetInnerHTML={{__html: `  
    html {  
      scroll-behavior: smooth;  
      background-color: #060913;  
    }  
      
    ::-webkit-scrollbar {  
      width: 10px;  
    }  
    ::-webkit-scrollbar-track {  
      background: #060913;   
    }  
    ::-webkit-scrollbar-thumb {  
      background: #1e293b;   
      border-radius: 5px;  
    }  
    ::-webkit-scrollbar-thumb:hover {  
      background: #00f0ff;   
    }  
  
    @keyframes marquee {  
      0% { transform: translateX(0); }  
      100% { transform: translateX(-50%); }  
    }  
      
    .animate-marquee {  
      display: flex;  
      width: max-content;  
      animation: marquee 25s linear infinite;  
    }  
  
    .glass-card {  
      background: rgba(255, 255, 255, 0.03);  
      backdrop-filter: blur(16px);  
      -webkit-backdrop-filter: blur(16px);  
      border: 1px solid rgba(255, 255, 255, 0.08);  
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);  
    }  
      
    .neon-text-blue {  
      color: #00f0ff;  
      text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);  
    }  
      
    .neon-text-green {  
      color: #00ff66;  
      text-shadow: 0 0 10px rgba(0, 255, 102, 0.5);  
    }  
  
    .neon-border-blue:hover {  
      border-color: #00f0ff;  
      box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);  
    }  
  `}} />  
);  
  
// --- Background Graph Animation ---  
const HeroBackground = () => {  
  const canvasRef = useRef(null);  
  
  useEffect(() => {  
    const canvas = canvasRef.current;  
    const ctx = canvas.getContext('2d');  
    let animationFrameId;  
    let width, height;  
    let phase = 0;  
  
    const resize = () => {  
      width = window.innerWidth;  
      height = window.innerHeight;  
      canvas.width = width;  
      canvas.height = height;  
    };  
  
    window.addEventListener('resize', resize);  
    resize();  
  
    const drawLine = (yOffset, amplitude, frequency, color, speed, glow) => {  
      ctx.beginPath();  
      ctx.moveTo(0, height / 2 + yOffset);  
        
      for (let x = 0; x < width; x++) {  
        // Complex wave combining multiple sines for a "market graph" feel  
        const y = height / 2 + yOffset   
          + Math.sin(x * frequency + phase * speed) * amplitude   
          + Math.sin(x * frequency * 2.5 + phase * speed * 1.5) * (amplitude * 0.3)  
          + Math.sin(x * frequency * 0.5 - phase * speed * 0.8) * (amplitude * 0.5);  
        ctx.lineTo(x, y);  
      }  
  
      ctx.strokeStyle = color;  
      ctx.lineWidth = 2;  
      ctx.shadowBlur = glow;  
      ctx.shadowColor = color;  
      ctx.stroke();  
      ctx.shadowBlur = 0; // reset for other drawings  
    };  
  
    const render = () => {  
      ctx.clearRect(0, 0, width, height);  
        
      // Electric Blue Line  
      drawLine(-50, 60, 0.002, 'rgba(0, 240, 255, 0.6)', 0.02, 15);  
        
      // Cyber Green Line  
      drawLine(50, 40, 0.003, 'rgba(0, 255, 102, 0.4)', 0.015, 15);  
        
      // Faint background grid lines  
      ctx.beginPath();  
      for(let i = 0; i < width; i += 100) {  
        ctx.moveTo(i, 0);  
        ctx.lineTo(i, height);  
      }  
      for(let j = 0; j < height; j += 100) {  
        ctx.moveTo(0, j);  
        ctx.lineTo(width, j);  
      }  
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';  
      ctx.lineWidth = 1;  
      ctx.stroke();  
  
      phase += 1;  
      animationFrameId = requestAnimationFrame(render);  
    };  
  
    render();  
  
    return () => {  
      window.removeEventListener('resize', resize);  
      cancelAnimationFrame(animationFrameId);  
    };  
  }, []);  
  
  return (  
    <canvas   
      ref={canvasRef}   
      className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"  
      style={{ zIndex: 0 }}  
    />  
  );  
};  
  
// --- Components ---  
  
const StatChip = ({ icon: Icon, text, colorClass = "neon-text-blue" }) => (  
  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold backdrop-blur-md">  
    <Icon size={14} className={colorClass} />  
    <span className="text-white">{text}</span>  
  </div>  
);  
  
const NavBar = () => (  
  <nav className="fixed top-0 w-full z-50 p-4">  
    <div className="max-w-6xl mx-auto glass-card rounded-2xl px-6 py-4 flex justify-between items-center">  
      <div className="flex items-center gap-2">  
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#00ff66] flex items-center justify-center">  
          <Video size={16} className="text-black" />  
        </div>  
        <span className="text-white font-bold tracking-wide text-lg hidden sm:block">FIN<span className="text-[#00f0ff]">CUTS</span></span>  
      </div>  
        
      <div className="flex items-center gap-6 text-sm font-medium text-slate-300">  
        <a href="#work" className="hover:text-white transition-colors">Work</a>  
        <a href="#services" className="hover:text-white transition-colors">Services</a>  
        <a href="#contact" className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all flex items-center gap-2 neon-border-blue">  
          Connect <ChevronRight size={14} />  
        </a>  
      </div>  
    </div>  
  </nav>  
);  
  
const ToolCarousel = () => {  
  const tools = [  
    { name: 'iPhone Pro', icon: Smartphone },  
    { name: 'iPad Pro', icon: Tablet },  
    { name: 'CapCut', icon: Video },  
    { name: 'LumaFusion', icon: Layers },  
    { name: 'Premiere Pro', icon: MonitorPlay },  
    { name: 'After Effects', icon: Wand2 },  
  ];  
  
  const duplicatedTools = [...tools, ...tools, ...tools];  
  
  return (  
    <div className="relative w-full overflow-hidden py-10 border-y border-white/5 bg-[#0a0f1c]/50 backdrop-blur-sm z-10">  
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#060913] to-transparent z-10"></div>  
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#060913] to-transparent z-10"></div>  
        
      <div className="animate-marquee flex items-center gap-12 px-6">  
        {duplicatedTools.map((tool, index) => (  
          <div key={index} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity whitespace-nowrap">  
            <tool.icon size={20} className="text-[#00f0ff]" />  
            <span className="text-slate-300 font-medium tracking-wide">{tool.name}</span>  
          </div>  
        ))}  
      </div>  
    </div>  
  );  
};  
  
export default function App() {  
  return (  
    <div className="min-h-screen bg-[#060913] text-slate-200 font-sans selection:bg-[#00f0ff] selection:text-black">  
      <CustomStyles />  
      <NavBar />  
  
      {/* --- HERO SECTION --- */}  
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">  
        <HeroBackground />  
          
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">  
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-[#00f0ff] mb-8 animate-fade-in-up">  
            <Sparkles size={16} />  
            <span>High-Retention Video Engineering</span>  
          </div>  
            
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">  
            Editing the <br/>  
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#00ff66]">  
              Future of Finance.  
            </span>  
          </h1>  
            
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">  
            Data-driven video editing tailored for fintech, crypto, and modern financial brands. We turn complex economics into viral, high-converting content.  
          </p>  
            
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">  
            <a href="#work" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">  
              View Case Studies <ArrowRight size={18} />  
            </a>  
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full glass-card text-white font-semibold hover:bg-white/10 transition-colors flex items-center justify-center neon-border-blue">  
              Start a Project  
            </a>  
          </div>  
        </div>  
          
        {/* Scroll indicator */}  
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 animate-bounce">  
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>  
          <div className="w-[1px] h-10 bg-gradient-to-b from-white to-transparent"></div>  
        </div>  
      </section>  
  
      {/* --- TOOL STACK MARQUEE --- */}  
      <ToolCarousel />  
  
      {/* --- BENTO BOX WORK SECTION --- */}  
      <section id="work" className="py-24 px-6 max-w-7xl mx-auto relative z-10">  
        <div className="mb-16">  
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Work</h2>  
          <p className="text-slate-400">Proof is in the performance. Hover to see details.</p>  
        </div>  
  
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">  
            
          {/* Bento Item 1: Large Featured (Spans 2 cols, 2 rows) */}  
          <div className="md:col-span-2 md:row-span-2 glass-card rounded-3xl p-6 relative group overflow-hidden neon-border-blue transition-all duration-500 flex flex-col justify-between">  
            <div className="absolute inset-0 bg-gradient-to-b from-[#00f0ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>  
              
            <div className="flex justify-between items-start z-10">  
              <div>  
                <h3 className="text-2xl font-bold text-white mb-2">Crypto App Launch</h3>  
                <p className="text-slate-400 text-sm max-w-sm">Dynamic explainer showcasing new DeFi staking features with 3D elements and rapid pacing.</p>  
              </div>  
              <div className="w-12 h-12 rounded-full bg-[#00f0ff]/10 flex items-center justify-center border border-[#00f0ff]/30">  
                <Play className="text-[#00f0ff] translate-x-0.5" fill="currentColor" />  
              </div>  
            </div>  
  
            <div className="flex-grow my-6 rounded-xl bg-[#060913]/80 border border-white/5 relative overflow-hidden flex items-center justify-center">  
              {/* Mockup visual */}  
              <div className="w-3/4 h-3/4 bg-gradient-to-tr from-[#00f0ff]/20 to-transparent rounded-lg border border-[#00f0ff]/20 flex items-center justify-center">  
                <BarChart3 className="text-[#00f0ff]/50 w-24 h-24" />  
              </div>  
            </div>  
  
            <div className="flex flex-wrap gap-2 z-10">  
              <StatChip icon={TrendingUp} text="+20% App Installs" colorClass="neon-text-green" />  
              <StatChip icon={BarChart3} text="Avg. Watch Time 85%" colorClass="neon-text-blue" />  
            </div>  
          </div>  
  
          {/* Bento Item 2: Standard (Spans 1 col, 1 row) */}  
          <div className="md:col-span-1 md:row-span-1 glass-card rounded-3xl p-6 relative group hover:border-[#00ff66]/40 transition-colors flex flex-col justify-between">  
            <div className="flex justify-between items-start">  
              <h3 className="text-lg font-bold text-white">Trading Reels</h3>  
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">  
                 <Play size={14} className="text-white" />  
              </div>  
            </div>  
              
            <div className="mt-4 mb-auto">  
               <p className="text-xs text-slate-400">Short-form TikTok & Reels strategy for daily market updates.</p>  
            </div>  
  
            <div className="mt-4">  
              <StatChip icon={BarChart3} text="1.2M Views" colorClass="neon-text-blue" />  
            </div>  
          </div>  
  
          {/* Bento Item 3: Tall (Spans 1 col, 2 rows) */}  
          <div className="md:col-span-1 md:row-span-2 glass-card rounded-3xl p-6 relative group hover:border-[#00f0ff]/40 transition-colors flex flex-col">  
            <div className="flex justify-between items-start mb-6">  
              <h3 className="text-lg font-bold text-white leading-tight">Fintech Explainers</h3>  
            </div>  
              
            <div className="flex-grow rounded-xl bg-gradient-to-b from-[#0a0f1c] to-[#060913] border border-white/5 flex items-center justify-center relative overflow-hidden">  
                <div className="absolute w-full h-1/2 bottom-0 bg-gradient-to-t from-[#00ff66]/10 to-transparent"></div>  
                <Smartphone className="text-slate-600 w-16 h-16" />  
            </div>  
  
            <div className="mt-6 flex flex-col gap-2">  
              <StatChip icon={TrendingUp} text="15% Higher CTR" colorClass="neon-text-green" />  
            </div>  
          </div>  
  
          {/* Bento Item 4: Wide (Spans 2 cols, 1 row) */}  
          <div className="md:col-span-2 md:row-span-1 glass-card rounded-3xl p-6 relative group hover:border-[#00f0ff]/40 transition-colors flex flex-col justify-between">  
             <div className="flex justify-between items-start z-10">  
              <div>  
                <h3 className="text-xl font-bold text-white mb-1">Investment Ad Campaign</h3>  
                <p className="text-slate-400 text-sm">Performance creative optimized for Meta & YouTube ad placements.</p>  
              </div>  
            </div>  
            <div className="flex justify-between items-end z-10 mt-4">  
              <StatChip icon={TrendingUp} text="$50K Ad Spend Managed" colorClass="neon-text-green" />  
              <button className="text-[#00f0ff] text-sm font-medium hover:underline flex items-center gap-1">  
                Watch Full <ArrowRight size={14} />  
              </button>  
            </div>  
          </div>  
  
        </div>  
      </section>  
  
      {/* --- SERVICES SECTION --- */}  
      <section id="services" className="py-24 px-6 relative z-10 bg-[#0a0f1c]/30">  
        <div className="max-w-7xl mx-auto">  
          <div className="text-center mb-16">  
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Services</h2>  
            <p className="text-slate-400 max-w-2xl mx-auto">Specialized video solutions designed to capture attention and drive conversions in the financial sector.</p>  
          </div>  
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">  
            {[  
              {  
                title: "Short-form Content",  
                desc: "TikToks, Reels, and Shorts engineered for the algorithm. High pacing, captions, and visual hooks to stop the scroll.",  
                icon: Smartphone,  
                color: "text-[#00f0ff]",  
                bg: "bg-[#00f0ff]/10"  
              },  
              {  
                title: "Explainer Videos",  
                desc: "Turning complex tokenomics, features, and financial concepts into easily digestible, highly visual masterpieces.",  
                icon: Layers,  
                color: "text-[#00ff66]",  
                bg: "bg-[#00ff66]/10"  
              },  
              {  
                title: "Performance Ads",  
                desc: "Conversion-focused creatives for Meta, X, and YouTube. A/B tested hooks, strong CTAs, and compliance-friendly edits.",  
                icon: TrendingUp,  
                color: "text-white",  
                bg: "bg-white/10"  
              }  
            ].map((service, idx) => (  
              <div key={idx} className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 neon-border-blue">  
                <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6`}>  
                  <service.icon size={28} className={service.color} />  
                </div>  
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>  
                <p className="text-slate-400 leading-relaxed">{service.desc}</p>  
              </div>  
            ))}  
          </div>  
        </div>  
      </section>  
  
      {/* --- QUICK CONNECT FORM --- */}  
      <section id="contact" className="py-24 px-6 relative z-10">  
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">  
          {/* Decorative blur blobs */}  
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f0ff] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>  
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00ff66] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>  
  
          <div className="grid md:grid-cols-2 gap-12 relative z-10">  
            <div>  
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Edit The <br/><span className="text-[#00f0ff]">Future</span>.</h2>  
              <p className="text-slate-400 mb-8">  
                Ready to elevate your financial brand's content? Drop your project details below, and I'll get back to you within 24 hours.  
              </p>  
                
              <div className="space-y-4">  
                <div className="flex items-center gap-3 text-slate-300">  
                  <MessageSquare size={18} className="text-[#00ff66]" />  
                  <span>Available for freelance & contract</span>  
                </div>  
              </div>  
            </div>  
  
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>  
              <div>  
                <input   
                  type="text"   
                  placeholder="Your Name / Brand"   
                  className="w-full bg-[#060913]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-colors placeholder:text-slate-500"  
                />  
              </div>  
              <div>  
                <input   
                  type="email"   
                  placeholder="Email Address"   
                  className="w-full bg-[#060913]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-colors placeholder:text-slate-500"  
                />  
              </div>  
              <div>  
                <textarea   
                  rows="4"   
                  placeholder="Project details, timeline, or current challenges..."   
                  className="w-full bg-[#060913]/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#00f0ff] transition-colors placeholder:text-slate-500 resize-none"  
                ></textarea>  
              </div>  
              <button   
                type="submit"   
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#00ff66] text-black font-bold text-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 group"  
              >  
                Send Request <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />  
              </button>  
            </form>  
          </div>  
        </div>  
      </section>  
  
      {/* --- FOOTER --- */}  
      <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 relative z-10">  
        <p>© {new Date().getFullYear()} FINCUTS. Designed for the Future of Finance.</p>  
      </footer>  
  
    </div>  
  );  
}