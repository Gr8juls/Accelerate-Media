export interface InquiryData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;         // campaign objective
  campaignStartDate?: string;
  budget?: string;
  message: string;
  submissionDate?: string;
  leadStatus?: string;
}

export interface LeadProcessingResult {
  success: boolean;
  sheetsSaved: boolean;
  dbSaved: boolean;
  adminEmailSent: boolean;
  visitorEmailSent: boolean;
  message: string;
  error?: string;
}
