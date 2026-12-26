"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

const STEPS = [
  {
    title: "Invest",
    description: "Invest for yourself or on behalf of your family members, all in one app.",
  },
  {
    title: "Track",
    description: "Track your family's investments together, while each stays linked to its owner.",
  },
  {
    title: "Grow",
    description: "Grow your savings as a family, building discipline with every investment.",
  },
];

const CARDS = [
  { src: "/folio-1.png", alt: "spouse", bg: "from-[#B9B0F5]/10 to-[#B9B0F5]" },
  { src: "/folio-2.png", alt: "parents", bg: "from-[#8FD3F8]/10 to-[#8FD3F8]" },
];

const STOP_COUNT = STEPS.length + 1;
const SCROLL_PER_STEP = 60;
const TOP_GAP = 2; // rem
const PIN_HEIGHT = `calc(100svh - ${TOP_GAP * 2}rem)`;
const SECTION_HEIGHT = `${STOP_COUNT * SCROLL_PER_STEP}svh`;
const STOP_SPACING = `calc((${SECTION_HEIGHT} - ${PIN_HEIGHT}) / ${STOP_COUNT - 1})`;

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
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef<number | null>(null);
  const [stop, setStop] = useState(0);
  const showTogether = stop === STEPS.length;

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
      const next = Math.round(progress * (STOP_COUNT - 1));

      // while scrolling from a tap, ignore the steps in between
      if (targetRef.current !== null && next !== targetRef.current) return;
      targetRef.current = null;
      setStop(next);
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
    setStop(index);
    stopRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative" style={{ height: SECTION_HEIGHT }}>
      {Array.from({ length: STOP_COUNT }, (_, index) => (
        <div
          key={index}
          ref={(node) => {
            stopRefs.current[index] = node;
          }}
          aria-hidden
          className="pointer-events-none absolute left-0 h-px w-full"
          style={{
            top: `calc(${index} * ${STOP_SPACING})`,
            scrollMarginTop: `${TOP_GAP}rem`,
          }}
        />
      ))}

      <div
        ref={pinRef}
        className="sticky flex flex-col gap-4 md:gap-6 lg:gap-8"
        style={{ top: `${TOP_GAP}rem`, height: PIN_HEIGHT }}>
        <header>{heading}</header>

        <div className="flex flex-col md:flex-row flex-1 min-h-0 gap-4 md:gap-8 p-4 md:p-6 overflow-clip rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white">
          <ul className="flex flex-col md:basis-1/2 grow md:grow-0 shrink-0 gap-2 md:gap-4 pt-4 md:py-6 -ml-4 md:-ml-6 pl-6 md:pl-12 pr-4 md:pr-0">
            {STEPS.map(({ title, description }, index) => {
              const isActive = index === stop;
              return (
                <li key={title} className="relative">
                  <span
                    aria-hidden
                    className={`absolute top-0 -left-6 md:-left-12 w-1 h-8 md:h-12 rounded-r-full bg-primary-blue transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                  />

                  <h3 className="small-heading1">
                    <button
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      onClick={() => goTo(index)}
                      className={`text-left transition-colors duration-300 ${isActive ? "text-secondary" : "text-gray-300"}`}>
                      {title}
                    </button>
                  </h3>

                  <Collapse open={isActive}>
                    <p className="small-body2 max-w-md">{description}</p>
                  </Collapse>
                </li>
              );
            })}

            <li
              className={`transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${showTogether ? "visible opacity-100" : "invisible opacity-0"}`}>
              <h2 className="heading2 font-accent text-primary-blue">Together</h2>

              {/* invisible copy keeps the list height when Grow closes */}
              <div aria-hidden>
                <Collapse open={showTogether}>
                  <p className="small-body2 max-w-md invisible">
                    {STEPS[STEPS.length - 1].description}
                  </p>
                </Collapse>
              </div>
            </li>
          </ul>

          <div className="flex flex-col basis-[65%] md:basis-0 md:grow shrink min-w-0 min-h-0 gap-4">
            {CARDS.map(({ src, alt, bg }) => (
              <div
                key={src}
                className={`relative flex-1 min-h-0 rounded-[12px] md:rounded-[20px] [corner-shape:squircle] bg-gradient-to-br ${bg}`}>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 90vw"
                  loading="eager"
                  className="object-contain p-4 md:p-6"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}