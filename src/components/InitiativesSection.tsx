"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Users, X } from "lucide-react";
import type { Initiative } from "@/types/club";
import { LeafVeinDivider } from "./OrganicDecor";

export function InitiativesSection({
  initiatives,
}: {
  initiatives: Initiative[];
}) {
  const [selected, setSelected] = useState<Initiative | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section
      id="initiatives"
      className="py-16 sm:py-20 bg-natural-white paper-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf mb-2">
              Flagship Initiatives
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
              Six recurring drives that anchor our calendar.
            </h2>
          </div>
          <p className="text-sm text-muted-green max-w-sm">
            Select any initiative to inspect field workflows, partner roles, and how
            student volunteers pitch in.
          </p>
        </div>

        {/* Asymmetric editorial grid: first 2 featured wide, next 4 compact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {initiatives.map((item, idx) => {
            const isFeatured = idx < 2;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`${
                  isFeatured ? "md:col-span-6" : "md:col-span-6 lg:col-span-3"
                } group rounded-xl overflow-hidden border border-border-moss bg-card-white flex flex-col justify-between shadow-sm hover:shadow-md hover:border-leaf/70 transition-all`}
              >
                <div>
                  <div
                    className={`relative overflow-hidden bg-mint ${
                      isFeatured ? "h-56 sm:h-64" : "h-44"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-forest-dark/90 text-white tracking-wide">
                      {item.shortTag}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-leaf mb-1">
                      {item.frequency}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-charcoal-green mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-green leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest dark:text-[#8fd498] hover:text-leaf transition-colors"
                  >
                    <span>Open initiative brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <LeafVeinDivider className="mt-14" />
      </div>

      {/* Initiative Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-forest/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiative-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card-white border border-border-moss shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-forest-dark">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close initiative detail"
                className="absolute top-3 right-3 p-2 rounded-full bg-deep-forest/85 text-white hover:bg-forest transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-mint text-forest dark:text-[#98d8a0] text-xs font-semibold mb-2">
                  {selected.shortTag}
                </span>
                <h3
                  id="initiative-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal-green"
                >
                  {selected.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-muted-green border-y border-border-moss/70 py-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-leaf" />
                  {selected.frequency}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-leaf" />
                  With {selected.collaborators}
                </span>
              </div>

              <p className="text-base text-charcoal-green/90 leading-relaxed">
                {selected.summary}
              </p>

              <div>
                <h4 className="font-serif text-lg font-semibold text-charcoal-green mb-2">
                  How volunteers run this drive
                </h4>
                <ul className="space-y-2">
                  {selected.whatWeDo.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-muted-green"
                    >
                      <span
                        className="mt-1.5 w-2 h-2 rounded-full bg-leaf shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-mint border border-border-moss text-sm text-charcoal-green">
                <strong className="font-semibold">Field note: </strong>
                {selected.impactNote}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-md border border-border-moss text-sm font-medium text-charcoal-green hover:bg-mint/60 transition-colors"
                >
                  Close
                </button>
                <a
                  href="#join"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold transition-colors"
                >
                  Volunteer for {selected.title}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
