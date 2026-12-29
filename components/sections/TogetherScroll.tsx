"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import FamilyVisual from "./FamilyVisual";

const STEPS = [
  {
    title: "Invest",
    description: "Invest for yourself or on behalf of your family members, all in one app",
  },
  {
    title: "Track",
    description: "Track your family's investments together, while each stays linked to its owner",
  },
  {
    title: "Grow",
    description: "Grow your savings together, one investment at a time",
  },
];
const LAST = STEPS.length - 1;

const SCROLL_PER_STEP = 70; // svh
const TOP_GAP = 2; // rem

const PIN_HEIGHT = `min(100svh - ${TOP_GAP * 2}rem, 48rem)`;
const PIN_TOP = `calc((100svh - ${PIN_HEIGHT}) / 2)`;
const SECTION_HEIGHT = `${STEPS.length * SCROLL_PER_STEP}svh`;
const STEP_SPACING = `calc((${SECTION_HEIGHT} - ${PIN_HEIGHT}) / ${LAST})`;

function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export default function TogetherScroll({ heading }: { heading: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef<number | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const pin = pinRef.current;
      if (!section || !pin) return;

      const range = section.offsetHeight - pin.offsetHeight;
      if (range <= 0) return;

      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const scrolled = top - section.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, scrolled / range));
      const next = Math.round(progress * LAST);

      // while scrolling from a tap, ignore the steps in between
      if (targetRef.current !== null && next !== targetRef.current) return;
      targetRef.current = null;
      setStep(next);
    };

    // if the user starts scrolling themselves, take over
    const release = () => {
      targetRef.current = null;
    };
    const inputs = ["pointerdown", "touchstart", "wheel", "keydown"];

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    inputs.forEach((type) => window.addEventListener(type, release, { passive: true }));

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      inputs.forEach((type) => window.removeEventListener(type, release));
    };
  }, []);

  const goTo = (index: number) => {
    targetRef.current = index;
    setStep(index);
    markerRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative" style={{ height: SECTION_HEIGHT }}>
      {/* invisible scroll targets, one per step */}
      {STEPS.map(({ title }, index) => (
        <div
          key={title}
          ref={(node) => {
            markerRefs.current[index] = node;
          }}
          aria-hidden
          className="absolute left-0 w-full h-px pointer-events-none"
          style={{ top: `calc(${index} * ${STEP_SPACING})`, scrollMarginTop: PIN_TOP }}
        />
      ))}

      <div
        ref={pinRef}
        className="sticky flex flex-col gap-4 md:gap-6 lg:gap-8"
        style={{ top: PIN_TOP, height: PIN_HEIGHT }}>
        <header>{heading}</header>

        <div className="flex flex-col lg:flex-row flex-1 min-h-0 p-2 overflow-clip rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white">
          <ul className="flex flex-col shrink-0 h-56 md:h-auto md:basis-1/2 gap-2 md:gap-4 -ml-2 pl-6 md:pl-12 pr-6 md:pr-0 lg:pr-8 pt-6 md:pt-10 pb-4 md:pb-18 lg:pb-10">            {STEPS.map(({ title, description }, index) => {
            const isActive = index === step;
            return (
              <li key={title} className="relative">
                <span
                  aria-hidden
                  className={`absolute top-0 -left-6 md:-left-12 w-1 h-8 md:h-12 rounded-r-full bg-primary-blue transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                />

                <h2 className="small-heading1">
                  <button
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => goTo(index)}
                    className={`text-left transition-colors duration-300 ${isActive ? "text-secondary" : "text-gray-300"}`}>
                    {title}
                  </button>
                </h2>

                <Collapse open={isActive}>
                  <p className="max-w-md small-body2">{description}</p>
                </Collapse>
              </li>
            );
          })}
          </ul>

          <FamilyVisual step={step} />
        </div>
      </div>
    </section>
  );
}