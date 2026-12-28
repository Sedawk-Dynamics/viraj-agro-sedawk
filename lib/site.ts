// ---------------------------------------------------------------------------
// Company details used across the whole site. Edit this file only.
//
// Anything left as "" is hidden on the website until it is filled in, so
// visitors never see a blank. Fill in real, confirmed values only.
// ---------------------------------------------------------------------------

export const SITE_URL = "https://www.virajagronaturals.com";
export const SITE_NAME = "Viraj Agro Naturals";
export const LEGAL_NAME = "Viraj Agro Naturals Pvt. Ltd.";

export const PHONE = "+91 8737958006";
export const PHONE_HREF = "tel:+918737958006";
export const WHATSAPP_HREF = "https://wa.me/918737958006";
export const ADDRESS = "EWS 429 A Double Storey, Barra 2, Kanpur, Uttar Pradesh, India";

// Change to "virajagronaturals.com" once every mailbox below works on .com:
// enquiry@, export@, tarun@, director@
const EMAIL_DOMAIN: string = "virajagronaturals.in";
export const email = (mailbox: string) => `${mailbox}@${EMAIL_DOMAIN}`;
export const ENQUIRY_EMAIL = email("enquiry");
export const EXPORT_EMAIL = email("export");

// Copy the GSTIN from the GST portal: 15 characters, starting with 09 for UP.
export const IEC: string = "";
export const GSTIN: string = "";
export const CIN: string = "";

export const registrations = [
  { label: "IEC", value: IEC },
  { label: "GSTIN", value: GSTIN },
  { label: "CIN", value: CIN },
].filter((r) => r.value);

// Set to true only if an accredited lab report really is provided for EVERY
// batch. Turns on all the lines marked "(only if true)" in the change list.
export const LAB_REPORT_EVERY_BATCH: boolean = false;

// Trade terms
export const MOQ_KG: string = ""; // e.g. "500"
export const SHIPPING_PORT: string = ""; // e.g. "Mundra"
export const SAMPLE_COST: "" | "paid" | "free" = "" as "" | "paid" | "free";
export const PAYMENT_TERMS: string = "";
export const LEAD_TIME_DAYS: string = "";

// Add only after signing with the supplier, holding a copy of the certificate
// and having their permission. e.g. ["FSSAI: 1234...", "GMP: ..."]
export const PARTNER_CERTIFICATIONS: string[] = [];

export type Person = {
  name: string;
  role: string;
  experience: string; // one real line
  photo: string; // e.g. "/images/team/founder.jpg"
  linkedin: string;
  email: string;
};

// Replace the names with full names.
export const founder: Person = {
  name: "Tarun",
  role: "Founder and CEO",
  experience: "",
  photo: "",
  linkedin: "",
  email: email("tarun"),
};

export const coFounder: Person = {
  name: "Raj Kumari",
  role: "Co-Founder and Director",
  experience: "",
  photo: "",
  linkedin: "",
  email: email("director"),
};
