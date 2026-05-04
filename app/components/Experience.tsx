"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type SkillType =
  | "photoshop"
  | "illustrator"
  | "figma"
  | "html"
  | "css"
  | "javascript"
  | "meta"
  | "vscode"
  | "n8n"
  | "manychat";

type RingItem = {
  name: string;
  type: SkillType;
  angle: number;
};

const outerRing: RingItem[] = [
  { name: "Photoshop", type: "photoshop", angle: -90 },
  { name: "Illustrator", type: "illustrator", angle: -25 },
  { name: "VS Code", type: "vscode", angle: 35 },
  { name: "n8n", type: "n8n", angle: 95 },
  { name: "Figma", type: "figma", angle: 155 },
  { name: "ManyChat", type: "manychat", angle: 220 },
];

const innerRing: RingItem[] = [
  { name: "Meta Ads", type: "meta", angle: -95 },
  { name: "HTML", type: "html", angle: -10 },
  { name: "CSS", type: "css", angle: 80 },
  { name: "JavaScript", type: "javascript", angle: 180 },
];

const OUTER_DURATION = 32;
const INNER_DURATION = 24;

function getPosition(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius,
  };
}

function SkillBadge({
  type,
  size = "lg",
}: {
  type: SkillType;
  size?: "sm" | "lg";
}) {
  const shellSize =
    size === "lg"
      ? "h-[66px] w-[66px] md:h-[82px] md:w-[82px]"
      : "h-[50px] w-[50px] md:h-[60px] md:w-[60px]";

  const innerSize =
    size === "lg"
      ? "h-[46px] w-[46px] md:h-[56px] md:w-[56px]"
      : "h-[36px] w-[36px] md:h-[44px] md:w-[44px]";

  const imageSize = size === "lg" ? 38 : 26;
  const iconSvgSize =
    size === "lg" ? "h-8 w-8 md:h-10 md:w-10" : "h-6 w-6 md:h-8 md:w-8";

  const shellClass = `
    relative flex items-center justify-center rounded-full
    border border-white/12 bg-white/[0.07] backdrop-blur-xl
    shadow-[0_14px_35px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]
    ${shellSize}
  `;

  const layers = (
    <>
      <div className="absolute inset-[1px] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02))]" />
      <div className="absolute inset-0 rounded-full ring-1 ring-white/8" />
    </>
  );

  if (type === "photoshop") {
    return (
      <div className={shellClass}>
        {layers}
        <div
          className={`relative z-10 flex items-center justify-center rounded-full border border-sky-400/20 bg-[#001E36] ${innerSize}`}
        >
          <span className="text-[0.95rem] font-black tracking-tight text-[#31A8FF] md:text-[1.15rem]">
            Ps
          </span>
        </div>
      </div>
    );
  }

  if (type === "illustrator") {
    return (
      <div className={shellClass}>
        {layers}
        <div
          className={`relative z-10 flex items-center justify-center rounded-full border border-orange-400/20 bg-[#2B1200] ${innerSize}`}
        >
          <span className="text-[0.95rem] font-black tracking-tight text-[#FF9A00] md:text-[1.15rem]">
            Ai
          </span>
        </div>
      </div>
    );
  }

  if (type === "figma") {
    return (
      <div className={shellClass}>
        {layers}
        <svg viewBox="0 0 64 64" className={`relative z-10 ${iconSvgSize}`} fill="none">
          <rect x="16" y="6" width="16" height="16" rx="8" fill="#F24E1E" />
          <rect x="16" y="22" width="16" height="16" rx="8" fill="#A259FF" />
          <rect x="16" y="38" width="16" height="16" rx="8" fill="#0ACF83" />
          <rect x="32" y="6" width="16" height="16" rx="8" fill="#FF7262" />
          <rect x="32" y="22" width="16" height="16" rx="8" fill="#1ABCFE" />
        </svg>
      </div>
    );
  }

  if (type === "html") {
    return (
      <div className={shellClass}>
        {layers}
        <svg viewBox="0 0 64 64" className={`relative z-10 ${iconSvgSize}`} fill="none">
          <path d="M12 8h40l-4 42-16 6-16-6-4-42Z" fill="#E44D26" />
          <path d="M32 52V12h16l-3.2 34.4L32 52Z" fill="#F16529" />
          <path
            d="M22.2 18h19.6l-.6 6H28.7l.8 8h10.8l-1.4 13.2-7.1 2.4-7.1-2.4-.5-5.6H29l.2 1.7 2.1.7 2.2-.7.5-4.2H24.5l-2.3-20.2Z"
            fill="#fff"
          />
        </svg>
      </div>
    );
  }

  if (type === "css") {
    return (
      <div className={shellClass}>
        {layers}
        <svg viewBox="0 0 64 64" className={`relative z-10 ${iconSvgSize}`} fill="none">
          <path d="M12 8h40l-4 42-16 6-16-6-4-42Z" fill="#264DE4" />
          <path d="M32 52V12h16l-3.2 34.4L32 52Z" fill="#2965F1" />
          <path
            d="M22 18h20l-.6 6H28.9l.4 4h11.8l-1.6 17.2-7.3 2.4-7.2-2.4-.5-5.8h5.2l.2 1.8 2.3.8 2.4-.8.5-5H24.3L22 18Z"
            fill="#fff"
          />
        </svg>
      </div>
    );
  }

  if (type === "javascript") {
    return (
      <div className={shellClass}>
        {layers}
        <div
          className={`relative z-10 flex items-center justify-center rounded-full bg-[#F7DF1E] ${innerSize}`}
        >
          <span className="text-[0.85rem] font-black text-black md:text-[1rem]">
            JS
          </span>
        </div>
      </div>
    );
  }

  if (type === "meta") {
    return (
      <div className={shellClass}>
        {layers}
        <Image
          src="/skills/meta.png"
          alt="Meta"
          width={imageSize}
          height={imageSize}
          className="relative z-10 object-contain"
          unoptimized
        />
      </div>
    );
  }

  if (type === "vscode") {
    return (
      <div className={shellClass}>
        {layers}
        <Image
          src="/skills/vscode.png"
          alt="VS Code"
          width={imageSize}
          height={imageSize}
          className="relative z-10 object-contain"
          unoptimized
        />
      </div>
    );
  }

  if (type === "manychat") {
    return (
      <div className={shellClass}>
        {layers}
        <Image
          src="/skills/manychat.png"
          alt="ManyChat"
          width={imageSize}
          height={imageSize}
          className="relative z-10 object-contain"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div className={shellClass}>
      {layers}
      <Image
        src="/skills/n8n.png"
        alt="n8n"
        width={imageSize}
        height={imageSize}
        className="relative z-10 object-contain"
        unoptimized
      />
    </div>
  );
}

function OrbitIcon({
  item,
  radius,
  size,
  duration,
  reverse,
  delay,
}: {
  item: RingItem;
  radius: number;
  size: "sm" | "lg";
  duration: number;
  reverse: boolean;
  delay: number;
}) {
  const pos = getPosition(item.angle, radius);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.2, x: 0, y: 0, filter: "blur(10px)" }}
      whileInView={{
        opacity: 1,
        scale: 1,
        x: pos.x,
        y: pos.y,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay,
        type: "spring",
        stiffness: 95,
        damping: 16,
      }}
      className="absolute left-1/2 top-1/2"
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        animate={{ rotate: reverse ? 360 : -360 }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        <SkillBadge type={item.type} size={size} />
      </motion.div>
    </motion.div>
  );
}

