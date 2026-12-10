import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { HeroVideo } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";

export const HeroSection = () => {
  const { t } = useLanguage();
  return (
    <section className="relative items-center bg-stone-200 box-border caret-transparent flex justify-center h-screen h-[100svh] outline-[3px] overflow-hidden">
      <div className="absolute box-border caret-transparent outline-[3px] inset-0">
        <HeroVideo />
      </div>
      <div className="absolute bg-black/40 box-border caret-transparent outline-[3px] z-[1] inset-0"></div>
      <HeroTitle />
      <div className="pointer-events-none absolute bottom-6 inset-x-0 z-10 flex flex-col items-center gap-20 text-center md:bottom-8 md:gap-24">
        <Reveal
          as="p"
          trigger="intro"
          variant="up"
          duration={0.4}
          delay={0.45}
          className="w-full text-center text-white text-sm box-border caret-transparent tracking-[3.5px] px-4 ltr:pl-[calc(1rem+3.5px)] leading-5 outline-[3px] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] md:text-lg md:tracking-[4.5px] md:ltr:pl-[calc(1rem+4.5px)] md:leading-7"
        >
          {t("hero.date")}
        </Reveal>
        <HeroRsvpButton />
      </div>
    </section>
  );
};
