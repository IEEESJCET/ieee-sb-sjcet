import Image from "next/image";
import type { EventItem } from "@/config/events";
import { getSocietiesBySlugs } from "@/config/societies";

interface EventCardProps {
  event: EventItem;
  onSelect?: (event: EventItem) => void;
  variant?: "default" | "onDark";
  className?: string;
}

export default function EventCard({
  event,
  onSelect,
  variant = "default",
  className = "",
}: EventCardProps) {
  const societies = getSocietiesBySlugs(event.societies);
  const surfaceClasses =
    variant === "onDark"
      ? "bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15"
      : "";

  return (
    <article
      onClick={() => onSelect?.(event)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(event);
              }
            }
          : undefined
      }
      className={`w-full min-w-0 rounded-[10px] sm:rounded-[12px] lg:rounded-[14px] p-1.5 sm:p-2 lg:p-2.5 flex flex-col items-center justify-between shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:scale-[1.01] cursor-pointer ${surfaceClasses} ${className}`.trim()}
      style={
        variant === "default"
          ? {
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }
          : undefined
      }
    >
      {/* Inner Poster Container */}
      <div className="relative w-full aspect-square rounded-[8px] sm:rounded-[10px] lg:rounded-[12px] bg-[#060a1f] flex items-center justify-center shadow-sm overflow-hidden shrink-0">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.alt || event.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 360px"
            className="object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center">
            <span className="font-calsans text-black text-xs sm:text-base font-normal leading-snug select-none">
              {event.title}
            </span>
            <span className="font-sans text-neutral-500 text-[11px] mt-1 select-none">
              Click for details
            </span>
          </div>
        )}
      </div>

      {/* Caption Container */}
      <div className="w-full min-w-0 flex-1 flex flex-col items-center justify-center text-center px-1 sm:px-2 pt-2 pb-1 min-h-[44px] sm:min-h-[52px]">
        <p className="w-full font-calsans text-white text-xs sm:text-sm md:text-[15px] font-normal leading-snug tracking-tight text-center select-none break-words">
          {event.title}
        </p>
        {event.eventType && (
          <p className="w-full font-sans text-sky-200 text-[11px] sm:text-xs leading-snug text-center mt-0.5 line-clamp-2 break-words">
            {event.eventType}
          </p>
        )}
        {societies.length > 0 && (
          <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {societies.map((society) => (
              <span
                key={society.slug}
                className="inline-flex items-center gap-1 rounded-full bg-white/95 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[11px] font-sans font-semibold text-neutral-900 shadow-sm"
              >
                <Image
                  src={society.logo}
                  alt=""
                  width={society.logoWidth}
                  height={society.logoHeight}
                  unoptimized
                  className="h-2.5 sm:h-3 w-auto max-w-[28px] sm:max-w-[34px] object-contain shrink-0"
                />
                <span>{society.shortName}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
