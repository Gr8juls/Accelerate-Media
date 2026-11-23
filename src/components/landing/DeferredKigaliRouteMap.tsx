"use client";

import dynamic from "next/dynamic";
import ViewportDeferred from "@/components/common/ViewportDeferred";

const MAP_PLACEHOLDER = (
  <div
    className="min-h-[640px] rounded-2xl sm:rounded-[2.25rem] bg-[#121218] border border-white/12 p-6 sm:p-10 flex items-center justify-center text-xs font-mono text-slate-500"
    aria-busy="true"
  >
    Loading Kigali Route Network Map…
  </div>
);

const KigaliRouteMap = dynamic(
  () => import("@/components/landing/KigaliRouteMap"),
  {
    ssr: false,
    loading: () => MAP_PLACEHOLDER,
  },
);

export default function DeferredKigaliRouteMap() {
  return (
    <ViewportDeferred rootMargin="1200px 0px" fallback={MAP_PLACEHOLDER}>
      <KigaliRouteMap />
    </ViewportDeferred>
  );
}
