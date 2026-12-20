import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/layout/Footer";

type LegalPageProps = {
  title: string;
  intro: string;
  children: ReactNode;
};

export default function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <>
      <header className="border-b border-line bg-noir">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            aria-label="NOIR TABLE — back to home"
            className="flex flex-col leading-none"
          >
            <span className="font-display text-xl font-semibold tracking-[0.22em] text-white sm:text-2xl">
              NOIR <span className="text-gold">TABLE</span>
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.34em] text-muted uppercase">
              Restaurant &amp; Café
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-gold"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="bg-noir py-16 sm:py-24">
        <article className="mx-auto max-w-[760px] px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 leading-relaxed text-muted">{intro}</p>
          <div className="mt-10 flex flex-col gap-8 leading-relaxed text-muted [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
