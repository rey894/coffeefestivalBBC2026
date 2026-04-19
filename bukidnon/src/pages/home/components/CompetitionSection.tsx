import { useEffect, useCallback, useRef, useState } from 'react';
import featFincaBeans from "@/assets/feat-finca-beans.jpg";
import compLatte from "@/assets/competition-latte.webp";
import compBrew from "@/assets/competition-brew.webp";
import bcfLogoBrown from "@/assets/BCF-logo-brown.png";
import seaGreenCoffeeLogo from "@/assets/SEA-GREEN-coffee-logo.png";
import seaGreenLogo from "@/assets/SEAGREEN-logo.png";
import seagreenOrangeElement from "@/assets/seagreen-element-orange.png";
import iconCert from "@/assets/icon-CERT.svg";
import iconKit from "@/assets/icon-KIT.svg";
import iconMeal from "@/assets/icon-MEAL.svg";
import iconSnack from "@/assets/icon-SNACK.svg";

type CompetitionScheduleMeta = {
  time: string;
  dayLabel: string;
  dateLabel: string;
  slotsLabel: string;
};

type CompetitionCTA = {
  mechanics: string;
  cta: string;
};

type CompetitionItem = {
  variant?: "default" | "sea-green";
  eyebrow: string;
  title: string;
  description: string;
  tagline?: string;
  inclusions?: string[];
  highlights?: string[];
  posterEyebrow?: string;
  posterTitlePrimary?: string;
  posterTitleSecondary?: string;
  posterSubtitle?: string;
  imageSrc: string;
  imageAlt: string;
  imagePositionClassName?: string;
  overlayClassName: string;
  accentClassName: string;
  accentTextClassName: string;
  icon: string;
  schedule: CompetitionScheduleMeta;
  cta: CompetitionCTA;
  guidelinesPdf?: string;
  guidelinesImages?: string[];
};

const competitionItems: CompetitionItem[] = [
  {
    eyebrow: "Brewers Cup",
    title: "Bukidnon Coffee Festival Brewers Cup: Origins",
    description:
      "A brewing competition that celebrates the journey of coffee from farm to cup, featuring beans from Philippine farmers and the stories behind every harvest.",
    tagline: "Honor the Origin: Every brew tells a farmer's story",
    inclusions: [
      "1 Meal",
      "1 Snack",
      "Participants Kit (Bag, Cupping Spoon, T-shirt, Small Bukidnon Coffee Festival Token)",
      "Certificate",
    ],
    imageSrc: compBrew,
    imageAlt: "Bukidnon mountain coffee landscape",
    imagePositionClassName: "object-center",
    overlayClassName:
      "bg-gradient-to-t from-[#1b2618] via-[#1b2618]/80 to-[#1b2618]/15",
    accentClassName: "bg-orange-50 border-orange-100",
    accentTextClassName: "text-orange-700",
    icon: "ri-goblet-line",
    schedule: {
      time: "1:00 PM",
      dayLabel: "Day 1 · Friday",
      dateLabel: "May 29, 2026",
      slotsLabel: "30 Slots",
    },
    cta: { mechanics: "", cta: "" },
    guidelinesPdf: "/guidelines/brewers-cup-guidelines.pdf",
    guidelinesImages: [
      "/guidelines/images/brewers-cup-1.jpg",
      "/guidelines/images/brewers-cup-2.jpg",
      "/guidelines/images/brewers-cup-3.jpg",
      "/guidelines/images/brewers-cup-4.jpg",
    ],
  },
  {
    eyebrow: "Latte Art",
    title: "Bukidnon Latte Art Throwdown: Roots & Creations",
    description:
      "A high-energy latte art competition where baristas showcase technical precision and create a signature design inspired by the landscapes and culture of Bukidnon.",
    tagline: "From clean pours to creative roots",
    inclusions: [
      "1 Meal",
      "1 Snack",
      "Participants Kit (Bag, Cupping Spoon, T-shirt, Small Bukidnon Coffee Festival Token)",
      "Certificate",
    ],
    imageSrc: compLatte,
    imageAlt: "Coffee worker with Bukidnon harvest",
    imagePositionClassName: "object-center",
    overlayClassName:
      "bg-gradient-to-t from-[#382115] via-[#382115]/80 to-[#382115]/10",
    accentClassName: "bg-amber-50 border-amber-100",
    accentTextClassName: "text-amber-700",
    icon: "ri-cup-line",
    schedule: {
      time: "8:00 AM",
      dayLabel: "Day 2 · Saturday",
      dateLabel: "May 30, 2026",
      slotsLabel: "32 Slots",
    },
    cta: { mechanics: "", cta: "" },
    guidelinesPdf: "/guidelines/latte-art-guidelines.pdf",
    guidelinesImages: [
      "/guidelines/images/latte-art-1.jpg",
      "/guidelines/images/latte-art-2.jpg",
      "/guidelines/images/latte-art-3.jpg",
    ],
  },
  {
    eyebrow: "National Round",
    title: "SEA Green Coffee Competition (Philippine National Round)",
    description:
      "The National Rounds are where we sample and grade the top 10 Arabica, Robusta, and Liberica/Excelsa coffees from countries around Southeast Asia. Selected coffees then compete in the SEA Green International Competition Round in Vietnam on August 2026.",
    highlights: ["Arabica", "Robusta", "Liberica/Excelsa"],
    variant: "sea-green",
    posterEyebrow: "(South East Asia)",
    posterTitlePrimary: "SEA Green",
    posterTitleSecondary: "Coffee Competition",
    posterSubtitle: "Philippines National Round",
    imageSrc: featFincaBeans,
    imageAlt: "Coffee beans prepared for competition grading",
    imagePositionClassName: "object-center",
    overlayClassName:
      "bg-gradient-to-t from-[#7c3b22]/90 via-[#df7d4f]/68 to-[#f2b486]/20",
    accentClassName: "bg-forest-50 border-forest-100",
    accentTextClassName: "text-forest-700",
    icon: "ri-award-line",
    schedule: {
      time: "9:00 AM",
      dayLabel: "Day 3 · Sunday",
      dateLabel: "May 31, 2026",
      slotsLabel: "Top 10 Entries",
    },
    cta: { mechanics: "", cta: "" },
  },
];

