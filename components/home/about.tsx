// Portfolio — Issa Toure
// Based on folio template (MIT License) by Ayush Singh

import { gsap, Linear } from "gsap";
import React, { MutableRefObject, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRouter } from "next/router";

const ABOUT_TEXT = {
  en: {
    line1: "I am a digital transformation expert who bridges the gap between technology and human impact across Africa.",
    line2: "I train entrepreneurs, lead AI-powered programs, and build tech-driven solutions for real economic growth.",
  },
  fr: {
    line1: "Je suis un expert en transformation digitale qui fait le lien entre la technologie et l'impact humain en Afrique.",
    line2: "Je forme des entrepreneurs, pilote des programmes basés sur l'IA, et construis des solutions technologiques pour une croissance économique réelle.",
  },
};

const AboutSection = () => {
  const quoteRef: MutableRefObject<HTMLDivElement> = useRef(null);
  const targetSection: MutableRefObject<HTMLDivElement> = useRef(null);
  const [willChange, setwillChange] = useState(false);
  const { locale } = useRouter();
  const t = ABOUT_TEXT[locale as keyof typeof ABOUT_TEXT] || ABOUT_TEXT.en;

  const initAboutAnimation = (
    quoteRef: MutableRefObject<HTMLDivElement>,
    targetSection: MutableRefObject<HTMLDivElement>
  ): ScrollTrigger => {
    const timeline = gsap.timeline({
      defaults: { ease: Linear.easeNone, duration: 0.1 },
    });
    timeline
      .fromTo(quoteRef.current.querySelector(".about-1"), { opacity: 0.2 }, { opacity: 1 })
      .to(quoteRef.current.querySelector(".about-1"), { opacity: 0.2, delay: 0.5 })
      .fromTo(quoteRef.current.querySelector(".about-2"), { opacity: 0.2 }, { opacity: 1 }, "<")
      .to(quoteRef.current.querySelector(".about-2"), { opacity: 0.2, delay: 1 });

    return ScrollTrigger.create({
      trigger: targetSection.current,
      start: "center 80%",
      end: "center top",
      scrub: 0,
      animation: timeline,
      onToggle: (self) => setwillChange(self.isActive),
    });
  };

  useEffect(() => {
    const instance = initAboutAnimation(quoteRef, targetSection);
    return instance.kill;
  }, [quoteRef, targetSection]);

  return (
    <section
      className="tall:pt-20 tall:pb-16 pt-40 pb-24 w-full relative select-none section-container"
      ref={targetSection}
    >
      <h1 ref={quoteRef} className="font-medium text-3xl sm:text-4xl md:text-6xl">
        <span className={`about-1 leading-tight ${willChange ? "will-change-opacity" : ""}`}>
          {t.line1}{" "}
        </span>
        <span className={`about-2 leading-tight ${willChange ? "will-change-opacity" : ""}`}>
          {t.line2}
        </span>
      </h1>
    </section>
  );
};

export default AboutSection;
