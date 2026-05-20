import { Cpu, Layers3 } from "lucide-react";
import { techCategories } from "@/lib/constants";

export function TechStack() {
  return (
    <section className="section-shell relative overflow-hidden bg-[#101218] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(36,59,115,0.28),transparent_24%),radial-gradient(circle_at_80%_70%,rgba(230,29,37,0.14),transparent_22%)]" />
      <div className="section-inner relative space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow">
            <Cpu className="h-4 w-4 text-[#ff737a]" />
            Technology Stack
          </span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Built with Modern, Scalable Technology
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {techCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-[30px] border border-white/10 bg-white/5 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-2xl bg-white/10 p-3 text-[#ff737a]">
                  <Layers3 className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                  {category.title}
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
