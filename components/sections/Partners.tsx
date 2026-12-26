"use client";

import Image from "next/image";

const PartnersSection = () => {
  return (
    <section
      className="flex flex-col justify-center items-center lg:py-4"
      aria-labelledby="partners-title"
    >
      <Image
        src="/poweredbyy.png"
        alt="India's family finance app"
        width={2374}
        height={443}
        className="w-full h-auto object-cover"
        sizes="100vw"
      />

      <span className="sr-only">
        India's family finance app
      </span>
    </section>
  );
};

export default PartnersSection;