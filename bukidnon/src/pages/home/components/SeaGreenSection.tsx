import greenCoffeeElement from "@/assets/seagreen-coffee-element-green.png";
import orangeElement from "@/assets/seagreen-element-orange.png";
import seaGreenCoffeeLogo from "@/assets/SEA-GREEN-coffee-logo.png";
import seaGreenLogo from "@/assets/SEAGREEN-logo.png";

export default function SeaGreenSection() {
  return (
    <section
      id="sea-green"
      className="relative min-h-screen overflow-hidden bg-[#f9f4e1]"
    >
      <img
        src={greenCoffeeElement}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 
         h-[120%] w-auto max-w-none 
         -translate-x-1/2 -translate-y-1/2 
         opacity-75 lg:opacity-75"
      />

      <img
        src={greenCoffeeElement}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-7rem] top-[-5rem] w-[15rem] max-w-none rotate-[165deg] opacity-25 sm:right-[-6rem] sm:top-[-4rem] sm:w-[18rem] lg:right-[-4rem] lg:top-[-3rem] lg:w-[24rem] lg:opacity-18"
      />

      <img
        src={orangeElement}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 
         h-[175vh] w-[190vw] max-w-none object-contain opacity-95
         -translate-x-1/2 -translate-y-[18%]
         sm:left-auto sm:right-0 sm:h-auto sm:w-[74%] sm:translate-x-[24%] sm:-translate-y-1/2
         lg:w-[100%]"
      />

      <div className="container relative z-10 mx-auto flex min-h-screen flex-col px-4 sm:px-6 py-12 md:px-8 md:py-14">
        <div className="grid flex-1 items-start lg:grid-cols-[0.95fr,1.05fr]">
          <div className="hidden lg:block" aria-hidden="true"></div>

          <div className="pt-10 lg:max-w-[52rem] lg:pl-2 lg:pr-10 lg:pt-16">
            <div className="mb-10 flex items-center justify-center gap-5 lg:justify-start">
              <img
                src={seaGreenCoffeeLogo}
                alt="SEA Green Coffee logo"
                className="h-24 w-auto object-contain sm:h-28 lg:h-[280px]"
              />
              <img
                src={seaGreenLogo}
                alt="SEA Green logo"
                className="h-24 w-auto object-contain sm:h-28 lg:h-[280px]"
              />
            </div>

            <div className="sea-green-poster-copy">
              <p className="text-center text-base sm:text-xl italic text-[#fff7ea] md:text-2xl lg:text-left">
                (South East Asia)
              </p>

              <h2 className="mt-2 text-center text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] text-[#fff9ef] lg:text-left">
                <span className="block italic">SEA Green</span>
                <span className="block">Coffee Competition</span>
              </h2>

              <p className="mt-6 text-center text-xl sm:text-2xl leading-tight text-[#fff5e7] md:text-3xl lg:text-left">
                Philippines National Round &amp; Coffee Festival
              </p>
            </div>

            <div className="mt-10 flex justify-center lg:justify-start">
              <a
                href="#feature-events"
                className="mt-12 inline-flex items-center gap-3 rounded-full bg-[#7c9c68] px-8 py-4 text-lg font-bold uppercase tracking-[0.18em] text-white shadow-[0_18px_40px_rgba(200,94,48,0.24)] transition-all duration-300 hover:scale-105 hover:bg-orange-600"
              >
                <span className="sm:hidden">More SEA Green</span>
                <span className="hidden sm:inline">
                  {" "}
                  More about SEA Green Competition
                </span>
                <i className="ri-arrow-right-up-line text-base"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
