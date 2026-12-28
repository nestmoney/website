"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const MEMBERS = [
  { name: "Husband", src: "/nest/husband.png", amount: 600000 },
  { name: "Wife", src: "/nest/wife.png", amount: 400000 },
];

const TOTAL = MEMBERS.reduce((sum, { amount }) => sum + amount, 0);
const MATURITY = 1221986;
const PROFIT = MATURITY - TOTAL;

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// Always animates from the value on screen, so fast or reverse scrolling never jumps.
function Count({ to }: { to: number }) {
  const [value, setValue] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const from = current.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      start ??= now;
      const k = still ? 1 : Math.min(1, (now - start) / 600);
      current.current = from + (to - from) * (1 - Math.pow(1 - k, 3));
      setValue(current.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return <>{inr(value)}</>;
}

// brand chevron that keeps rising, because the family grows
function GrowChevron({ show }: { show: boolean }) {
  return (
    <div
      aria-hidden
      className={`absolute right-[calc(var(--pad)_+_var(--avatar)*2_+_4px)] top-[calc(var(--pad)_+_var(--avatar)/2_-_14px)] z-10 w-7 h-9 transition-opacity duration-300 ${show ? "opacity-100 delay-200" : "opacity-0"}`}>
      <style>{`@keyframes nest-grow{0%{opacity:0;transform:translateY(10px)}35%,60%{opacity:1}100%{opacity:0;transform:translateY(-11px)}}`}</style>
      {show && (
        <svg
          viewBox="0 0 355 246"
          className="absolute left-0 top-2 w-7 h-5 animate-[nest-grow_1s_linear_infinite] motion-reduce:animate-none">
          <path d="M177.06 0L354.125 175.16L283.299 245.226L177.06 140.126V0Z" fill="#2B78FF" />
          <path d="M177.06 0L354.125 175.16L283.299 245.226L177.06 140.126V0Z" fill="black" fillOpacity="0.2" />
          <path d="M177.058 0L247.885 70.0662L70.8258 245.226L0 175.16L177.058 0Z" fill="#2B78FF" />
        </svg>
      )}
    </div>
  );
}

// step: 0 Invest, 1 Track, 2 Grow
export default function FamilyVisual({ step }: { step: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [invested, setInvested] = useState(false);
  const linked = step >= 1;
  const grown = step >= 2;

  // track whether the artwork is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.85) setInView(true);
        else if (!entry.isIntersecting) setInView(false);
      },
      { threshold: [0, 0.9] },
    );
    view.observe(el);
    return () => view.disconnect();
  }, []);

  // count the amounts up once on screen, and reset once off screen
  useEffect(() => {
    if (linked) {
      setInvested(true);
      return;
    }
    if (!inView) {
      setInvested(false);
      return;
    }
    const timer = setTimeout(() => setInvested(true), 450);
    return () => clearTimeout(timer);
  }, [linked, inView]);

  return (
    <div className="flex items-center grow basis-0 min-w-0 min-h-0 p-4 lg:p-6 rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-gradient-to-br from-[#B9B0F5]/10 to-[#B9B0F5]">
      {/* both states share one grid cell, so the taller one sets the height */}
      <div ref={ref} className="relative grid w-full [--gap:16px] [--pad:16px] lg:[--pad:24px] [--photo:56px] md:[--photo:72px] [--avatar:40px] md:[--avatar:52px]">
        {/* Invest: two people, two pots */}
        <div className="[grid-area:1/1] grid grid-cols-2 gap-[var(--gap)]">
          {MEMBERS.map(({ name, amount }, member) => (
            <div
              key={name}
              className={`flex flex-col items-center gap-4 p-[var(--pad)] rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white transition-all duration-500 ease-in-out motion-reduce:transition-none ${linked
                ? `scale-90 opacity-0 ${member === 0 ? "translate-x-1/2" : "-translate-x-1/2"}`
                : "translate-x-0 scale-100 opacity-100 delay-100"
                }`}>
              {/* space the photo sits in */}
              <div className="size-[var(--photo)] shrink-0" />
              <div className="flex flex-col items-center">
                <p className="small-body2">Invested</p>
                <p className="small-heading1 tabular-nums">
                  <Count to={invested ? amount : 0} />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Track: they become one dashboard */}
        <div
          className={`[grid-area:1/1] flex flex-col gap-4 lg:gap-6 p-[var(--pad)] rounded-[12px] md:rounded-[20px] [corner-shape:squircle] bg-white transition-all duration-500 motion-reduce:transition-none ${linked ? "scale-100 opacity-100 delay-300" : "scale-90 opacity-0 pointer-events-none"}`}>
          <div className="flex flex-col justify-center gap-1 min-h-12">
            <p className="small-body2">Active invested</p>
            <p className="small-heading1 tabular-nums">
              <Count to={linked ? TOTAL : 0} />
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-4 lg:gap-6 pt-4 lg:pt-6 border-t border-dashed border-border">
            <div>
              <p className="small-body2">Maturity value</p>
              <p className="small-heading2 tabular-nums">
                <Count to={linked ? MATURITY : 0} />
              </p>
            </div>

            <div className="ml-auto text-right">
              <p className="small-body2">Profit</p>
              <p className="small-heading2 text-green tabular-nums">
                <Count to={linked ? PROFIT : 0} />
              </p>
            </div>

            <div className="pl-4 border-l border-border text-center">
              <p className="small-body2">Avg ROI</p>
              <p className="small-heading2 text-green">8.1%</p>
            </div>
          </div>
        </div>

        <GrowChevron show={grown} />

        {/* the same two photos travel from their cards into the dashboard */}
        {MEMBERS.map(({ name, src }, member) => (
          <div
            key={name}
            className={`absolute z-10 overflow-hidden rounded-full border bg-white transition-all duration-700 ease-[cubic-bezier(.65,0,.25,1)] motion-reduce:transition-none
              ${linked
                ? `top-[calc(var(--pad)_+_4px)] size-[var(--avatar)] border-border ${member === 0
                  ? "left-[calc(100%_-_var(--pad)_-_var(--avatar)*2_+_8px)]"
                  : "left-[calc(100%_-_var(--pad)_-_var(--avatar))]"}`
                : `top-[calc(var(--pad)_+_1px)] size-[var(--photo)] border-transparent ${member === 0
                  ? "left-[calc(25%_-_var(--gap)/4_-_var(--photo)/2)]"
                  : "left-[calc(75%_+_var(--gap)/4_-_var(--photo)/2)]"}`
              }`}>
            <Image src={src} alt={name} width={72} height={72} className="size-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}