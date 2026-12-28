"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import MovingList from "./MovingList";
import FamilyMoments from "./FamilyMoments";
import NestCoins from "./NestCoins";

// Use \n in text to choose where the second line starts
const FAMILY: CardProps[] = [
  {
    icon: "/nest/ic_bills.svg",
    title: "Bills & recharges",
    text: "Manage all your household bills like electricity, mobile recharge, insurance premium, and more in one place",
  },
  {
    icon: "/nest/ic_cc.svg",
    title: "Credit card bills",
    text: "Manage all your family’s credit card bills in one place, get timely reminders, so you never miss a due date",
  },
  {
    icon: "/nest/ic_ns.svg",
    title: "Nest safe",
    text: "Store important documents like insurance, health cards, so your family can access them when it matters most",
  },
  {
    icon: "/nest/ic_cr.svg",
    title: "Credit reports",
    text: "Track your family’s loans, credit scores and reports in one place to maintain your overall financial wellbeing",
  },
];

const REWARDS: CardProps[] = [
  { icon: "/nest/ic_coins.svg", title: "Earn Nest coins", text: "Get coins on every bill payment." },
  { icon: "/nest/ic_gc.svg", title: "Redeem for gift cards", text: "Turn your coins into gift cards." },
];

const CARD = "p-4 lg:p-6 rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white";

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

type CardProps = { icon: string; title: string; text: string };

function Card({ icon, title, text }: CardProps) {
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
  return (
    <section id="Offerings" className="w-full scroll-mt-10 lg:scroll-mt-16">
      <Heading text="For you & your" accent="family" />
      {/* <FamilyMoments /> */}

      <ul className="mt-6 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {FAMILY.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </ul>
    </section>
  );
}