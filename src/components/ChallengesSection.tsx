"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Award, Check, RotateCcw } from "lucide-react";
import type { ChallengesData } from "@/types/club";

const STORAGE_KEY = "tcet-green-challenges-done";

export function ChallengesSection({ data }: { data: ChallengesData }) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCompletedIds(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const toggleChallenge = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const resetDemo = () => {
    setCompletedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const totalPoints = useMemo(
    () =>
      data.challenges
        .filter((c) => completedIds.includes(c.id))
        .reduce((sum, c) => sum + c.points, 0),
    [data.challenges, completedIds]
  );

  const maxPoints = useMemo(
    () => data.challenges.reduce((sum, c) => sum + c.points, 0),
    [data.challenges]
  );

  return (
    <section
      id="challenges"
      className="py-14 sm:py-18 bg-natural-white paper-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border-moss bg-mint/60 p-6 sm:p-9 shadow-sm">
          {/* Header + Demo Badge */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border-moss">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-earth-beige border border-border-moss text-[11px] font-semibold uppercase tracking-wider text-charcoal-green">
                Interactive Demo · Saved Locally
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
                Weekly Green Challenges
              </h2>
              <p className="text-sm text-muted-green max-w-2xl">
                {data.demoNotice}
              </p>
            </div>

            <div className="flex items-center gap-4 self-start lg:self-auto">
              <div className="px-4 py-2.5 rounded-xl bg-card-white border border-border-moss text-right">
                <span className="text-[11px] uppercase tracking-wider text-muted-green block">
                  Your Green Points
                </span>
                <span className="font-serif text-2xl font-semibold text-forest dark:text-[#98d8a0] tabular-nums">
                  {totalPoints}{" "}
                  <span className="text-sm font-normal text-muted-green">
                    / {maxPoints} pts
                  </span>
                </span>
              </div>

              {completedIds.length > 0 && (
                <button
                  type="button"
                  onClick={resetDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border-moss bg-card-white text-xs font-medium text-charcoal-green hover:bg-earth-beige/60 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
            {/* Weekly Checklist */}
            <div className="lg:col-span-7 space-y-3">
              {data.challenges.map((challenge) => {
                const done = completedIds.includes(challenge.id);
                return (
                  <label
                    key={challenge.id}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-colors ${
                      done
                        ? "bg-card-white border-leaf shadow-sm"
                        : "bg-card-white/80 border-border-moss hover:border-leaf/60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleChallenge(challenge.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        done
                          ? "bg-leaf border-leaf text-white"
                          : "border-border-moss bg-natural-white"
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-medium text-sm sm:text-base ${
                            done
                              ? "line-through text-muted-green"
                              : "text-charcoal-green"
                          }`}
                        >
                          {challenge.title}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-earth-beige text-charcoal-green shrink-0">
                          +{challenge.points} pts · {challenge.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-green mt-1 leading-relaxed">
                        {challenge.detail}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Badges Column */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-charcoal-green">
                Milestone Badges
              </h3>
              <div className="space-y-3">
                {data.badges.map((badge) => {
                  const unlocked = totalPoints >= badge.threshold;
                  return (
                    <div
                      key={badge.id}
                      className={`p-4 rounded-xl border transition-all ${
                        unlocked
                          ? "bg-forest text-white border-forest shadow-sm"
                          : "bg-card-white/75 text-charcoal-green border-border-moss opacity-85"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <Award
                            className={`w-5 h-5 shrink-0 ${
                              unlocked ? "text-[#9be0a5]" : "text-muted-green"
                            }`}
                          />
                          <h4 className="font-serif font-semibold text-base">
                            {badge.title}
                          </h4>
                        </div>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            unlocked
                              ? "bg-leaf text-white"
                              : "bg-earth-beige text-charcoal-green"
                          }`}
                        >
                          {unlocked ? "Unlocked" : `${badge.threshold} pts`}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          unlocked
                            ? "text-[var(--color-on-dark-muted)]"
                            : "text-muted-green"
                        }`}
                      >
                        {badge.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
