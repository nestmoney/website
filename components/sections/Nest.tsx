"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export default function NestSection() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const y = useSpring(rawY, { stiffness: 300, damping: 40, mass: 0.5 });

  return (
    <section ref={ref} id="nest" className="scroll-mt-10 lg:scroll-mt-16">
      <div className="flex lg:flex-row flex-col gap-12 justify-between items-center">
        <div
          className="flex flex-col gap-12 text-center lg:text-left
          w-full max-w-[320px] md:max-w-[500px] xl:max-w-[600px]
          mx-auto lg:mx-0">
          <h2 className="heading2 font-accent">
            Nest is a shared space<br />for you and your family,<br />where everyone can<br />manage finances
            <span className="text-primary-blue"> together</span>
          </h2>

          <div>
            <p className="small-heading1">Want some privacy?</p>
            <p className="small-body1">You can create separate Nests for different parts of your life</p>
          </div>
        </div>

        <div className="relative shrink-0 flex items-center justify-center">
          {/* Grid: 55.56% wider than GIF */}
          <img
            src="/gridlines.svg"
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            w-[311px] md:w-[435px] xl:w-[498px] h-auto max-w-none pointer-events-none"
          />
          {/* GIF */}
          <motion.div
            className="relative z-10 will-change-transform"
            style={reduceMotion ? undefined : { y }}>
            <img
              src="/nest_switch.gif"
              alt="Nest switching animation"
              className="block w-[200px] md:w-[280px] xl:w-[320px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}