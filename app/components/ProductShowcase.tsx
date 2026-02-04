"use client";

import { motion } from "framer-motion";

const products = [
    { name: "Veloura Noir", desc: "85% Dark Chocolate", price: "$18" },
    { name: "Salted Caramel", desc: "With Himalayan Pink Salt", price: "$20" },
    { name: "Hazelnut Praline", desc: "Roasted Piedmont Hazelnuts", price: "$22" },
    { name: "White Truffle", desc: "Infused with Vanilla Bean", price: "$24" },
];

export default function ProductShowcase() {
    return (
        <section className="relative z-10 w-full min-h-screen bg-[#251815] text-veloura-cream py-24 px-8 md:px-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="font-serif text-5xl md:text-7xl text-veloura-gold mb-4">The Collection</h2>
                    <p className="text-xl opacity-70">Curated for the discerning palate.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[3/4] bg-veloura-dark border border-veloura-gold/10 rounded-lg mb-6 relative overflow-hidden transition-all duration-500 group-hover:border-veloura-gold/40">
                                <div className="absolute inset-0 bg-veloura-gold/5 group-hover:bg-veloura-gold/10 transition-colors duration-500"></div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                                    <span className="font-serif text-4xl text-veloura-gold">{product.name.charAt(0)}</span>
                                </div>
                            </div>
                            <div className="text-center">
                                <h3 className="font-serif text-2xl text-veloura-gold mb-2">{product.name}</h3>
                                <p className="text-sm opacity-60 mb-2">{product.desc}</p>
                                <p className="font-mono text-veloura-gold">{product.price}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
