import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="section-shell relative overflow-hidden bg-[#101218] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(230,29,37,0.2),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(36,59,115,0.38),transparent_28%)]" />
      <div className="section-inner relative overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] px-8 py-14 shadow-[0_30px_100px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Ready to build a stronger technology environment for your organization?
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Talk to Tech Aura about workforce systems, access control, surveillance, PBX,
            automation, HRMS, POS, cybersecurity, or a wider digital transformation roadmap.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(230,29,37,0.34)] transition hover:-translate-y-0.5"
            >
              Request Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="mailto:info@techaura.io"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-white/20 hover:bg-white/10"
            >
              Email Tech Aura
              <Mail className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
