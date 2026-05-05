"use client";

import { motion } from "framer-motion";

const WHATSAPP_LINK =
  "https://wa.me/212000000000?text=Hello%20Younes%2C%20I%20want%20to%20connect%20with%20you.";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/sadekiyouness/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/21399060399",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-5 w-5">
        <path d="M19.11 17.35c-.27-.14-1.58-.78-1.82-.87-.24-.09-.41-.14-.58.14-.18.27-.68.87-.84 1.05-.15.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.31-.79-.7-1.33-1.57-1.49-1.84-.16-.27-.02-.42.12-.56.12-.12.27-.31.41-.46.13-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.14-.58-1.39-.8-1.9-.21-.51-.42-.43-.58-.44h-.5c-.18 0-.46.07-.7.34-.24.27-.92.9-.92 2.2 0 1.3.94 2.56 1.07 2.74.14.18 1.84 2.81 4.46 3.94.62.27 1.11.43 1.49.55.63.2 1.2.17 1.65.1.5-.07 1.58-.65 1.8-1.28.22-.63.22-1.17.15-1.28-.07-.11-.24-.18-.5-.31Z" />
        <path d="M16.05 3C8.86 3 3 8.73 3 15.79c0 2.27.61 4.48 1.77 6.42L3 29l7-1.81a13.25 13.25 0 0 0 6.05 1.46c7.19 0 13.05-5.73 13.05-12.79C29.1 8.73 23.24 3 16.05 3Zm0 23.52c-1.89 0-3.73-.5-5.35-1.45l-.38-.22-4.15 1.07 1.11-4.03-.25-.41A10.45 10.45 0 0 1 5.4 15.8c0-5.9 4.78-10.7 10.65-10.7S26.7 9.9 26.7 15.8s-4.78 10.72-10.65 10.72Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sadekiyouness/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5ZM.5 8h4V24h-4V8Zm7 0h3.84v2.19h.06c.53-1.01 1.84-2.19 3.79-2.19 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.02c0-1.67-.03-3.82-2.33-3.82-2.34 0-2.69 1.83-2.69 3.7V24h-4V8Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/sadekiyounes",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .5C5.65.5.5 5.66.5 12.02c0 5.1 3.3 9.43 7.88 10.96.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.71.08-.71 1.15.08 1.75 1.18 1.75 1.18 1.02 1.76 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.47.11-3.07 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.6.24 2.78.12 3.07.74.8 1.18 1.82 1.18 3.08 0 4.42-2.7 5.39-5.28 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.53 11.53 0 0 0 23.5 12C23.5 5.66 18.34.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "Behance",
    href: "https://behance.net/sadekiyounes",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M7.61 10.79c1.11-.46 1.78-1.34 1.78-2.63 0-2.05-1.55-3.16-4.33-3.16H0V19h5.11c2.92 0 4.72-1.26 4.72-3.63 0-1.8-.94-2.98-2.22-3.58ZM3.08 7.33h1.77c1.02 0 1.55.4 1.55 1.22 0 .85-.58 1.24-1.62 1.24H3.08V7.33Zm1.93 9.24H3.08v-2.6h1.96c1.21 0 1.85.45 1.85 1.3 0 .86-.67 1.3-1.88 1.3Zm8.51-8.97h5.06V6.23h-5.06v1.37Zm2.55 1.18c-3.14 0-5.1 1.98-5.1 5.25C10.97 17.28 12.83 19 16.08 19c2.5 0 4.25-1.14 4.87-3.07h-2.67c-.22.66-.91 1.07-1.97 1.07-1.48 0-2.34-.78-2.43-2.21H21c.02-.22.04-.55.04-.77 0-3.3-1.89-5.24-4.97-5.24Zm-2.13 4.2c.14-1.28.94-2 2.13-2 1.23 0 1.98.72 2.05 2h-4.18Z" />
      </svg>
    ),
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com/sadekiyounes",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm6.93 4.36a8.3 8.3 0 0 1 1.91 5.1 18.84 18.84 0 0 0-5.67-.09 24.32 24.32 0 0 0-1.3-2.53 11.93 11.93 0 0 0 5.06-2.48Zm-1.28-1.28a10.2 10.2 0 0 1-4.67 2.24A42.2 42.2 0 0 0 10.5 4a8.15 8.15 0 0 1 7.15 1.08ZM8.52 4.55a36.9 36.9 0 0 1 2.4 3.33 34.17 34.17 0 0 1-7.02.09A8.2 8.2 0 0 1 8.52 4.55ZM3.3 9.93h.28a35.84 35.84 0 0 0 8.42-.12c.33.58.65 1.18.94 1.8l-.46.14C8 13.13 5.52 16.03 4.78 17a8.17 8.17 0 0 1-1.48-7.07Zm2.79 8.34c.59-.8 2.73-3.42 7.31-4.95.09-.03.17-.05.26-.08a28 28 0 0 1 1.22 5.15A8.21 8.21 0 0 1 6.09 18.27Zm10.5-.61a30.74 30.74 0 0 0-1.14-4.88 16.84 16.84 0 0 1 5.25.22 8.21 8.21 0 0 1-4.11 4.66Z" />
      </svg>
    ),
  },
];

