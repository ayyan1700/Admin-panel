import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield, X, Lock } from 'lucide-react';
import { Button } from './ui/button';
import axios from 'axios';

// --- ADMIN LOGIN MODAL ---
function AdminLoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/auth/admin/login`,
        { email, password },
        { withCredentials: true }
      );

      if (res.status === 200) {
        const user = res.data.data;
        if (user.email === "superadmin@bazaar.com") {
          onClose();
          setEmail("");
          setPassword("");
          navigate("/superadmin");
        } else {
          alert("You are not superadmin!");
        }
      }
    } catch (err) {
      alert("Invalid admin credentials!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Modal Card */}
      <div className="bg-white mt-140 rounded-2xl w-full max-w-md shadow-2xl relative z-10 overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
        <div className="p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex flex-col items-center mb-8">
            <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600 mb-4">
              <Lock size={28} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Admin Portal</h2>
            <p className="text-slate-500 text-sm mt-1">Authorized access only</p>
          </div>

          <form className="space-y-4" onSubmit={handleAdminLogin}>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 mb-1 block">Email Address</label>
              <input
                type="email"
                placeholder="admin@bazaar.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 mb-1 block">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white p-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Verifying...' : 'Access Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- HEADER COMPONENT ---
export function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/auth/getUser`, {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/logout`, {}, { withCredentials: true });
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 w-full bg-slate-900/95 backdrop-blur-md border-b border-white/10 text-white z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center group">
          <h1 className="text-2xl font-black tracking-tighter text-white group-hover:text-indigo-400 transition-colors italic">
            BAZAAR<span className="text-indigo-500 not-italic">.</span>
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors">Home</Link>
          <Link to="/products" className="text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors">Shop</Link>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-3">
          
          {/* Cart */}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative hover:bg-white/10 rounded-xl transition-all h-11 w-11">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-indigo-500 text-[10px] flex items-center justify-center rounded-full font-black ring-2 ring-slate-900">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Admin Toggle */}
          {user && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAdminModalOpen(true)}
              className="hover:bg-amber-500/10 rounded-xl transition-all h-11 w-11 group"
            >
              <Shield className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            </Button>
          )}

          <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block" />

          {/* User Auth Section */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 p-1.5 pr-4 rounded-2xl transition-all"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-bold hidden sm:block">{user.name.split(' ')[0]}</span>
              </button>

              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-0" onClick={() => setDropdownOpen(false)} />
                  <div className="absolute right-0 mt-4 w-64 bg-white shadow-2xl rounded-2xl text-slate-900 overflow-hidden border border-slate-100 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="p-5 bg-slate-50 border-b border-slate-100">
                      <p className="font-bold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-400 font-medium truncate">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <Link
                        to="/userdashboard"
                        className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User size={18} /> Dashboard
                      </Link>
                      <button
                        className="w-full text-left px-4 py-3 text-sm font-semibold text-rose-500 hover:bg-rose-50 rounded-xl flex items-center gap-3 transition-all"
                        onClick={handleLogout}
                      >
                        <LogOut size={18} /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" className="hover:bg-white/10 text-slate-300 font-bold">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-indigo-600 hover:bg-indigo-700 font-bold px-6 h-11 rounded-xl shadow-lg shadow-indigo-500/20 transition-all">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <AdminLoginModal isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
    </header>
  );
}