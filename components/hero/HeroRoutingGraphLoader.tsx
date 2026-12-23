"use client";

import dynamic from "next/dynamic";
import { HeroRoutingGraphFallback } from "@/components/hero/HeroRoutingGraphFallback";

/**
 * Dynamically imports the Three.js routing graph after initial paint so
 * hero typography, navigation, and CTA buttons load and become interactive first.
 */
const HeroRoutingGraphDynamic = dynamic(
  () => import("@/components/hero/HeroRoutingGraph").then((m) => m.HeroRoutingGraph),
  {
    ssr: false,
    loading: () => <HeroRoutingGraphFallback />,
  }
);

export function HeroRoutingGraphLoader() {
  return <HeroRoutingGraphDynamic />;
}
