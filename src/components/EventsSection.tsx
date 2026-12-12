"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarClock,
  CheckCircle2,
  LayoutGrid,
  ListOrdered,
  MapPin,
  X,
} from "lucide-react";
import type { ClubEvent } from "@/types/club";
import { logHostRecord, saveActiveStudentIdentity } from "@/lib/recordClient";

interface EventRegistration {
  eventId: string;
  name: string;
  email: string;
  branch: string;
  year: string;
}

const BRANCHES = [
  "COMP",
  "IT",
  "EXTC",
  "MECH",
  "CIVIL",
  "AIML / AI&DS",
  "IoT / Cyber",
  "Other",
];
const YEARS = ["FE", "SE", "TE", "BE"];

function formatCountdown(targetIso: string, nowMs: number | null) {
  if (nowMs === null) return "Calculating...";
  const diff = new Date(targetIso).getTime() - nowMs;
  if (diff <= 0) return "Happening soon";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return `${days}d ${hours}h ${mins}m left`;
}

export function EventsSection({ events }: { events: ClubEvent[] }) {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("upcoming");
  const [viewMode, setViewMode] = useState<"cards" | "timeline">("cards");
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);
  const [registrations, setRegistrations] = useState<
    Record<string, EventRegistration>
  >({});

  // Registration form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState("COMP");
  const [year, setYear] = useState("SE");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 30000);
    try {
      const saved = window.localStorage.getItem("tcet-event-registrations");
      if (saved) setRegistrations(JSON.parse(saved));
    } catch {
      // Ignore storage read errors
    }
    return () => window.clearInterval(timer);
  }, []);

  const filteredEvents = useMemo(() => {
    const list =
      filter === "all"
        ? [...events]
        : events.filter((ev) => ev.status === filter);
    return list.sort((a, b) =>
      filter === "past"
        ? new Date(b.date).getTime() - new Date(a.date).getTime()
        : new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [events, filter]);

  const timelineEvents = useMemo(
    () =>
      [...events].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [events]
  );

  const handleOpenRegister = (ev: ClubEvent) => {
    setActiveEvent(ev);
    setFormError("");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEvent) return;
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setFormError("Please enter your full name and a valid email address.");
      return;
    }

    const nextReg: EventRegistration = {
      eventId: activeEvent.id,
      name: name.trim(),
      email: email.trim(),
      branch,
      year,
    };
    const updated = { ...registrations, [activeEvent.id]: nextReg };
    setRegistrations(updated);
    try {
      window.localStorage.setItem(
        "tcet-event-registrations",
        JSON.stringify(updated)
      );
    } catch {
      // Ignore storage write errors
    }
    saveActiveStudentIdentity(nextReg.name, nextReg.email);
    void logHostRecord({
      type: "event",
      eventId: activeEvent.id,
      eventTitle: activeEvent.title,
      name: nextReg.name,
      email: nextReg.email,
      branch: nextReg.branch,
      year: nextReg.year,
    });
    setActiveEvent(null);
    setName("");
    setEmail("");
    setFormError("");
  };

  return (
    <section id="events" className="py-16 sm:py-20 bg-natural-white paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter & View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf mb-2">
              Drives &amp; Calendar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
              Upcoming Drives &amp; Field Log
            </h2>
            <p className="text-sm sm:text-base text-muted-green mt-2">
              Reserve your volunteer spot in 30 seconds or switch to the timeline to
              trace our drives from August 2023 onward.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Upcoming / Past / All filter */}
            <div
              className="inline-flex rounded-lg border border-border-moss bg-card-white p-1"
              role="group"
              aria-label="Filter events"
            >
              {(["upcoming", "past", "all"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    setViewMode("cards");
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold capitalize transition-colors ${
                    filter === tab && viewMode === "cards"
                      ? "bg-forest text-white"
                      : "text-charcoal-green hover:bg-mint/70"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Card / Timeline toggle */}
            <div
              className="inline-flex rounded-lg border border-border-moss bg-card-white p-1"
              role="group"
              aria-label="Switch event layout"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  viewMode === "cards"
                    ? "bg-leaf text-white"
                    : "text-charcoal-green hover:bg-mint/70"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  viewMode === "timeline"
                    ? "bg-leaf text-white"
                    : "text-charcoal-green hover:bg-mint/70"
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>Timeline</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cards View (Mint / White alternating cards) */}
        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((ev, index) => {
              const reg = registrations[ev.id];
              const isMintCard = index % 2 === 0;
              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`rounded-xl border border-border-moss overflow-hidden flex flex-col justify-between shadow-sm ${
                    isMintCard ? "bg-mint" : "bg-card-white"
                  }`}
                >
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-stretch">
                      <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-forest-dark overflow-hidden">
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="p-5 flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-forest/10 text-forest dark:text-[#9bdda4] border border-border-moss">
                            {ev.category}
                          </span>
                          {ev.status === "upcoming" ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-leaf">
                              <CalendarClock className="w-3.5 h-3.5" />
                              {formatCountdown(ev.date, nowMs)}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-muted-green">
                              Completed Drive
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif text-xl font-semibold text-charcoal-green leading-snug">
                          {ev.title}
                        </h3>

                        <div className="space-y-1 text-xs text-muted-green">
                          <p className="font-medium text-charcoal-green/90">
                            {ev.displayDate}
                          </p>
                          <p className="inline-flex items-start gap-1">
                            <MapPin className="w-3.5 h-3.5 text-leaf shrink-0 mt-0.5" />
                            <span>{ev.location}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-2 border-t border-border-moss/60 space-y-2.5">
                      <p className="text-sm text-muted-green leading-relaxed">
                        {ev.description}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {ev.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-[11px] px-2.5 py-1 rounded bg-natural-white/85 border border-border-moss/70 text-charcoal-green"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Registration Action Footer */}
                  <div className="px-5 py-3.5 bg-natural-white/70 border-t border-border-moss/70 flex flex-wrap items-center justify-between gap-3">
                    {ev.status === "upcoming" ? (
                      reg ? (
                        <div className="flex items-center gap-2 text-sm font-semibold text-forest dark:text-[#98d8a0]">
                          <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
                          <span>
                            Registered: {reg.name} ({reg.branch} · {reg.year})
                          </span>
                        </div>
                      ) : (
                        <>
                          <span className="text-xs text-muted-green">
                            {ev.spotsLeft
                              ? `${ev.spotsLeft} volunteer slots open`
                              : "Open to all TCET students"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleOpenRegister(ev)}
                            className="px-4 py-2 rounded-md bg-leaf hover:bg-leaf-hover text-white text-xs sm:text-sm font-semibold transition-colors"
                          >
                            Register
                          </button>
                        </>
                      )
                    ) : (
                      <span className="text-xs text-muted-green">
                        Archive record · Verified club activity
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Simple Chronological Timeline View */
          <div className="relative pl-6 sm:pl-10 border-l-2 border-leaf/40 space-y-6 max-w-4xl">
            {timelineEvents.map((ev) => {
              const reg = registrations[ev.id];
              return (
                <div
                  key={ev.id}
                  className="relative bg-card-white border border-border-moss rounded-xl p-5 shadow-sm"
                >
                  <span
                    className={`absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full border-2 border-natural-white ${
                      ev.status === "upcoming" ? "bg-leaf" : "bg-forest/60"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-leaf">
                      {ev.displayDate} · {ev.category}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        ev.status === "upcoming"
                          ? "bg-mint text-forest dark:text-[#98d8a0]"
                          : "bg-earth-beige text-charcoal-green"
                      }`}
                    >
                      {ev.status === "upcoming"
                        ? formatCountdown(ev.date, nowMs)
                        : "Past Drive"}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal-green">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-muted-green mt-1 mb-2">
                    {ev.location}
                  </p>
                  <p className="text-sm text-muted-green leading-relaxed">
                    {ev.description}
                  </p>
                  {ev.status === "upcoming" && (
                    <div className="mt-3">
                      {reg ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                          <CheckCircle2 className="w-4 h-4" />
                          Registered as {reg.name} ({reg.branch} · {reg.year})
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenRegister(ev)}
                          className="px-4 py-1.5 rounded-md bg-leaf hover:bg-leaf-hover text-white text-xs font-semibold transition-colors"
                        >
                          Register for this drive
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Event Registration Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-forest/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-reg-title"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-card-white border border-border-moss p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                  Volunteer Registration
                </p>
                <h3
                  id="event-reg-title"
                  className="font-serif text-xl font-semibold text-charcoal-green mt-0.5"
                >
                  {activeEvent.title}
                </h3>
                <p className="text-xs text-muted-green mt-1">
                  {activeEvent.displayDate} · {activeEvent.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close registration form"
                className="p-1.5 rounded-md text-muted-green hover:bg-mint"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="w-full px-3.5 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@tcetmumbai.in"
                  className="w-full px-3.5 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-branch"
                    className="block text-xs font-semibold text-charcoal-green mb-1"
                  >
                    Branch
                  </label>
                  <select
                    id="reg-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-year"
                    className="block text-xs font-semibold text-charcoal-green mb-1"
                  >
                    Year
                  </label>
                  <select
                    id="reg-year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-red-700 dark:text-red-400">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  className="px-4 py-2 rounded-md border border-border-moss text-sm text-charcoal-green hover:bg-mint/60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold transition-colors"
                >
                  Confirm Spot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
