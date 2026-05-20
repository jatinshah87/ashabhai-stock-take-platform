import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { servicePages } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Services | Tech Aura",
  description:
    "Explore Tech Aura services for website development, custom applications, mobile apps, POS, HRMS, and cyber security for Fiji and Micronesian markets.",
};

export default function ServicesPage() {
  return (
    <main className="bg-[linear-gradient(180deg,#09101c_0%,#101726_22%,#f5f7fa_22%,#f5f7fa_100%)] text-slate-950">
      <Header />

      <section className="relative overflow-hidden bg-[#09101c] px-6 pb-20 pt-36 text-white sm:px-8 lg:px-12">
        <div className="absolute inset-0 circuit-pattern opacity-30" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <span className="eyebrow">Services Portfolio</span>
            <h1 className="font-display text-5xl font-semibold leading-[0.96] tracking-[-0.06em] sm:text-6xl">
              Software, digital, platform, and security services designed for growth and control.
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              Tech Aura&apos;s services sit around the core solution stack so clients can build not only
              stronger systems, but stronger digital operations and management capability.
            </p>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur">
            <Image
              src="/graphics/service-web-platform.svg"
              alt="Tech Aura services placeholder"
              width={1200}
              height={900}
              className="h-auto w-full rounded-[24px]"
            />
          </div>
        </div>
      </section>

      <section className="section-shell bg-[#f5f7fa]">
        <div className="section-inner grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {servicePages.map((page, index) => (
            <article
              key={page.slug}
              className={`overflow-hidden rounded-[32px] border bg-white shadow-[0_28px_80px_rgba(16,18,24,0.08)] ${
                index % 2 === 0 ? "border-slate-200" : "border-[#243b73]/12"
              }`}
            >
              <Image
                src={page.image}
                alt={`${page.title} placeholder graphic`}
                width={1200}
                height={900}
                className="h-56 w-full border-b border-slate-200 object-cover"
              />
              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Service
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.05em] text-[#101218]">
                  {page.shortTitle}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">{page.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {page.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#243b73]/10 bg-slate-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#243b73]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services/${page.slug}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#243b73] transition hover:text-[#e61d25]"
                >
                  Explore service
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
