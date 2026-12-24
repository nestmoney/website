"use client";

import Image from "next/image";
import DownloadBtn from "../DownloadButton";
import { Links } from "../updatable";
import NestOrbit from "./NestOrbit";

const icon = (name: string) => ({ src: `/nest/${name}.svg`, alt: "" });

const centerImage = { src: "/nest/icon_dark.png", alt: "Nest" };

const members = ["husband", "wife", "father", "mother"].map((name) => ({
  src: `/nest/${name}.png`,
  alt: name,
}));

const outerMoneyElements = ["bills", "cc", "fd", "gc", "ns", "cr"].map(icon);

const moneyElements = ["coin", "coin", "coin", "coin", "coin", "coin"].map(icon);

const Hero = () => {
  return (
    <section className="bg-secondary pt-20 lg:pt-12 pb-20 lg:pb-32 w-full" aria-labelledby="hero-title">
      {Links.playStore && Links.appStore && (
        <aside
          className="fixed bottom-2 right-2 z-50 hidden md:flex size-26 items-center justify-center
          rounded-xl border-[3px] border-[#2b78ff33] bg-white origin-bottom-right
          transition-transform duration-300 ease-out hover:scale-200"
          aria-label="Download QR code"
        >
          <div className="relative size-[95%] overflow-hidden rounded-xl">
            <Image
              src="/app_qr_code.png"
              alt="Download QR code"
              fill
              sizes="100px"
              className="object-contain"
            />
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="site-container mx-auto flex flex-col gap-20 px-[32px] md:px-[0px] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full min-w-0 flex-col items-center gap-8 lg:flex-1 lg:items-start">
          <h1 id="hero-title" className="heading1 w-full text-white text-center lg:text-left">
            A home for your{" "}
            <span className="font-accent text-primary-blue">
              <br className="md:hidden lg:block" /> family finances
            </span>
          </h1>

          <DownloadBtn />
        </div>

        <figure className="flex w-full min-w-0 justify-center lg:flex-1 lg:justify-end">
          <NestOrbit
            centerImage={centerImage}
            members={members}
            moneyElements={moneyElements}
            outerMoneyElements={outerMoneyElements}
            width="min(100%, 560px)"
          />
        </figure>
      </div>
    </section>
  );
};

export default Hero;
