import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { ENQUIRY_EMAIL, LEGAL_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms for using the Viraj Agro Naturals website and sending enquiries.",
  path: "/terms",
});

const sections = [
  { heading: "About these terms", text: `These terms apply to your use of this website, which is run by ${LEGAL_NAME}. By using the website you accept them.` },
  { heading: "Our role", text: "We are an export trading company. We do not manufacture. Products are sourced from third-party manufacturers." },
  { heading: "Product information", text: "Product details and photos on this website are for general information. The specification agreed in writing for an order, and the Certificate of Analysis of the batch, are the final reference." },
  { heading: "Enquiries and orders", text: "Information on this website and replies to enquiries are not a binding offer. An order is confirmed only when both sides agree in writing on specification, quantity, price, payment, delivery terms and documents. Those written terms apply to the order." },
  { heading: "Import requirements", text: "Buyers should confirm the import, labelling and food-safety rules of the destination country and tell us which documents they need before ordering." },
  { heading: "Website content", text: "Please do not copy or reuse the text, logo or images on this website without our written permission." },
  { heading: "Links", text: "This website links to other services, such as WhatsApp and social media. We are not responsible for their content." },
  { heading: "Governing law", text: "These website terms are governed by the laws of India." },
  { heading: "Contact", text: `Questions about these terms: ${ENQUIRY_EMAIL}.` },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" subtitle="Terms for using this website and sending us enquiries." sections={sections} />;
}
