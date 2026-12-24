import Nest from "@/components/sections/Nest";
import Offerings from "@/components/sections/Offerings";
import Partners from "@/components/sections/Partners";
import Hero from "@/components/sections/Hero";

export default function Main() {
  return (
    <main className="flex flex-col bg-white ">
      <Hero />
      <div className="site-container mx-auto w-full flex flex-col gap-20 lg:gap-32 py-20 lg:py-32">
        <Nest />
        <Offerings />
        <Partners />
      </div>
    </main>
  );
}
