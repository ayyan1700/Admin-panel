import React from 'react'
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/axios';
import { Button } from '../components/ui/button';
import { ShoppingBag, SlidersHorizontal, ChevronDown, Search, Star } from 'lucide-react';

// Fetch products from backend
const fetchProducts = async () => {
    const { data } = await api.get('/products/getAllProducts');
    return data.products; 
};

// --- SKELETON COMPONENT ---
const ProductSkeleton = () => (
    <div className="space-y-4 animate-pulse">
        <div className="aspect-[4/5] bg-slate-200 rounded-2xl" />
        <div className="h-4 bg-slate-200 rounded w-2/3" />
        <div className="h-4 bg-slate-200 rounded w-full" />
        <div className="h-6 bg-slate-200 rounded w-1/4" />
    </div>
);

const Products = () => {
  const { data: products, isLoading, isError } = useQuery({
      queryKey: ['products'],
      queryFn: fetchProducts,
  });

  if(isError){
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-rose-50 p-6 rounded-full mb-4">
                <ShoppingBag className="w-12 h-12 text-rose-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Collection Unavailable</h2>
            <p className="text-slate-500 mb-6">Our vault is currently undergoing maintenance.</p>
            <Button onClick={() => window.location.reload()} variant="outline">Try Refreshing</Button>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FCFCFB]">
        {/* --- HERO HEADER --- */}
        <div className="bg-slate-900 text-white py-16 mb-12">
            <div className="container mx-auto px-6">
                <h1 className="text-5xl md:text-6xl font-black tracking-tighter italic mb-4">
                    THE COLLECTION<span className="text-indigo-500 not-italic">.</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
                    A curated selection of Pakistan's finest artisanal heritage, 
                    reimagined for the contemporary connoisseur.
                </p>
            </div>
        </div>

        <div className="container mx-auto px-6 pb-24">
            <div className="flex flex-col lg:flex-row gap-12">
                
                {/* --- SIDEBAR FILTERS (Visual Only) --- */}
                <aside className="lg:w-64 shrink-0 space-y-8 hidden lg:block">
                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Search</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input type="text" placeholder="Keywords..." className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Categories</h3>
                        <div className="space-y-2">
                            {['Apparel', 'Home Decor', 'Handicrafts', 'Jewelry'].map(cat => (
                                <label key={cat} className="flex items-center gap-3 text-sm font-bold text-slate-600 hover:text-indigo-600 cursor-pointer transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600" />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100">
                        <Button variant="outline" className="w-full rounded-xl flex gap-2">
                            <SlidersHorizontal size={16} /> Reset Filters
                        </Button>
                    </div>
                </aside>

                {/* --- PRODUCT GRID --- */}
                <main className="flex-1">
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-sm font-bold text-slate-400">
                            Showing {products?.length || 0} Exquisite Items
                        </span>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-800 cursor-pointer">
                            Sort By: Featured <ChevronDown size={16} />
                        </div>
                    </div>

                    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                        {isLoading ? (
                            [...Array(6)].map((_, i) => <ProductSkeleton key={i} />)
                        ) : (
                            <AnimatePresence>
                                {Array.isArray(products) && products.length > 0 ? products.map((product) => (
                                    <motion.div 
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={product._id} 
                                        className="group"
                                    >
                                        <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-100 mb-6 shadow-sm group-hover:shadow-2xl group-hover:shadow-indigo-100 transition-all duration-500">
                                            {/* Badge */}
                                            <div className="absolute top-5 left-5 z-10">
                                                <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter text-slate-900 shadow-sm">
                                                    Artisan Made
                                                </span>
                                            </div>

                                            <Link to={`/products/${product._id}`}>
                                                <img 
                                                    src={product.imageUrl || "https://placehold.co/400x500?text=No+Image"} 
                                                    alt={product.name} 
                                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                                />
                                            </Link>

                                            {/* Hover Action */}
                                            <div className="absolute inset-x-0 bottom-6 px-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                                 <Button className="w-full bg-slate-900 text-white rounded-xl py-6 font-bold shadow-xl flex gap-2">
                                                    <ShoppingBag size={18} /> Quick Add
                                                 </Button>
                                            </div>
                                        </div>

                                        <div className="px-2 space-y-2">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-xl text-slate-800 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">
                                                        {product.name}
                                                    </h3>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} size={10} className="fill-amber-400 text-amber-400" />
                                                        ))}
                                                        <span className="text-[10px] text-slate-400 font-bold ml-1">(4.8)</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-sm font-black text-slate-400 uppercase leading-none block mb-1">Price</span>
                                                    <span className="font-black text-lg text-slate-900 whitespace-nowrap">
                                                        Rs. {product.price.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <p className="text-sm text-slate-500 line-clamp-2 font-medium leading-relaxed">
                                                {product.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                )) : (
                                    <div className="text-center py-20 opacity-50 col-span-full">
                                        <div className="mb-4 flex justify-center text-slate-300">
                                            <ShoppingBag size={64} strokeWidth={1} />
                                        </div>
                                        <p className="font-bold text-slate-400 italic">No treasures found in this category.</p>
                                    </div>
                                )}
                            </AnimatePresence>
                        )}
                    </motion.div>
                </main>
            </div>
        </div>
    </div>
  )
}

export default Products