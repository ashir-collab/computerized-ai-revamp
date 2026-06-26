"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/constants";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, VIEWPORT } from "@/lib/animations";

const DumbbellScene = dynamic(
  () => import("@/components/3d/DumbbellScene"),
  { ssr: false }
);

type Product = (typeof PRODUCTS)[number];

function ProductVisual({ product }: { product: Product }) {
  const glow = (
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,194,255,0.4),transparent_70%)] blur-2xl" />
  );

  // if (product.visual === "dumbbell") {
  //   return (
  //     <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[560px]">
  //       {glow}
  //       <DumbbellScene />
  //     </div>
  //   );
  // }

  // Live site preview inside a browser-style frame
  return (
    <div className="relative h-[360px] w-full sm:h-[460px] lg:h-[520px]">
      {glow}
      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white/70 shadow-glow backdrop-blur dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex items-center gap-1.5 border-b border-navy/10 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.05]">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-3 truncate text-xs text-navy-muted dark:text-slate-400">
            {product.url}
          </span>
        </div>
        <iframe
          src={product.iframeUrl}
          title={`${product.name} preview`}
          loading="lazy"
          className="h-full w-full flex-1 bg-white"
        />
      </div>
    </div>
  );
}

function ProductBlock({ product, index }: { product: Product; index: number }) {
  const isReversed = index % 2 !== 0;

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
      {/* Visual */}
      <motion.div
        variants={index % 2 === 0 ? fadeLeft : fadeRight}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className={isReversed ? "lg:order-2" : "lg:order-1"}
      >
        <ProductVisual product={product} />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className={`relative z-10 lg:max-w-md ${isReversed ? "lg:order-1 lg:mr-auto" : "lg:order-2 lg:ml-auto"}`}
      >
        <motion.span
          variants={fadeRight}
          className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-light backdrop-blur dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-200"
        >
          {product.tagline}
        </motion.span>

        <motion.h3
          variants={fadeRight}
          className="mt-5 font-display text-4xl font-bold text-navy dark:text-sky-50 sm:text-5xl"
        >
          {product.name}
        </motion.h3>
        <motion.p
          variants={fadeRight}
          className="mt-4 text-base max-w-md text-navy-muted dark:text-slate-400"
        >
          {product.description}
        </motion.p>

        <motion.ul variants={fadeRight} className="mt-8 space-y-3">
          {product.features.map((f) => (
            <li key={f} className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-accent text-navy">
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="text-navy-light dark:text-sky-200">{f}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div variants={fadeRight} className="mt-9">
          <Button
            size="lg"
            shimmer
            onClick={() =>
              window.open(product.url, "_blank", "noopener,noreferrer")
            }
          >
            Visit {product.name}
            <ArrowUpRight size={18} />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section
      id="products"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-white via-sky-50 to-background dark:from-ink-800 dark:via-ink-900 dark:to-background section-padding"
    >
      {/* heading */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="container text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Our Products
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy dark:text-sky-50 sm:text-4xl">
          Software people love to use
        </h2>
      </motion.div>

      <div className="container mt-16 space-y-24 lg:space-y-32">
        {PRODUCTS.map((product, index) => (
          <ProductBlock key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
