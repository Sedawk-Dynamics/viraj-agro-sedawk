import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { ADDRESS, ENQUIRY_EMAIL, LEGAL_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Viraj Agro Naturals collects and uses the details you send through this website.",
  path: "/privacy-policy",
});

const sections = [
  { heading: "Who we are", text: `This website is run by ${LEGAL_NAME}, ${ADDRESS}.` },
  { heading: "What we collect", text: "When you send the enquiry form, we receive the details you enter: name, company, email, phone, region, country, state, product, quantity and message. If you contact us by phone, email or WhatsApp, we receive the details you share there." },
  { heading: "How we use it", text: "We use your details to reply to your enquiry, prepare quotes, send samples and carry out orders. We do not sell your details." },
  { heading: "Services we use", text: "The enquiry form is delivered to us by Web3Forms. The map in the footer is provided by Google Maps, which may receive your IP address and set cookies when it loads. The chat window gives automatic answers in your browser and does not send us your messages." },
  { heading: "Sharing", text: "We share details only where needed to handle your enquiry or order, for example with a manufacturer, laboratory, freight partner or authority, or where the law requires it." },
  { heading: "How long we keep it", text: "We keep enquiry and order details for as long as needed to handle them and to meet legal and accounting requirements." },
  { heading: "Your choices", text: `To see, correct or delete the details we hold about you, email ${ENQUIRY_EMAIL}.` },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" subtitle="How we collect and use the details you send us." sections={sections} />;
}
