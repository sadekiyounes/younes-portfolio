"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  tag: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Client at Oreima",
    role: "E-commerce Brand",
    tag: "Web Design",
    rating: 5,
    text: "Professional execution, elegant design direction, and a strong sense of premium presentation from start to finish.",
  },
  {
    id: 2,
    name: "Medical Brand Client",
    role: "Clinic Owner",
    tag: "Brand Identity",
    rating: 5,
    text: "The work felt clean, trustworthy, and polished. The final result matched exactly the premium image we wanted.",
  },
  {
    id: 3,
    name: "Startup Founder",
    role: "Tech Product",
    tag: "Landing Page",
    rating: 5,
    text: "Fast, thoughtful, and visually strong. The project looked modern and convincing from the first screen.",
  },
  {
    id: 4,
    name: "Retail Business Owner",
    role: "Store Manager",
    tag: "Ads Creative",
    rating: 5,
    text: "Clear communication, smart visuals, and creative decisions that made the campaign feel much stronger.",
  },
  {
    id: 5,
    name: "Brand Client",
    role: "Business Owner",
    tag: "Graphic Design",
    rating: 5,
    text: "Very reliable and detail-focused. The presentation quality alone made the whole project feel high-end.",
  },
  {
    id: 6,
    name: "Product Client",
    role: "Founder",
    tag: "UI / UX",
    rating: 5,
    text: "Strong visual taste and excellent structure. The design looked premium and easy to trust immediately.",
  },
  {
    id: 7,
    name: "Clinic Client",
    role: "Healthcare Business",
    tag: "Branding",
    rating: 5,
    text: "Clean direction, premium execution, and a final identity that felt trustworthy and highly professional.",
  },
  {
    id: 8,
    name: "Campaign Client",
    role: "Marketing Manager",
    tag: "Ads",
    rating: 5,
    text: "The creative quality was much better than expected and the presentation made the work feel instantly credible.",
  },
  {
    id: 9,
    name: "Store Owner",
    role: "Retail Business",
    tag: "Creative Design",
    rating: 5,
    text: "Strong taste, fast delivery, and polished details throughout the whole project experience.",
  },
  {
    id: 10,
    name: "Founder Client",
    role: "Startup",
    tag: "UI Design",
    rating: 5,
    text: "A very premium result with clear thinking behind every visual choice and layout decision.",
  },
];

const AUTO_DELAY = 3200;
const CARD_WIDTH = 320;
const CARD_GAP = 20;
const VISIBLE_CARDS = 5;

export default function Testimonials(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_DELAY);

    return () => clearInterval(interval);
  }, []);

  const getVisibleCards = () => {
    const cards = [];
    for (let offset = -2; offset <= 2; offset++) {
      const index =
        (activeIndex + offset + testimonials.length) % testimonials.length;
      cards.push({
        ...testimonials[index],
        offset,
      });
    }
    return cards;
  };

  const visibleCards = getVisibleCards();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-transparent px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 inline-flex rounded-full border border-yellow-300/20 bg-yellow-300/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-yellow-300">
            What Clients Say
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white md:text-5xl xl:text-6xl">
            Trusted feedback from selected collaborations.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
            A few short notes from clients and collaborations across branding,
            websites, and digital execution.
          </p>
        </div>

        <div className="relative mx-auto flex min-h-[340px] max-w-[1680px] items-center justify-center overflow-hidden py-6">
          <div className="relative h-[300px] w-full">
            {visibleCards.map((item) => {
              const isCenter = item.offset === 0;

              const xMap: Record<number, number> = {
                [-2]: -680,
                [-1]: -340,
                [0]: 0,
                [1]: 340,
                [2]: 680,
              };

              const scaleMap: Record<number, number> = {
                [-2]: 0.82,
                [-1]: 0.9,
                [0]: 1,
                [1]: 0.9,
                [2]: 0.82,
              };

              const opacityMap: Record<number, number> = {
                [-2]: 0.28,
                [-1]: 0.55,
                [0]: 1,
                [1]: 0.55,
                [2]: 0.28,
              };

              return (
                <motion.div
                  key={`${item.id}-${activeIndex}-${item.offset}`}
                  initial={false}
                  animate={{
                    x: xMap[item.offset],
                    scale: scaleMap[item.offset],
                    opacity: opacityMap[item.offset],
                  }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-1/2 top-0 -translate-x-1/2 rounded-[28px] border p-6 backdrop-blur-2xl md:p-7 ${
                    isCenter
                      ? "z-30 border-yellow-300/25 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,214,10,0.07))] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                      : item.offset === -1 || item.offset === 1
                      ? "z-20 border-white/8 bg-white/[0.03]"
                      : "z-10 border-white/5 bg-white/[0.02]"
                  }`}
                  style={{
                    width: `${CARD_WIDTH}px`,
                    minHeight: "290px",
                  }}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">{item.role}</p>
                    </div>

                    <span className="rounded-full border border-yellow-300/15 bg-yellow-300/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-yellow-300">
                      {item.tag}
                    </span>
                  </div>

                  <div className="mb-4 flex items-center gap-1 text-yellow-300">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <span key={i} className="text-sm">
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-sm leading-7 text-white/78 md:text-base">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-yellow-300"
                  : "w-2.5 bg-white/20 hover:bg-white/35"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}