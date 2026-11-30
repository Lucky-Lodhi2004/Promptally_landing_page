import type { Metadata } from "next";
import { Mail, MapPin, Clock, UserCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE.name} (${SITE.ownerName}, ${SITE.address}) at ${SITE.email} for account, subscription, billing, or technical support.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      <div className="max-w-2xl">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#d66f0f]">
          Contact Us
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[44px] font-black leading-[1.1] tracking-[-0.03em] text-[#16161a]">
          How can we help?
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[#5a5a62]">
          Reach out to us for Promptally Pro subscriptions, billing or refund inquiries,
          account assistance, or technical support. We respond to all support emails
          within 24–48 business hours.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        {/* Official Business & Contact Details */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-black/[0.08] bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)] space-y-5">
            <h2 className="text-[18px] font-bold text-[#16161a]">
              Business &amp; Support Details
            </h2>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4e5] text-[#d66f0f]">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8a8a93]">
                  Business &amp; Owner Name
                </p>
                <p className="mt-0.5 text-[15px] font-bold text-[#16161a]">
                  {SITE.name}
                </p>
                <p className="text-[14px] text-[#5a5a62]">
                  Owned &amp; operated by {SITE.ownerName}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4e5] text-[#d66f0f]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8a8a93]">
                  Support Email
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-0.5 block text-[15px] font-bold text-[#d66f0f] hover:underline"
                >
                  {SITE.email}
                </a>
                <p className="text-[13.5px] text-[#5a5a62]">
                  For billing, refunds, privacy &amp; technical support
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4e5] text-[#d66f0f]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8a8a93]">
                  Operational Address
                </p>
                <p className="mt-0.5 text-[15px] font-medium text-[#16161a]">
                  {SITE.city}, {SITE.state} – {SITE.pincode}
                </p>
                <p className="text-[14px] text-[#5a5a62]">{SITE.country}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4e5] text-[#d66f0f]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8a8a93]">
                  Support Hours
                </p>
                <p className="mt-0.5 text-[15px] font-medium text-[#16161a]">
                  {SITE.supportHours}
                </p>
                <p className="text-[13.5px] text-[#5a5a62]">
                  Typical response time: within 24–48 business hours
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#f4b56a]/60 bg-[#fff8ef] p-5 text-[13.5px] leading-relaxed text-[#5a442d]">
            <strong className="text-[#16161a]">Security note:</strong> Never email your
            account password, payment card details, UPI PIN, or API secrets. Include only
            your Promptally account email and Razorpay/order reference ID.
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </div>
  );
}

