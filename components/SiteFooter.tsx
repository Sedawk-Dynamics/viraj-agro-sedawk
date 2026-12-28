import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook, WhatsApp } from "./Icons";
import { ADDRESS, ENQUIRY_EMAIL, LEGAL_NAME, PARTNER_CERTIFICATIONS, PHONE, PHONE_HREF, registrations, WHATSAPP_HREF } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "For Bulk Buyers", href: "/#bulk" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer id="footer" className="bg-brand-deep text-white/80">
      <div className="mx-auto max-w-[1200px] px-5 py-[54px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10">
        {/* Brand */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="Viraj Agro Naturals" className="h-12 w-auto brightness-0 invert" />
          <p className="text-[0.85rem] mt-4 text-white/70 leading-relaxed">
            Moringa sourcing and export from India.
          </p>
          <div className="flex gap-3 mt-5">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/virajnaturals/", label: "Facebook", color: "#1877F2" },
              { Icon: Instagram, href: "https://www.instagram.com/virajagronaturals/", label: "Instagram", color: "#E4405F" },
              { Icon: Linkedin, href: "https://www.linkedin.com/company/viraj-agro-naturals-private-limited", label: "LinkedIn", color: "#0A66C2" },
              { Icon: WhatsApp, href: WHATSAPP_HREF, label: "WhatsApp", color: "#25D366" },
            ].map(({ Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-110 hover:shadow"
                style={{ color }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white text-base font-bold mb-[18px]">Quick Links</h4>
          <ul className="space-y-[11px] text-[0.88rem] text-white/70">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company registrations */}
        <div>
          {registrations.length > 0 && (
            <>
              <h4 className="text-white text-base font-bold mb-[18px]">Company Registrations</h4>
              <ul className="space-y-[11px] text-[0.88rem] text-white/70">
                {registrations.map((r) => (
                  <li key={r.label} className="break-words">{r.label}: {r.value}</li>
                ))}
              </ul>
            </>
          )}
          {PARTNER_CERTIFICATIONS.length > 0 && (
            <>
              <h4 className="text-white text-base font-bold mt-6 mb-[18px]">Certifications of our manufacturing partner</h4>
              <ul className="space-y-[11px] text-[0.88rem] text-white/70">
                {PARTNER_CERTIFICATIONS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>Copies available on request.</li>
              </ul>
            </>
          )}
          <h4 className="text-white text-base font-bold mb-[18px] [&:not(:first-child)]:mt-6">Policies</h4>
          <ul className="space-y-[11px] text-[0.88rem] text-white/70">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms and Conditions</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white text-base font-bold mb-[18px]">Contact Us</h4>
          <div className="flex items-center gap-2.5 text-[0.88rem] mb-[13px]">
            <Phone size={16} /> <a href={PHONE_HREF} className="hover:text-white">{PHONE}</a>
          </div>
          <div className="flex items-center gap-2.5 text-[0.88rem] mb-[13px]">
            <Mail size={16} />{" "}
            <a href={`mailto:${ENQUIRY_EMAIL}`} className="hover:text-white">
              {ENQUIRY_EMAIL}
            </a>
          </div>
          <div className="flex items-start gap-2.5 text-[0.88rem] mb-[13px]">
            <MapPin size={16} className="mt-0.5 shrink-0" /> {ADDRESS}
          </div>
          <div className="mt-3 rounded-xl overflow-hidden border border-white/15">
            <iframe
              title="Viraj Agro Naturals location"
              src="https://maps.google.com/maps?q=EWS%20429%20A%20Double%20Storey%2C%20Barra%202%2C%20Kanpur%2C%20Uttar%20Pradesh%2C%20India&output=embed"
              className="w-full h-40 block"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-5 py-[18px] flex flex-wrap justify-between gap-2.5 text-[0.8rem] text-white/60">
          <span>© {new Date().getFullYear()} {LEGAL_NAME} All rights reserved.</span>
          <span>Designed by <a href="https://webel.io/" target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-2">Webelio</a></span>
        </div>
      </div>
    </footer>
  );
}
