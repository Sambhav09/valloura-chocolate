"use client";

import { motion } from "framer-motion";

const Section = ({ children, align = "center", justify = "center" }: { children: React.ReactNode, align?: "left" | "center" | "right", justify?: "center" | "start" | "end" }) => {
    const alignmentClasses = {
        left: "items-start text-left pl-6 md:pl-24", // Reduced padding on mobile
        center: "items-center text-center px-4",
        right: "items-end text-right pr-6 md:pr-24" // Reduced padding on mobile
    };

    const justifyClasses = {
        center: "justify-center",
        start: "justify-start pt-12 md:pt-24", // Moved further up
        end: "justify-end pb-32"
    };

    return (
        <section className={`h-screen w-full flex flex-col pointer-events-none relative z-10 ${alignmentClasses[align]} ${justifyClasses[justify]}`}>
            {children}
        </section>
    );
};

export default function StoryOverlay() {
    return (
        <div className="w-full relative z-10">
            {/* Intro */}
            <Section align="center" justify="start">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="space-y-4"
                >
                    <h1 className="font-serif text-5xl md:text-9xl text-veloura-gold tracking-tight">VELOURA</h1>
                    <p className="text-veloura-cream text-sm md:text-xl font-light tracking-widest uppercase opacity-80">The Art of Unwrapping</p>
                </motion.div>
            </Section>

            {/* Anticipation - ~25% scroll */}
            <Section align="left">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ margin: "-20%" }}
                    className="max-w-xs md:max-w-md backdrop-blur-md bg-veloura-dark/40 p-6 md:p-8 rounded-lg border border-veloura-gold/10"
                >
                    <h2 className="font-serif text-3xl md:text-5xl text-veloura-gold mb-3 md:mb-4">Anticipation</h2>
                    <p className="text-veloura-cream text-base md:text-lg leading-relaxed">
                        Every layer removed brings you closer to the essence. The sound of the foil, the glint of gold, the promise of perfection.
                    </p>
                </motion.div>
            </Section>

            {/* The Reveal - ~50% scroll */}
            <Section align="right">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ margin: "-20%" }}
                    className="max-w-xs md:max-w-md backdrop-blur-md bg-veloura-dark/40 p-6 md:p-8 rounded-lg border border-veloura-gold/10"
                >
                    <h2 className="font-serif text-3xl md:text-5xl text-veloura-gold mb-3 md:mb-4">The Reveal</h2>
                    <p className="text-veloura-cream text-base md:text-lg leading-relaxed">
                        Beneath the surface lies a masterpiece of cacao. Sourced from the rarest single-origin beans, crafted with obsession.
                    </p>
                </motion.div>
            </Section>

            {/* Pure Indulgence - ~75% scroll */}
            <Section align="center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ margin: "-20%" }}
                    className="max-w-xs md:max-w-xl text-center backdrop-blur-md bg-veloura-dark/40 p-8 md:p-10 rounded-xl"
                >
                    <h2 className="font-serif text-4xl md:text-7xl text-veloura-gold mb-4 md:mb-6">Indulgence</h2>
                    <p className="text-veloura-cream text-base md:text-xl leading-relaxed mb-6 md:mb-8">
                        Veloura is not just chocolate. It is a moment suspended in time.
                    </p>
                    <button className="pointer-events-auto px-6 py-2 md:px-8 md:py-3 bg-veloura-gold text-veloura-dark font-sans font-bold tracking-widest hover:bg-white transition-colors duration-300 shadow-lg shadow-veloura-gold/20">
                        TASTE THE LEGEND
                    </button>
                </motion.div>
            </Section>

            {/* Spacer for final scroll */}
            <div className="h-[20vh]"></div>
        </div>
    );
}
