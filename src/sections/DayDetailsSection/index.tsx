import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import champagne from "@/assets/champagne.png";
import couplePhoto from "@/assets/couples-img.webp";
import { LocationCard } from "@/sections/DayDetailsSection/components/LocationCard";
import { LocationActions } from "@/sections/DayDetailsSection/components/LocationActions";

// The section's background is the couple photo's own khaki paper color, so the
// photo and everything under it read as one continuous surface.
export const DayDetailsSection = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-[#dfd3bc]">
      {/* Blend in: eases the countdown's brown into the photo's paper color. It sits above
          the photo (never on it) and overlaps the section above by 1px so no
          hairline shows. */}
      <div
        aria-hidden="true"
        className="-mt-px h-20 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #654b38 0%, #846e5a 25%, #a3917c 50%, #c3b39e 75%, #e2d6c0 100%)",
        }}
      ></div>

      <Reveal>
        <img src={couplePhoto} alt="" className="block w-full" />
      </Reveal>

      <div className="px-4 pb-12 md:pb-20">
        <Reveal>
          <div className="mx-auto mb-10 max-w-md text-center">
            <img src={champagne} alt="" className="mx-auto mb-10 mt-2 w-14 max-w-full md:w-16" />
            <h2 className="mb-3 font-classic_script_mn text-4xl leading-10 text-[#4a3728] md:text-6xl md:leading-[60px]">
              {t("day.title")}
            </h2>
            <p className="font-span text-sm uppercase leading-5 tracking-[1.4px] text-[#4a3728]/80">
              {t("day.subtitle")}
            </p>
          </div>
        </Reveal>
        <div className="mx-auto flex w-full max-w-md flex-col">
          <Reveal>
            <LocationCard />
          </Reveal>
          <Reveal delay={0.15}>
            <LocationActions />
          </Reveal>
        </div>
      </div>

      {/* Blend out: eases the khaki back into the cream of the sections below. */}
      <div
        aria-hidden="true"
        className="-mb-px h-20 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #dfd3bc 0%, #e4d9c5 25%, #e8dfce 50%, #ede5d6 75%, #f1ebdf 100%)",
        }}
      ></div>
    </section>
  );
};
