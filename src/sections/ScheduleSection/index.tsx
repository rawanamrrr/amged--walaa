import { Moon, Sun } from "lucide-react";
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
        <div className="mx-auto w-full max-w-md rounded-2xl bg-[#faf8f4] p-2.5 shadow-sm">
          <div className="rounded-xl border border-[#4a3728]/15 px-5 py-8 text-center font-span md:px-7">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-4">
              <div>
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1ebdf] text-[#654b38] ring-1 ring-[#4a3728]/10">
                  <Sun size={20} strokeWidth={1.6} />
                </span>
                <p className="mb-1 text-[11px] uppercase tracking-[1.6px] text-[#4a3728]/65">
                  {t("sch.startLabel")}
                </p>
                <p dir="ltr" className="text-2xl font-medium text-[#4a3728] md:text-3xl">
                  {t("sch.startTime")}
                </p>
              </div>

              <div aria-hidden="true" className="flex flex-col items-center gap-2 pt-3">
                <span className="rounded-full bg-[#654b38] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[1.2px] text-[#faf8f4]">
                  {t("sch.duration")}
                </span>
                <div className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4a3728]/30"></span>
                  <span className="w-10 border-t border-dashed border-[#4a3728]/35 md:w-14"></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4a3728]/30"></span>
                </div>
              </div>

              <div>
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#654b38] text-[#faf8f4] shadow-sm">
                  <Moon size={19} strokeWidth={1.6} />
                </span>
                <p className="mb-1 text-[11px] uppercase tracking-[1.6px] text-[#4a3728]/65">
                  {t("sch.endLabel")}
                </p>
                <p dir="ltr" className="text-2xl font-medium text-[#4a3728] md:text-3xl">
                  {t("sch.endTime")}
                </p>
              </div>
            </div>

            <p className="mx-auto mt-6 border-t border-[#4a3728]/10 pt-5 max-w-xs text-sm leading-6 text-[#4a3728]/75">
              {t("sch.note")}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
