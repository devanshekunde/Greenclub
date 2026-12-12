"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sprout } from "lucide-react";
import { OrganicEdge } from "./OrganicDecor";

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-forest-dark text-[var(--color-on-dark)] paper-grain overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs tracking-wider uppercase text-[var(--color-on-dark-muted)]">
              <Sprout className="w-3.5 h-3.5 text-[#7cc987]" />
              <span>Thakur College of Engineering &amp; Technology · Est. Aug 2023</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white">
              Small Actions.
              <br />
              <span className="italic font-normal text-[#b9dfbe]">
                Big Impact.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-on-dark-muted)] max-w-xl leading-relaxed">
              We are a student-driven movement at TCET, Kandivali East, building a
              cleaner, water-wise, and biodiverse campus—through weekend clean-ups,
              festival flower recycling, and hands-on engineering prototypes.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#impact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-leaf hover:bg-leaf-hover text-white font-semibold text-sm sm:text-base transition-colors shadow-sm"
              >
                <span>Explore Our Impact</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#join"
                className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/30 bg-white/5 hover:bg-white/15 text-white font-medium text-sm sm:text-base transition-colors"
              >
                Join the Movement
              </a>
            </div>

            {/* Quick 5-second orientation bar */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[var(--color-on-dark-muted)]">
              <span>
                <strong className="text-white font-semibold">Grow · Protect · Sustain</strong>
              </span>
              <span aria-hidden="true">•</span>
              <span>In association with UNICEF Maharashtra, CEE &amp; ACWADAM</span>
            </div>
          </motion.div>

          {/* Right Overlapping Campus Photography Collage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/*
              PHOTO SWAP NOTE FOR CLUB MAINTAINERS:
              Replace /images/tree-plantation.png and /images/beach-cleanup.png in public/images/
              with newer semester drive photos (keep similar landscape aspect ratios).
            */}
            <div className="relative pb-10 sm:pb-12 pl-0 sm:pl-6">
              <figure className="relative rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-deep-forest">
                <img
                  src="/Greenclub/images/tree-plantation.png"
                  alt="TCET Green Club student volunteers gathered around a newly planted campus sapling with protective green mesh and awareness posters"
                  className="w-full h-[270px] sm:h-[340px] object-cover object-center"
                />
                <figcaption className="px-4 py-2.5 bg-deep-forest/90 text-xs text-[var(--color-on-dark-muted)] flex items-center justify-between gap-2">
                  <span>Campus Sapling &amp; Awareness Drive · TCET Kandivali</span>
                  <span className="text-[11px] opacity-80">Swap photo in /public/images/</span>
                </figcaption>
              </figure>

              {/* Overlapping second real photo card */}
              <figure className="hidden sm:block sm:w-64 md:w-72 absolute -bottom-2 -left-2 rounded-lg overflow-hidden border-2 border-earth-beige/90 shadow-xl bg-deep-forest">
                <img
                  src="/Greenclub/images/beach-cleanup.png"
                  alt="TCET Green Club students posing together after a morning coastal clean-up drive in Mumbai"
                  className="w-full h-36 object-cover object-center"
                />
                <figcaption className="px-3 py-1.5 text-[11px] text-white bg-forest-dark/95">
                  Mumbai Coastal Clean-up Crew
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic hand-drawn wave into Natural White */}
      <OrganicEdge fillClass="text-natural-white" />
    </section>
  );
}
