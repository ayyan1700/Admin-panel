import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield } from 'lucide-react';
import { Button } from './ui/button';
import axios from 'axios';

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
        onClose();          // <-- Modal close
        setEmail("");       // <-- Form reset
        setPassword("");    // <-- Form reset
        navigate("/superadmin"); // Dashboard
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
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold"
        >
          ✕
        </button>
        <h2 className="text-2xl font-semibold mb-4 text-center">Admin Login</h2>
        <form className="flex flex-col gap-4" onSubmit={handleAdminLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}


// Header Component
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
    <header className="relative bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-lg z-50">
      {/* Desktop Header */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <h1 className="text-2xl md:text-3xl font-bold">BAZAAR</h1>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-[var(--color-accent)] transition-colors">Home</Link>
          <Link to="/products" className="hover:text-[var(--color-accent)] transition-colors">Shop</Link>
        </nav>

        <div className="flex items-center gap-4 relative">
          {/* Cart */}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative hover:bg-white/10">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-[var(--color-accent)] text-[10px] flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>

          {/* Admin Panel Icon (for all logged-in users) */}
          {user && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAdminModalOpen(true)}
              className="hover:bg-white/10"
            >
              <Shield className="w-5 h-5 text-yellow-400" />
            </Button>
          )}

          {/* User Dropdown */}
          {user ? (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="hover:bg-white/10"
              >
                <User className="w-5 h-5" />
              </Button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white shadow-lg rounded-lg text-black z-50">
                  <div className="p-4 border-b">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-gray-600 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/userdashboard"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" className="hover:bg-white/10">Login</Button>
              </Link>
              <Link to="/signup">
                <Button variant="accent" size="sm" className="font-bold">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Admin Login Modal */}
      <AdminLoginModal isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
    </header>
  );
}
