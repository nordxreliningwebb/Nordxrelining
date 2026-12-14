export type LeadFormType = "kontakt" | "kalkylator" | "akut" | "rorspolning";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushLeadSubmitEvent(formType: LeadFormType): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "lead_submit",
    form_type: formType,
    page_path: window.location.pathname,
  });
}