{/* تم تعديل هذا القسم ليظهر فقط في الكمبيوتر ويختفي من الهاتف */}
function RingOrbit({
  items,
  radiusDesktop,
  duration,
  reverse = false,
  size = "lg",
}: {
  items: RingItem[];
  radiusDesktop: number;
  duration: number;
  reverse?: boolean;
  size?: "sm" | "lg";
}) {
  return (
    <motion.div
      className="absolute inset-0 hidden md:block"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{
        duration,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      {items.map((item, index) => (
        <OrbitIcon
          key={`${item.name}-desktop`}
          item={item}
          radius={radiusDesktop}
          size={size}
          duration={duration}
          reverse={reverse}
          delay={0.08 + index * 0.06}
        />
      ))}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#040404] px-4 py-20 text-white sm:px-6 md:px-10 lg:px-16"
    >
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-[18%] h-56 w-56 -translate-x-1/2 rounded-full bg-yellow-300/10 blur-[120px]" />
        <div className="absolute left-[18%] top-[58%] h-44 w-44 rounded-full bg-yellow-400/5 blur-[120px]" />
        <div className="absolute right-[12%] top-[38%] h-48 w-48 rounded-full bg-yellow-500/5 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,214,10,0.045),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.014),transparent_20%,transparent_80%,rgba(255,255,255,0.01))]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
          >
            <div className="mb-5 inline-flex items-center rounded-full border border-yellow-300/15 bg-yellow-300/6 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-yellow-300/85">
              Skills & Tools
            </div>

            <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              Dual orbit system.
              <br />
              Balanced motion.
              <br />
              Fixed icons.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/58 sm:text-base">
              A focused visual system for the tools I actually use in design,
              development, automation, and digital campaigns.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70">
                Design
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70">
                Frontend
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70">
                Automation
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70">
                Ads
              </span>
            </div>
          </motion.div>

          {/* تم تعديل هذا القسم ليصبح عمودي في الهاتف لترتيب العناصر بدون تداخل */}
          <div className="relative mx-auto flex min-h-[420px] w-full max-w-[620px] flex-col items-center justify-center sm:min-h-[500px] lg:min-h-[620px]">
            
            {/* دوائر الخلفية (شغالة في الكمبيوتر فقط) */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-yellow-300/7 sm:h-[350px] sm:w-[350px] lg:h-[470px] lg:w-[470px]" />
              <div className="absolute left-1/2 top-1/2 h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-yellow-300/8 sm:h-[230px] sm:w-[230px] lg:h-[300px] lg:w-[300px]" />
              <div className="absolute left-1/2 top-1/2 h-[110px] w-[110px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/10 blur-[65px] sm:h-[130px] sm:w-[130px] lg:h-[170px] lg:w-[170px]" />
              <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.03] blur-[120px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]" />
            </div>

            {/* المدارات للكمبيوتر فقط */}
            <RingOrbit
              items={outerRing}
              radiusDesktop={235}
              duration={OUTER_DURATION}
              reverse={false}
              size="lg"
            />
            <RingOrbit
              items={innerRing}
              radiusDesktop={150}
              duration={INNER_DURATION}
              reverse={true}
              size="sm"
            />

            {/* الدائرة الرئيسية YS Core */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mb-10 md:mb-0"
            >
              <div className="relative flex h-[102px] w-[102px] items-center justify-center rounded-full border border-yellow-300/22 bg-white/[0.07] backdrop-blur-2xl shadow-[0_24px_80px_rgba(255,204,0,0.14),0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] sm:h-[118px] sm:w-[118px] lg:h-[150px] lg:w-[150px]">
                <div className="absolute inset-[1px] rounded-full bg-[linear-gradient(180deg,rgba(255,217,79,0.18),rgba(255,255,255,0.03))]" />
                <div className="absolute -inset-6 rounded-full bg-yellow-300/12 blur-3xl" />
                <div className="absolute inset-0 rounded-full ring-1 ring-yellow-300/10" />

                <div className="relative text-center">
                  <div className="text-[1.9rem] font-black tracking-[-0.06em] text-white sm:text-[2.1rem] lg:text-[2.7rem]">
                    YS
                  </div>
                  <div className="mt-1 text-[9px] uppercase tracking-[0.34em] text-yellow-300/85 lg:text-[10px]">
                    Core
                  </div>
                </div>
              </div>
            </motion.div>

            {/* شبكة الأيقونات للهاتف فقط (خفيفة جداً ومنظمة وبدون تداخل) */}
            <div className="relative z-20 flex w-full max-w-[320px] flex-wrap justify-center gap-3 md:hidden">
              {[...innerRing, ...outerRing].map((item, index) => (
                <motion.div
                  key={`mobile-grid-${item.name}`}
                  initial={{ opacity: 0, scale: 0.6, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.04 + 0.1,
                    type: "spring",
                    stiffness: 110,
                  }}
                >
                  <SkillBadge type={item.type} size="sm" />
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}