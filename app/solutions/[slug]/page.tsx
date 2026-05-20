import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { findSolution, solutionPages } from "@/lib/site-content";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return solutionPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = findSolution(slug);
  if (!page) {
    return {};
  }

  return {
    title: page.seoTitle,
    description: page.metaDescription,
  };
}

export default async function SolutionDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = findSolution(slug);
  if (!page) {
    notFound();
  }

  return (
    <main className="bg-[linear-gradient(180deg,#09101c_0%,#101726_22%,#f5f7fa_22%,#f5f7fa_100%)] text-slate-950">
      <Header />

      <section className="relative overflow-hidden bg-[#09101c] px-6 pb-20 pt-36 text-white sm:px-8 lg:px-12">
        <div className="absolute inset-0 circuit-pattern opacity-30" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <Link href="/solutions" className="eyebrow">
              Solutions
            </Link>
            <h1 className="font-display text-5xl font-semibold leading-[0.96] tracking-[-0.06em] sm:text-6xl">
              {page.headline}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">{page.summary}</p>
            <div className="flex flex-wrap gap-3">
              {page.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(230,29,37,0.3)] transition hover:-translate-y-0.5"
            >
              {page.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur">
            <Image
              src={page.image}
              alt={`${page.title} infographic placeholder`}
              width={1200}
              height={900}
              className="h-auto w-full rounded-[24px]"
            />
          </div>
        </div>
      </section>

      <section className="section-shell bg-[#f5f7fa]">
        <div className="section-inner space-y-10">
          {page.sections.map((section, index) => (
            <article
              key={section.title}
              className={`rounded-[32px] border p-8 shadow-[0_28px_80px_rgba(16,18,24,0.08)] ${
                index % 2 === 0
                  ? "border-slate-200 bg-white"
                  : "border-[#243b73]/12 bg-[linear-gradient(180deg,rgba(36,59,115,0.06),#ffffff)]"
              }`}
            >
              <h2 className="font-display text-3xl font-semibold tracking-[-0.05em] text-[#101218]">
                {section.title}
              </h2>
              <p className="mt-4 max-w-4xl text-base leading-8 text-slate-600">{section.body}</p>
              {section.bullets ? (
                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-700"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="section-inner grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <span className="light-eyebrow">FAQ</span>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-[#101218] sm:text-5xl">
              Questions buyers usually ask
            </h2>
          </div>
          <div className="grid gap-4">
            {page.faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[28px] border border-slate-200 bg-[#f8fafc] p-6 shadow-[0_18px_50px_rgba(16,18,24,0.05)]"
              >
                <h3 className="text-lg font-semibold text-[#101218]">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-[#101218] text-white">
        <div className="section-inner rounded-[36px] border border-white/10 bg-white/5 px-8 py-12 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
            Ready to explore {page.shortTitle.toLowerCase()} for your organization?
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            Tech Aura can help assess requirements across Fiji and the wider Micronesian market,
            then map the next practical implementation step.
          </p>
          <Link
            href="/#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(230,29,37,0.3)] transition hover:-translate-y-0.5"
          >
            {page.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
