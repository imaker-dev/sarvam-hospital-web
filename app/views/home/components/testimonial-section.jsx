"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Quote,
  Star,
} from "lucide-react";
import PageWrapper from "../../layouts/page-wrapper";
import SectionHeader from "../../layouts/section-header";

import "swiper/css";
import { GOOGLE_REVIEWS_URL } from "@/app/const";

/* ------------------------------------------------------------------ */
/* Centralized content. Pass `content` to override any key.            */
/* ------------------------------------------------------------------ */
const DEFAULT_CONTENT = {
  badge: "Testimonials",
  title: "Families trust us, and it shows in 4.9 stars",
  highlight: "4.9 stars",
  stats: {
    rating: 4.9,
    count: "950+",
    source: "Google reviews and counting",
  },
  reviews: [
    {
      rating: 5,
      quote:
        "From our first scan to the day we brought our daughter home, every doctor and nurse treated us like family. We always knew what was happening and why.",
      name: "Aarti Shah",
      role: "Mother of a newborn",
      avatar: "",
    },
    {
      rating: 5,
      quote:
        "Our son was unwell late at night and the emergency team saw him within minutes. Calm, kind and clear with us the whole time. We are grateful.",
      name: "Rohan Desai",
      role: "Father of a 4-year-old",
      avatar: "",
    },
    {
      rating: 5,
      quote:
        "After years of trying, the fertility team gave us a plan we could understand and trust. They celebrated with us when the good news came.",
      name: "Meera Patel",
      role: "Mother of twins",
      avatar: "",
    },
    {
      rating: 5,
      quote:
        "The pediatric ward feels designed for children, not just for treatment. My daughter was relaxed, and so were we.",
      name: "Kavita Joshi",
      role: "Mother of two",
      avatar: "",
    },
  ],
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500";

const pad = (n) => String(n).padStart(2, "0");

/* Stars with fractional fill (4.9 => last star 90% filled) */
function Stars({ value, size = "h-5 w-5" }) {
  const row = (cls) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${size} shrink-0 ${cls}`} aria-hidden />
    ));

  return (
    <div
      role="img"
      aria-label={`Rated ${value} out of 5`}
      className="relative inline-flex"
    >
      <div className="flex gap-1">{row("fill-white/20 text-white/20")}</div>
      <div
        className="absolute inset-y-0 left-0 flex gap-1 overflow-hidden"
        style={{ width: `${(value / 5) * 100}%` }}
      >
        {row("fill-primary-500 text-primary-500")}
      </div>
    </div>
  );
}

function Avatar({ src, name, className = "" }) {
  const initial = name.trim().charAt(0).toUpperCase();
  return src ? (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={`rounded-full object-cover ${className}`}
    />
  ) : (
    <span
      aria-hidden
      className={`grid place-items-center rounded-full bg-primary-100 font-semibold text-primary-500 ${className}`}
    >
      {initial}
    </span>
  );
}

export default function TestimonialSection({ content }) {
  const c = { ...DEFAULT_CONTENT, ...content };
  const total = c.reviews.length;
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);

  const navBtn = `grid h-11 w-11 place-items-center rounded-full bg-primary-500 text-white transition-colors hover:bg-white hover:text-secondary-500 ${focusRing}`;

  return (
    <PageWrapper
      as="section"
      className="bg-secondary-500"
      paddingY="py-16 sm:py-20 lg:py-24"
      containerClassName="mx-auto grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24"
    >
      {/* ---------- Content ---------- */}
      <div>
        <SectionHeader
          badge={c.badge}
          title={c.title}
          highlight={c.highlight}
          align="start"
          light
        />

        <div aria-hidden className="mb-8 h-px w-full bg-white/15 lg:mb-10" />

        {/* Rating hero (compact) */}
        <div className="flex items-center gap-5">
          <p className="text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl">
            {c.stats.rating.toFixed(1)}
          </p>
          <div aria-hidden className="h-12 w-px bg-white/15" />
          <div>
            <Stars value={c.stats.rating} size="h-5 w-5" />
            <p className="mt-1.5 text-sm text-white/75">
              Based on{" "}
              <span className="font-semibold text-white">{c.stats.count}</span>{" "}
              {c.stats.source}
            </p>
          </div>
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-400 transition-colors hover:text-white ${focusRing}`}
        >
          Read all {c.stats.count} reviews on Google
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      {/* ---------- Slider ---------- */}
      <div className="min-w-0">
        {/* Peek slider: the next review shows dimmed on the right.
            No autoHeight, so Swiper keeps every slide as tall as the longest. */}
        <Swiper
          modules={[A11y, Autoplay, Keyboard]}
          slidesPerView={1.12}
          spaceBetween={16}
          speed={600}
          rewind
          grabCursor
          autoplay={{
            delay: 5500,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          keyboard={{ enabled: true }}
          breakpoints={{ 640: { slidesPerView: 1.15, spaceBetween: 20 } }}
          a11y={{
            prevSlideMessage: "Previous review",
            nextSlideMessage: "Next review",
            slideLabelMessage: "Review {{index}} of {{slidesLength}}",
          }}
          onSwiper={(s) => (swiperRef.current = s)}
          onSlideChange={(s) => setActive(s.realIndex)}
          aria-label="Family reviews"
          className="!overflow-hidden"
        >
          {c.reviews.map((r) => (
            <SwiperSlide
              key={r.name}
              className="!h-auto transition-opacity duration-500 [&:not(.swiper-slide-active)]:opacity-40"
            >
              <figure className="flex h-full min-h-[19rem] flex-col rounded-3xl bg-white/10 p-6 ring-1 ring-white/10 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <Stars value={r.rating} size="h-[18px] w-[18px]" />
                  <Quote
                    className="h-9 w-9 shrink-0 fill-white/10 text-white/10"
                    aria-hidden
                  />
                </div>

                <blockquote className="mt-5 text-[1.0625rem] leading-[1.75] text-white sm:text-xl sm:leading-[1.7]">
                  {r.quote}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-3.5 pt-8">
                  <Avatar
                    src={r.avatar}
                    name={r.name}
                    className="h-12 w-12 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {r.name}
                    </p>
                    <p className="truncate text-sm text-white/70">{r.role}</p>
                  </div>

                  <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 sm:inline-flex">
                    <BadgeCheck
                      className="h-3.5 w-3.5 text-primary-400"
                      aria-hidden
                    />
                    Google review
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Footer: counter, progress bar, arrows */}
        <div className="mt-6 flex items-center gap-5">
          <p
            className="text-sm font-medium tabular-nums text-white/60"
            aria-hidden
          >
            <span className="text-white">{pad(active + 1)}</span> / {pad(total)}
          </p>

          <div
            aria-hidden
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15"
          >
            <div
              className="h-full rounded-full bg-primary-500 transition-[width] duration-500"
              style={{ width: `${((active + 1) / total) * 100}%` }}
            />
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => swiperRef.current?.slidePrev()}
              className={navBtn}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => swiperRef.current?.slideNext()}
              className={navBtn}
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
