"use client";

export default function NestSection() {
  return (
    <section id="nest" className="scroll-mt-10 lg:scroll-mt-16">
      <div className="flex lg:flex-row flex-col gap-12 justify-between items-center">
        <div className="flex flex-col gap-12 text-center lg:text-left 
        w-full max-w-[320px] md:max-w-[680px] lg:max-w-[580px] xl:max-w-[700px] 
        mx-auto lg:mx-0">
          <h2 className="heading2 font-accent">
            Nest is a shared space<br />for you and your family,<br />where everyone can<br />manage finances
            <span className="text-primary-blue"> together</span>
          </h2>

          <div>
            <p className="small-heading1">Choose what you share</p>
            <p className="small-body1">
              Manage money in separate Nests,
              <br />
              <span className="font-accent text-primary-blue">solo or shared</span>
            </p>
          </div>
        </div>

        <img
          src="/nest_switch.gif"
          alt="Nest switching animation"
          className="w-[200px] md:w-[280px] lg:w-[280px] xl:w-[320px] object-cover shrink-0
          drop-shadow-[0_12px_24px_rgba(0,0,0,0.12)]
          "
        />
      </div>
    </section>
  );
}