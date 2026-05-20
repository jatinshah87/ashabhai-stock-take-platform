import { leaders } from "@/lib/constants";

export function Leadership() {
  return (
    <section id="leadership" className="section-shell bg-white">
      <div className="section-inner space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="light-eyebrow">Leadership</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
            Leadership that understands both technical complexity and operating realities
          </h2>
          <p className="text-lg leading-8 text-slate-600">
            Tech Aura is led by professionals who can engage with board-level priorities while
            still understanding what implementation success looks like on the ground.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {leaders.map((leader, index) => (
            <article
              key={leader.name}
              className={`rounded-[32px] border p-8 shadow-[0_28px_80px_rgba(16,18,24,0.08)] ${
                index === 0
                  ? "border-[#243b73]/12 bg-[linear-gradient(180deg,rgba(36,59,115,0.07),#ffffff)]"
                  : "border-[#e61d25]/12 bg-[linear-gradient(180deg,rgba(230,29,37,0.06),#ffffff)]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Founder {index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-[#101218]">
                    {leader.name}
                  </h3>
                </div>
                <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#243b73] shadow-[0_18px_40px_rgba(36,59,115,0.08)]">
                  {leader.role}
                </div>
              </div>
              <p className="mt-6 text-lg leading-8 text-slate-600">{leader.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