export default function Contact(): React.JSX.Element {
  return (
    <section id="contact" className="relative bg-transparent px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        
        {/* =========================================
            النسخة الخفيفة جداً للهاتف (بدون أنيميشن)
            ========================================= */}
        <div className="md:hidden">
          <h2 className="text-4xl font-bold tracking-tight text-white">Contact</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
            I’m currently open to strong collaborations, freelance projects, and creative opportunities. Let’s connect in the fastest way.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 rounded-full border border-yellow-300/20 bg-[linear-gradient(90deg,#171717,#0e0e0e)] px-5 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
            >
              <span className="text-base font-medium text-white">Let&apos;s chat on WhatsApp</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 text-black shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-5 w-5">
                  <path d="M19.11 17.35c-.27-.14-1.58-.78-1.82-.87-.24-.09-.41-.14-.58.14-.18.27-.68.87-.84 1.05-.15.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.31-.79-.7-1.33-1.57-1.49-1.84-.16-.27-.02-.42.12-.56.12-.12.27-.31.41-.46.13-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.14-.58-1.39-.8-1.9-.21-.51-.42-.43-.58-.44h-.5c-.18 0-.46.07-.7.34-.24.27-.92.9-.92 2.2 0 1.3.94 2.56 1.07 2.74.14.18 1.84 2.81 4.46 3.94.62.27 1.11.43 1.49.55.63.2 1.2.17 1.65.1.5-.07 1.58-.65 1.8-1.28.22-.63.22-1.17.15-1.28-.07-.11-.24-.18-.5-.31Z" />
                  <path d="M16.05 3C8.86 3 3 8.73 3 15.79c0 2.27.61 4.48 1.77 6.42L3 29l7-1.81a13.25 13.25 0 0 0 6.05 1.46c7.19 0 13.05-5.73 13.05-12.79C29.1 8.73 23.24 3 16.05 3Zm0 23.52c-1.89 0-3.73-.5-5.35-1.45l-.38-.22-4.15 1.07 1.11-4.03-.25-.41A10.45 10.45 0 0 1 5.4 15.8c0-5.9 4.78-10.7 10.65-10.7S26.7 9.9 26.7 15.8s-4.78 10.72-10.65 10.72Z" />
                </svg>
              </span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {socials.map((social) => (
              <a
                key={`mobile-social-${social.name}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white shadow-md active:bg-white/10"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* =========================================
            النسخة الفخمة للحاسوب (تأثيرات حركية كاملة)
            ========================================= */}
        <div className="hidden md:block">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-bold tracking-tight text-white md:text-6xl"
          >
            Contact
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
          >
            I’m currently open to strong collaborations, freelance projects, and creative opportunities. Let’s connect in the fastest way.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex justify-center"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-5 rounded-full border border-yellow-300/20 bg-[linear-gradient(90deg,#171717,#0e0e0e)] px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:scale-[1.02] hover:border-yellow-300/35"
            >
              <span className="text-lg font-medium text-white md:text-[1.9rem] md:leading-none">
                Let&apos;s chat on WhatsApp
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400 text-black shadow-[0_10px_30px_rgba(250,204,21,0.35)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
                  <path d="M19.11 17.35c-.27-.14-1.58-.78-1.82-.87-.24-.09-.41-.14-.58.14-.18.27-.68.87-.84 1.05-.15.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.31-.79-.7-1.33-1.57-1.49-1.84-.16-.27-.02-.42.12-.56.12-.12.27-.31.41-.46.13-.16.18-.27.27-.46.09-.18.05-.34-.02-.48-.07-.14-.58-1.39-.8-1.9-.21-.51-.42-.43-.58-.44h-.5c-.18 0-.46.07-.7.34-.24.27-.92.9-.92 2.2 0 1.3.94 2.56 1.07 2.74.14.18 1.84 2.81 4.46 3.94.62.27 1.11.43 1.49.55.63.2 1.2.17 1.65.1.5-.07 1.58-.65 1.8-1.28.22-.63.22-1.17.15-1.28-.07-.11-.24-.18-.5-.31Z" />
                  <path d="M16.05 3C8.86 3 3 8.73 3 15.79c0 2.27.61 4.48 1.77 6.42L3 29l7-1.81a13.25 13.25 0 0 0 6.05 1.46c7.19 0 13.05-5.73 13.05-12.79C29.1 8.73 23.24 3 16.05 3Zm0 23.52c-1.89 0-3.73-.5-5.35-1.45l-.38-.22-4.15 1.07 1.11-4.03-.25-.41A10.45 10.45 0 0 1 5.4 15.8c0-5.9 4.78-10.7 10.65-10.7S26.7 9.9 26.7 15.8s-4.78 10.72-10.65 10.72Z" />
                </svg>
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            {socials.map((social, index) => (
              <motion.a
                key={`desktop-social-${social.name}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                whileHover={{ y: -6, scale: 1.08, rotate: index % 2 === 0 ? -4 : 4 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md hover:border-yellow-300/20 hover:text-yellow-300"
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ========================================= */}

        <div className="mx-auto mt-12 h-px w-full max-w-4xl bg-white/10" />

        <p className="mt-6 text-xs text-white/45 md:text-sm">
          © 2026 Younes Sadeki. All rights reserved.
        </p>
      </div>
    </section>
  );
}