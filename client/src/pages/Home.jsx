import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all products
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
    <div className="flex flex-col gap-20 pb-16">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[80vh] w-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] overflow-hidden flex items-center justify-center">
        
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[var(--color-accent-foreground)] rounded-full text-xs font-bold uppercase tracking-widest">
              New Collection 2026
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
              Timeless <br />
              <span className="text-[var(--color-accent)]">Elegance</span>
            </h1>

            <p className="text-lg md:text-xl opacity-90 max-w-lg">
              Discover handcrafted treasures that blend traditional Pakistani
              artistry with modern design sensibilities.
            </p>

            <div className="flex gap-4 pt-4">
              <Link to="/products">
                <Button size="lg" className="bg-[var(--color-accent)] text-lg px-8 py-6">
                  Shop Now
                </Button>
              </Link>

            
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="absolute inset-0 bg-[var(--color-accent)] rounded-tr-[5rem] rounded-bl-[5rem] translate-x-4 translate-y-4 opacity-50"></div>
            <img
              src="https://images.unsplash.com/photo-1585721838637-2e1d03b5722b?q=80&w=1000&auto=format&fit=crop"
              alt="Artisan crafts"
              className="relative rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl h-[500px] w-full object-cover"
            />
          </motion.div>

        </div>
      </section>

      {/* ================= PRODUCTS SECTION ================= */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold mb-4">
            Our Products
          </h2>
          <div className="h-1 w-20 bg-[var(--color-accent)] mx-auto"></div>
        </div>

        {loading ? (
          <p className="text-center text-lg">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product) => (
              <motion.div
                key={product._id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-lg">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex justify-between items-center pt-2">
                    <span className="font-bold text-[var(--color-accent)]">
                      Rs {product.price}
                    </span>

                    <Link to={`/products/${product._id}`}>
                      <Button size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
