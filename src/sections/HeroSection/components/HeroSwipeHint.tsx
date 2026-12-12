import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const HeroSwipeHint = () => {
  const { t } = useLanguage();
  return (
    <Reveal as="div" trigger="intro" variant="fade" duration={0.5} delay={0.6} className="text-white items-center flex flex-col gap-y-2 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
      <span className="text-xs block tracking-[3.6px] ltr:pl-[3.6px] leading-4 uppercase">
        {t("hero.swipe")}
      </span>
      <div className="animate-soft-bounce translate-y-[6.07107px] md:translate-y-[7.99287px]">
        <img
          src="https://c.animaapp.com/sYECYRLIChBJxO67a5WNpw/assets/icon-2.svg"
          alt=""
          className="h-5 w-5"
        />
      </div>
    </Reveal>
  );
};
