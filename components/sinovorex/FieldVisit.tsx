import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Eyebrow, PillInner, Reveal, SplitWords, pillCls, rvStyle } from "./lite";

/* Real photos from a market visit, linking to the full guide. Server-rendered. */
const GUIDE = "/guides/huaqiangbei-electronics-market";
const DIR = "/images/guides/huaqiangbei/";

const PHOTOS = [
  { file: "huaqiangbei-hq-mart.webp", w: 1500, h: 1092, alt: "Entrance to Huaqiang Electronic World (HQ-mart) on Huaqiang North Road, Shenzhen", label: "HQ-mart, Huaqiang North Road", span: "md:col-span-2 md:row-span-2" },
  { file: "huaqiangbei-robot-toys.webp", w: 1420, h: 893, alt: "Robot dog and robot cat toys on shelves at a Huaqiangbei stall", label: "Robot pet toys", span: "" },
  { file: "huaqiangbei-ev-chargers.webp", w: 1170, h: 1295, alt: "Wall-mounted EV home chargers on display in Huaqiangbei", label: "EV home chargers", span: "md:row-span-2" },
  { file: "huaqiangbei-lighting-stall.webp", w: 1280, h: 1600, alt: "A lighting stall in Huaqiangbei with lamps and LED products", label: "Lighting stalls", span: "" },
  { file: "huaqiangbei-connectors.webp", w: 1500, h: 931, alt: "Trays of electronic connectors and components at a Huaqiangbei counter", label: "Components and connectors", span: "md:col-span-2" },
  { file: "huaqiangbei-kids-camera.webp", w: 1000, h: 1045, alt: "Children's cameras on display at a Huaqiangbei gadget stall", label: "Kids' gadgets", span: "" },
];

export function FieldVisit() {
  return (
    <section id="from-the-market" aria-labelledby="from-the-market-h" className="cv-auto relative scroll-mt-24 bg-white px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[720px]">
            <Eyebrow>On the ground in China</Eyebrow>
            <h2 id="from-the-market-h" className="font-display text-[clamp(36px,5vw,68px)] font-medium leading-[0.95] tracking-[-0.045em] text-ink">
              <SplitWords text="Straight from the" />{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-flame"><SplitWords text="market floor." delay={0.15} /></span>
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[18px] leading-relaxed text-ink/75">
                Real photos from our visit to Huaqiangbei in Shenzhen, one of the world&apos;s biggest electronics markets. Here&apos;s what buyers can find there, from robot toys and EV chargers to lighting and components.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] text-ink/60">
                <MapPin size={14} className="text-flame" /> Huaqiangbei, Futian, Shenzhen
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} y={16}>
            <Link href={GUIDE} className={pillCls("dark")}>
              <PillInner icon={<ArrowUpRight size={18} />}>Read the market guide</PillInner>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4">
          {PHOTOS.map((p, i) => (
            <Link
              key={p.file}
              href={GUIDE}
              style={rvStyle(i * 0.06, 30)}
              className={`rv group relative overflow-hidden rounded-[24px] bg-paper ${p.span} ${i === 0 ? "col-span-2" : ""}`}
            >
              <Image
                src={DIR + p.file}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="h-full w-full object-cover transition-transform duration-700 ease-apple group-hover:scale-[1.04]"
              />
              <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />
              <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[13px] font-medium text-white md:bottom-4 md:left-4 md:right-4 md:text-[14px]">
                {p.label}
                <ArrowUpRight size={16} className="shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
