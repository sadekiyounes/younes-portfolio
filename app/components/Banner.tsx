"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const roles = ["Graphic Designer", "Web Developer", "Media Buyer"] as const;

const stats = [
  { end: 6, suffix: "+", label: "Years Experience" },
  { end: 90, suffix: "+", label: "Projects" },
  { end: 70, suffix: "+", label: "Clients" },
  { end: 35, suffix: "+", label: "Repeat Clients" },
] as const;

type BannerProps = {
  startStats?: boolean;
};

function useRoleTypewriter(words: readonly string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(words[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const typeSpeed = 90;
    const deleteSpeed = 46;
    const fullWordPause = 1400;
    const emptyPause = 180;

    let timeout: ReturnType<typeof setTimeout>;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);

        if (isDeleting && displayedRole === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        } else if (!isDeleting && displayedRole === currentWord) {
          setIsDeleting(true);
        }
      }, displayedRole === "" ? emptyPause : fullWordPause);

      return () => clearTimeout(timeout);
    }

    if (!isDeleting) {
      if (displayedRole === currentWord) {
        setIsPaused(true);
      } else {
        timeout = setTimeout(() => {
          setDisplayedRole(currentWord.slice(0, displayedRole.length + 1));
        }, typeSpeed);
      }
    } else {
      if (displayedRole === "") {
        setIsPaused(true);
      } else {
        timeout = setTimeout(() => {
          setDisplayedRole(currentWord.slice(0, displayedRole.length - 1));
        }, deleteSpeed);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, isPaused, wordIndex, words]);

  return displayedRole;
}

// 💡 تم عزل الآلة الكاتبة هنا لكي لا تسبب أي ثقل أو تقطيع في الهاتف
function AnimatedRole() {
  const currentRole = useRoleTypewriter(roles);
  return <>{currentRole}</>;
}

function useCountUp(end: number, start: boolean, duration = 1450) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    setCount(0);

    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(end * eased));

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, end, start]);

  return count;
}

function StatItem({
  end,
  suffix,
  label,
  start,
}: {
  end: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const value = useCountUp(end, start);

  return (
    <div className="text-center">
      <div className="text-[1.9rem] font-extrabold leading-none tracking-[-0.03em] text-white md:text-[2.15rem]">
        {value}
        {suffix}
      </div>
      <div className="mt-1.5 text-[10px] leading-none text-white/52 md:text-[12px]">
        {label}
      </div>
    </div>
  );
}

export default function Banner({
  startStats = false,
}: BannerProps): React.JSX.Element {
  // تم إزالة useRoleTypewriter من هنا لتخفيف الضغط على المعالج

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-visible px-6 pb-14 pt-32 md:pb-16 md:pt-44"
    >
      <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center">
        <div className="grid w-full items-center gap-6 lg:grid-cols-[385px_minmax(0,1fr)] lg:gap-8">
          
          {/* قسم الصورة */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex h-[320px] w-full max-w-[385px] items-center justify-center md:h-[350px] lg:mx-0 lg:h-[390px]"
          >
            <div className="absolute left-[12%] top-[15%] h-48 w-48 rounded-full bg-yellow-400/[0.025] blur-[110px]" />
            <div className="absolute h-[250px] w-[250px] rounded-full bg-[radial-gradient(circle,rgba(98,64,255,0.38),rgba(98,64,255,0.16),transparent_72%)] blur-[18px] md:h-[285px] md:w-[285px]" />

            {/* 💡 النسخة الثابتة للهاتف (بدون حركة الصعود والنزول) */}
            <div className="relative z-10 md:hidden">
              <Image
                src="/my-photo.png"
                alt="Younes Sadeki"
                width={320}
                height={320}
                priority
                className="h-auto w-[220px] drop-shadow-[0_18px_50px_rgba(0,0,0,0.48)] sm:w-[238px]"
              />
            </div>

            {/* 💡 النسخة المتحركة للكمبيوتر (مخفية في الهاتف وتبقى تعمل في الحاسوب فقط) */}
            <motion.div
              animate={{ y: [0, -6, 0, 6, 0] }}
              transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
              className="relative z-10 hidden md:block"
            >
              <Image
                src="/my-photo.png"
                alt="Younes Sadeki"
                width={320}
                height={320}
                priority
                className="h-auto md:w-[258px] lg:w-[278px] drop-shadow-[0_18px_50px_rgba(0,0,0,0.48)]"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-[620px] flex-col justify-center"
          >
            <div className="mb-5 inline-flex w-fit items-center rounded-full border border-yellow-300/15 bg-yellow-300/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.34em] text-yellow-300/92">
              Portfolio
            </div>

            <h1 className="text-[2.85rem] font-black leading-[0.94] tracking-[-0.05em] sm:text-[3.45rem] lg:text-[4.35rem]">
              <span className="text-white">Younes</span>{" "}
              <span className="relative inline-block">
                <span className="bg-[linear-gradient(180deg,#ffe35c_0%,#ffd326_26%,#f2bc00_52%,#9f7a00_78%,#1f1a07_100%)] bg-clip-text text-transparent">
                  Sadeki
                </span>

                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[14%] -top-[12%] h-[132%] w-[132%]"
                  viewBox="0 0 360 150"
                  fill="none"
                >
                  <ellipse
                    cx="180"
                    cy="75"
                    rx="155"
                    ry="46"
                    stroke="rgba(255,255,255,0.9)"
                    strokeWidth="3"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 text-[0.95rem] font-medium text-white/78 md:text-[1.02rem]">
              Graphic Designer, Web Developer, and Media Buyer.
            </p>

            <div className="mt-4">
              <h2 className="text-[1.8rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.25rem] lg:text-[2.65rem]">
                <span className="bg-[linear-gradient(180deg,#ffe35c_0%,#ffd326_26%,#f2bc00_52%,#9f7a00_78%,#1f1a07_100%)] bg-clip-text text-transparent">
                  I&apos;m a{" "}
                </span>
                <span className="inline-flex min-h-[1.15em] min-w-[220px] items-center text-white sm:min-w-[290px] lg:min-w-[330px]">
                  {/* 💡 استدعاء المكون الجديد هنا بدون الضغط على الصفحة */}
                  <AnimatedRole />
                  <span className="ml-1 inline-block h-[0.95em] w-[4px] rounded-full bg-yellow-400" />
                </span>
              </h2>
            </div>

            <p className="mt-6 max-w-[560px] text-[0.95rem] leading-[1.72] text-white/74 md:text-[1rem]">
              I build modern websites, create strong visual identities, and run
              performance-driven ad campaigns with a clean and premium digital
              style.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          /* 💡 تم تعديل الحواف لتصبح مستطيلة أنيقة (rounded-[32px]) في الهاتف، ودائرية (rounded-full) في الكمبيوتر */
          className="mt-12 w-full max-w-[980px] rounded-[32px] md:rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.03))] px-8 py-6 md:py-[18px] shadow-[0_14px_36px_rgba(0,0,0,0.26)] backdrop-blur-md"
        >
          <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-y-0">
            {stats.map((stat) => (
              <StatItem
                key={stat.label}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
                start={startStats}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}