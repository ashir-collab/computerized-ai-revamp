"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import { Button } from "@/components/ui/Button";
import { HERO_SLIDES } from "@/lib/constants";
import { scrollToSection } from "@/lib/scroll";

export default function HeroSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center overflow-hidden"
    >
      {/* Soft ambient glows behind everything */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute right-[8%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,194,255,0.35),transparent_65%)] blur-2xl" />
        <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_70%)] blur-2xl" />
      </div>

      <div className="container relative z-20 grid grid-cols-1 items-center gap-10 pt-28 lg:grid-cols-2 lg:pt-0">
        {/* Left — Swiper slider */}
        <div className="max-w-xl">
          <Swiper
            modules={[Autoplay, EffectFade]}
            className="hero-swiper"
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop
            speed={900}
            onSwiper={(s) => (swiperRef.current = s)}
            allowTouchMove
          >
            {HERO_SLIDES.map((slide) => (
              <SwiperSlide key={slide.title}>
                <div className="min-h-[360px]">
                  <span
                    className="hero-anim inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-light backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-200"
                    style={{ animationDelay: "0s" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {slide.eyebrow}
                  </span>

                  <h1
                    className="hero-anim mt-9 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-navy dark:text-sky-50 sm:text-5xl lg:text-6xl"
                    style={{ animationDelay: "0.1s" }}
                  >
                    {slide.title}
                  </h1>

                  <p
                    className="hero-anim mt-5 max-w-md text-sm leading-relaxed text-navy-muted dark:text-slate-400 sm:text-base"
                    style={{ animationDelay: "0.2s" }}
                  >
                    {slide.description}
                  </p>

                  <div
                    className="hero-anim mt-8 flex flex-wrap items-center gap-4"
                    style={{ animationDelay: "0.3s" }}
                  >
                    <Button
                      size="lg"
                      shimmer
                      onClick={() => scrollToSection("contact")}
                    >
                      {slide.cta}
                      <ArrowUpRight size={18} />
                    </Button>
                    <Button
                      size="lg"
                      variant="glass"
                      onClick={() => scrollToSection("services")}
                    >
                      Explore Services
                    </Button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Manual controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-navy transition-all hover:scale-105 hover:bg-white/60 dark:text-sky-100 dark:hover:bg-white/[0.1]"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-navy transition-all hover:scale-105 hover:bg-white/60 dark:text-sky-100 dark:hover:bg-white/[0.1]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right — globe lives in the fixed canvas behind this column */}
        <div className="relative hidden min-h-[480px] lg:block" aria-hidden />
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-navy/20 p-1.5 dark:border-white/20">
          <span className="h-2 w-1 animate-bounce rounded-full bg-navy/40 dark:bg-sky-300/60" />
        </div>
      </div>
    </section>
  );
}
