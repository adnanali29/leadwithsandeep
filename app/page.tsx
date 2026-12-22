"use client";

import React, { useState, useEffect } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar, { PageId } from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeView from "@/components/views/HomeView";
import FrameworkView from "@/components/views/FrameworkView";
import ReflectionView from "@/components/views/ReflectionView";
import AboutView from "@/components/views/AboutView";
import ContactView from "@/components/views/ContactView";
import { playSoftTone } from "@/lib/sound";
import { useMotion } from "@/lib/useMotion";
import { EMPTY_REFLECTION, ReflectionState } from "@/lib/reflection";

const VALID_PAGES: PageId[] = [
  "home",
  "framework",
  "reflection",
  "about",
  "contact",
];

export default function Page() {
  const [activePage, setActivePage] = useState<PageId>("home");
  // Kept in memory only, so answers survive moving between pages but not a reload.
  const [reflection, setReflection] =
    useState<ReflectionState>(EMPTY_REFLECTION);

  useMotion(activePage);

  useEffect(() => {
    const handleHash = () => {
      const raw = window.location.hash.replace("#", "");
      // "#audit" was the old address of the reflection page.
      const hash = (raw === "audit" ? "reflection" : raw || "home") as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleNavigate = (page: PageId) => {
    playSoftTone();
    setActivePage(page);
    window.history.pushState(null, "", `#${page}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementBar />
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-grow">
        {activePage === "home" && <HomeView onNavigate={handleNavigate} />}
        {activePage === "framework" && (
          <FrameworkView onNavigate={handleNavigate} />
        )}
        {activePage === "reflection" && (
          <ReflectionView
            onNavigate={handleNavigate}
            reflection={reflection}
            setReflection={setReflection}
          />
        )}
        {activePage === "about" && <AboutView onNavigate={handleNavigate} />}
        {activePage === "contact" && (
          <ContactView reflection={reflection} />
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

