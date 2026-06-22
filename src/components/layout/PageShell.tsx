"use client";

import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import { LoadingProvider } from "@/components/providers/LoadingProvider";
import Loader from "@/components/layout/Loader";
import Navbar from "@/components/layout/Navbar";

// Lazy-load the R3F globe canvas (client-only, no SSR) so it never blocks
// first paint and is code-split from the main bundle.
const GlobeScene = dynamic(() => import("@/components/3d/GlobeScene"), {
  ssr: false,
});

/**
 * Client shell that hosts the loading context, loader overlay, navbar, and the
 * single fixed globe canvas, rendering the page sections beneath.
 */
export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <LoadingProvider>
        <Loader />
        <Navbar />
        <GlobeScene />
        {children}
      </LoadingProvider>
    </MotionConfig>
  );
}
