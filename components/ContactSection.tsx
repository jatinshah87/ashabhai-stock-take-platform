"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { contactDetails, serviceOptions } from "@/lib/constants";

const initialState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: serviceOptions[0],
  message: "",
};

export function ContactSection() {
  const [formState, setFormState] = useState(initialState);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Consultation Request - ${formState.service} - ${formState.company || formState.name}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `Company: ${formState.company}`,
        `Email: ${formState.email}`,
        `Phone: ${formState.phone}`,
        `Service Interested In: ${formState.service}`,
        "",
        "Message:",
        formState.message,
      ].join("\n"),
    );

    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-shell bg-[#f5f7fa]">
      <div className="section-inner grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <span className="light-eyebrow">Contact Tech Aura</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
            Start with a consultation-focused enquiry
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Share your operational challenge, growth goal, or technology requirement. We will help
            you assess the right next step.
          </p>

          <div className="grid gap-4">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: contactDetails.phone,
                href: `tel:${contactDetails.phone}`,
              },
              {
                icon: Mail,
                label: "Email",
                value: contactDetails.email,
                href: `mailto:${contactDetails.email}`,
              },
              {
                icon: Globe,
                label: "Website",
                value: contactDetails.website,
                href: "https://www.techaura.io",
              },
              {
                icon: MapPin,
                label: "Coverage",
                value: contactDetails.location,
                href: "#",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 rounded-[28px] border border-white/70 bg-white p-5 shadow-[0_20px_60px_rgba(16,18,24,0.06)] transition hover:-translate-y-0.5"
                >
                  <span className="rounded-2xl bg-[#243b73]/8 p-3 text-[#243b73]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#101218]">{item.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="rounded-[36px] border border-white/80 bg-white p-8 shadow-[0_36px_100px_rgba(16,18,24,0.08)] sm:p-10">
          <form className="grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Name
                <input
                  required
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Company
                <input
                  name="company"
                  value={formState.company}
                  onChange={handleChange}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Phone
                <input
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Solution or Service Interest
              <select
                name="service"
                value={formState.service}
                onChange={handleChange}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
              >
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Message
              <textarea
                required
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows={6}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition focus:border-[#243b73] focus:bg-white"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(230,29,37,0.28)] transition hover:-translate-y-0.5"
            >
              Send Enquiry
              <Send className="h-4 w-4" />
            </button>

            <p className="text-sm leading-6 text-slate-500">
              This form opens your email client with a pre-filled enquiry so Tech Aura can respond
              quickly. Replace this with your preferred CRM or API endpoint when you are ready.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
