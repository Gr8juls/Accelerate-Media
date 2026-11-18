"use client";
import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { ModalMode } from "@/components/common/LeadModal";

const LeadModal = dynamic(() => import("@/components/common/LeadModal"), {
  ssr: false,
});

const WhatsAppFloatingButton = dynamic(
  () => import("@/components/common/WhatsAppFloatingButton"),
  { ssr: false }
);

export default function PageShell({ children }: { children: React.ReactNode }) {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("proposal");

  const handleOpen = useCallback((mode: ModalMode = "proposal") => {
    setModalMode(mode);
    setLeadModalOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setLeadModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex flex-col overflow-x-clip">
      <Navbar onRequestProposal={handleOpen} />
      <main className="flex-grow">{children}</main>
      <Footer onRequestProposal={handleOpen} />
      {leadModalOpen && (
        <LeadModal
          key={modalMode}
          isOpen={leadModalOpen}
          initialMode={modalMode}
          onClose={handleClose}
        />
      )}
      <WhatsAppFloatingButton />
    </div>
  );
}
