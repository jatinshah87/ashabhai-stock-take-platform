"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Megaphone,
  Network,
  ShieldCheck,
  ShoppingCart,
  SquareCode,
} from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  features: readonly string[];
  cta: string;
  icon: string;
  index: number;
};

const iconMap = {
  code: SquareCode,
  globe: Globe,
  megaphone: Megaphone,
  shopping: ShoppingCart,
  shield: ShieldCheck,
  network: Network,
} as const;

export function ServiceCard({ title, description, features, cta, icon, index }: ServiceCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? SquareCode;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_28px_80px_rgba(16,18,24,0.08)]"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#243b73,#e61d25)] opacity-90" />
      <div className="absolute -right-14 top-10 h-32 w-32 rounded-full bg-[#243b73]/8 blur-3xl transition duration-500 group-hover:bg-[#e61d25]/12" />

      <div className="relative">
        <span className="inline-flex rounded-2xl border border-[#243b73]/10 bg-[#243b73]/5 p-3 text-[#243b73] transition duration-300 group-hover:border-[#e61d25]/20 group-hover:bg-[#e61d25]/8 group-hover:text-[#e61d25]">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em] text-[#101218]">
          {title}
        </h3>
        <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>

        <ul className="mt-6 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-[#e61d25]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#243b73] transition hover:text-[#e61d25]"
        >
          {cta}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}
