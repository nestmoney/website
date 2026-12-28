"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import TogetherScroll from "./TogetherScroll";

const ISSUERS: { name: string; logo: string; rate: number }[] = [
  { name: "Shriram Finance", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/Bank_NBFC_Icons/Shriram-Squircle.png", rate: 8.8 },
  { name: "Mahindra Finance", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/Bank_NBFC_Icons/Mahindra-Squircle.png", rate: 8.55 },
  { name: "Unity SF Bank", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/Bank_NBFC_Icons/Unity-Squircle.png", rate: 8.5 },
  { name: "Utkarsh SF Bank", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/utkarsh_logo.png", rate: 8.5 },
  { name: "Indian Overseas Bank", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/issuer/iob/iob_squircle.png", rate: 7.45 },
  { name: "Bajaj Finance Ltd", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/Bank_NBFC_Icons/Bajaj-Squircle.png", rate: 8.5 },
  { name: "Suryoday SF Bank", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/Bank_NBFC_Icons/Suryoday-Squircle.png", rate: 8.5 },
  { name: "DCB Bank", logo: "https://blostem-assets.s3.ap-south-1.amazonaws.com/assets/issuer/dcb/dcb_circular.svg", rate: 8.3 },
];

const SORTED_ISSUERS = [...ISSUERS].sort(
  (a, b) => b.rate - a.rate || a.name.localeCompare(b.name)
);

const CARD = "p-4 lg:p-6 rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white";
const ARROW = "shrink-0 rounded-full border border-border bg-white p-2 active:scale-95";

function Heading({
  text,
  accent,
  br = false,
}: {
  text: string;
  accent: string;
  br?: boolean;
}) {
  return (
    <h2 className="heading2 text-center">
      {text}
      {br ? <br /> : " "}
      <span className="font-accent text-primary-blue">{accent}</span>
    </h2>
  );
}

export default function Savings() {
  const listRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: number) => {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div id="Savings" className="w-full scroll-mt-16 flex flex-col gap-20 lg:gap-32">
      {/* 1 */}
      <TogetherScroll
        heading={<Heading text="Build your savings" accent="as a team" br />}
      />

      {/* 2 */}
      <section>
        <h3 className="small-heading1 text-center">High interest rate fixed deposits</h3>

        <div className="mt-6 lg:mt-12 flex items-center gap-6">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous issuers" className={`${ARROW} hidden lg:block`}>
            <ChevronLeft className="size-6" />
          </button>
          <ul ref={listRef} className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 lg:gap-6 overflow-x-auto">
            {SORTED_ISSUERS.map(({ name, logo, rate }) => (
              <li
                key={name}
                className={`${CARD} flex w-min shrink-0 snap-start flex-col items-start text-left`}>
                <Image src={logo} alt="" width={48} height={48} unoptimized className="size-12 object-contain" />
                <h3 className="small-heading2 mt-2">{name}</h3>

                <div className="mt-auto pt-4">
                  <p className="small-body2 font-normal">up to</p>
                  <p className="highlight whitespace-nowrap text-green">
                    {rate.toFixed(2)}%<span className="small-body2 font-normal"> p.a.</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => scroll(1)} aria-label="Next issuers" className={`${ARROW} hidden lg:block`}>
            <ChevronRight className="size-6" />
          </button>
        </div>
      </section>
    </div>
  );
}
