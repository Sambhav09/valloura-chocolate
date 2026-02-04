"use client";

import { motion } from "framer-motion";

export default function AboutChocolate() {
    return (
        <section className="relative z-10 w-full min-h-screen bg-veloura-dark text-veloura-cream py-24 px-8 md:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-serif text-5xl md:text-7xl text-veloura-gold mb-8">
                        The Origin
                    </h2>
                    <div className="space-y-6 text-lg md:text-xl font-light leading-relaxed opacity-90">
                        <p>
                            Born from the volcanic soils of the equator, our cacao is harvested by hands that have known the trade for generations.
                        </p>
                        <p>
                            We believe in the purity of the process. No additives, no compromises. Just the raw, untamed spirit of the cocoa bean, refined into a texture so smooth it defies explanation.
                        </p>
                        <p>
                            Every bar of Veloura is a testament to patience. Fermented for 6 days, sun-dried for 7, and conched for 72 hours to release the deepest aromatic notes.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="relative aspect-[4/5] bg-veloura-gold/5 rounded-lg border border-veloura-gold/20 overflow-hidden"
                >
                    {/* Placeholder for an image - using a colored div for now, or could use generate_image later */}
                    <div className="absolute inset-0 bg-gradient-to-br from-veloura-dark to-transparent opacity-60"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-serif text-veloura-gold/20 text-9xl italic">V</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
