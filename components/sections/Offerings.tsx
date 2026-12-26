"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import MovingList from "./MovingList";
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

type Member = "Dad" | "Mom" | "Wife" | "Husband";
type Activity = { who: Member; action: string; note: string };

// Files live in public/nest
const AVATAR: Record<Member, string> = {
  Dad: "/nest/father.png",
  Mom: "/nest/mother.png",
  Wife: "/nest/wife.png",
  Husband: "/nest/husband.png",
};

// Use \n in text to choose where the second line starts
const FAMILY: CardProps[] = [
  {
    icon: "/nest/ic_bills.svg",
    title: "Bills & recharges",
    text: "Manage all your household bills like electricity, mobile recharge, insurance premium, and more in one place",
    feed: [
      { who: "Dad", action: "paid the electricity bill", note: "One less thing for Mom" },
      { who: "Mom", action: "did a mobile recharge", note: "Dad stays connected" },
      { who: "Husband", action: "paid the insurance premium", note: "The family stays covered" },
    ],
  },
  {
    icon: "/nest/ic_cc.svg",
    title: "Credit card bills",
    text: "Manage all your family’s credit card bills in one place, get timely reminders, so you never miss a due date",
    feed: [
      { who: "Wife", action: "paid the card bill on time", note: "Late fees avoided" },
      { who: "Dad", action: "got a due date reminder", note: "3 days to go" },
      { who: "Husband", action: "cleared Mom’s card bill", note: "Sorted before the due date" },
    ],
  },
  {
    icon: "/nest/ic_ns.svg",
    title: "Nest safe",
    text: "Store important documents like insurance, health cards, so your family can access them when it matters most",
    feed: [
      { who: "Husband", action: "shared a health insurance document", note: "The family can open it any time" },
      { who: "Dad", action: "shared an insurance policy", note: "Saved in Nest safe" },
      { who: "Mom", action: "added a health card", note: "Ready for the next visit" },
    ],
  },
  {
    icon: "/nest/ic_cr.svg",
    title: "Credit reports",
    text: "Track your family’s loans, credit scores and reports in one place to maintain your overall financial wellbeing",
    feed: [
      { who: "Mom", action: "checked her credit score", note: "Keeping an eye on it together" },
      { who: "Dad", action: "closed a loan", note: "One less EMI for the family" },
      { who: "Wife", action: "shared her credit report", note: "Planning the next step together" },
    ],
  },
];

const REWARDS: CardProps[] = [
  { icon: "/nest/ic_coins.svg", title: "Earn Nest coins", text: "Get coins on every bill payment." },
  { icon: "/nest/ic_gc.svg", title: "Redeem for gift cards", text: "Turn your coins into gift cards." },
];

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

function ActivityFeed({ items }: { items: Activity[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    let fade: number | undefined;
    // Random gaps, so the cards don't change in a visible order
    const random = (min: number, max: number) => min + Math.random() * (max - min);

    const change = () => {
      timer = window.setTimeout(change, random(3000, 6000));
      if (paused.current) return;
      setVisible(false);
      fade = window.setTimeout(() => {
        setIndex((i) => (i + 1) % items.length);
        setVisible(true);
      }, 300);
    };

    timer = window.setTimeout(change, random(3000, 6000));

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fade);
    };
  }, [items.length]);

  const { who, action, note } = items[index];

  return (
    <div
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      className="mx-auto mt-6 flex min-h-18 w-full max-w-lg items-center rounded-full bg-primary-blue py-2 pr-6 pl-2.5 text-white">
      <div
        className={`flex w-full items-center gap-2 transition duration-300 motion-reduce:transition-none ${visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"
          }`}>
        <span className="relative shrink-0">
          <Image src={AVATAR[who]} alt="" width={48} height={48} unoptimized className="size-12 rounded-full object-cover ring-2 ring-white" />
          <span aria-hidden="true" className="absolute -right-0.5 -bottom-0.5 flex size-3.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-300 motion-reduce:animate-none" />
            <span className="relative size-3.5 rounded-full border-2 border-white bg-emerald-400" />
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-base font-medium leading-snug text-white">{who} {action}</p>
          <p className="mt-0.5 text-sm text-white/80">{note}</p>
        </div>
      </div>
    </div>
  );
}

type CardProps = { icon: string; title: string; text: string; feed?: Activity[] };

function Card({ icon, title, text, feed }: CardProps) {
  return (
    <li
      className={`${CARD} group relative flex flex-col gap-2`}>
      <Image
        src={icon}
        alt=""
        aria-hidden="true"
        width={100}
        height={100}
        className="self-end size-12 lg:size-16 rounded-full transition duration-500 group-hover:scale-110"
      />
      <h3 className="small-heading1">{title}</h3>
      <p className="small-body2 whitespace-pre-line mb-2">{text}</p>

      <MovingList title={title} />
    </li>
  );
}

export default function Offerings() {
  const listRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: number) => {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div id="Offerings" className="w-full scroll-mt-16 flex flex-col gap-20 lg:gap-32">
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

      {/* 3 */}
      <section>
        <Heading text="For you & your" accent="family" />

        {/* {FAMILY[2].feed && <ActivityFeed items={FAMILY[2].feed} />} */}

        <ul className="mt-6 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {FAMILY.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </ul>
      </section>

      {/* 4. Rewards */}
      {/* <section>
        <Heading text="Pay bills, get" accent="rewarded" />

        <ul className="mt-6 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {REWARDS.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </ul>
        <p aria-hidden="true" className="small-body2 mt-4 flex items-center justify-center gap-2">
          Pay <ArrowRight className="size-4" /> Earn <ArrowRight className="size-4" /> Redeem
        </p>
      </section> */}
    </div>
  );
}