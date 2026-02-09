import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Mail, 
  ArrowRight,
  MapPin,
  Phone
} from 'lucide-react'; // npm install lucide-react

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <Link to="/" className="inline-block">
            <h2 className="text-3xl font-black tracking-tighter text-white italic">
              BAZAAR<span className="text-indigo-500 not-italic">.</span>
            </h2>
          </Link>
          <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
            Connecting you with the finest artisanal goods from across Pakistan. 
            We preserve heritage by bringing centuries-old craftsmanship into the modern home.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-indigo-500 hover:text-white transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-indigo-500 hover:text-white transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-indigo-500 hover:text-white transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>
        
        {/* Shop Column */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-6">Collection</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li>
              <Link to="/products?category=apparel" className="hover:text-indigo-400 hover:pl-1 transition-all flex items-center gap-2">
                Apparel
              </Link>
            </li>
            <li>
              <Link to="/products?category=home" className="hover:text-indigo-400 hover:pl-1 transition-all flex items-center gap-2">
                Home Decor
              </Link>
            </li>
            <li>
              <Link to="/products?category=crafts" className="hover:text-indigo-400 hover:pl-1 transition-all flex items-center gap-2">
                Handicrafts
              </Link>
            </li>
          </ul>
        </div>

        {/* Support Column */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-6">Client Service</h3>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/faq" className="hover:text-indigo-400 transition-colors">Track Order</Link></li>
            <li><Link to="/shipping" className="hover:text-indigo-400 transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact Support</Link></li>
            <li className="flex items-center gap-2 text-slate-500 pt-2 border-t border-white/5">
              <MapPin size={14} /> <span>Karachi, Pakistan</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
          <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <Mail size={16} className="text-indigo-500" /> Newsletter
          </h3>
          <p className="text-xs mb-6 text-slate-400 leading-relaxed">
            Be the first to know about new collection drops and artisan stories.
          </p>
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
            />
            <button className="absolute right-2 top-1.5 bottom-1.5 bg-indigo-600 text-white px-4 rounded-lg text-xs font-bold hover:bg-indigo-500 transition-all flex items-center gap-1">
              Join <ArrowRight size={14} />
            </button>
          </div>
          <p className="text-[10px] mt-4 text-slate-500">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">
        <p>&copy; {new Date().getFullYear()} Bazaar Global. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}