const inclusionIconMap: Record<string, string> = {
  "1 Meal": iconMeal,
  "1 Snack": iconSnack,
  "Participants Kit (Bag, Cupping Spoon, T-shirt, Small Bukidnon Coffee Festival Token)":
    iconKit,
  Certificate: iconCert,
};

// ── Guidelines Modal ──────────────────────────────────────
type GuidelinesState = { images: string[]; pdfUrl: string; title: string } | null;

function GuidelinesModal({
  guidelines,
  onClose,
}: {
  guidelines: GuidelinesState;
  onClose: () => void;
}) {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!guidelines) return;
    if (galleryRef.current) galleryRef.current.scrollTop = 0;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [guidelines, onClose]);

  if (!guidelines) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-5 md:p-8"
      style={{ backgroundColor: "rgba(10,26,15,0.72)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Competition Guidelines"
    >
      <div
        className="flex w-full max-w-3xl flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.3)]"
        style={{ height: "90vh" }}
      >
        {/* Header */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-forest-100/40 px-7 py-5">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-sage-600">
              Competition Guidelines
            </p>
            <h2 className="mt-1 font-display text-lg leading-snug text-forest-700">
              {guidelines.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-500 transition-colors hover:bg-forest-100 hover:text-forest-700"
            aria-label="Close guidelines"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        {/* Image gallery */}
        <div
          ref={galleryRef}

          className="flex flex-1 flex-col gap-1.5 overflow-y-auto bg-[#1a1a1a] p-1.5"
        >
          {guidelines.images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Guidelines page ${i + 1}`}
              className="block w-full rounded-sm shadow-md"
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-shrink-0 items-center justify-end gap-3 border-t border-forest-100/40 px-7 py-4">
          <a
            href={guidelines.pdfUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border-2 border-forest-600 px-5 py-2 text-sm font-bold uppercase tracking-[0.12em] text-forest-700 transition-all hover:bg-forest-600 hover:text-white"
          >
            <i className="ri-download-line"></i> Download PDF
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center rounded-full bg-orange-500 px-5 py-2 text-sm font-bold uppercase tracking-[0.12em] text-white transition-all hover:bg-orange-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Competition Card ──────────────────────────────────────
function CompetitionCard({
  item,
  onViewGuidelines,
}: {
  item: CompetitionItem;
  onViewGuidelines?: () => void;
}) {
  const isSeaGreenCard = item.variant === "sea-green";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 shadow-[0_26px_60px_rgba(90,56,33,0.08)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
      <div className="relative h-48 sm:h-72 md:h-[24rem] overflow-hidden">
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.imagePositionClassName ?? "object-center"}`}
        />
        <div
          className={`absolute inset-0 ${item.overlayClassName}`}
          aria-hidden="true"
        ></div>
        {isSeaGreenCard && (
          <img
            src={seagreenOrangeElement}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-auto w-[150%] max-w-none -translate-y-[80%] object-contain opacity-90"
          />
        )}

        <div className="relative flex h-full flex-col p-4 sm:p-7">
          {isSeaGreenCard ? (
            <div className="sea-green-poster-copy max-w-[95%] text-[#fff7ea]">
              <div className="mb-5 flex items-center gap-4">
                <img
                  src={seaGreenCoffeeLogo}
                  alt="SEA Green Coffee logo"
                  className="h-14 w-auto object-contain"
                />
                <img
                  src={seaGreenLogo}
                  alt="SEA Green logo"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-lg italic leading-none md:text-xl">
                {item.posterEyebrow}
              </p>
              <h3 className="mt-4 text-[clamp(2.15rem,4.3vw,3.8rem)] leading-[0.84]">
                <span className="block italic">{item.posterTitlePrimary}</span>
                <span className="block">{item.posterTitleSecondary}</span>
              </h3>
              <p className="mt-5 text-xl leading-tight md:text-[1.8rem]">
                {item.posterSubtitle}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-[85%]">
                  <img
                    src={bcfLogoBrown}
                    alt="Bukidnon Coffee Festival"
                    className="mb-5 h-12 w-auto object-contain brightness-0 invert"
                  />
                  <span className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-tight text-white md:text-[2rem]">
                    {item.title}
                  </h3>
                </div>
                <div
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/12 text-white backdrop-blur-sm"
                  aria-hidden="true"
                >
                  <i className={`${item.icon} text-xl`}></i>
                </div>
              </div>
              <p className="mt-auto pt-8 max-w-xl text-base leading-relaxed text-white">
                {item.description}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-7">
        <div className="mb-2 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full border border-sage-200 bg-sage-50 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-700">
            {item.schedule.dayLabel}
          </span>
          <span className="inline-flex items-center rounded-full border border-brown-200 bg-brown-50 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brown-600">
            {item.schedule.dateLabel}
          </span>
          <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-orange-700">
            {item.schedule.time}
          </span>
          <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-amber-700">
            {item.schedule.slotsLabel}
          </span>
        </div>

        {isSeaGreenCard && (
          <p className="text-base leading-relaxed text-brown-600">
            {item.description}
          </p>
        )}

        {item.tagline && (
          <div className={`rounded-[1.5rem] border px-5 py-4 ${item.accentClassName} mt-6`}>
            <p className="mt-2 font-display text-2xl italic leading-tight text-forest-700">
              "{item.tagline}"
            </p>
          </div>
        )}

        {item.inclusions && (
          <div className="mt-6">
            <div className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brown-400">
              Inclusion
            </div>
            <ul className="mt-4 space-y-3">
              {item.inclusions.map((inclusion) => {
                const iconSrc = inclusionIconMap[inclusion];
                return (
                  <li
                    key={inclusion}
                    className="flex items-start gap-4 text-[0.95rem] leading-relaxed text-brown-600 md:text-base"
                  >
                    <span
                      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[1.1rem] border ${item.accentClassName}`}
                    >
                      {iconSrc ? (
                        <img
                          src={iconSrc}
                          alt=""
                          aria-hidden="true"
                          className="h-6 w-6 object-contain"
                        />
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                      )}
                    </span>
                    <span className="pt-1.5">{inclusion}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {item.highlights && (
          <div className="mt-6">
            <div className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-brown-400">
              Coffee Categories
            </div>
            <div className="mt-4 grid gap-3">
              {item.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className={`w-full rounded-[1.25rem] border px-5 py-5 text-left shadow-sm ${item.accentClassName} ${item.accentTextClassName}`}
                >
                  <div className="mt-3 font-display text-3xl leading-none">
                    {highlight}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          {item.guidelinesImages ? (
            <button
              type="button"
              onClick={onViewGuidelines}
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-forest-600 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-forest-700 transition-all duration-300 hover:bg-forest-600 hover:text-white sm:flex-1"
            >
              View Guidelines
            </button>
          ) : null}
          {isSeaGreenCard ? (
            <a
              href="https://www.facebook.com/share/p/1HsoMjagcw/"
              className="inline-flex w-full items-center justify-center rounded-full bg-forest-600 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600 sm:flex-1"
            >
              Submit Entry
            </a>
          ) : (
            <a
              href="https://coffee.bukidnon.biz/register"
              className="inline-flex w-full items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:scale-105 hover:bg-orange-600 sm:flex-1"
            >
              Register
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Section ───────────────────────────────────────────────
export default function CompetitionSection() {
  const [guidelines, setGuidelines] = useState<GuidelinesState>(null);

  const openGuidelines = useCallback((item: CompetitionItem) => {
    if (!item.guidelinesImages || !item.guidelinesPdf) return;
    setGuidelines({ images: item.guidelinesImages, pdfUrl: item.guidelinesPdf, title: item.title });
  }, []);

  const closeGuidelines = useCallback(() => setGuidelines(null), []);

  return (
    <>
      <GuidelinesModal guidelines={guidelines} onClose={closeGuidelines} />

      <section
        id="feature-events"
        className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(224,120,72,0.14),_transparent_40%),linear-gradient(180deg,_#fffdf8_0%,_#f8f0db_100%)] pb-28 pt-24 md:pb-36"
      >
        <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="h-px w-10 bg-orange-500"></div>
              <span className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">
                Feature Events
              </span>
              <div className="h-px w-10 bg-orange-500"></div>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-forest-700 md:text-5xl">
              Coffee Competitions
            </h2>

            <p className="mt-4 text-base leading-relaxed text-brown-500 md:text-lg">
              Three featured stages for brewers, baristas, and green coffee
              champions, each designed to celebrate the people, craft, and origin
              stories behind every cup.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {competitionItems.map((item) => (
              <CompetitionCard
                key={item.title}
                item={item}
                onViewGuidelines={
                  item.guidelinesImages
                    ? () => openGuidelines(item)
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
