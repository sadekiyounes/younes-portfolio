"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectOverlay() {
  const [open, setOpen] = useState(false);
  const gallery = [
    "/project-2.webp",
    "/project-2.webp",
    "/project-2.webp",
    "/project-2.webp",
    "/project-2.webp",
  ];
  const [activeImage, setActiveImage] = useState(gallery[0]);

  // لمنع التمرير في الخلفية عند فتح النافذة
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [open]);

  return (
    <>
      {/* Project Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={() => {
          setActiveImage(gallery[0]);
          setOpen(true);
        }}
        className="relative w-full cursor-pointer overflow-hidden rounded-[20px] aspect-[4/3]"
      >
        <Image
          src={gallery[0]}
          alt="Project cover"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-[80%] max-w-[1100px] grid-cols-1 gap-7 overflow-y-auto rounded-[25px] border border-white/10 bg-white/5 p-7 backdrop-blur-3xl md:grid-cols-[1.5fr_1fr]"
            >
              {/* Left Side (Images) */}
              <div className="flex flex-col gap-4">
                <div className="relative aspect-video w-full overflow-hidden rounded-[20px]">
                  <Image
                    src={activeImage}
                    alt="Project preview"
                    fill
                    sizes="(max-width: 1100px) 80vw, 60vw"
                    className="object-cover"
                  />
                </div>

                {/* Thumbnails */}
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-yellow-300">
                  {gallery.map((image, index) => {
                    const isActive = activeImage === image;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveImage(image)}
                        className={`relative h-[78px] w-[110px] shrink-0 overflow-hidden rounded-xl transition-all ${
                          isActive ? "border-2 border-yellow-400 opacity-100" : "border border-white/10 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          fill
                          sizes="110px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Side (Info) */}
              <div className="text-white flex flex-col justify-center">
                <h2 className="mb-2.5 text-3xl font-bold">Apple Vision HR Dashboard</h2>
                <p className="mb-5 text-[15px] leading-relaxed text-white/70">
                  Futuristic HR dashboard concept designed with a glass UI style inspired by Apple Vision interfaces.
                </p>
                <div className="mb-2.5 flex flex-col gap-2">
                  <p><strong className="text-white">Role:</strong> <span className="text-white/80">UI / UX Design</span></p>
                  <p><strong className="text-white">Tools:</strong> <span className="text-white/80">Figma</span></p>
                </div>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit items-center justify-center rounded-[10px] bg-yellow-400 px-6 py-3 font-bold text-black transition-transform hover:scale-105"
                >
                  View Full Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}