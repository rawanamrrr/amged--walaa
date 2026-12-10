import { Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const ScheduleSection = () => {
  const { t } = useLanguage();
  return (
    <section className="box-border overflow-hidden bg-[#f1ebdf] px-4 pt-16 pb-16 md:pt-24 md:pb-24">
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
        <div className="mx-auto w-full max-w-md rounded-xl bg-[#faf8f4] px-4 py-8 text-center font-span shadow-sm sm:px-6">
          <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e6e2d6] text-[#4a3728]">
            <Clock size={24} strokeWidth={1.75} />
          </span>

          <div className="mx-auto mb-5 grid max-w-xs grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div>
              <p className="mb-1 text-xs uppercase tracking-[1.4px] text-[#4a3728]/70">
                {t("sch.startLabel")}
              </p>
              <p dir="ltr" className="text-2xl font-medium text-[#4a3728]">
                {t("sch.startTime")}
              </p>
            </div>

            <span aria-hidden="true" className="h-10 w-px bg-[#4a3728]/15"></span>

            <div>
              <p className="mb-1 text-xs uppercase tracking-[1.4px] text-[#4a3728]/70">
                {t("sch.endLabel")}
              </p>
              <p dir="ltr" className="text-2xl font-medium text-[#4a3728]">
                {t("sch.endTime")}
              </p>
            </div>
          </div>

          <p className="whitespace-nowrap text-[11px] font-bold leading-5 text-[#4a3728]/90 sm:text-xs md:text-sm">
            {t("sch.note")}
          </p>
        </div>
      </Reveal>
    </section>
  );
};
