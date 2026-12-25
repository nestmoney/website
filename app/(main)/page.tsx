import Nest from "@/components/sections/Nest";
import Offerings from "@/components/sections/Offerings";
import Partners from "@/components/sections/Partners";
import Hero from "@/components/sections/Hero";

export default function Main() {
  return (
    <main className="flex flex-col bg-secondary">
      <Hero />
      <div className="bg-bg rounded-[32px] lg:rounded-[48px] py-20 lg:py-32">
        <div className="site-container mx-auto w-full flex flex-col gap-20 lg:gap-32">
          <Nest />
          <Offerings />
          <Partners />
        </div>
      </div>
    </main>
  );
}