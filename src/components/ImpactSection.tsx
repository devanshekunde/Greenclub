"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { StatsData } from "@/types/club";
import { OrganicEdge } from "./OrganicDecor";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function ProgressRing({
  percentage,
  label,
}: {
  percentage: number;
  label: string;
}) {
  const ref = useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = inView
    ? circumference - (clamped / 100) * circumference
    : circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg
          ref={ref}
          width="144"
          height="144"
          viewBox="0 0 144 144"
          className="-rotate-90"
          aria-label={`${label}: ${clamped}%`}
        >
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="var(--color-border-moss)"
            strokeWidth="11"
          />
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="var(--color-leaf)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-serif text-3xl font-semibold text-charcoal-green">
            {clamped}%
          </span>
          <span className="text-[11px] uppercase tracking-wider text-muted-green">
            Target
          </span>
        </div>
      </div>
    </div>
  );
}

export function ImpactSection({ stats }: { stats: StatsData }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="impact" className="relative bg-earth-beige paper-grain">
      <OrganicEdge fillClass="text-earth-beige" flip={false} />

      <div className="bg-earth-beige pt-6 pb-16 sm:pt-10 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header + Placeholder Disclosure */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf mb-2">
                Measured Campus Footprint
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
                Impact Ledger &amp; Semester Progress
              </h2>
            </div>

            {stats.isPlaceholder && (
              <div className="px-3.5 py-2 rounded-lg bg-card-white/90 border border-border-moss text-xs text-muted-green max-w-md">
                <strong className="text-charcoal-green font-semibold">
                  Placeholder Baseline Figures:
                </strong>{" "}
                Metrics below are loaded from{" "}
                <code className="px-1 py-0.5 rounded bg-earth-sand text-charcoal-green">
                  /data/stats.json
                </code>{" "}
                — replace with verified TCET Green Club audit totals.
              </div>
            )}
          </div>

          {/* Animated Counters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.headlineMetrics.map((metric) => (
              <div
                key={metric.id}
                className="rounded-xl bg-card-white border border-border-moss p-6 shadow-sm"
              >
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-forest dark:text-[#98d8a0] tabular-nums">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </p>
                <h3 className="font-serif text-lg font-semibold text-charcoal-green mt-2">
                  {metric.label}
                </h3>
                <p className="text-xs text-muted-green mt-1">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Progress Ring + Monthly Recharts BarChart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Progress Ring Card */}
            <div className="lg:col-span-4 rounded-xl bg-card-white border border-border-moss p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                  Annual Goal Progress
                </p>
                <h3 className="font-serif text-xl font-semibold text-charcoal-green mt-1">
                  {stats.annualGoal.title}
                </h3>
              </div>

              <div className="my-6">
                <ProgressRing
                  percentage={stats.annualGoal.current}
                  label={stats.annualGoal.title}
                />
              </div>

              <p className="text-xs sm:text-sm text-muted-green leading-relaxed">
                {stats.annualGoal.summary}
              </p>
            </div>

            {/* Monthly Impact Chart */}
            <div className="lg:col-span-8 rounded-xl bg-card-white border border-border-moss p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                    Monthly Field Trend (Placeholder Sample)
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-charcoal-green mt-0.5">
                    Waste Diverted (kg) vs. Native Saplings Planted
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-charcoal-green">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-forest" />
                    Waste Diverted (kg)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-leaf" />
                    Saplings
                  </span>
                </div>
              </div>

              <div className="w-full h-64 sm:h-72">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={stats.monthlyImpact}
                      margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="var(--color-border-moss)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: "var(--color-muted-green)", fontSize: 12 }}
                        axisLine={{ stroke: "var(--color-border-moss)" }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "var(--color-muted-green)", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-card-white)",
                          borderColor: "var(--color-border-moss)",
                          borderRadius: "0.5rem",
                          color: "var(--color-charcoal-green)",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="wasteKg"
                        name="Waste Diverted (kg)"
                        fill="#1e462f"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="saplings"
                        name="Saplings Planted"
                        fill="#3a7d44"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full rounded-lg bg-earth-beige/40 animate-pulse" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic transition back into Natural White */}
      <div className="bg-earth-beige">
        <OrganicEdge fillClass="text-natural-white" />
      </div>
    </section>
  );
}
