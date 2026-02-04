"use client";

import { motion } from "framer-motion";

export default function BrandStory() {
    return (
        <section className="relative z-10 w-full min-h-[80vh] bg-veloura-dark text-veloura-cream py-24 px-8 md:px-20 flex items-center justify-center">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="border-t border-b border-veloura-gold/20 py-16"
                >
                    <h2 className="font-serif text-4xl md:text-6xl text-veloura-gold mb-8">Est. 1924</h2>
                    <p className="text-xl md:text-2xl font-light leading-relaxed mb-8">
                        "Excellence is not an act, but a habit."
                    </p>
                    <p className="text-lg opacity-70 leading-relaxed max-w-2xl mx-auto">
                        Veloura was founded on a simple premise: to create a chocolate that captures the imagination. For over a century, we have remained family-owned, fiercely independent, and dedicated to the art of the chocolatier.
                    </p>
                </motion.div>

                <footer className="mt-20 opacity-40 text-sm font-sans">
                    &copy; {new Date().getFullYear()} Veloura Chocolate. All rights reserved.
                </footer>
            </div>
        </section>
    );
}
