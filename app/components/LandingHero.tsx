"use client";

import { useRef } from "react";
import ChocolateSequence from "./ChocolateSequence";
import StoryOverlay from "./StoryOverlay";

export default function LandingHero() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={containerRef} className="relative min-h-[400vh] w-full">
            <ChocolateSequence containerRef={containerRef} />
            <div className="absolute inset-0 z-10 pointer-events-none">
                <StoryOverlay />
            </div>
        </div>
    );
}
