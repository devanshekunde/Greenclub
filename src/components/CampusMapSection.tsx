"use client";

import React, { useState } from "react";
import { Droplets, Leaf, MapPin, Recycle, Trees } from "lucide-react";
import type { CampusHotspot } from "@/types/club";

function ZoneIcon({ zoneType }: { zoneType: CampusHotspot["zoneType"] }) {
  switch (zoneType) {
    case "Plantation Area":
      return <Trees className="w-4 h-4" />;
    case "Water Conservation":
      return <Droplets className="w-4 h-4" />;
    case "Waste Point":
      return <Recycle className="w-4 h-4" />;
    default:
      return <Leaf className="w-4 h-4" />;
  }
}

export function CampusMapSection({
  hotspots,
}: {
  hotspots: CampusHotspot[];
}) {
  const [selectedId, setSelectedId] = useState<string>(hotspots[0]?.id ?? "");
  const active =
    hotspots.find((h) => h.id === selectedId) ?? hotspots[0] ?? null;

  return (
    <section
      id="campus-map"
      className="py-16 sm:py-20 bg-natural-white paper-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf mb-2">
            Campus Green Map
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
            Where our green zones, bins, and recharge pits live at TCET.
          </h2>
          <p className="text-sm sm:text-base text-muted-green mt-2">
            Click any numbered pin on the illustrated campus diagram to inspect
            plantation belts, waste segregation stations, and rainwater pits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Illustrated SVG Campus Map */}
          <div className="lg:col-span-8 relative rounded-2xl border border-border-moss bg-earth-beige/55 overflow-hidden shadow-sm min-h-[360px] sm:min-h-[430px]">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full block select-none"
              role="img"
              aria-label="Illustrated map of TCET campus sustainability zones"
            >
              {/* Campus Ground */}
              <rect width="800" height="500" fill="#efe9d8" />

              {/* Subtle Topographic Grid Lines */}
              <g stroke="#d8ceb7" strokeWidth="1" strokeDasharray="4 4">
                <line x1="0" y1="125" x2="800" y2="125" />
                <line x1="0" y1="250" x2="800" y2="250" />
                <line x1="0" y1="375" x2="800" y2="375" />
                <line x1="200" y1="0" x2="200" y2="500" />
                <line x1="400" y1="0" x2="400" y2="500" />
                <line x1="600" y1="0" x2="600" y2="500" />
              </g>

              {/* Perimeter Road (Thakur Village Side) */}
              <path
                d="M40 430 L760 430"
                stroke="#c4ba9f"
                strokeWidth="28"
                strokeLinecap="round"
              />
              <text
                x="400"
                y="435"
                textAnchor="middle"
                fill="#455b4c"
                fontSize="12"
                fontWeight="600"
                letterSpacing="2"
              >
                SHYAMNARAYAN THAKUR MARG · MAIN ENTRY
              </text>

              {/* East Lawn Green Belt */}
              <path
                d="M545 55 C660 48 738 95 732 230 C726 320 670 355 565 340 C540 260 538 140 545 55 Z"
                fill="#cfe4d2"
                stroke="#7da684"
                strokeWidth="2"
              />
              <text
                x="638"
                y="102"
                textAnchor="middle"
                fill="#1e462f"
                fontSize="13"
                fontWeight="600"
              >
                East Lawn Belt
              </text>

              {/* Academic Blocks A–D */}
              <g fill="#fdfcf7" stroke="#8da08e" strokeWidth="2">
                <rect x="95" y="75" width="210" height="120" rx="10" />
                <rect x="95" y="220" width="180" height="140" rx="10" />
                <rect x="330" y="75" width="185" height="90" rx="10" />
              </g>

              <g fill="#192b20" fontSize="13" fontWeight="600">
                <text x="200" y="130" textAnchor="middle">
                  Academic Block A &amp; B
                </text>
                <text
                  x="200"
                  y="148"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#455b4c"
                  fontWeight="400"
                >
                  Labs &amp; Rooftop Catchment
                </text>
                <text x="185" y="285" textAnchor="middle">
                  Canteen &amp; Workshop Wing
                </text>
                <text x="422" y="124" textAnchor="middle">
                  Library &amp; Auditorium
                </text>
              </g>

              {/* Central Courtyard Lawn */}
              <rect
                x="320"
                y="195"
                width="195"
                height="135"
                rx="18"
                fill="#dcecd9"
                stroke="#3a7d44"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text
                x="418"
                y="286"
                textAnchor="middle"
                fill="#1e462f"
                fontSize="13"
                fontWeight="600"
              >
                Central Quadrangle
              </text>

              {/* Organic Tree Clusters */}
              <g fill="#3a7d44" fillOpacity="0.28" stroke="#2f6837" strokeWidth="1.2">
                <circle cx="670" cy="180" r="22" />
                <circle cx="695" cy="215" r="18" />
                <circle cx="648" cy="228" r="20" />
                <circle cx="510" cy="365" r="16" />
                <circle cx="135" cy="385" r="15" />
              </g>

              {/* Compass */}
              <g transform="translate(736, 46)" fill="#1e462f">
                <circle
                  cx="0"
                  cy="0"
                  r="18"
                  fill="#fdfcf7"
                  stroke="#cbd6cb"
                  strokeWidth="1.5"
                />
                <path d="M0 -11 L4 3 L0 0 L-4 3 Z" fill="#3a7d44" />
                <text
                  x="0"
                  y="13"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                >
                  N
                </text>
              </g>
            </svg>

            {/* Interactive Hotspots Overlay */}
            {hotspots.map((spot, idx) => {
              const isSelected = active?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.name}`}
                  aria-pressed={isSelected}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold shadow-md border transition-transform ${
                    isSelected
                      ? "bg-forest text-white border-white scale-110 z-20"
                      : "bg-card-white text-charcoal-green border-leaf hover:scale-105 z-10"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                      isSelected
                        ? "bg-leaf text-white"
                        : "bg-mint text-forest dark:text-[#98d8a0]"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="hidden sm:inline whitespace-nowrap">
                    {spot.zoneType}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Zone Info Card + Quick Selector List */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {active && (
              <div className="rounded-2xl bg-card-white border border-border-moss p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mint text-forest dark:text-[#98d8a0] text-xs font-semibold">
                    <ZoneIcon zoneType={active.zoneType} />
                    {active.zoneType}
                  </span>
                  <span className="text-xs font-medium text-leaf">
                    {active.status}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-charcoal-green leading-snug">
                  {active.name}
                </h3>

                <p className="text-sm text-muted-green leading-relaxed">
                  {active.summary}
                </p>

                <div className="p-3.5 rounded-lg bg-earth-beige/65 border border-border-moss text-xs text-charcoal-green">
                  <strong className="font-semibold block mb-0.5">
                    Student Action Tip:
                  </strong>
                  {active.action}
                </div>
              </div>
            )}

            {/* Quick Spot Directory for easy mobile tapping */}
            <div className="rounded-xl bg-mint/50 border border-border-moss p-4 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-green px-1 mb-2">
                All Campus Hotspots
              </p>
              {hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors ${
                    active?.id === spot.id
                      ? "bg-forest text-white"
                      : "text-charcoal-green hover:bg-card-white"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {idx + 1}. {spot.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
