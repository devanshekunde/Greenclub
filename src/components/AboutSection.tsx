"use client";

import React from "react";
import { motion } from "framer-motion";
import { LeafVeinDivider } from "./OrganicDecor";

const FOCUS_AREAS = [
  {
    num: "01",
    title: "Environmental Awareness",
    note: "Eco Cinema screenings, pledge walls, and peer-led climate conversations across engineering branches.",
  },
  {
    num: "02",
    title: "Waste Management & Recycling",
    note: "Dry/wet bin audits, Nirmalya floral recovery, and Upcycle Utsav craft drives.",
  },
  {
    num: "03",
    title: "Water & Energy Conservation",
    note: "Campus tap-flow audits, rainwater recharge tracking, and solar student prototypes.",
  },
  {
    num: "04",
    title: "Biodiversity",
    note: "Native Maharashtra saplings, pollinator herbs, and SGNP buffer-zone clean-ups.",
  },
  {
    num: "05",
    title: "Sustainable Campus Development",
    note: "Working alongside TCET maintenance on compost bays, drip lines, and shaded courtyards.",
  },
  {
    num: "06",
    title: "Student Climate Action",
    note: "Turning classroom engineering skills into measurable, local environmental stewardship.",
  },
];

const COLLABORATORS = [
  {
    name: "UNICEF Maharashtra",
    role: "Youth Climate & Coastal Action",
    detail:
      "Connects student volunteers with state-wide youth mobilization, coastal clean-up protocols, and community leadership.",
  },
  {
    name: "CEE",
    fullName: "Centre for Environment Education",
    role: "Environmental Education & Circularity",
    detail:
      "Guides awareness campaigns, Nirmalya reuse models, and student sustainability literacy workshops.",
  },
  {
    name: "ACWADAM",
    fullName: "Advanced Center for Water Resources Development and Management",
    role: "Water & Aquifer Stewardship",
    detail:
      "Informs our campus rainwater recharge monitoring and participatory water audit methodology.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-22 bg-natural-white paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative + Real Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">
              About the Club · Since August 2023
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green leading-tight">
              Built by TCET students who wanted action beyond posters.
            </h2>
            <p className="text-muted-green text-base leading-relaxed">
              Founded in August 2023 at Thakur College of Engineering and Technology,
              TCET Green Club brings together engineers from Computer, IT, EXTC,
              Mechanical, Civil, and allied branches to tackle real campus and Mumbai
              neighbourhood environmental challenges.
            </p>
            <p className="text-muted-green text-base leading-relaxed">
              From sorting 200+ kg of Ganeshotsav flowers into natural compost to
              testing soil-moisture drip valves on the East Lawn, every drive blends
              fieldwork with practical engineering.
            </p>

            <figure className="rounded-xl overflow-hidden border border-border-moss bg-card-white shadow-sm">
              <img
                src="/Greenclub/images/nature-cleanup.png"
                alt="TCET Green Club students standing behind green sacks of collected waste during a forest trail clean-up drive"
                className="w-full h-56 sm:h-64 object-cover object-center"
              />
              <figcaption className="px-4 py-2.5 text-xs text-muted-green border-t border-border-moss/60">
                Buffer-zone trail recovery &amp; dry waste sorting with student volunteers.
              </figcaption>
            </figure>
          </motion.div>

          {/* Right: 6 Focus Areas as Editorial Numbered Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal-green mb-4">
                Six Focus Areas Guiding Every Semester
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOCUS_AREAS.map((area) => (
                  <div
                    key={area.num}
                    className="p-4 sm:p-5 rounded-lg bg-card-white border border-border-moss/80 hover:border-leaf/60 transition-colors"
                  >
                    <div className="flex items-baseline gap-2.5 mb-1.5">
                      <span className="font-serif text-sm font-semibold text-leaf">
                        {area.num}
                      </span>
                      <h4 className="font-serif text-lg font-semibold text-charcoal-green">
                        {area.title}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-green leading-relaxed">
                      {area.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Collaborators */}
            <div className="rounded-xl bg-earth-beige/75 border border-border-moss p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf mb-3">
                In Collaboration With
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {COLLABORATORS.map((partner) => (
                  <div
                    key={partner.name}
                    className="bg-card-white/90 rounded-lg p-4 border border-border-moss/70"
                  >
                    <h4 className="font-serif font-semibold text-base text-charcoal-green">
                      {partner.name}
                    </h4>
                    {partner.fullName && (
                      <p className="text-[11px] text-leaf font-medium mt-0.5">
                        {partner.fullName}
                      </p>
                    )}
                    <p className="text-xs font-semibold text-charcoal-green/80 mt-2">
                      {partner.role}
                    </p>
                    <p className="text-xs text-muted-green mt-1 leading-relaxed">
                      {partner.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <LeafVeinDivider className="mt-14" />
      </div>
    </section>
  );
}
