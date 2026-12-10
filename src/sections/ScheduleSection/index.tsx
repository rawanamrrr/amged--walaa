import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import monogram from "@/assets/monogram-aw.png";

const INK = "#4a3728";
const BROWN = "#654b38";

// Point on the clock face for a given hour (12 = top, 3 = right).
const polar = (hour: number, r: number) => {
  const a = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)] as const;
};

// The celebration runs from 3 PM to 7 PM, drawn as an arc on the clock.
const START_HOUR = 3;
const END_HOUR = 7;

const Time = ({ label, time }: { label: string; time: string }) => (
  <div className="text-center">
    <p className="mb-1 text-xs uppercase tracking-[3px] text-[#4a3728]/60">{label}</p>
    <p dir="ltr" className="text-4xl font-light leading-none md:text-5xl">
      {time}
    </p>
  </div>
);

export const ScheduleSection = () => {
  const { t } = useLanguage();
  const [x1, y1] = polar(START_HOUR, 78);
  const [x2, y2] = polar(END_HOUR, 78);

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
        <div className="mx-auto grid max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-8 font-span text-[#4a3728] md:max-w-3xl md:grid-cols-[1fr_auto_1fr] md:gap-12">
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="col-span-3 mx-auto h-52 w-52 md:order-2 md:col-span-1 md:h-60 md:w-60"
          >
            <circle cx="100" cy="100" r="92" fill="none" stroke={INK} strokeOpacity="0.25" />
            {Array.from({ length: 12 }, (_, i) => {
              const [ax, ay] = polar(i, 84);
              const [bx, by] = polar(i, 90);
              return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={INK} strokeOpacity="0.4" />;
            })}
            <path
              d={`M ${x1} ${y1} A 78 78 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke={BROWN}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={x1} cy={y1} r="5" fill={BROWN} />
            <circle cx={x2} cy={y2} r="5" fill={BROWN} />
            <image href={monogram} x="68" y="68" width="64" height="62" opacity="0.85" />
          </svg>

          <div className="md:order-1">
            <Time label={t("sch.startLabel")} time={t("sch.startTime")} />
          </div>

          {/* Phones only: the clock sits above, so a small connector joins the two times. */}
          <div aria-hidden="true" className="flex items-center self-end pb-[15px] text-[#654b38]/60 md:hidden">
            <span className="h-[5px] w-[5px] rounded-full bg-current"></span>
            <span className="h-px w-7 bg-current"></span>
            <span className="h-[5px] w-[5px] rounded-full bg-current"></span>
          </div>
          <div className="md:order-3">
            <Time label={t("sch.endLabel")} time={t("sch.endTime")} />
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-sm text-balance text-center font-span text-base leading-7 text-[#4a3728]/80">
          {t("sch.note")}
        </p>
      </Reveal>
    </section>
  );
};
