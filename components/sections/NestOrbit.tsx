"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type OrbitImage = { src: string; alt: string };

type NestOrbitProps = {
    centerImage: OrbitImage;
    members: OrbitImage[];
    moneyElements: OrbitImage[];
    outerMoneyElements: OrbitImage[];
    /** Seconds for one full turn */
    duration?: number;
    /** Fixed or CSS size, e.g. 560, "560px", or "min(100%, 560px)" */
    width?: number | string;
    className?: string;
};

const RINGS = 5;
const RING_GAP = 6;
const RING_COLOR = "#4b5563";
const GLOW_COLOR = "var(--color-primary-blue)";
const RING_OPACITY = [0.5, 0.4, 0.3, 0.2, 0.1];

/** Radius of a ring (0 = innermost), as a % of the container width */
const radius = (ring: number) => 50 - (RINGS - 1 - ring) * RING_GAP;

const RING_STYLES: CSSProperties[] = RING_OPACITY.map((opacity, ring) => ({
    inset: `${50 - radius(ring)}%`,
    borderColor: RING_COLOR,
    opacity,
}));

const CSS = `
.nest-spin { animation: nest-spin var(--nest-t) linear infinite; }
.nest-pulse { animation: nest-pulse 3s ease-in-out infinite; }
[data-paused] .nest-spin, [data-paused] .nest-pulse { animation-play-state: paused; }
@keyframes nest-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes nest-pulse { 50% { transform: scale(1.5); opacity: .5; } }
@media (prefers-reduced-motion: reduce) { .nest-spin, .nest-pulse { animation: none; } }
`;


type OrbitRingProps = {
    items: OrbitImage[];
    radius: number;
    size: number;
    startDeg: number;
    reverse?: boolean;
    imgClass?: string;
};

function OrbitRing({ items, radius, size, startDeg, reverse = false, imgClass = "object-contain" }: OrbitRingProps) {
    return (
        <div
            className="nest-spin pointer-events-none absolute inset-0"
            style={{ animationDirection: reverse ? "reverse" : "normal" }}
        >
            {items.map((item, i) => {
                const angle = ((startDeg + (i * 360) / items.length) * Math.PI) / 180;
                // rounded so server and client render the same string
                const left = (50 + radius * Math.cos(angle) - size / 2).toFixed(3);
                const top = (50 + radius * Math.sin(angle) - size / 2).toFixed(3);

                return (
                    <img
                        key={`${item.src}-${i}`}
                        src={item.src}
                        alt={item.alt}
                        className={`nest-spin absolute aspect-square ${imgClass}`}
                        style={{
                            width: `${size}%`,
                            left: `${left}%`,
                            top: `${top}%`,
                            // opposite to the wrapper, so the image stays upright
                            animationDirection: reverse ? "normal" : "reverse",
                        }}
                    />
                );
            })}
        </div>
    );
}

export default function NestOrbit({
    centerImage,
    members,
    moneyElements,
    outerMoneyElements,
    duration = 60,
    width,
    className = "w-full max-w-[620px]",
}: NestOrbitProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver((entries) => {
            el.toggleAttribute("data-paused", !entries[entries.length - 1].isIntersecting);
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`relative aspect-square min-w-0 overflow-hidden ${className}`}
            style={
                {
                    "--nest-t": `${duration}s`,
                    ...(width !== undefined && { width, maxWidth: "100%" }),
                } as CSSProperties
            }
        >
            <style>{CSS}</style>

            {RING_STYLES.map((style, ring) => (
                <div key={ring} aria-hidden="true" className="absolute rounded-full border" style={style} />
            ))}

            <div className="absolute left-1/2 top-1/2 flex aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                <div
                    aria-hidden="true"
                    className="nest-pulse absolute inset-0 rounded-full opacity-60"
                    style={{ background: `radial-gradient(closest-side, ${GLOW_COLOR}, transparent)` }}
                />
                <img src={centerImage.src} alt={centerImage.alt} className="relative h-3/5 w-3/5 object-contain" />
            </div>

            <OrbitRing items={members} radius={radius(0)} size={16} startDeg={-135} imgClass="rounded-full object-cover" />
            <OrbitRing items={moneyElements} radius={radius(2)} size={6} startDeg={-60} reverse />
            <OrbitRing items={outerMoneyElements} radius={radius(3)} size={8} startDeg={-90} />
        </div>
    );
}