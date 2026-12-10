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
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[34%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border border-cyan-100/30 shadow-[0_0_24px_rgba(103,232,249,0.1)]" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[57%] w-[118%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border border-dashed border-white/10" />
            <div aria-hidden="true" className="absolute left-[17%] top-[23%] size-2 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(165,243,252,0.9)]" />
            <div aria-hidden="true" className="absolute bottom-[20%] right-[14%] size-1.5 rounded-full bg-violet-200 shadow-[0_0_12px_rgba(221,214,254,0.9)]" />
            <div aria-hidden="true" className="absolute right-[13%] top-[24%] size-1 rounded-full bg-white/80" />
            <div aria-hidden="true" className="absolute bottom-[24%] left-[15%] size-1 rounded-full bg-white/60" />
            <svg
              aria-hidden="true"
              viewBox="0 0 160 160"
              className="relative z-10 size-44 drop-shadow-[0_0_36px_rgba(34,211,238,0.28)] sm:size-56"
              fill="none"
            >
              <defs>
                <radialGradient id="planet-surface" cx="32%" cy="25%" r="78%">
                  <stop offset="0%" stopColor="#9AF5FF" />
                  <stop offset="38%" stopColor="#35C9E8" />
                  <stop offset="76%" stopColor="#2461B7" />
                  <stop offset="100%" stopColor="#14245D" />
                </radialGradient>
                <linearGradient id="planet-band" x1="26" y1="55" x2="133" y2="111" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C4FBFF" stopOpacity=".05" />
                  <stop offset=".5" stopColor="#B4F5FF" stopOpacity=".55" />
                  <stop offset="1" stopColor="#A78BFA" stopOpacity=".12" />
                </linearGradient>
                <clipPath id="planet-clip">
                  <circle cx="80" cy="80" r="53" />
                </clipPath>
              </defs>

              <circle cx="80" cy="80" r="53" fill="url(#planet-surface)" />
              <g clipPath="url(#planet-clip)">
                <path d="M18 59C43 42 68 47 91 59c19 10 37 12 57 2v16c-22 10-41 7-61-3-22-11-43-15-69 2V59Z" fill="url(#planet-band)" />
                <path d="M20 91c22-14 43-12 63-2 22 11 43 15 61 2v15c-22 13-45 10-67-1-19-10-36-12-57 2V91Z" fill="#9DEEFF" fillOpacity=".16" />
                <path d="M25 73c18-9 34-8 51 0m9 4c17 7 32 8 49 1M27 109c18-8 32-7 47 0m15 4c14 5 26 5 39-1" stroke="#D4FBFF" strokeOpacity=".54" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M44 34c-12 20-17 42-14 63 3 19 12 36 26 49" stroke="#D9FCFF" strokeOpacity=".2" strokeWidth="1.5" strokeLinecap="round" />
              </g>
              <circle cx="80" cy="80" r="53" stroke="#B8F5FF" strokeOpacity=".72" strokeWidth="1.5" />
              <path d="M47 39c10-7 22-11 35-12" stroke="white" strokeOpacity=".62" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ clipPath: "inset(50% 0 0)" }}
            >
              <div className="absolute left-1/2 top-1/2 h-[34%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border-[6px] border-blue-950/55" />
              <div className="absolute left-1/2 top-1/2 h-[34%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border-[5px] border-cyan-300/15 blur-[1px]" />
              <div className="absolute left-1/2 top-1/2 h-[34%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border-2 border-cyan-100/55 shadow-[0_0_10px_rgba(103,232,249,0.25)]" />
              <div className="absolute left-1/2 top-1/2 h-[34%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[-24deg] rounded-[50%] border border-white/45" />
            </div>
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
