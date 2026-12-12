"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Sprout } from "lucide-react";
import {
  buildVolunteerMailtoUrl,
  buildVolunteerWhatsAppUrl,
  CLUB_CONTACT_EMAIL,
  CLUB_WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";
import { logHostRecord, saveActiveStudentIdentity } from "@/lib/recordClient";

const INTEREST_AREAS = [
  "Tree Plantation & Care",
  "Beach & SGNP Clean-ups",
  "Nirmalya Se Navrachana",
  "Upcycle Utsav & Craft",
  "Water Audits & IoT Builds",
  "Eco Cinema & Media",
];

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

export function JoinUsSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState("COMP");
  const [year, setYear] = useState("FE");
  const [interests, setInterests] = useState<string[]>([
    "Tree Plantation & Care",
  ]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedVolunteer, setSubmittedVolunteer] = useState<{
    name: string;
    branch: string;
    year: string;
    interests: string[];
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const toggleInterest = (area: string) => {
    setInterests((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !/^[0-9+\-\s]{8,15}$/.test(phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit phone number or leave blank.";
    }
    if (interests.length === 0) {
      nextErrors.interests = "Pick at least one area you would like to join.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedNote = note.trim();

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      branch,
      year,
      phone: trimmedPhone || undefined,
      interests,
      note: trimmedNote || undefined,
    };

    const whatsappUrl = buildVolunteerWhatsAppUrl(payload);
    const mailtoUrl = buildVolunteerMailtoUrl(payload);

    const record = {
      name: trimmedName,
      branch,
      year,
      interests,
      whatsappUrl,
      mailtoUrl,
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("tcet-volunteer-signups") || "[]"
      );
      window.localStorage.setItem(
        "tcet-volunteer-signups",
        JSON.stringify([
          ...existing,
          {
            name: trimmedName,
            branch,
            year,
            interests,
            email: trimmedEmail,
            phone: trimmedPhone,
            note: trimmedNote,
          },
        ])
      );
    } catch {
      // Ignore storage errors
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    saveActiveStudentIdentity(trimmedName, trimmedEmail);
    void logHostRecord({
      type: "volunteer",
      name: trimmedName,
      email: trimmedEmail,
      branch,
      year,
      phone: trimmedPhone,
      interests,
      note: trimmedNote,
    });

    setErrors({});
    setSubmittedVolunteer(record);
    setName("");
    setEmail("");
    setPhone("");
    setNote("");
  };

  return (
    <section
      id="join"
      className="py-16 sm:py-20 bg-earth-beige/65 border-t border-border-moss paper-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Pitch */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">
              Volunteer Sign-Up
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green leading-tight">
              Show up for one drive, stay for the community.
            </h2>
            <p className="text-base text-muted-green leading-relaxed">
              No prior environmental experience is required. Whether you want to
              dig compost pits, shoot reels for Eco Cinema, or wire ESP32 soil
              sensors, there is space on the team.
            </p>

            <div className="rounded-xl bg-card-white border border-border-moss p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-charcoal-green">
                <Sprout className="w-4 h-4 text-leaf" />
                <span>What happens after you register?</span>
              </div>
              <ol className="space-y-2 text-sm text-muted-green list-decimal list-inside">
                <li>You get added to our semester volunteer broadcast.</li>
                <li>Pick weekend drives that fit your timetable.</li>
                <li>Earn community service &amp; activity documentation.</li>
              </ol>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            {submittedVolunteer ? (
              <div className="rounded-2xl bg-card-white border-2 border-leaf p-7 sm:p-9 space-y-4 shadow-sm">
                <div className="w-11 h-11 rounded-full bg-mint flex items-center justify-center text-leaf">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal-green">
                  Welcome to TCET Green Club, {submittedVolunteer.name}!
                </h3>
                <p className="text-sm sm:text-base text-muted-green leading-relaxed">
                  Your volunteer profile ({submittedVolunteer.branch} ·{" "}
                  {submittedVolunteer.year}) has been prepared for{" "}
                  <strong className="text-charcoal-green">
                    {submittedVolunteer.interests.join(", ")}
                  </strong>{" "}
                  and routed to WhatsApp ({CLUB_WHATSAPP_DISPLAY}). You can also
                  send a copy to{" "}
                  <strong className="text-charcoal-green">
                    {CLUB_CONTACT_EMAIL}
                  </strong>{" "}
                  below.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={submittedVolunteer.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Details on WhatsApp</span>
                  </a>
                  <a
                    href={submittedVolunteer.mailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-forest hover:bg-forest-dark text-white text-sm font-semibold transition-colors shadow-sm"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Details via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedVolunteer(null)}
                    className="px-4 py-2.5 rounded-md border border-border-moss text-sm font-semibold text-charcoal-green hover:bg-mint/60 transition-colors"
                  >
                    Register another student
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-card-white border border-border-moss p-6 sm:p-8 space-y-5 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="join-name"
                      className="block text-xs font-semibold text-charcoal-green mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Riya Sawant"
                      className="w-full px-3.5 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-xs font-semibold text-charcoal-green mb-1"
                    >
                      College / Personal Email *
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="riya@tcetmumbai.in"
                      className="w-full px-3.5 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="join-branch"
                      className="block text-xs font-semibold text-charcoal-green mb-1"
                    >
                      Branch
                    </label>
                    <select
                      id="join-branch"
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
                      htmlFor="join-year"
                      className="block text-xs font-semibold text-charcoal-green mb-1"
                    >
                      Year
                    </label>
                    <select
                      id="join-year"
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

                  <div>
                    <label
                      htmlFor="join-phone"
                      className="block text-xs font-semibold text-charcoal-green mb-1"
                    >
                      WhatsApp / Phone (optional)
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-charcoal-green mb-2">
                    Areas you want to contribute to *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INTEREST_AREAS.map((area) => {
                      const active = interests.includes(area);
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => toggleInterest(area)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            active
                              ? "bg-forest text-white border-forest"
                              : "bg-natural-white text-charcoal-green border-border-moss hover:bg-mint"
                          }`}
                        >
                          {area}
                        </button>
                      );
                    })}
                  </div>
                  {errors.interests && (
                    <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                      {errors.interests}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="join-note"
                    className="block text-xs font-semibold text-charcoal-green mb-1"
                  >
                    Anything you&apos;d like to build or share? (optional)
                  </label>
                  <textarea
                    id="join-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Skills, ideas, or preferred weekend availability..."
                    className="w-full px-3.5 py-2 rounded-md border border-border-moss bg-natural-white text-charcoal-green text-sm"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted-green">
                    Routes details to WhatsApp ({CLUB_WHATSAPP_DISPLAY}) and{" "}
                    {CLUB_CONTACT_EMAIL}, and saves locally.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-md bg-leaf hover:bg-leaf-hover text-white font-semibold text-sm transition-colors shadow-sm"
                  >
                    Join TCET Green Club
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
