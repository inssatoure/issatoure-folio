// Portfolio — Issa Toure
// Based on folio template (MIT License) by Ayush Singh

import { METADATA, IProject, TimelineNodeV2, PROJECTS, TIMELINE } from "../constants";
import Head from "next/head";
import React, { useEffect, useState } from "react";
import type { GetStaticProps } from "next";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import Layout from "@/components/common/layout";
import Header from "@/components/common/header";
import ProgressIndicator from "@/components/common/progress-indicator";
import Cursor from "@/components/common/cursor";
import HeroSection from "@/components/home/hero";
import ProjectsSection from "@/components/home/projects";
import QuoteSection from "@/components/home/quote";
import SkillsSection from "@/components/home/skills";
import CollaborationSection from "@/components/home/collaboration";
import Footer from "@/components/common/footer";
import TimelineSection from "@/components/home/timeline";
import Scripts from "@/components/common/scripts";
import AboutSection from "@/components/home/about";
import { getProjects, getTimeline } from "@/lib/sanity";

const DEBOUNCE_TIME = 100;

export const isSmallScreen = (): boolean => document.body.clientWidth < 767;
export const NO_MOTION_PREFERENCE_QUERY =
  "(prefers-reduced-motion: no-preference)";

export interface IDesktop {
  isDesktop: boolean;
}

interface HomeProps {
  projects: IProject[];
  timeline: TimelineNodeV2[];
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  try {
    const [sanityProjects, sanityTimeline] = await Promise.all([
      getProjects(),
      getTimeline(),
    ]);

    return {
      props: {
        projects: sanityProjects?.length ? sanityProjects : PROJECTS,
        timeline: sanityTimeline?.length ? sanityTimeline : TIMELINE,
      },
      revalidate: 60, // ISR: re-generate at most once per minute
    };
  } catch {
    // Sanity unavailable — fall back to static constants
    return {
      props: {
        projects: PROJECTS,
        timeline: TIMELINE,
      },
      revalidate: 60,
    };
  }
};

export default function Home({ projects, timeline }: HomeProps) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });

  const [isDesktop, setisDesktop] = useState(true);

  let timer: NodeJS.Timeout = null;

  const debouncedDimensionCalculator = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const isDesktopResult =
        typeof window.orientation === "undefined" &&
        navigator.userAgent.indexOf("IEMobile") === -1;

      window.history.scrollRestoration = "manual";

      setisDesktop(isDesktopResult);
    }, DEBOUNCE_TIME);
  };

  useEffect(() => {
    debouncedDimensionCalculator();

    window.addEventListener("resize", debouncedDimensionCalculator);
    return () =>
      window.removeEventListener("resize", debouncedDimensionCalculator);
  }, [timer]);

  const renderBackdrop = (): React.ReactNode => (
    <div className="fixed top-0 left-0 h-screen w-screen bg-gray-900 -z-1"></div>
  );

  return (
    <>
      <Head>
        <title>{METADATA.title}</title>
      </Head>
      <Layout>
        <Header />
        <ProgressIndicator />
        <Cursor isDesktop={isDesktop} />
        <main className="flex-col flex">
          {renderBackdrop()}
          <HeroSection />
          <AboutSection />
          <ProjectsSection isDesktop={isDesktop} projects={projects} />
          <QuoteSection />
          <SkillsSection />
          <TimelineSection isDesktop={isDesktop} timeline={timeline} />
          <CollaborationSection />
          <Footer />
        </main>
        <Scripts />
      </Layout>
    </>
  );
}
