"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type ProjectFilter = "All" | "Design" | "Development" | "Media";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  gallery: string[];
  role?: string;
  tools?: string;
  category?: string;
  problem?: string;
  solution?: string;
  result?: string;
  scope?: string;
  filter: Exclude<ProjectFilter, "All">[];
}

const filters: ProjectFilter[] = ["All", "Design", "Development", "Media"];
const INITIAL_VISIBLE = 4;
const AUTO_SLIDE_DELAY = 2800;

const allProjects: Project[] = [
  {
    id: 3,
    title: "LCDRPS 2024 — Event Brand System",
    description: "Branding, media, and web assets for a conference launch.",
    image: "/projects/lcdrps2024/cover.png",
    gallery: [
      "/projects/lcdrps2024/cover.png",
      "/projects/lcdrps2024/1v2.png",
      "/projects/lcdrps2024/2.png",
      "/projects/lcdrps2024/3.png",
      "/projects/lcdrps2024/4.png",
      "/projects/lcdrps2024/5.png",
      "/projects/lcdrps2024/6.png",
      "/projects/lcdrps2024/7.png",
      "/projects/lcdrps2024/8.png",
      "/projects/lcdrps2024/9.png",
    ],
    role: "Brand Identity, Campaign Design, Web Design",
    tools: "Illustrator, Photoshop, Figma",
    category: "Design / Event Campaign",
    problem: "Event needed a unified visual presence",
    solution: "Built identity, media, and web assets",
    result: "Full launch-ready event system",
    scope: "Branding, Posters, Website",
    filter: ["Design", "Media", "Development"],
  },
  {
    id: 2,
    title: "SSWWE 2023 — Conference System",
    description:
      "Digital platform for managing conference experience and registrations.",
    image: "/projects/sswwe/cover.png",
    gallery: [
      "/projects/sswwe/cover.png",
      "/projects/sswwe/1.png",
      "/projects/sswwe/2.png",
      "/projects/sswwe/3.png",
      "/projects/sswwe/4.png",
      "/projects/sswwe/5.png",
      "/projects/sswwe/6.png",
      "/projects/sswwe/7.png",
      "/projects/sswwe/8.png",
      "/projects/sswwe/9.png",
      "/projects/sswwe/10.png",
      "/projects/sswwe/11.png",
      "/projects/sswwe/12.png",
      "/projects/sswwe/13.png",
    ],
    role: "UI/UX, Front-End Development",
    tools: "Figma, HTML, CSS, JavaScript",
    category: "Event Platform / Web Experience",
    problem: "Lack of structured event system",
    solution: "Unified digital experience",
    result: "200+ registrations",
    scope: "Website, Registration, Branding",
    filter: ["Design", "Media", "Development"],
  },
  {
    id: 8,
    title: "Jersey Realty — Brand & Lead Generation Campaign",
    description:
      "Premium branding and launch creatives for a real estate development project.",
    image: "/projects/jersey/cover.png",
    gallery: [
      "/projects/jersey/cover.png",
      "/projects/jersey/1v2.png",
      "/projects/jersey/2.png",
      "/projects/jersey/3.png",
      "/projects/jersey/4.png",
      "/projects/jersey/5.png",
      "/projects/jersey/6.png",
      "/projects/jersey/7.png",
      "/projects/jersey/8.png",
    ],
    role: "Logo Design, Brand Identity, Campaign Design",
    tools: "Illustrator, Photoshop, Meta Ads",
    category: "Design / Real Estate Campaign",
    problem: "Project needed a premium launch identity",
    solution: "Built brand system and ad creatives",
    result: "20+ leads from first campaign",
    scope: "Logo, Identity, Posters, Ads",
    filter: ["Design", "Media"],
  },
  {
    id: 4,
    title: "AI Clinic Management Platform",
    description: "Modern system for managing clinics and medical workflows.",
    image: "/projects/clinicms/cover.png",
    gallery: [
      "/projects/clinicms/cover.png",
      "/projects/clinicms/1.png",
      "/projects/clinicms/2.png",
      "/projects/clinicms/3.png",
      "/projects/clinicms/4.png",
      "/projects/clinicms/5.png",
      "/projects/clinicms/6.png",
      "/projects/clinicms/7.png",
      "/projects/clinicms/8.png",
      "/projects/clinicms/9.png",
      "/projects/clinicms/10.png",
      "/projects/clinicms/11.png",
      "/projects/clinicms/12.png",
      "/projects/clinicms/13.png",
      "/projects/clinicms/14.png",
      "/projects/clinicms/15.png",
      "/projects/clinicms/16.png",
      "/projects/clinicms/17.png",
      "/projects/clinicms/18.png",
      "/projects/clinicms/19.png",
      "/projects/clinicms/20.png",
      "/projects/clinicms/21.png",
      "/projects/clinicms/22.png",
      "/projects/clinicms/23.png",
      "/projects/clinicms/24.png",
      "/projects/clinicms/25.png",
      "/projects/clinicms/26.png",
      "/projects/clinicms/27.png",
    ],
    role: "UI/UX, Front-End Development",
    tools: "Figma, React, Next.js",
    category: "SaaS Platform / Healthcare",
    problem: "Fragmented clinic workflows",
    solution: "Unified smart system",
    result: "Streamlined operations",
    scope: "Dashboard, Records, Scheduling",
    filter: ["Development"],
  },
  {
    id: 7,
    title: "Luxury Jewelry Social Media Design",
    description: "Premium social media visuals for a luxury jewelry brand.",
    image: "/projects/jewelry/cover.png",
    gallery: [
      "/projects/jewelry/cover.png",
      "/projects/jewelry/1.png",
      "/projects/jewelry/2.png",
      "/projects/jewelry/3.png",
      "/projects/jewelry/4.png",
      "/projects/jewelry/5.png",
      "/projects/jewelry/6.png",
      "/projects/jewelry/7.png",
      "/projects/jewelry/8.png",
    ],
    role: "Social Media Design, Visual Direction",
    tools: "Photoshop, Illustrator",
    category: "Social Media / Design",
    problem: "Weak social media presence",
    solution: "Luxury-focused visual identity",
    result: "Consistent premium content",
    scope: "Posts, Campaigns, Visual Direction",
    filter: ["Design"],
  },
  {
    id: 10,
    title: "Thinkfluence — Podcast Website",
    description:
      "Modern podcast website designed for episodes, blogs, and audience engagement.",
    image: "/projects/thinkfluence/cover.png",
    gallery: [
      "/projects/thinkfluence/cover.png",
      "/projects/thinkfluence/1v.png",
      "/projects/thinkfluence/3.png",
      "/projects/thinkfluence/4.png",
      "/projects/thinkfluence/5.png",
      "/projects/thinkfluence/6.png",
    ],
    role: "UI/UX Design, Front-End Development",
    tools: "Figma, HTML, CSS, JavaScript",
    category: "Podcast Website / Web Development",
    problem: "Podcast needed a strong digital platform",
    solution: "Built a modern website experience",
    result: "Professional podcast presence",
    scope: "Website, Episodes, Blog, Contact",
    filter: ["Development"],
  },
  {
    id: 6,
    title: "Logo Collection 2023–2025",
    description: "A curated selection of logo designs from 2023 to 2025.",
    image: "/projects/logofolio/cover.png",
    gallery: [
      "/projects/logofolio/cover.png",
      "/projects/logofolio/1.png",
      "/projects/logofolio/2.png",
      "/projects/logofolio/3.png",
      "/projects/logofolio/4.png",
      "/projects/logofolio/5.png",
      "/projects/logofolio/6.png",
      "/projects/logofolio/7.png",
      "/projects/logofolio/8.png",
      "/projects/logofolio/9.png",
      "/projects/logofolio/10.png",
      "/projects/logofolio/11.png",
      "/projects/logofolio/12.png",
    ],
    role: "Logo Design, Brand Identity",
    tools: "Illustrator, Photoshop",
    category: "Logo Design / Visual Identity",
    problem: "Brands need clear identity",
    solution: "Minimal, memorable logos",
    result: "Multi-industry logo set",
    scope: "Logo & Identity",
    filter: ["Design"],
  },
];

