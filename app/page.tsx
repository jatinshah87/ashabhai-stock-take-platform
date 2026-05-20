import Image from "next/image";
import { CheckCircle2, Flag, Sparkles } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IndustriesSection } from "@/components/IndustriesSection";
import { Leadership } from "@/components/Leadership";
import { MatrixSection } from "@/components/MatrixSection";
import { POSSection } from "@/components/POSSection";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { SolutionsSection } from "@/components/SolutionsSection";
import { coreValues, trustBadges } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="bg-[linear-gradient(180deg,#09101c_0%,#101726_18%,#f5f7fa_18%,#f5f7fa_100%)] text-slate-950">
      <Header />
      <Hero />

      <section className="border-y border-white/10 bg-[#0d1422] px-6 py-6 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            Built for businesses and institutions that need practical technology, dependable
            rollout, and long-term support after go-live.
          </p>
          <div className="flex flex-wrap gap-3">
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-[#f5f7fa] px-6 py-24 sm:px-8 lg:px-12">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e61d25]/30 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#243b73]/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#243b73] shadow-[0_18px_40px_rgba(36,59,115,0.08)]">
                <Sparkles className="h-4 w-4 text-[#e61d25]" />
                About Tech Aura
              </span>
              <h2 className="max-w-3xl font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
                A Fiji-first ICT partner with the structure to support wider Micronesian growth
              </h2>
              <p className="section-lede">
                Tech Aura works at the point where technology, operations, and management control
                meet. We help organizations improve visibility across workforce, facilities,
                communication, approvals, and digital service delivery using practical,
                implementation-ready solutions that feel enterprise-ready from day one.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-[28px] border border-white/70 bg-white p-8 shadow-[0_30px_80px_rgba(16,18,24,0.08)]">
                <div className="mb-5 inline-flex rounded-2xl bg-[#243b73]/10 p-3 text-[#243b73]">
                  <Flag className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                  Vision
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  To help organizations across Fiji and the Pacific embrace technology with
                  clarity, confidence, and measurable business value.
                </p>
              </article>

              <article className="rounded-[28px] border border-[#243b73]/10 bg-[linear-gradient(180deg,rgba(36,59,115,0.05),rgba(230,29,37,0.06))] p-8 shadow-[0_30px_80px_rgba(36,59,115,0.08)]">
                <div className="mb-5 inline-flex rounded-2xl bg-[#e61d25]/10 p-3 text-[#e61d25]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                  Mission
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  To deliver practical ICT, security, automation, and business technology
                  solutions that improve visibility, control, efficiency, and decision-making.
                </p>
              </article>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Core Values
              </p>
              <div className="flex flex-wrap gap-3">
                {coreValues.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-[#243b73]/10 bg-white px-5 py-3 text-sm font-semibold text-[#243b73] shadow-[0_16px_30px_rgba(36,59,115,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#e61d25]/30 hover:text-[#e61d25]"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-8 h-48 w-48 rounded-full bg-[#e61d25]/15 blur-3xl" />
            <div className="absolute -right-8 bottom-8 h-48 w-48 rounded-full bg-[#243b73]/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-white p-8 shadow-[0_40px_120px_rgba(16,18,24,0.12)]">
              <div className="rounded-[28px] bg-[radial-gradient(circle_at_top_left,rgba(230,29,37,0.16),transparent_30%),linear-gradient(135deg,#ffffff_0%,#f4f7fb_60%,#edf3ff_100%)] p-8">
                <Image
                  src="/brand/techaura-logo-color.png"
                  alt="Tech Aura logo"
                  width={900}
                  height={264}
                  className="h-auto w-full"
                  priority
                />
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Positioning
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Premium ICT, software, security, automation, POS, and HRMS partner for Fiji and wider Micronesian expansion.
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Delivery Promise
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Discovery-led planning, disciplined rollout, and dependable post-implementation support across multi-site environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="section-inner grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
          <div className="space-y-5">
            <span className="light-eyebrow">Regional Positioning</span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Built in Fiji, positioned for the wider Micronesian market
            </h2>
            <p className="section-lede">
              Tech Aura&apos;s market story should remain clearly rooted in Fiji while also speaking to
              organizations across Micronesian countries that need a dependable implementation and
              support partner for modern ICT, security systems, and connected business operations.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
                <p className="section-kicker">Fiji priority</p>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Continue to lead with local credibility, responsiveness, and practical delivery in the Fiji market.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
                <p className="section-kicker">Regional extension</p>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Present the wider Micronesian region as a growth market for rollout, support, and digital transformation partnerships.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white p-5 shadow-[0_30px_90px_rgba(16,18,24,0.08)]">
            <Image
              src="/graphics/regional-coverage-board.svg"
              alt="Regional coverage placeholder"
              width={1200}
              height={900}
              className="h-auto w-full rounded-[28px]"
            />
          </div>
        </div>
      </section>

      <SolutionsSection />
      <MatrixSection />
      <POSSection />
      <IndustriesSection />
      <ProcessTimeline />

      <section className="section-shell bg-white">
        <div className="section-inner grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white p-5 shadow-[0_30px_90px_rgba(16,18,24,0.08)]">
            <Image
              src="/graphics/transformation-grid.svg"
              alt="Digital transformation placeholder"
              width={1200}
              height={900}
              className="h-auto w-full rounded-[28px]"
            />
          </div>

          <div className="space-y-5">
            <span className="light-eyebrow">Transformation Lens</span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Technology feels more premium when the story connects systems, people, and decisions
            </h2>
            <p className="section-lede">
              This website now frames Tech Aura less like a basic vendor and more like an
              implementation partner that can connect workforce control, site security, workflow
              automation, communication, and management reporting into a coherent operating model.
            </p>
            <p className="text-base leading-7 text-slate-600">
              Keep using graphics like this section as placeholder space for future dashboard
              renders, architecture mockups, site diagrams, and branded infographics.
            </p>
          </div>
        </div>
      </section>

      <Leadership />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  );
}
