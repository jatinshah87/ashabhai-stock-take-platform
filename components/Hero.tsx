"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, RadioTower, ShieldCheck, Workflow } from "lucide-react";
import { heroProofCards } from "@/lib/constants";

const floatingCards = [
  {
    title: "Matrix Workforce Control",
    value: "Attendance + Access",
    detail: "Biometric, face, mobile, and shift-aware control",
    icon: ShieldCheck,
    position: "left-0 top-8 w-72",
    delay: 0,
  },
  {
    title: "Operational Automation",
    value: "Approvals Connected",
    detail: "Digital workflows, escalations, and reporting visibility",
    icon: Workflow,
    position: "right-0 top-0 w-72",
    delay: 0.2,
  },
  {
    title: "Communication Layer",
    value: "PBX and Branch Flow",
    detail: "Routing, mobile extensions, and service-led communication",
    icon: RadioTower,
    position: "left-10 bottom-2 w-80",
    delay: 0.35,
  },
  {
    title: "Implementation Readiness",
    value: "Fiji First",
    detail: "Site rollout, integration planning, user adoption, and support",
    icon: CheckCircle2,
    position: "right-6 bottom-10 w-80",
    delay: 0.5,
  },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#09101c] px-6 pb-24 pt-36 text-white sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(230,29,37,0.2),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(36,59,115,0.45),transparent_28%),linear-gradient(135deg,#09101c_0%,#121c2d_48%,#0b1322_100%)]" />
      <div className="absolute inset-0 -z-10 circuit-pattern opacity-40" />
      <div className="absolute left-1/2 top-24 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#243b73]/20 blur-3xl" />
      <div className="absolute right-12 top-20 -z-10 h-48 w-48 rounded-full bg-[#e61d25]/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="space-y-8">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Matrix Solutions • Software • Automation • Cyber Security • Managed ICT
          </motion.span>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="max-w-4xl font-display text-5xl font-semibold leading-[0.96] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl"
            >
              Future-ready ICT, security, and digital transformation for Fiji organizations.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
            >
              Tech Aura helps businesses and institutions strengthen workforce visibility, secure
              facilities, modernize communication, automate approvals, and deploy business
              platforms that scale with confidence.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(230,29,37,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(230,29,37,0.42)]"
            >
              Request Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
            >
              Explore Solutions
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="grid gap-4 sm:grid-cols-3"
          >
            {heroProofCards.map((card) => (
              <div
                key={card}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              >
                <div className="mb-4 h-1.5 w-16 rounded-full bg-[linear-gradient(90deg,#e61d25,#243b73)]" />
                <p className="text-sm font-semibold leading-6 text-slate-100">{card}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative min-h-[580px]"
        >
          <div className="absolute inset-8 rounded-[36px] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-2xl" />
          <div className="absolute inset-10 overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(230,29,37,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(36,59,115,0.24),transparent_30%),linear-gradient(180deg,rgba(9,16,28,0.92),rgba(18,28,45,0.88))] grid-pattern">
            <div className="absolute left-10 top-10 right-10 rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur">
              <div className="rounded-[24px] bg-white p-5">
                <Image
                  src="/brand/techaura-logo-color.png"
                  alt="Tech Aura"
                  width={900}
                  height={264}
                  className="h-auto w-full"
                  priority
                />
              </div>
              <div className="mt-5 grid gap-3 text-sm text-slate-100 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  Workforce control
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  Site security
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  Digital operations
                </div>
              </div>
            </div>

            <div className="absolute bottom-10 left-10 right-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-300">Architecture</p>
                <p className="mt-3 text-2xl font-semibold text-white">Capture → Control → Monitor → Integrate</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-300">Coverage</p>
                <p className="mt-3 text-2xl font-semibold text-white">Security, software, communications, and support</p>
              </div>
            </div>
          </div>

          {floatingCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: card.delay },
                  y: {
                    duration: 5.2 + index,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: card.delay,
                  },
                }}
                className={`absolute ${card.position} rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.08))] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.3)] backdrop-blur-xl`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-300">{card.title}</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{card.value}</p>
                  </div>
                  <span className="rounded-2xl bg-white/10 p-3 text-[#ff6670]">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">{card.detail}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