function getThumbCount(width: number) {
  if (width < 640) return 3;
  if (width < 1024) return 4;
  return 5;
}

function getCenteredThumbs(gallery: string[], activeIndex: number, count: number) {
  if (!gallery.length) return [];

  const safeCount = Math.min(count, gallery.length);
  const centerOffset = Math.floor(safeCount / 2);

  return Array.from({ length: safeCount }, (_, i) => {
    const realIndex =
      (activeIndex - centerOffset + i + gallery.length) % gallery.length;

    return {
      src: gallery[realIndex],
      realIndex,
      position: i,
    };
  });
}

export default function Projects(): React.JSX.Element {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbCount, setThumbCount] = useState(5);

  useEffect(() => {
    const updateThumbCount = () => {
      setThumbCount(getThumbCount(window.innerWidth));
    };

    updateThumbCount();
    window.addEventListener("resize", updateThumbCount);

    return () => window.removeEventListener("resize", updateThumbCount);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return allProjects;

    return allProjects.filter((project) =>
      project.filter.includes(selectedFilter)
    );
  }, [selectedFilter]);

  const visibleProjects = useMemo(() => {
    return showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE);
  }, [filteredProjects, showAll]);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setActiveIndex(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveIndex(0);
  };

  useEffect(() => {
    if (!selectedProject || selectedProject.gallery.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }, AUTO_SLIDE_DELAY);

    return () => clearInterval(interval);
  }, [selectedProject]);

  useEffect(() => {
    setShowAll(false);
  }, [selectedFilter]);

  const activeImage =
    selectedProject?.gallery[activeIndex] ?? selectedProject?.image ?? "";

  const visibleThumbs = selectedProject
    ? getCenteredThumbs(selectedProject.gallery, activeIndex, thumbCount)
    : [];

  return (
    <>
      <section
        id="projects"
        className="relative overflow-hidden bg-transparent px-4 py-14 sm:px-6 md:py-20"
      >
        <div className="container relative mx-auto max-w-7xl">
          <div className="mb-12 flex justify-center md:mb-16">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-2 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              {filters.map((filter) => {
                const isActive = selectedFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 sm:px-6 md:px-8 md:text-base ${
                      isActive
                        ? "bg-yellow-300 text-black shadow-[0_10px_30px_rgba(255,214,10,0.22)]"
                        : "text-white/80 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            {visibleProjects.map((project, index) => {
              const isEven = index % 2 === 1;

              return (
                <div key={project.id}>
                  
                  {/* 
                    ====================================================
                    النسخة الخاصة بالهاتف (خفيفة جداً بدون أنيميشن + الصورة في الأعلى)
                    ====================================================
                  */}
                  <div className="md:hidden mb-10 overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] shadow-lg">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="relative block w-full aspect-[4/3] bg-[#080808]"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-yellow-300/[0.02]" />
                    </button>

                    <div className="p-5 sm:p-6">
                      <p className="mb-2 text-[11px] font-bold tracking-[0.18em] text-yellow-300 uppercase">
                        Featured Project
                      </p>
                      <h3 className="mb-3 text-2xl font-bold leading-tight text-white">
                        {project.title}
                      </h3>
                      <p className="mb-6 text-sm leading-relaxed text-white/70">
                        {project.description}
                      </p>
                      
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="w-full rounded-full border border-yellow-300/20 bg-yellow-300/[0.06] py-3 text-sm font-semibold text-yellow-300 transition-colors active:bg-yellow-300/[0.15]"
                      >
                        View Case Study
                      </button>
                    </div>
                  </div>

                  {/* 
                    ====================================================
                    النسخة الفخمة للكمبيوتر (بالضبط كما كانت مع الأنيميشن)
                    ====================================================
                  */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden md:block mb-20"
                  >
                    <div
                      className={`relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
                        isEven ? "lg:grid-flow-dense" : ""
                      }`}
                    >
                      <div className={`${isEven ? "lg:col-start-2" : ""}`}>
                        <p className="mb-2 text-sm font-medium text-yellow-300 md:text-lg">
                          Featured Project
                        </p>

                        <h3 className="mb-4 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl xl:text-5xl">
                          {project.title}
                        </h3>

                        <div className="relative z-10 mb-5">
                          <div
                            className={`rounded-2xl border border-yellow-300/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,214,10,0.05))] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.30)] backdrop-blur-md sm:p-5 md:p-7 ${
                              isEven ? "lg:ml-[-18%]" : "lg:w-[calc(100%+18%)]"
                            }`}
                          >
                            <p className="text-sm leading-relaxed text-white/88 md:text-base lg:text-lg">
                              {project.description}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="inline-flex items-center gap-2 rounded-full border border-yellow-300/20 bg-yellow-300/[0.06] px-5 py-3 text-sm font-medium text-yellow-300 transition-all duration-300 hover:border-yellow-300/40 hover:bg-yellow-300/[0.12] hover:text-yellow-200"
                        >
                          View Case Study
                        </button>
                      </div>

                      <div
                        className={`${
                          isEven ? "lg:col-start-1 lg:row-start-1" : ""
                        }`}
                      >
                        {/* الطفو اللانهائي يعمل في الحاسوب فقط */}
                        <motion.button
                          type="button"
                          onClick={() => openProject(project)}
                          animate={{ y: [0, -10, 0, 10, 0] }}
                          transition={{
                            duration: 9,
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatType: "loop",
                          }}
                          className="relative w-full text-left"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#080808] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:p-3">
                            <div className="absolute inset-0 rounded-2xl bg-yellow-300/[0.04] blur-2xl" />

                            <div className="relative h-full w-full overflow-hidden rounded-lg border border-yellow-300/10">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                              />
                            </div>
                          </div>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {filteredProjects.length > INITIAL_VISIBLE && (
            <div className="mt-6 md:mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="rounded-full border border-yellow-300/20 bg-yellow-300/[0.06] px-7 py-3 text-sm font-medium text-yellow-300 transition-all duration-300 hover:border-yellow-300/40 hover:bg-yellow-300/[0.12] hover:text-yellow-200"
              >
                {showAll ? "Show Less" : "View More Projects"}
              </button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProject}
            /* تقليل الـ blur في الهاتف لتسريع الأداء */
            className="fixed inset-0 z-[999] overflow-y-auto bg-[#050505]/95 backdrop-blur-sm md:bg-black/80 md:backdrop-blur-md"
          >
            <div className="flex min-h-screen items-start justify-center px-3 py-16 sm:px-4 sm:py-24 lg:items-center lg:px-6 lg:py-8">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.985 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[1120px] rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,214,10,0.04))] p-3 shadow-[0_30px_100px_rgba(0,0,0,0.55)] md:backdrop-blur-2xl sm:rounded-[28px] sm:p-4 md:p-5 lg:p-5"
              >
                <button
                  type="button"
                  onClick={closeProject}
                  className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-xl text-white transition hover:bg-white/10 sm:right-4 sm:top-4"
                  aria-label="Close project"
                >
                  ×
                </button>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.48fr)_340px] lg:items-stretch lg:gap-5 xl:grid-cols-[minmax(0,1.5fr)_360px]">
                  <div className="min-w-0 lg:h-full">
                    <div className="flex h-full flex-col gap-3">
                      <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-yellow-300/10 bg-[#0a0a0a] shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:min-h-[380px] lg:min-h-[470px]">
                        
                        {/* عرض الصور في الهاتف (سريع وثابت وبدون ضغط) */}
                        <div className="md:hidden absolute inset-0">
                          <Image
                            src={activeImage}
                            alt={selectedProject.title}
                            fill
                            sizes="100vw"
                            className="object-contain p-2"
                          />
                        </div>

                        {/* عرض الصور في الكمبيوتر (مع تأثير انتقال ناعم) */}
                        <div className="hidden md:block absolute inset-0">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeImage}
                              initial={{ opacity: 0.35, scale: 1.015 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.2, scale: 0.99 }}
                              transition={{ duration: 0.4, ease: "easeInOut" }}
                              className="absolute inset-0"
                            >
                              <Image
                                src={activeImage}
                                alt={selectedProject.title}
                                fill
                                sizes="58vw"
                                className="object-contain p-3"
                              />
                            </motion.div>
                          </AnimatePresence>
                        </div>

                      </div>

                      <div className="relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.02] px-3 py-3">
                        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0b]/80 to-transparent" />
                        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0b0b0b] via-[#0b0b0b]/80 to-transparent" />

                        <div className="flex items-center justify-center gap-2 overflow-hidden sm:gap-3">
                          {visibleThumbs.map((thumb) => {
                            const centerIndex = Math.floor(
                              visibleThumbs.length / 2
                            );
                            const isActive = thumb.realIndex === activeIndex;
                            const isCenter = thumb.position === centerIndex;
                            const isNearCenter =
                              thumb.position === centerIndex - 1 ||
                              thumb.position === centerIndex + 1;
                            const isEdge =
                              thumb.position === 0 ||
                              thumb.position === visibleThumbs.length - 1;

                            return (
                              <button
                                key={`${thumb.src}-${thumb.realIndex}-${activeIndex}`}
                                type="button"
                                onClick={() => setActiveIndex(thumb.realIndex)}
                                className={`relative shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ${
                                  isCenter
                                    ? "h-[72px] w-[96px] sm:h-[84px] sm:w-[112px] md:h-[88px] md:w-[118px]"
                                    : isNearCenter
                                      ? "h-[68px] w-[88px] sm:h-[80px] sm:w-[104px] md:h-[84px] md:w-[110px]"
                                      : "h-[64px] w-[80px] sm:h-[74px] sm:w-[92px] md:h-[78px] md:w-[98px]"
                                } ${
                                  isActive
                                    ? "border-yellow-300 ring-1 ring-yellow-300/50"
                                    : "border-white/10 hover:border-yellow-300/40"
                                } ${isEdge ? "opacity-45" : "opacity-100"}`}
                              >
                                <Image
                                  src={thumb.src}
                                  alt={`${selectedProject.title} ${thumb.realIndex + 1}`}
                                  fill
                                  sizes="160px"
                                  className="object-cover"
                                />

                                {isActive && (
                                  <div className="absolute inset-0 bg-yellow-300/10" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col justify-center text-white lg:py-1">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-300 sm:text-xs">
                      {selectedProject.category}
                    </p>

                    <h3 className="mb-3 text-2xl font-bold leading-[1.08] sm:text-3xl lg:text-[40px]">
                      {selectedProject.title}
                    </h3>

                    <p className="mb-4 text-sm leading-6 text-white/78 sm:text-[15px] sm:leading-7">
                      {selectedProject.description}
                    </p>

                    <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="mb-2 text-[13px] leading-6 text-white/84">
                        <span className="font-semibold text-white">Problem:</span>{" "}
                        {selectedProject.problem}
                      </p>
                      <p className="text-[13px] leading-6 text-white/84">
                        <span className="font-semibold text-white">Solution:</span>{" "}
                        {selectedProject.solution}
                      </p>
                    </div>

                    <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="text-[13px] leading-6 text-white/84">
                        <span className="font-semibold text-white">Result:</span>{" "}
                        <span className="text-yellow-300">
                          {selectedProject.result}
                        </span>
                      </p>
                      <p className="mt-2 text-[13px] leading-6 text-white/78">
                        <span className="font-semibold text-white">Scope:</span>{" "}
                        {selectedProject.scope}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="mb-2 text-[13px] leading-6 text-white/84">
                        <span className="font-semibold text-white">Role:</span>{" "}
                        {selectedProject.role}
                      </p>
                      <p className="text-[13px] leading-6 text-white/84">
                        <span className="font-semibold text-white">Tools:</span>{" "}
                        {selectedProject.tools}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}