"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/constants";

export function ProcessTimeline() {
  return (
    <section id="process" className="section-shell relative overflow-hidden bg-[#f5f7fa]">
      <div className="section-inner">
        <div className="max-w-3xl space-y-4">
          <span className="light-eyebrow">Implementation Process</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
            Our Implementation Approach
          </h2>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-[#243b73] via-[#e61d25] to-transparent lg:block" />
          <div className="space-y-6">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative grid gap-5 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(16,18,24,0.06)] lg:grid-cols-[96px_1fr] lg:items-center lg:p-8"
              >
                <div className="relative z-10 flex items-center gap-4 lg:block">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#243b73]/15 bg-[radial-gradient(circle_at_35%_35%,rgba(230,29,37,0.22),rgba(36,59,115,0.12),#ffffff)] text-lg font-semibold text-[#101218] shadow-[0_18px_40px_rgba(36,59,115,0.12)]">
                    <div className="absolute inset-[6px] rounded-full border border-dashed border-[#e61d25]/35" />
                    <span className="relative">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
