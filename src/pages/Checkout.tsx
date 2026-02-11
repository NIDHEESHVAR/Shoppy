import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Truck, User, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';

interface CheckoutProps {
    cart: any[];
    setView: (view: 'shop' | 'checkout') => void;
    setCart: (cart: any[]) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ cart, setView, setCart }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        card: ''
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            setTimeout(() => {
                setCart([]);
                setView('shop');
            }, 3000);
        }, 2000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (isSuccess) {
        return (
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-full py-20 text-center"
            >
                <div className="bg-green-100 p-6 rounded-full mb-6">
                    <CheckCircle size={64} className="text-green-600" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
                <p className="text-gray-500 text-lg mb-8">Thank you for your purchase. Redirecting you to the shop...</p>
            </motion.div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <button
                onClick={() => setView('shop')}
                className="flex items-center text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
            >
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Shopping
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column: Form */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            <span className="bg-indigo-100 p-2 rounded-lg mr-3 text-indigo-600">1</span>
                            Shipping Information
                        </h2>

                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none"
                                            placeholder="John Doe"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="block w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none"
                                        placeholder="john@example.com"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Address</label>
                                <div className="relative">
                                    <Truck className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none"
                                        placeholder="123 Main St, Apartment 4B"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="bg-indigo-100 p-2 rounded-lg mr-3 text-indigo-600">2</span>
                                    Payment Details
                                </h2>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                                    <div className="relative">
                                        <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="text"
                                            name="card"
                                            required
                                            placeholder="0000 0000 0000 0000"
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </motion.div>

                {/* Right Column: Order Summary */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 sticky top-24">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                            {cart.map((item, index) => (
                                <div key={index} className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{item.name}</p>
                                            <p className="text-xs text-gray-500">{item.category}</p>
                                        </div>
                                    </div>
                                    <span className="font-bold text-gray-700">${item.price}</span>
                                </div>
                            ))}
                            {cart.length === 0 && <p className="text-gray-500 italic">Your cart is empty.</p>}
                        </div>

                        <div className="space-y-3 pt-6 border-t border-gray-200">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${total}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-2xl font-bold text-gray-900 pt-3">
                                <span>Total</span>
                                <span>${total}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={cart.length === 0 || isProcessing}
                            className="w-full mt-8 bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                        >
                            {isProcessing ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" /> Processing...
                                </>
                            ) : (
                                `Pay $${total}`
                            )}
                        </button>
                        <p className="mt-4 text-xs text-center text-gray-400 flex items-center justify-center gap-1">
                            <CheckCircle size={12} /> Secure 256-bit SSL Encrypted Payment
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
