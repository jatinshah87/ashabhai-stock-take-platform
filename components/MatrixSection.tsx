import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  DoorClosed,
  RadioTower,
  Shield,
  UserRoundCog,
} from "lucide-react";
import { matrixArchitecture, matrixOutcomes, matrixSolutions } from "@/lib/constants";

const matrixIcons = [UserRoundCog, DoorClosed, Shield, RadioTower] as const;

export function MatrixSection() {
  return (
    <section
      id="matrix-solutions"
      className="section-shell relative overflow-hidden bg-[#101218] text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(36,59,115,0.38),transparent_28%),radial-gradient(circle_at_left_center,rgba(230,29,37,0.16),transparent_24%)]" />
      <div className="absolute inset-0 circuit-pattern opacity-25" />

      <div className="section-inner relative space-y-12">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-6">
            <span className="eyebrow">
              <BadgeCheck className="h-4 w-4 text-[#ff737a]" />
              Matrix-forward solution ecosystem
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
              Tech Aura positions Matrix-led security and workforce systems as part of a broader transformation roadmap.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              We use Matrix as the visible anchor for attendance, access, surveillance, and
              communication programs, then build the surrounding implementation, workflow, and
              reporting structure around your operating model.
            </p>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                Business Outcomes
              </p>
              <div className="mt-6 grid gap-3">
                {matrixOutcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#e61d25]" />
                    <span className="text-sm leading-6 text-slate-200">{outcome}</span>
                  </div>
                ))}
              </div>
              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(230,29,37,0.3)] transition hover:-translate-y-0.5"
              >
                Request Matrix Solution Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {matrixSolutions.map((solution, index) => {
              const Icon = matrixIcons[index];

              return (
                <article
                  key={solution.title}
                  className="group rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <span className="inline-flex rounded-2xl border border-white/10 bg-white/10 p-3 text-[#ff737a]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-300">{solution.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-[0_26px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <span className="eyebrow">Architecture Placeholder</span>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                Capture → Control → Monitor → Integrate
              </h3>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-300">
              This section is intentionally designed as an infographic-style placeholder that your
              design team can later replace with final product visuals or a branded architecture
              diagram.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {matrixArchitecture.map((layer, index) => (
              <div
                key={layer.title}
                className="rounded-[28px] border border-white/10 bg-white/5 p-6"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold text-white">
                  0{index + 1}
                </div>
                <h4 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                  {layer.title}
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-300">{layer.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
