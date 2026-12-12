import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import monogram from "@/assets/monogram-aw.png";

const INK = "#4a3728";

// Point on the clock face for a given hour (12 = top, 3 = right).
const polar = (hour: number, r: number) => {
  const a = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)] as const;
};

export const ScheduleSection = () => {
  const { t } = useLanguage();

  return (
    <section className="box-border overflow-hidden bg-[#f1ebdf] px-4 pt-12 pb-16 md:pt-16 md:pb-24">
      <Reveal>
        <div className="mx-auto mb-10 max-w-screen-lg px-2 text-center">
          <h2 className="mb-3 font-classic_script_mn text-5xl leading-[48px] text-[#4a3728] md:text-6xl md:leading-[60px]">
            {t("sch.title")}
          </h2>
          <p className="text-sm uppercase leading-5 tracking-[1.4px] text-[#4a3728]/70">
            {t("sch.subtitle")}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mx-auto flex max-w-sm flex-col items-center font-span text-[#4a3728]">
          <svg viewBox="0 0 200 200" aria-hidden="true" className="mb-8 h-52 w-52 md:h-60 md:w-60">
            <circle cx="100" cy="100" r="92" fill="none" stroke={INK} strokeOpacity="0.25" />
            {Array.from({ length: 12 }, (_, i) => {
              const [ax, ay] = polar(i, 84);
              const [bx, by] = polar(i, 90);
              // The 3 o'clock tick marks the start time, so it is drawn darker and heavier.
              const isStart = i === 3;
              return (
                <line
                  key={i}
                  x1={ax}
                  y1={ay}
                  x2={bx}
                  y2={by}
                  stroke={INK}
                  strokeOpacity={isStart ? 1 : 0.4}
                  strokeWidth={isStart ? 2 : 1}
                />
              );
            })}
            <image href={monogram} x="68" y="68" width="64" height="62" opacity="0.85" />
          </svg>

          <p className="mb-1 text-xs uppercase tracking-[3px] text-[#4a3728]/60">{t("sch.startLabel")}</p>
          <p dir="ltr" className="text-4xl font-light leading-none md:text-5xl">
            {t("sch.startTime")}
          </p>
        </div>

        <p className="mx-auto mt-10 max-w-sm text-balance text-center font-span text-base leading-7 text-[#4a3728]/80">
          {t("sch.note")}
        </p>
      </Reveal>
    </section>
  );
};
