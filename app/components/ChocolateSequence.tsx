"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const START_FRAME = 12;
const END_FRAME = 111;
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1;

export default function ChocolateSequence({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Use the passed container ref for scroll progress tracking.
    // This ensures animation maps exactly to the LandingHero height.
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress (0 to 1) to frame index (0 to TOTAL_FRAMES - 1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];

            for (let i = START_FRAME; i <= END_FRAME; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, "0");
                img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
                await new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = reject;
                });
                loadedImages.push(img);
            }

            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    useEffect(() => {
        if (!isLoaded || images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let currentFrameIndex = 0;

        const renderFrame = (index: number) => {
            const img = images[Math.round(index)];
            if (!img) return;

            // Draw image explicitly covering the canvas (object-fit: cover)
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(
                img,
                0,
                0,
                img.width,
                img.height,
                centerShift_x,
                centerShift_y,
                img.width * ratio,
                img.height * ratio
            );
        };

        // Set canvas dimensions to match window or image aspect ratio
        // We want it to cover the screen
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(currentFrameIndex);
        };

        // Initial resize
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        // Subscribe to scroll changes
        const unsubscribe = frameIndex.on("change", (latest) => {
            currentFrameIndex = latest;
            requestAnimationFrame(() => renderFrame(latest));
        });

        // Render first frame immediately
        renderFrame(frameIndex.get());

        return () => {
            unsubscribe();
            window.removeEventListener("resize", resizeCanvas);
        };
    }, [isLoaded, images, frameIndex]);

    // Changed to sticky to naturally scroll away when parent ends
    return (
        <div className="sticky top-0 z-0 h-screen w-full bg-veloura-dark overflow-hidden">
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-veloura-cream font-serif text-2xl animate-pulse">
                    Loading Experience...
                </div>
            )}
            <canvas ref={canvasRef} className="block w-full h-full object-cover" />
        </div>
    );
}
