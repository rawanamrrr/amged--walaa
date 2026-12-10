import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";

export const LocationCard = () => {
  const { t } = useLanguage();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="mx-auto w-full max-w-md rounded-xl bg-[#faf8f4] font-span px-5 pb-6 pt-8 text-center shadow-sm">
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e6e2d6] text-[#4a3728]">
        <MapPin size={24} strokeWidth={1.75} />
      </span>
      <h3 className="mb-2 text-2xl leading-8 text-[#4a3728]">{t("loc.title")}</h3>
      <p className="mb-1 text-lg leading-7 text-[#4a3728]">{t("venue.name")}</p>
      <p className="mb-2 text-sm leading-6 text-[#4a3728]/80">{t("venue.address")}</p>
      <p className="mb-5 flex items-center justify-center gap-2 text-sm text-[#4a3728]/80">
        <Clock size={14} />
        <span>{t("loc.hours")}</span>
      </p>
      <div className="relative h-44 w-full overflow-hidden rounded-lg bg-[#e6e2d6]">
        {!mapLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-[#e6e2d6]"
          />
        )}
        <iframe
          title="Hilton Pyramids Golf Hotel"
          src="https://www.google.com/maps?q=29.96154,31.04524&z=16&output=embed"
          loading="eager"
          onLoad={() => setMapLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
          className={`relative h-full w-full border-0 transition-opacity duration-300 ${mapLoaded ? "opacity-100" : "opacity-0"}`}
        ></iframe>
      </div>
    </div>
  );
};
