import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-5 py-16 text-white sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] size-[min(90vw,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.08] blur-[110px]"
      />

      <section className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/55 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />

        <div className="grid items-center gap-2 px-6 py-10 sm:px-12 sm:py-12 md:grid-cols-[1fr_1.1fr] md:gap-8 md:px-16">
          <div className="relative mx-auto flex aspect-square w-full max-w-[19rem] items-center justify-center md:order-2 md:max-w-[22rem]">
            <div aria-hidden="true" className="absolute h-[42%] w-[105%] rotate-[-24deg] rounded-[50%] border border-cyan-100/25 shadow-[0_0_24px_rgba(103,232,249,0.08)]" />
            <div aria-hidden="true" className="absolute h-[57%] w-[118%] rotate-[-24deg] rounded-[50%] border border-dashed border-white/10" />
            <div aria-hidden="true" className="absolute left-[17%] top-[23%] size-2 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(165,243,252,0.9)]" />
            <div aria-hidden="true" className="absolute bottom-[20%] right-[14%] size-1.5 rounded-full bg-violet-200 shadow-[0_0_12px_rgba(221,214,254,0.9)]" />
            <div aria-hidden="true" className="absolute right-[13%] top-[24%] size-1 rounded-full bg-white/80" />
            <div aria-hidden="true" className="absolute bottom-[24%] left-[15%] size-1 rounded-full bg-white/60" />
            <Image
              src="/saturno.png"
              width={180}
              height={180}
              alt=""
              priority
              className="relative z-10 size-32 drop-shadow-[0_0_36px_rgba(34,211,238,0.28)] sm:size-40"
            />
            <span className="absolute bottom-[5%] right-[2%] font-mono text-xs tracking-[0.3em] text-cyan-100/45">
              404
            </span>
          </div>

          <div className="relative md:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-300/[0.06] px-3 py-1.5 font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-cyan-100/80 sm:text-xs">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan-200 shadow-[0_0_8px_rgba(165,243,252,0.8)]" />
              LOST IN ORBIT
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              This page drifted
              <span className="block text-cyan-200">out of orbit.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-400">
              Looks like this page took a detour through space. Choose a destination and keep exploring.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-300/10 px-5 text-sm font-semibold text-cyan-100 transition hover:border-cyan-100/60 hover:bg-cyan-300/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Return home
              </Link>
              <Link
                href="/#projects"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
              >
                Explore projects
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-8 flex items-center gap-2 text-xs text-slate-500">
              <ArrowDownRight className="size-3.5 text-cyan-200/70" aria-hidden="true" />
              Coordinates not found · Mexico, Earth
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
