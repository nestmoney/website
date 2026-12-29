"use client";

import Image from "next/image";
import DownloadBtn from "../DownloadButton";

const badges = [
  { src: "/ic_iso.svg", label: "27001 Certified", alt: "ISO" },
  { src: "/ic_shield.svg", label: "Bank grade security", alt: "" },
  { src: "/ic_lock.svg", label: "AES 256 encryption", alt: "" },
];

const PartnersSection = () => {
  return (
    <section
      aria-labelledby="partners-title"
      className="flex w-full flex-col overflow-hidden">

      {/* rounded-[12px] md:rounded-[20px] border border-border bg-white [corner-shape:squircle] */}

      <div className="flex w-full flex-col items-center gap-8 md:gap-12 pb-8 lg:pb-12">
        <Image
          src="/nm_logo_dark.png"
          alt="Nest Money"
          width={1080}
          height={250}
          className="h-[40px] md:h-[48px] w-auto"
        />

        <h2 id="partners-title" className="sr-only">
          India&rsquo;s family finance app
        </h2>

        <Image
          src="/pwrdBy.png"
          alt="Powered by Bharat Connect, Axis Bank and Experian"
          width={2374}
          height={434}
          sizes="100vw"
          className="h-auto w-full"
        />
      </div>

      <div className="flex flex-col items-center justify-between w-full md:flex-row p-8 lg:p-12 gap-8 lg:gap-0 text-white 
      rounded-[12px] md:rounded-[20px] border border-border bg-primary-blue [corner-shape:squircle]">
        <ul className="grid grid-cols-3 items-start justify-items-center w-full min-w-0 gap-2 md:flex-1 lg:flex lg:flex-none lg:justify-start lg:w-auto lg:gap-12">
          {badges.map(({ src, label, alt }) => (
            <li
              key={src}
              className="flex flex-col items-center w-full min-w-0 gap-0 lg:w-auto text-center text-xs font-medium"
            >
              <span className="flex items-center justify-center shrink-0 w-12 h-12">
                <Image
                  src={src}
                  alt={alt}
                  width={200}
                  height={200}
                  className="w-auto h-auto max-w-full max-h-full"
                />
              </span>
              <span className="text-balance">{label}</span>
            </li>
          ))}
        </ul>

        <div className="shrink-0">
          <DownloadBtn />
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;