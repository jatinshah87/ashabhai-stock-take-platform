import Link from "next/link";
import { ArrowRight, LayoutPanelTop, ReceiptText, UsersRound } from "lucide-react";
import { operationsModules, platformCards } from "@/lib/constants";

const platformIcons = [ReceiptText, UsersRound] as const;

export function POSSection() {
  return (
    <section id="platforms" className="section-shell relative overflow-hidden bg-white">
      <div className="section-inner space-y-12">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="space-y-6">
            <span className="light-eyebrow">
              <LayoutPanelTop className="h-4 w-4 text-[#e61d25]" />
              Platforms and Workflow Modules
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Business platforms for retail, HR, and connected internal operations
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Tech Aura combines business platforms with mobile workflow thinking so organizations
              can strengthen daily operations, approvals, employee visibility, and management
              reporting without relying on disconnected spreadsheets and follow-up.
            </p>

            <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#0f1725_0%,#18233a_60%,#243b73_100%)] p-8 text-white shadow-[0_36px_90px_rgba(16,18,24,0.18)]">
              <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Dynamix POS</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">FuzionHR HRMS</span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-2">Workflow Apps</span>
              </div>
              <p className="mt-8 max-w-xl text-base leading-7 text-slate-200">
                Use this area for product screenshots, dashboard mockups, or custom platform
                visuals once the final design assets are ready.
              </p>
              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(230,29,37,0.28)] transition hover:-translate-y-0.5"
              >
                Discuss Platform Rollout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {platformCards.map((platform, index) => {
              const Icon = platformIcons[index];

              return (
                <article
                  key={platform.title}
                  className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_28px_80px_rgba(16,18,24,0.08)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-2xl bg-[#243b73]/8 p-3 text-[#243b73]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                        {platform.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                        {platform.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 text-base leading-7 text-slate-600">{platform.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {platform.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-[#e61d25]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <span className="light-eyebrow">Workflow App Placeholders</span>
            <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#101218] sm:text-4xl">
              Mobile-first workflows that extend the value of core systems
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {operationsModules.map((module, index) => (
              <div
                key={module.title}
                className={`rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(16,18,24,0.06)] ${
                  index % 2 === 0
                    ? "border-slate-200 bg-white"
                    : "border-[#243b73]/12 bg-[linear-gradient(180deg,rgba(36,59,115,0.06),#ffffff)]"
                }`}
              >
                <div className="mb-4 inline-flex rounded-2xl bg-[#101218] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                  Module
                </div>
                <h4 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                  {module.title}
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">{module.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
