import type { Metadata } from "next";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin/auth";
import {
  AdminInquiryRecord,
  listAllInquiries,
} from "@/lib/leads/leadRepository";

export const metadata: Metadata = {
  title: "Client Leads Portal",
  description: "Private lead and campaign inquiry management portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();

  let dbConnected = false;
  let inquiries: AdminInquiryRecord[] = [];

  if (authenticated) {
    const result = await listAllInquiries();
    dbConnected = result.dbConnected;
    inquiries = result.inquiries;
  }

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      isConfigured={configured}
      initialDbConnected={dbConnected}
      initialInquiries={inquiries}
    />
  );
}
