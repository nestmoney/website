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
const COLOR = "var(--color-primary-blue, #2b78ff)";
const tint = (pct: number) => `color-mix(in srgb, ${COLOR} ${pct}%, transparent)`;

/** Radius of a ring (0 = innermost), as a % of the container width */
const radius = (ring: number) => 50 - (RINGS - 1 - ring) * RING_GAP;

const RING_STYLES: CSSProperties[] = Array.from({ length: RINGS }, (_, ring) => ({
    inset: `${50 - radius(ring)}%`,
    borderColor: tint(70 - (ring * (70 - 16)) / (RINGS - 1)),
}));

const CSS = `
.nest-orbit {
    transform: rotate(var(--a)) translateX(var(--r)) rotate(calc(-1 * var(--a)));
    animation: nest-orbit var(--nest-t) linear infinite;
}
.nest-pulse { animation: nest-pulse 3s ease-in-out infinite; }
[data-paused] .nest-orbit, [data-paused] .nest-pulse { animation-play-state: paused; }
@keyframes nest-orbit {
    to { transform: rotate(calc(var(--a) + 360deg)) translateX(var(--r)) rotate(calc(-1 * var(--a) - 360deg)); }
}
@keyframes nest-pulse { 50% { transform: scale(1.5); opacity: .8; } }
@media (prefers-reduced-motion: reduce) { .nest-orbit, .nest-pulse { animation: none; } }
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
    return items.map((item, i) => (
        <img
            key={`${item.src}-${i}`}
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className={`nest-orbit pointer-events-none absolute aspect-square ${imgClass}`}
            style={
                {
                    width: `${size}%`,
                    left: `${50 - size / 2}%`,
                    top: `${50 - size / 2}%`,
                    animationDirection: reverse ? "reverse" : "normal",
                    "--a": `${startDeg + (i * 360) / items.length}deg`,
                    // translate % is relative to the image, so convert from container %
                    "--r": `${(radius / size) * 100}%`,
                } as CSSProperties
            }
        />
    ));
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
                    className="nest-pulse absolute inset-0 rounded-full"
                    style={{ background: `radial-gradient(closest-side, ${tint(60)}, transparent)` }}
                />
                <img src={centerImage.src} alt={centerImage.alt} className="relative h-3/5 w-3/5 object-contain" />
            </div>

            <OrbitRing items={members} radius={radius(0)} size={16} startDeg={-135} imgClass="rounded-full bg-white object-cover" />
            <OrbitRing items={moneyElements} radius={radius(2)} size={4} startDeg={-90} reverse />
            <OrbitRing items={outerMoneyElements} radius={radius(3)} size={6} startDeg={-60} />
        </div>
    );
}