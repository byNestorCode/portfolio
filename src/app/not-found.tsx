import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-5 py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(80vw,38rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]"
      />

      <section className="relative w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-950/60 px-6 py-12 text-center shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:px-12 sm:py-16">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-200 shadow-[0_0_32px_rgba(103,232,249,0.12)]">
          <Compass className="size-7" aria-hidden="true" />
        </div>

        <p className="mt-8 font-mono text-sm font-semibold tracking-[0.35em] text-cyan-200/80">
          ERROR 404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Looks like you&apos;re lost.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">
          The page you&apos;re looking for may have moved or no longer exists. Let&apos;s
          get you back to the portfolio.
        </p>

        <Link
          href="/"
          className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-300/10 px-5 text-sm font-semibold text-cyan-100 transition hover:border-cyan-100/60 hover:bg-cyan-300/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
      </section>
    </main>
  );
}
