import Image from "next/image";
import Link from "next/link";

function Coins({ side }: { side: "l" | "r" }) {
  return (
    <Image
      // source
      src={`/coins-${side}.png`}
      alt=""
      width={671}
      height={586}
      loading="eager"
      unoptimized
      className={`coin-float pointer-events-none absolute inset-y-0 my-auto h-auto w-36 md:w-72 xl:w-80 ${side === "l" ? "left-0" : "right-0 hidden lg:block"
        }`}
      // offsets the right side so the two don't move in sync
      style={{ animationDelay: side === "r" ? "-2.5s" : undefined }}
    />
  );
}

export default function NestCoins() {
  return (
    <div>
      <h2 className="heading2 text-center">Get rewarded</h2>

      <section className="relative mt-6 lg:mt-12 h-36 md:h-60 flex items-center justify-start overflow-hidden
      rounded-[12px] md:rounded-[20px] border border-border bg-white [corner-shape:squircle] lg:justify-center">
        <style>{`
          @keyframes coin-float{from{transform:translateY(-6px)}to{transform:translateY(6px)}}
          .coin-float{animation:coin-float 2s ease-in-out infinite alternate}
          @media (prefers-reduced-motion:reduce){.coin-float{animation:none}}
        `}</style>

        <Coins side="l" />

        <div className="ml-36 flex flex-1 justify-center px-2 md:ml-72 lg:ml-0 lg:flex-none lg:px-0">
          <div className="text-start lg:text-center">
            <h3 className="banner-heading">
              Earn <span className="text-primary-blue">1%</span> Nest coins
              <br />
              on every bill payment
            </h3>

            <Link
              href="/coins"
              target="_blank"
              rel="noopener noreferrer"
              className="small-heading2 mt-2  md:mt-4 inline-block text-primary-blue underline underline-offset-4">
              Know more
            </Link>
          </div>
        </div>

        <Coins side="r" />
      </section>
    </div>
  );
}