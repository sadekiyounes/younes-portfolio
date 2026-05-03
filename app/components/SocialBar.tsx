"use client";

export default function SocialBar() {
  return (
    <div className="pointer-events-auto fixed left-4 top-1/2 z-[99999] hidden -translate-y-1/2 md:block">
      <div className="flex flex-col items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] p-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <a
          href="/cv.pdf"
          aria-label="CV"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white/90 transition hover:border-yellow-300/40 hover:bg-yellow-300/10 hover:text-yellow-300"
        >
          CV
        </a>

        <a
          href="https://www.linkedin.com/in/sadeki-younes"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-bold text-white/90 transition hover:border-yellow-300/40 hover:bg-yellow-300/10 hover:text-yellow-300"
        >
          in
        </a>

        <a
          href="https://github.com/sadekiyounes"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white/90 transition hover:border-yellow-300/40 hover:bg-yellow-300/10 hover:text-yellow-300"
        >
          gh
        </a>

        <a
          href="https://www.behance.net/sadekiyounes"
          target="_blank"
          rel="noreferrer"
          aria-label="Behance"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white/90 transition hover:border-yellow-300/40 hover:bg-yellow-300/10 hover:text-yellow-300"
        >
          be
        </a>
      </div>
    </div>
  );
}