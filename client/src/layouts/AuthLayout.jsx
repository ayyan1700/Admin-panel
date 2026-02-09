import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Quote } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white font-sans text-slate-900">
      
      {/* --- LEFT: EDITORIAL / BRAND SIDE --- */}
      <div className="hidden lg:flex flex-col justify-between bg-slate-900 p-16 relative overflow-hidden">
        
        {/* Abstract Background Art */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Heritage Background"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/80 to-indigo-900/40" />
        </div>

        {/* Top: Branding */}
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 group w-fit">
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl group-hover:bg-indigo-500 transition-colors">
                <ArrowLeft size={18} className="text-white" />
            </div>
            <span className="text-sm font-bold tracking-widest text-white uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                Back to Shop
            </span>
          </Link>
        </div>

        {/* Center: Value Proposition */}
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            <span>Join the Inner Circle</span>
          </div>
          <h1 className="text-5xl xl:text-6xl font-black text-white leading-tight tracking-tighter italic mb-6">
            Preserving <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-amber-200">
                Craftsmanship.
            </span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed font-medium">
            Access Pakistan's most exclusive artisanal gallery. Sign in to manage your collection and discover new heritage pieces.
          </p>
        </div>

        {/* Bottom: Social Proof / Quote */}
        <div className="relative z-10">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl max-w-sm">
                <Quote className="text-indigo-400 mb-2" size={24} />
                <p className="text-slate-300 text-sm italic leading-relaxed mb-4">
                    "Bazaar is more than a store; it’s a digital museum of our culture's living history."
                </p>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
                        <img src="https://i.pravatar.cc/100?u=artisan" alt="Curator" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-white">Zainab Malik</p>
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">Artistic Curator</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Pattern overlay */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fill-opacity='0.2' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* --- RIGHT: FORM SECTION --- */}
      <div className="flex flex-col justify-center items-center p-8 sm:p-12 lg:p-20 relative">
        
        {/* Mobile Header */}
        <div className="absolute top-8 lg:hidden">
            <Link to="/" className="text-3xl font-black tracking-tighter italic text-slate-900">
                BAZAAR<span className="text-indigo-600 not-italic">.</span>
            </Link>
        </div>

        <div className="w-full max-w-md">
            {/* The Outlet renders Login/Signup forms */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Outlet />
            </div>
            
            {/* Footer links for the form area */}
            <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <span>&copy; 2026 Bazaar Global</span>
                <div className="flex gap-4">
                    <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-slate-900 transition-colors">Help</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}