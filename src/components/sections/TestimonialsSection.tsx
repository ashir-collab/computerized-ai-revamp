"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import "swiper/css";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={
            i < count
              ? "fill-yellow-600 text-yellow-600 dark:fill-yellow-500 dark:text-yellow-500"
              : "fill-navy/10 text-navy/10 dark:fill-white/15 dark:text-white/15"
          }
        />
      ))}
    </div>
  );
}

function Avatar({ name, image }: { name: string; image?: string }) {
  if (image) {
    return (
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/60 bg-white p-1.5 shadow-sm dark:border-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-accent font-display text-lg font-bold text-navy">
      {initials}
    </div>
  );
}

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section
      id="reviews"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-background via-sky-50 to-white dark:from-background dark:via-ink-900 dark:to-ink-800 section-padding"
    >
      {/* soft floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { l: "12%", t: "20%", s: 8 },
          { l: "80%", t: "30%", s: 6 },
          { l: "25%", t: "70%", s: 10 },
          { l: "70%", t: "75%", s: 7 },
          { l: "50%", t: "12%", s: 5 },
        ].map((p, i) => (
          <span
            key={i}
            className="absolute animate-float rounded-full bg-accent/30"
            style={{
              left: p.l,
              top: p.t,
              width: p.s,
              height: p.s,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="container relative text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Testimonials
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
          Loved by teams worldwide
        </h2>
      </div>

      <div className="relative mx-auto mt-14 max-w-5xl px-4">
        {/* glow behind active card */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[28rem] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_70%)] blur-3xl" />

        <Swiper
          modules={[Autoplay]}
          className="testi-swiper !px-4"
          loop
          centeredSlides
          slidesPerView={1}
          spaceBetween={24}
          speed={600}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{ 768: { slidesPerView: 1.6 } }}
          onSwiper={(s) => setActive(s.realIndex)}
          onSlideChange={(s) => setActive(s.realIndex)}
          onBeforeInit={(s) => (swiperRef.current = s)}
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="relative mx-auto max-w-2xl rounded-3xl border border-white/60 bg-white/50 p-8 shadow-glass-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:p-10">
                <div className="flex items-center gap-4">
                  <Avatar name={t.name} image={t.image} />
                  <div className="text-left">
                    <p className="font-display font-bold text-navy dark:text-sky-50">{t.name}</p>
                    {t.link ? (
                      <a
                        href={t.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-navy-muted transition-colors hover:text-accent dark:text-slate-400"
                      >
                        {t.position}, {t.company}
                      </a>
                    ) : (
                      <p className="text-sm text-navy-muted dark:text-slate-400">
                        {t.position}, {t.company}
                      </p>
                    )}
                    <div className="mt-1.5">
                      <Stars  count={t.rating} />
                    </div>
                  </div>
                </div>
                {/* <Quote className="mb-5 text-accent/60" size={36} /> */}
                <p className=" mt-7 text-sm leading-relaxed text-navy-light dark:text-sky-100 sm:text-base">
                  “{t.review}”
                </p>
                
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            aria-label="Previous review"
            onClick={() => swiperRef.current?.slidePrev()}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-navy transition-all hover:scale-105 hover:bg-white/70 dark:text-sky-100 dark:hover:bg-white/[0.1]"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => swiperRef.current?.slideToLoop(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === active
                    ? "w-7 bg-gradient-to-r from-sky-400 to-accent"
                    : "w-2 bg-navy/20 hover:bg-navy/40 dark:bg-white/20 dark:hover:bg-white/40"
                )}
              />
            ))}
          </div>

          <button
            aria-label="Next review"
            onClick={() => swiperRef.current?.slideNext()}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-navy transition-all hover:scale-105 hover:bg-white/70 dark:text-sky-100 dark:hover:bg-white/[0.1]"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
