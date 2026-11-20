"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Send } from "lucide-react";
import { SITE } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Pro Subscription & Billing");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Promptally Support] ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-3xl border border-black/[0.08] bg-white p-7 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5">
        <div>
          <h2 className="text-[20px] font-bold text-[#16161a]">Send us a message</h2>
          <p className="mt-1 text-[13.5px] text-[#6b6b73]">
            Opens your email client pre-addressed to {SITE.email}.
          </p>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#fafafa] px-3.5 py-1.5 text-[12.5px] font-bold text-[#333338] transition-colors hover:border-[#f28c28] hover:text-[#d66f0f]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#f28c28]" />
              <span>Copied email</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy {SITE.email}</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-bold text-[#333338]">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-black/[0.12] bg-[#fafafa] px-3.5 py-2.5 text-[14.5px] text-[#16161a] outline-none transition focus:border-[#f28c28] focus:bg-white"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-bold text-[#333338]">
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-black/[0.12] bg-[#fafafa] px-3.5 py-2.5 text-[14.5px] text-[#16161a] outline-none transition focus:border-[#f28c28] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-[13px] font-bold text-[#333338]">
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/[0.12] bg-[#fafafa] px-3.5 py-2.5 text-[14.5px] text-[#16161a] outline-none transition focus:border-[#f28c28] focus:bg-white"
          >
            <option>Pro Subscription &amp; Billing</option>
            <option>Cancellation or Refund Request</option>
            <option>Account &amp; Login Support</option>
            <option>Technical Issue or Bug Report</option>
            <option>General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-[13px] font-bold text-[#333338]">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Include your Promptally account email and any payment reference ID if asking about billing."
            className="mt-1.5 w-full rounded-xl border border-black/[0.12] bg-[#fafafa] px-3.5 py-2.5 text-[14.5px] text-[#16161a] outline-none transition focus:border-[#f28c28] focus:bg-white"
          />
        </div>

        <button
          type="submit"
          className="cta-pill-saffron inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-bold text-white"
        >
          <Send className="h-4 w-4" />
          <span>Compose Support Email</span>
        </button>
      </form>

      <p className="mt-5 flex items-center gap-2 text-[12.5px] text-[#7c7c85]">
        <Mail className="h-3.5 w-3.5 text-[#f28c28]" />
        <span>
          Direct email:{" "}
          <a href={`mailto:${SITE.email}`} className="font-bold text-[#d66f0f] hover:underline">
            {SITE.email}
          </a>
        </span>
      </p>
    </div>
  );
}

