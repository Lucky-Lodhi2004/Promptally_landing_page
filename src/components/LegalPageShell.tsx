import React from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

export function LegalPageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      <div className="mb-10 border-b border-black/[0.08] pb-8">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#d66f0f]">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] font-black leading-[1.12] tracking-[-0.03em] text-[#16161a]">
          {title}
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[#5a5a62]">{subtitle}</p>
        <p className="mt-4 text-[13px] text-[#8a8a93]">
          Last updated: {SITE.effectiveDate} · {SITE.name} (Operated by {SITE.ownerName})
        </p>
      </div>

      <article className="space-y-8 text-[15.5px] leading-[1.8] text-[#333338] [&_h2]:text-[21px] [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-[#16161a] [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:font-semibold [&_a]:text-[#d66f0f] [&_a]:underline [&_a]:decoration-[#f4b56a] [&_a]:underline-offset-4">
        {children}
      </article>

      <div className="mt-14 rounded-2xl border border-black/[0.07] bg-white p-6 text-[14px] text-[#5a5a62]">
        <p className="font-bold text-[#16161a]">Questions about this policy?</p>
        <p className="mt-1">
          Reach out to {SITE.name} ({SITE.ownerName}) at{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="font-semibold text-[#d66f0f] hover:underline"
          >
            {SITE.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact" className="font-semibold text-[#d66f0f] hover:underline">
            Contact Us
          </Link>{" "}
          page.
        </p>
      </div>
    </div>
  );
}

