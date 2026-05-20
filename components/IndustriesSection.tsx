import { Building2, GraduationCap, Hotel, Landmark, ShoppingBag, Truck, Warehouse, Wrench } from "lucide-react";
import { industries } from "@/lib/constants";

const industryIcons = [
  Landmark,
  Building2,
  GraduationCap,
  Hotel,
  ShoppingBag,
  Wrench,
  Warehouse,
  Truck,
] as const;

export function IndustriesSection() {
  return (
    <section id="industries" className="section-shell relative overflow-hidden bg-[#101218] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(36,59,115,0.28),transparent_24%),radial-gradient(circle_at_80%_70%,rgba(230,29,37,0.14),transparent_22%)]" />
      <div className="section-inner relative space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow">Industries Served</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Suitable for organizations that operate across people, sites, approvals, and risk
          </h2>
          <p className="text-lg leading-8 text-slate-300">
            Tech Aura&apos;s solution stack is designed to work for corporate, institutional, and
            operational environments where reliability, visibility, and governance matter.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = industryIcons[index];

            return (
              <article
                key={industry}
                className="rounded-[30px] border border-white/10 bg-white/5 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur"
              >
                <span className="inline-flex rounded-2xl border border-white/10 bg-white/10 p-3 text-[#ff737a]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                  {industry}
                </h3>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Implementation thinking aligned to operational controls, reporting needs, and
                  user adoption for this environment.
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
