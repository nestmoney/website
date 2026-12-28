import Image from "next/image";
import Link from "next/link";
import Bold from "@/components/Typography/Bold";
import NamedSection from "@/components/Typography/NamedSection";
import NamedSubSection from "@/components/Typography/NamedSubSection";

const card =
    "rounded-[12px] md:rounded-[20px] [corner-shape:squircle] border border-border bg-white p-4 md:p-6";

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
            className="coin-float pointer-events-none w-auto h-24 md:h-36 lg:h-64"
            style={{ animationDelay: side === "r" ? "-2.5s" : undefined }}
        />
    );
}

const CoinsPage = ({ isMobile = false }: { isMobile?: boolean }) => {
    return (
        <section className="w-full bg-bg">
            <style>{`
        @keyframes coin-float{from{transform:translateY(-4px)}to{transform:translateY(4px)}}
        .coin-float{animation:coin-float 2s ease-in-out infinite alternate}
        @media (prefers-reduced-motion:reduce){.coin-float{animation:none}}
      `}</style>

            <div className={`site-container flex flex-col gap-6 md:gap-12 ${isMobile ? 'pt-6 pb-12' : 'py-12'}`}>

                <div className={`${card} !p-0 flex items-center justify-between overflow-hidden`}>
                    <Coins side="l" />
                    <Image
                        src="/coinRight.png"
                        alt="Nest Coin value"
                        width={490}
                        height={600}
                        loading="eager"
                        className="h-auto w-16 md:w-36"
                    />
                    <Coins side="r" />
                </div>

                <div className="flex flex-col items-center text-center">
                    <p className="small-heading1 self-center rounded-full border border-border bg-white px-8 py-2">
                        1 Nest coin = ₹1
                    </p>

                    <h1 className="mt-4 lg:mt-8 small-heading1 font-accent font-medium text-primary-blue">
                        Earn together, redeem together
                    </h1>
                    <p className="small-body1">
                        Nest coins are credited to the Nest and are accessible to all members
                        of that Nest. So every coin earned gets used
                    </p>
                    <p className="small-heading1 mt-4 lg:mt-8">
                        Nest coins <span className="text-primary-blue">never</span> expire!
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
                    <div className={card}>
                        <NamedSection heading="Earn" className="small-heading1">
                            <NamedSubSection sl="1" className="small-body2">
                                1% of the transaction value as Nest coins, on every bill payment
                                and recharge. No limits!
                            </NamedSubSection>
                            <NamedSubSection sl="2" className="small-body2">
                                250 Nest coins on successfully creating a Nest
                            </NamedSubSection>
                            <NamedSubSection sl="3" className="small-body2">
                                250 Nest coins when a family member joins your Nest. Add or
                                invite your family to earn more
                            </NamedSubSection>
                        </NamedSection>
                    </div>

                    <div className={card}>
                        <NamedSection heading="Redeem" className="small-heading1">
                            <NamedSubSection sl="1" className="small-body2">
                                Get attractive discounts on Gift cards across 400+ top brands using Nest coins
                            </NamedSubSection>
                        </NamedSection>
                    </div>
                </div>

                <div className="flex flex-col gap-2 pt-4">
                    <p className="small-body2">
                        <Bold>Note:</Bold> Nest coins are earned on successfully completed
                        transactions on the platform. Nest coins are not credited on
                        transactions that fail, are reversed, refunded, cancelled, or
                        disputed. Reward rates, per-transaction caps and eligible transaction
                        types are as set out above
                    </p>
                    <p className="small-body2">
                        Refer to our{" "}
                        <Link
                            href={isMobile ? "/mobile/terms#coins" : "/terms#coins"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-primary-blue">
                            Terms of Use
                        </Link>{" "}
                        and{" "}
                        <Link
                            href={isMobile ? "/mobile/privacy" : "/privacy"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-primary-blue">
                            Privacy Policy
                        </Link>{" "}
                        for more details
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CoinsPage;