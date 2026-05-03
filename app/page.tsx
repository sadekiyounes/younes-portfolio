"use client";

import { useState } from "react";

import SocialBar from "./components/SocialBar";
import Header from "./components/Header";
import Banner from "./components/Banner";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import PortfolioChat from "./components/PortfolioChat";
import PageLoader from "./components/PageLoader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <PageLoader onFinish={() => setLoading(false)} />}

      {!loading && (
        <>
          <Header />
          <SocialBar />
        </>
      )}

      <main className="relative z-0 min-h-screen overflow-x-hidden text-white">
        <div className="relative z-0">
          <Banner startStats={!loading} />
          <About />
          <Experience />
          <Projects />
          <Testimonials />
          <Contact />
        </div>

        {!loading && <PortfolioChat />}
      </main>
    </>
  );
}