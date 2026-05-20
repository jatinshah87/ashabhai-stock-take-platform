import { BriefcaseBusiness, CircleCheckBig, Sparkles } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { businessChallenges, services, solutionPillars, whyChooseUs } from "@/lib/constants";

export function SolutionsSection() {
  return (
    <section id="solutions" className="section-shell relative overflow-hidden bg-[#f5f7fa]">
      <div className="section-inner space-y-24">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="space-y-5">
            <span className="light-eyebrow">
              <Sparkles className="h-4 w-4 text-[#e61d25]" />
              Business Challenges We Solve
            </span>
            <h2 className="max-w-3xl font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Tech Aura is built for organizations that need clearer control, not more complexity.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              We help clients move from fragmented operations to connected systems across people,
              sites, workflows, communication, and management reporting.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {businessChallenges.map((point) => (
              <div
                key={point}
                className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(16,18,24,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-[#e61d25]/10 p-3 text-[#e61d25]">
                    <CircleCheckBig className="h-5 w-5" />
                  </span>
                  <p className="text-base leading-7 text-slate-600">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <span className="light-eyebrow">
                <BriefcaseBusiness className="h-4 w-4 text-[#243b73]" />
                Core Solutions
              </span>
              <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
                Solution domains designed around workforce, security, communication, and workflow visibility
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600">
              The structure takes cues from enterprise security and operations platforms, then
              adapts them to Tech Aura&apos;s Fiji-focused implementation and support model.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-5">
            {solutionPillars.map((solution, index) => (
              <article
                key={solution.title}
                className={`rounded-[32px] border p-7 shadow-[0_28px_80px_rgba(16,18,24,0.08)] ${
                  index % 2 === 0
                    ? "border-slate-200 bg-white"
                    : "border-[#243b73]/12 bg-[linear-gradient(180deg,rgba(36,59,115,0.06),#ffffff)]"
                }`}
              >
                <div className="mb-5 h-1.5 w-16 rounded-full bg-[linear-gradient(90deg,#243b73,#e61d25)]" />
                <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                  {solution.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{solution.summary}</p>
                <ul className="mt-6 space-y-3">
                  {solution.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#e61d25]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div id="services" className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <span className="light-eyebrow">
                <BriefcaseBusiness className="h-4 w-4 text-[#243b73]" />
                Service Portfolio
              </span>
              <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
                Digital services that support transformation beyond the hardware layer
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600">
              Tech Aura combines web, mobile, software, security, and managed ICT capability so
              clients can move from isolated improvements to a stronger operating model.
            </p>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                features={service.features}
                cta={service.cta}
                icon={service.icon}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <span className="light-eyebrow">Why Tech Aura</span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Why buyers choose Tech Aura
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {whyChooseUs.map((reason, index) => (
              <div
                key={reason}
                className={`rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(16,18,24,0.06)] ${
                  index % 3 === 0
                    ? "border-[#243b73]/12 bg-[linear-gradient(180deg,rgba(36,59,115,0.07),#ffffff)]"
                    : index % 3 === 1
                      ? "border-[#e61d25]/12 bg-[linear-gradient(180deg,rgba(230,29,37,0.06),#ffffff)]"
                      : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-5 h-10 w-10 rounded-2xl bg-[#101218] text-center text-sm font-semibold leading-10 text-white">
                  0{index + 1}
                </div>
                <p className="text-base font-semibold leading-7 text-[#101218]">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
