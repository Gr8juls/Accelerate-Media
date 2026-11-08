"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";

const FullSitePreview = dynamic(
  () => import("@/components/FullSitePreview"),
  {
    loading: () => <div className="min-h-screen bg-[#050810]" aria-hidden="true" />,
  },
);

export default function HomePageRouter({ phase1View }: { phase1View: ReactNode }) {
  const showFullSite = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("popstate", onStoreChange);
      return () => window.removeEventListener("popstate", onStoreChange);
    },
    () => {
      const params = new URLSearchParams(window.location.search);
      return (
        process.env.NEXT_PUBLIC_SITE_MODE === "full" ||
        params.get("preview") === "full" ||
        params.get("view") === "full" ||
        params.get("site") === "full"
      );
    },
    () => process.env.NEXT_PUBLIC_SITE_MODE === "full",
  );

  if (!showFullSite) {
    return phase1View;
  }

  return <FullSitePreview initialSiteMode="full" phase1View={phase1View} />;
}
