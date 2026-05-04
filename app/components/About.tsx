"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState, useRef } from "react";

const services = [
  {
    number: "01",
    title: "Graphic Design",
    description: "Brand visuals, campaign creatives, and premium digital assets.",
  },
  {
    number: "02",
    title: "Web Development",
    description: "Modern responsive websites with polished frontend execution.",
  },
  {
    number: "03",
    title: "Media Buying",
    description: "Performance campaigns focused on growth, reach, and results.",
  },
] as const;

const CARD_HEIGHT = 126;
const CARD_GAP = 22;
const SLOT_STEP = CARD_HEIGHT + CARD_GAP;
const AUTO_DURATION = 3200;

export default function About(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  // إيقاف الأنيميشن المعقد على شاشات الهواتف لتخفيف العبء
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // الأنيميشن يعمل فقط إذا كانت الشاشة كبيرة (كمبيوتر)
        if (entry.isIntersecting && window.innerWidth >= 1024) {
          interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % services.length);
          }, AUTO_DURATION);
        } else {
          clearInterval(interval);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  const orderedServices = useMemo(() => {
    const top = services[(activeIndex - 1 + services.length) % services.length];
    const center = services[activeIndex];
    const bottom = services[(activeIndex + 1) % services.length];

    return [
      { ...top, visualSlot: 0 },
      { ...center, visualSlot: 1 },
      { ...bottom, visualSlot: 2 },
    ];
  }, [activeIndex]);

  const dotY = activeIndex === 0 ? 0 : activeIndex === 1 ? SLOT_STEP : SLOT_STEP * 2;

  return (
    <section
      id="about"
      ref={sectionRef}
      // زيادة الـ padding العلوي (pt-28) لكي لا يتداخل مع الـ Header في الهاتف
      className="relative overflow-hidden px-6 pb-24 pt-28 md:pb-28 md:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_58px_1fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="mb-5 inline-flex items-center rounded-full border border-yellow-400/15 bg-yellow-400/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.34em] text-yellow-300/90">
              Services
            </div>

            <h2 className="max-w-[500px] text-[2.2rem] font-black leading-[1.05] tracking-[-0.05em] text-white sm:text-[3.05rem] lg:text-[3.8rem]">
              Three disciplines.
              <br />
              One premium
              <br />
              execution system.
            </h2>

            <p className="mt-6 max-w-[430px] text-[0.96rem] leading-[1.8] text-white/66 md:text-[1rem]">
              Design, frontend execution, and growth performance working together
              as one clean digital engine.
            </p>

            <div className="pointer-events-none absolute -left-14 top-6 h-56 w-56 rounded-full bg-yellow-400/[0.03] blur-[120px]" />
          </motion.div>

          {/* خط المنتصف (يظهر فقط في الكمبيوتر) */}
          <div className="relative hidden h-[420px] items-start justify-center lg:flex">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-yellow-400/22 to-transparent" />
            <motion.div
              animate={{ y: dotY }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-0 -translate-x-1/2"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/18 bg-[radial-gradient(circle,rgba(255,208,0,0.12),rgba(255,208,0,0.03),transparent_72%)]">
                <div className="absolute h-[30px] w-[30px] rounded-full border border-yellow-400/14" />
                <div className="h-[9px] w-[9px] rounded-full bg-yellow-300 shadow-[0_0_18px_rgba(255,210,20,0.75)]" />
              </div>
            </motion.div>
          </div>

          {/* نسخة الهاتف: بطاقات ثابتة وأنيقة لا تتداخل (تختفي في الكمبيوتر) */}
          <div className="flex flex-col gap-4 lg:hidden">
            {services.map((service) => (
              <div
                key={`mobile-${service.number}`}
                className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] px-5 py-6 backdrop-blur-md"
              >
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-yellow-400/50 via-yellow-300/10 to-transparent" />
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.26em] text-yellow-300/88">
                    {service.number}
                  </span>
                  {/* إزالة خاصية الاقتطاع (truncate) ليظهر النص كاملاً */}
                  <h3 className="text-[1.4rem] font-bold leading-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[0.9rem] leading-[1.6] text-white/70">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* نسخة الكمبيوتر: الأنيميشن الفخم (يختفي في الهاتف) */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden h-[420px] lg:block"
          >
            <div className="relative h-full">
              {orderedServices.map((service, index) => {
                const isActive = index === 1;
                const y = service.visualSlot * SLOT_STEP;

                return (
                  <motion.div
                    key={`desktop-${service.number}-${activeIndex}`}
                    initial={false}
                    animate={{
                      y,
                      opacity: isActive ? 1 : 0.3,
                      scale: isActive ? 1 : 0.975,
                    }}
                    transition={{
                      y: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.55, ease: "easeOut" },
                      scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="absolute left-0 top-0 w-full"
                    style={{ height: CARD_HEIGHT }}
                  >
                    <div
                      className={[
                        "relative overflow-hidden rounded-[26px] border backdrop-blur-md",
                        "h-full px-7 py-5",
                        isActive
                          ? "border-yellow-400/18 bg-[linear-gradient(180deg,rgba(255,255,255,0.058),rgba(255,255,255,0.032))] shadow-[0_16px_36px_rgba(0,0,0,0.26)]"
                          : "border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.018))]",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b",
                          isActive
                            ? "from-yellow-400/75 via-yellow-300/28 to-transparent"
                            : "from-white/14 via-white/6 to-transparent",
                        ].join(" ")}
                      />

                      <div className="grid h-full grid-cols-[44px_minmax(0,1fr)] items-center gap-4">
                        <div className="self-start pt-[2px]">
                          <span
                            className={[
                              "text-[11px] font-semibold tracking-[0.26em]",
                              isActive ? "text-yellow-300/88" : "text-white/30",
                            ].join(" ")}
                          >
                            {service.number}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <h3
                            className={[
                              "text-[1.65rem] font-bold leading-none tracking-[-0.035em]",
                              isActive ? "text-white" : "text-white/55",
                            ].join(" ")}
                          >
                            {service.title}
                          </h3>

                          <p
                            className={[
                              "mt-3 max-w-[460px] text-[0.94rem] leading-[1.6]",
                              isActive ? "text-white/66" : "text-white/24",
                            ].join(" ")}
                          >
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {isActive && (
                        <div className="pointer-events-none absolute -right-10 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-yellow-400/[0.04] blur-3xl" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}