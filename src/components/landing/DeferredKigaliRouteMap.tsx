"use client";

import dynamic from "next/dynamic";

const KigaliRouteMap = dynamic(
  () => import("@/components/landing/KigaliRouteMap"),
  {
    loading: () => (
      <div
        className="min-h-[540px] rounded-2xl sm:rounded-[2.25rem] bg-[#121218] border border-white/12 p-6 sm:p-10 flex items-center justify-center text-xs font-mono text-slate-500"
        aria-busy="true"
      >
        Loading Kigali Route Network Map…
      </div>
    ),
  },
);

export default function DeferredKigaliRouteMap() {
  return <KigaliRouteMap />;
}
