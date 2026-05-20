import Image from "next/image";
import Link from "next/link";
import { contactDetails, footerServices, navigationItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#0b1019] px-6 py-16 text-white sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.7fr_0.8fr_0.9fr]">
        <div className="space-y-5">
          <Image
            src="/brand/techaura-logo-white.png"
            alt="Tech Aura"
            width={857}
            height={252}
            className="h-12 w-auto"
          />
          <p className="max-w-sm text-base leading-7 text-slate-300">
            Aura of Innovation. Future-ready ICT, Matrix-led security systems, business platforms,
            and digital transformation solutions for Fiji and the Pacific.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
            Quick Links
          </h3>
          <div className="mt-5 grid gap-3">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
            Solution Areas
          </h3>
          <div className="mt-5 grid gap-3">
            {footerServices.map((service) => (
              <p key={service} className="text-sm text-slate-300">
                {service}
              </p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
            Contact
          </h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <a href={`tel:${contactDetails.phone}`} className="transition hover:text-white">
              {contactDetails.phone}
            </a>
            <a href={`mailto:${contactDetails.email}`} className="transition hover:text-white">
              {contactDetails.email}
            </a>
            <a href="https://www.techaura.io" className="transition hover:text-white">
              {contactDetails.website}
            </a>
            <p>{contactDetails.location}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-400">
        © 2026 Tech Aura Pte Limited. All rights reserved.
      </div>
    </footer>
  );
}
