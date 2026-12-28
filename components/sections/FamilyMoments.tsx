"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type FamilyMoment = {
  icon: string | StaticImageData;
  label: string;
  title: string;
  showTick?: boolean;
  description: string;
};

const MOMENTS: FamilyMoment[] = [
  {
    icon: "/bbps/ele.svg",
    label: "Bills",
    title: "Dad's electricity bill is paid",
    showTick: true,
    description: "Dad didn’t have to ask anyone for help.",
  },
  {
    icon: "/bbps/ele.svg",
    label: "Insurance",
    title: "Mom's insurance premium is due",
    showTick: true,
    description: "A timely nudge, so her cover doesn’t lapse.",
  },
  {
    icon: "/bbps/ele.svg",
    label: "Credit card",
    title: "Your partner's credit card bill is paid",
    showTick: true,
    description: "No late fee, and no “did you pay it?”",
  },
  {
    icon: "/bbps/ele.svg",
    label: "Nest safe",
    title: "Mom added her health insurance policy",
    showTick: true,
    description: "At the hospital, nobody has to hunt for papers.",
  },
  {
    icon: "/bbps/ele.svg",
    label: "Nest Coins",
    title: "Your family earned Nest Coins",
    showTick: true,
    description: "Paying on time gives something back to everyone.",
  },
  {
    icon: "/bbps/ele.svg",
    label: "Savings",
    title: "Your family savings are growing",
    showTick: true,
    description: "More room for the things you’re planning together.",
  },
];

type Props = {
  items?: FamilyMoment[];
  /** Time each moment stays on screen, in ms */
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
  const count = items.length;

  useEffect(() => {
    if (count < 2) return;
    const timer = window.setInterval(() => setStep((s) => s + 1), interval);
    return () => window.clearInterval(timer);
  }, [count, interval]);

  if (count === 0) return null;
  const current = step % count;

  return (
    <section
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
              <div className={`flex items-center gap-3.5 ${position === 0 ? "" : "invisible"}`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-selection">
                  <Image src={item.icon} alt="" width={28} height={28} loading="eager" />
                </span>
                <div>
                  <small className="block text-xs text-gray-500">{item.label}</small>
                  <p className="small-heading2">{item.title}</p>
                </div>
                {item.showTick && (
                  <span aria-hidden="true" className="ml-auto grid size-5 shrink-0 place-items-center rounded-full bg-green text-xs text-white">
                    ✓
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="small-heading1 flex min-h-[2lh] items-center justify-center text-center text-balance text-white">
        {items[current].description}
      </p>
    </section>
  );
}