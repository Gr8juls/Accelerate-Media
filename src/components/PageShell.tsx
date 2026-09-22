"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadModal, { ModalMode } from "@/components/LeadModal";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export default function PageShell({ children }: { children: React.ReactNode }) {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("proposal");

  const handleOpen = (mode: ModalMode = "proposal") => {
    setModalMode(mode);
    setLeadModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex flex-col">
      <Navbar onRequestProposal={handleOpen} />
      <main className="flex-grow">{children}</main>
      <Footer onRequestProposal={handleOpen} />
      <LeadModal
        isOpen={leadModalOpen}
        initialMode={modalMode}
        onClose={() => setLeadModalOpen(false)}
      />
      <WhatsAppFloatingButton />
    </div>
  );
}
