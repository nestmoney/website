import Nest from "@/components/sections/Nest";
import NestCoins from "@/components/sections/NestCoins";
import Offerings from "@/components/sections/Offerings";
import Partners from "@/components/sections/Partners";
import Savings from "@/components/sections/Savings";

export default function Main() {
  return (
    <main className="site-container py-20 lg:py-32 flex flex-col gap-20 lg:gap-32">
      <Nest />
      <Offerings />
      <NestCoins />
      <Savings />
      <Partners />
    </main>
  );
}