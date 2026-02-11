import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, ShoppingCart, Loader2 } from 'lucide-react';

interface Product {
    _id?: string;
    name: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

interface ShopFloorProps {
    addToCart: (product: Product) => void;
}

export const ShopFloor: React.FC<ShopFloorProps> = ({ addToCart }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch products", err);
                setLoading(false);
            });
    }, []);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-indigo-600 rounded-3xl p-8 md:p-12 mb-10 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>

                <div className="relative z-10 max-w-2xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
                    >
                        Premium Hardware <br /> <span className="text-indigo-200">For Modern Life</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-indigo-100 text-lg mb-8 max-w-lg"
                    >
                        Upgrade your setup with our curated collection of high-performance gear.
                    </motion.p>

                    <div className="relative max-w-md group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-indigo-300 group-focus-within:text-indigo-600 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-xl leading-5 bg-white/20 text-white placeholder-indigo-200 focus:outline-none focus:bg-white focus:text-gray-900 focus:ring-0 transition-all shadow-inner"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* Product Grid */}
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="animate-spin text-indigo-600" size={48} />
                </div>
            ) : (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product._id || product.name}
                            variants={item}
                            className="group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-100 transition-all duration-300 overflow-hidden flex flex-col"
                        >
                            <div className="relative h-64 overflow-hidden bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-white text-indigo-600 font-bold py-2 px-6 rounded-full shadow-lg hover:bg-indigo-50 flex items-center gap-2"
                                    >
                                        <Plus size={18} /> Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                                    <span className="text-lg font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">${product.price}</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
                                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center text-sm text-gray-400">
                                    <span>{product.category || 'General'}</span>
                                    {/* Stock indicator could go here */}
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {filteredProducts.length === 0 && (
                        <div className="col-span-full text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-lg">No products found.</p>
                            <button
                                onClick={() => {
                                    fetch('http://localhost:5000/api/seed', { method: 'POST' })
                                        .then(() => window.location.reload());
                                }}
                                className="mt-4 text-indigo-600 font-medium hover:underline"
                            >
                                Seed Database
                            </button>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};
