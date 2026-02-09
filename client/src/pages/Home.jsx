// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import { Button } from '../components/ui/button';
// import { Link } from 'react-router-dom';
// import axios from 'axios';

// export default function Home() {

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch all products
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/products/getAllProducts`, {
//   withCredentials: true
// });

//         setProducts(res.data.products);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div className="flex flex-col gap-20 pb-16">

//       {/* ================= HERO SECTION ================= */}
//       <section className="relative h-[80vh] w-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] overflow-hidden flex items-center justify-center">

//         <div
//           className="absolute inset-0 opacity-20 pointer-events-none"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
//           }}
//         />

//         <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">

//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="space-y-6"
//           >
//             <div className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[var(--color-accent-foreground)] rounded-full text-xs font-bold uppercase tracking-widest">
//               New Collection 2026
//             </div>

//             <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
//               Timeless <br />
//               <span className="text-[var(--color-accent)]">Elegance</span>
//             </h1>

//             <p className="text-lg md:text-xl opacity-90 max-w-lg">
//               Discover handcrafted treasures that blend traditional Pakistani
//               artistry with modern design sensibilities.
//             </p>

//             <div className="flex gap-4 pt-4">
//               <Link to="/products">
//                 <Button size="lg" className="bg-[var(--color-accent)] text-lg px-8 py-6">
//                   Shop Now
//                 </Button>
//               </Link>


//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative hidden md:block"
//           >
//             <div className="absolute inset-0 bg-[var(--color-accent)] rounded-tr-[5rem] rounded-bl-[5rem] translate-x-4 translate-y-4 opacity-50"></div>
//             <img
//               src="https://images.unsplash.com/photo-1585721838637-2e1d03b5722b?q=80&w=1000&auto=format&fit=crop"
//               alt="Artisan crafts"
//               className="relative rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl h-[500px] w-full object-cover"
//             />
//           </motion.div>

//         </div>
//       </section>

//       {/* ================= PRODUCTS SECTION ================= */}
//       <section className="container mx-auto px-4">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-display font-bold mb-4">
//             Our Products
//           </h2>
//           <div className="h-1 w-20 bg-[var(--color-accent)] mx-auto"></div>
//         </div>

//         {loading ? (
//           <p className="text-center text-lg">Loading products...</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//             {products.map((product) => (
//               <motion.div
//                 key={product._id}
//                 whileHover={{ y: -5 }}
//                 className="bg-white rounded-xl shadow-lg overflow-hidden"
//               >
//                 <img
//                   src={product.imageUrl}
//                   alt={product.name}
//                   className="h-48 w-full object-cover"
//                 />

//                 <div className="p-4 space-y-2">
//                   <h3 className="font-semibold text-lg">
//                     {product.name}
//                   </h3>

//                   <p className="text-sm text-gray-600 line-clamp-2">
//                     {product.description}
//                   </p>

//                   <div className="flex justify-between items-center pt-2">
//                     <span className="font-bold text-[var(--color-accent)]">
//                       Rs {product.price}
//                     </span>

//                     <Link to={`/products/${product._id}`}>
//                       <Button size="sm">
//                         View
//                       </Button>
//                     </Link>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </section>

//     </div>
//   );
// }












import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Globe,
  Eye
} from 'lucide-react'; // Install lucide-react
import axios from 'axios';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/products/getAllProducts`, {
          withCredentials: true
        });
        setProducts(res.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#fafaf9] min-h-screen font-sans text-slate-900">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[90vh] w-full flex items-center overflow-hidden bg-slate-900">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-accent)]/20 to-transparent opacity-30" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[var(--color-accent)] rounded-full blur-[120px] opacity-20" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[var(--color-accent)] text-sm font-semibold tracking-wide">
                <Sparkles size={16} />
                <span>Curated Artisan Collection 2026</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tight">
                Crafting <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-amber-200">
                  Legacy
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed">
                Experience the soul of Pakistani heritage. Each piece is a hand-picked
                masterpiece, bridging centuries of tradition with modern luxury.
              </p>

              <div className="flex flex-wrap gap-5 pt-4">
                <Link to="/products">
                  <Button size="xl" className="bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 text-slate-950 font-bold px-10 h-16 rounded-2xl flex gap-3 transition-transform hover:scale-105">
                    Start Exploring <ArrowRight size={20} />
                  </Button>
                </Link>
                <div className="flex -space-x-3 items-center">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                    </div>
                  ))}
                  <p className="pl-6 text-sm text-slate-400 font-medium tracking-wide">
                    Joined by 2k+ collectors
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
               
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES BAR ================= */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Truck />, title: "Global Shipping", desc: "Doorstep delivery" },
            { icon: <ShieldCheck />, title: "Secure Payment", desc: "Fully encrypted" },
            { icon: <Globe />, title: "Eco Friendly", desc: "Sustainable art" },
            { icon: <ShoppingBag />, title: "Easy Returns", desc: "30-day window" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-2">
              <div className="text-[var(--color-accent)] mb-2">{item.icon}</div>
              <h4 className="font-bold text-sm uppercase tracking-widest">{item.title}</h4>
              <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PRODUCTS SECTION ================= */}
      <section className="container mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured Treasures
            </h2>
            <div className="h-1.5 w-24 bg-[var(--color-accent)] rounded-full"></div>
          </div>
          <Link to="/products" className="text-sm font-bold flex items-center gap-2 text-slate-400 hover:text-[var(--color-accent)] transition-colors group">
            View All Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="animate-pulse space-y-4">
                <div className="bg-slate-200 h-64 w-full rounded-3xl" />
                <div className="h-4 bg-slate-200 w-2/3 rounded" />
                <div className="h-4 bg-slate-200 w-full rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            <AnimatePresence>
              {products.map((product) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative bg-white rounded-[2rem] border border-slate-100 p-3 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
                >
                  <div className="relative h-72 w-full overflow-hidden rounded-[1.5rem] mb-6">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <Link to={`/products/${product._id}`}>
                        <Button size="icon" className="rounded-full bg-white text-slate-900 hover:bg-[var(--color-accent)] hover:text-white border-none shadow-xl">
                          <Eye size={20} />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="px-3 pb-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg text-slate-800 line-clamp-1 flex-1">
                        {product.name}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed h-10">
                      {product.description}
                    </p>

                    <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-slate-300 tracking-tighter leading-none mb-1">Price</span>
                        <span className="font-black text-xl text-slate-900">
                          Rs {product.price.toLocaleString()}
                        </span>
                      </div>

                      <Link to={`/products/${product._id}`}>
                        <Button variant="ghost" className="rounded-xl font-bold hover:bg-slate-50 hover:text-[var(--color-accent)]">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Decorative CTA */}
      <section className="container mx-auto px-6 py-12">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent)] rounded-full blur-[100px] opacity-10" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">
            Ready to own a piece of <br /> Pakistani Artistry?
          </h2>
          <Link to="/products">
            <Button size="xl" className="bg-white text-slate-900 hover:bg-slate-100 font-black px-12 rounded-2xl relative z-10 shadow-2xl">
              Browse Catalog
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}