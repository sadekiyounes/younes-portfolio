"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type PageLoaderProps = {
  onFinish?: () => void;
};

export default function PageLoader({ onFinish }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let start = Date.now();
    const duration = 1200; // سرعة العداد (1.2 ثانية)

    const animate = () => {
      const now = Date.now();
      const elapsed = now - start;
      const currentProgress = Math.min((elapsed / duration) * 100, 100);

      setProgress(Math.floor(currentProgress));

      if (currentProgress < 100) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(() => {
            document.body.style.overflow = "";
            onFinish?.();
          }, 700); // انتظار انتهاء حركة الانسحاب
        }, 200);
      }
    };

    requestAnimationFrame(animate);

    return () => {
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%", // حركة الانسحاب السينمائية للأعلى
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[20000] flex flex-col items-center justify-center bg-[#030303]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,210,20,0.06),transparent_50%)]" />

          <div className="relative z-10 flex flex-col items-center">
            {/* الاسم بأسلوب فاخر */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 overflow-hidden"
            >
              <span className="ml-[0.4em] text-xl font-light uppercase tracking-[0.4em] text-white/70 sm:text-2xl">
                Younès
              </span>
            </motion.div>

            {/* العداد */}
            <div className="mb-5 text-6xl font-black tracking-tighter text-white sm:text-8xl">
              {progress}<span className="text-yellow-400">.</span>
            </div>

            {/* خط التحميل النحيف جداً (Premium touch) */}
            <div className="h-[1px] w-[200px] overflow-hidden bg-white/10 sm:w-[280px]">
              <motion.div
                className="h-full bg-yellow-400"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* نص سفلي صغير */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: progress > 40 ? 1 : 0 }}
              className="mt-6 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/30 sm:text-[10px]"
            >
              Loading Experience
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}