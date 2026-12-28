"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type FamilyMoment = {
  icon: string | StaticImageData;
  label: string;
  title: string;
  description: string;
};

const MOMENTS: FamilyMoment[] = [
  {
    icon: "/nest/husband.png",
    label: "Credit card bills",
    title: "Paid spouse's credit card bill on time",
    description: "Late fees avoided",
  },
  {
    icon: "/nest/father.png",
    label: "Bills & recharges",
    title: "Paid the electricity bill",
    description: "No follow ups needed",
  },
  {
    icon: "/nest/mother.png",
    label: "Bills & recharges",
    title: "Recharged her mobile number",
    description: "Double recharge avoided",
  },
  {
    icon: "/nest/husband.png",
    label: "Credit reports",
    title: "Unknown loan detected in Dad's report",
    description: "Raised a dispute in time",
  },
  {
    icon: "/nest/wife.png",
    label: "Nest safe",
    title: "Shared health insurance policy",
    description: "Handy during an emergency",
  },
];

type Props = {
  items?: FamilyMoment[];
  interval?: number;
};

// Front card, then two peeking behind it, then hidden
const STACK = [
  "z-30",
  "z-20 translate-y-2 scale-[.92] opacity-50",
  "z-10 translate-y-4 scale-[.84] opacity-30",
  "z-0 translate-y-4 scale-[.84] opacity-0",
];

export default function FamilyMoments({ items = MOMENTS, interval = 3000 }: Props) {
  const [step, setStep] = useState(0);
  const [tabVisible, setTabVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const remaining = useRef(interval); // ms left on the current card
  const count = items.length;

  // Track tab switching / minimising
  useEffect(() => {
    const update = () => setTabVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  // Track whether the section is on screen
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [count]);

  // A new card gets the full interval. Keep this above the timer effect
  useEffect(() => {
    remaining.current = interval;
  }, [step, interval]);

  // Advance one card, resuming with whatever time was left before a pause
  useEffect(() => {
    if (count < 2 || !tabVisible || !inView) return;
    const startedAt = Date.now();
    const timer = window.setTimeout(() => setStep((s) => s + 1), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
    };
  }, [step, count, interval, tabVisible, inView]);

  if (count === 0) return null;
  const current = step % count;

  return (
    <section
      ref={sectionRef}
      aria-label="Family moments"
      className="mt-6 lg:mt-12 grid items-center gap-4 overflow-hidden rounded-[12px] border border-border bg-primary-blue p-8 [corner-shape:squircle] md:grid-cols-2 md:gap-12 md:rounded-[20px] lg:p-12"
    >
      <div className="mb-4 grid w-full max-w-[440px] justify-self-center">
        {items.map((item, i) => {
          const position = (i - current + count) % count;

          return (
            <div
              key={item.title}
              aria-hidden={position !== 0}
              className={`col-start-1 row-start-1 origin-bottom rounded-[12px] bg-white p-4 text-black shadow-xl transition-all duration-500 [corner-shape:squircle] motion-reduce:transition-none md:rounded-[20px] lg:p-6 ${STACK[Math.min(position, 3)]}`}
            >
              <div
                className={`flex items-center gap-3.5 transition-all duration-500 motion-reduce:transition-none ${position === 0 ? "translate-y-0 opacity-100 delay-150" : "translate-y-3 opacity-0"
                  }`}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={48}
                  height={48}
                  loading="eager"
                  className="size-12 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <small className="block text-xs text-secondary-text">{item.label}</small>
                  <p className="small-heading2 pt-1">{item.title}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* key remounts the text, so it animates on every change */}
      <p
        key={current}
        className="small-heading1 flex min-h-[2lh] items-center justify-center text-center text-balance text-white transition-all delay-150 duration-500 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none"
      >
        {items[current].description}
      </p>
    </section>
  );
}