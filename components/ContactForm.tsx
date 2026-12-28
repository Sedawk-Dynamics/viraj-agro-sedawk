"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle } from "./Icons";
import { PHONE } from "@/lib/site";

const field =
  "w-full px-4 py-3 rounded-xl border border-[#E6E8E0] bg-white outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/30";
const label = "block text-sm font-medium text-[#27313B] mb-1.5";

// Web3Forms access key — safe to expose in client code (it only routes mail to your inbox).
const WEB3FORMS_KEY = "d0ba19b9-5cc8-477d-b981-d1fc367761bf";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please try again, or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-brand-cream rounded-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-brand-accent text-white flex items-center justify-center mx-auto mb-6 animate-[fade-in_.5s_ease]">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-brand-deep">Thank You for Your Enquiry!</h3>
        <p className="mt-3 text-gray-500">
          We have received your message and will get back to you within 24 hours. For urgent inquiries,
          please call us at {PHONE}.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-brand-cream rounded-2xl p-6 md:p-9">
      <h2 className="text-2xl font-bold text-brand-deep">Send Us an Enquiry</h2>
      <p className="text-gray-500 mt-1 mb-6">Fill out the form below and our export team will get back to you promptly.</p>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Web3Forms reserved fields */}
        <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
        <input type="hidden" name="subject" value="New Enquiry from virajagronaturals.com" />
        <input type="hidden" name="from_name" value="Viraj Agro Naturals Website" />
        {/* Honeypot — hidden from humans; bots that tick it get filtered out */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className={label} htmlFor="name">Full Name *</label>
            <input id="name" name="name" required placeholder="Your name" className={field} />
          </div>
          <div>
            <label className={label} htmlFor="company">Company Name</label>
            <input id="company" name="company" placeholder="Your company" className={field} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className={label} htmlFor="email">Email Address *</label>
            <input id="email" name="email" type="email" required placeholder="your@email.com" className={field} />
          </div>
          <div>
            <label className={label} htmlFor="phone">Phone Number</label>
            <input id="phone" name="phone" type="tel" placeholder="+1 234 567 8900" className={field} />
          </div>
        </div>

        <div>
          <label className={label} htmlFor="continent">Region *</label>
          <select id="continent" name="continent" required defaultValue="" className={field}>
            <option value="">Select Region</option>
            <option>United Kingdom</option>
            <option>United States</option>
            <option>Canada</option>
            <option>Australia</option>
            <option>Europe</option>
            <option>Middle East</option>
            <option>Asia Pacific</option>
            <option>Africa</option>
            <option>Other</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className={label} htmlFor="country">Country *</label>
            <input id="country" name="country" required placeholder="Your country" className={field} />
          </div>
          <div>
            <label className={label} htmlFor="state">State</label>
            <input id="state" name="state" placeholder="Your state or province" className={field} />
          </div>
        </div>

        <div>
          <label className={label} htmlFor="product">Product Interest *</label>
          <select id="product" name="product" required defaultValue="" className={field}>
            <option value="">Select a product</option>
            <option value="moringa-powder">Moringa Leaf Powder</option>
            <option value="dried-leaves">Moringa Dried Leaves</option>
            <option value="tea-cut">Moringa Tea Cut</option>
          </select>
        </div>

        <div>
          <label className={label} htmlFor="quantity">Estimated Quantity (in KG/MT)</label>
          <input id="quantity" name="quantity" placeholder="e.g., 500 KG, 1 MT" className={field} />
        </div>

        <div>
          <label className={label} htmlFor="message">Your Message *</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your requirements, including specifications, delivery timeline, packaging etc."
            className={`${field} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-accent text-white px-6 py-3.5 rounded-full font-semibold text-lg hover:bg-brand-light transition disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <span className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
          ) : (
            <Send size={20} />
          )}
          {submitting ? "Sending..." : "Send Enquiry"}
        </button>

        <p className="text-sm text-gray-500 text-center">
          By sending this form you agree to our{" "}
          <Link href="/privacy-policy" className="underline hover:text-brand-deep">Privacy Policy</Link> and{" "}
          <Link href="/terms" className="underline hover:text-brand-deep">Terms and Conditions</Link>.
        </p>

        {error && (
          <p role="alert" aria-live="polite" className="text-sm text-red-600 text-center">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
