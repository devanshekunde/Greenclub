"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Lightbulb, Wrench } from "lucide-react";
import type { StudentProject } from "@/types/club";
import { LeafVeinDivider } from "./OrganicDecor";

export function ProjectsSection({
  initialProjects,
}: {
  initialProjects: StudentProject[];
}) {
  const [projects, setProjects] = useState<StudentProject[]>(initialProjects);
  const [showForm, setShowForm] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState("");

  // Idea submission state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Water & Irrigation");
  const [team, setTeam] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("tcet-submitted-ideas");
      if (saved) {
        const parsed: StudentProject[] = JSON.parse(saved);
        setProjects([...initialProjects, ...parsed]);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [initialProjects]);

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !team.trim() || !problem.trim() || !solution.trim()) {
      setError("Please fill out the title, team/branch, problem, and solution.");
      return;
    }

    const newProject: StudentProject = {
      id: `idea-${Date.now()}`,
      title: title.trim(),
      category,
      status: "Student Idea Pitch",
      team: team.trim(),
      semester: "Upcoming Cycle",
      problem: problem.trim(),
      solution: solution.trim(),
      results:
        "Submitted via the campus project portal — awaiting Green Club technical review.",
      isUserSubmitted: true,
    };

    const nextAll = [...projects, newProject];
    setProjects(nextAll);

    try {
      const customOnly = nextAll.filter((p) => p.isUserSubmitted);
      window.localStorage.setItem(
        "tcet-submitted-ideas",
        JSON.stringify(customOnly)
      );
    } catch {
      // Ignore storage write errors
    }

    setTitle("");
    setTeam("");
    setProblem("");
    setSolution("");
    setError("");
    setShowForm(false);
    setSubmittedNotice(
      `"${newProject.title}" has been added to the showcase preview.`
    );
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 bg-natural-white paper-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf mb-2">
              Student Engineering Showcase
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal-green">
              Hardware &amp; campus systems built by TCET teams.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSubmittedNotice("");
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold transition-colors self-start md:self-auto"
          >
            <Lightbulb className="w-4 h-4" />
            <span>{showForm ? "Close Idea Form" : "Submit Your Idea"}</span>
          </button>
        </div>

        {submittedNotice && (
          <div className="mb-8 p-4 rounded-lg bg-mint border border-leaf/40 flex items-center gap-2.5 text-sm text-charcoal-green">
            <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
            <span>{submittedNotice}</span>
          </div>
        )}

        {/* Submit Your Idea Collapsible Form */}
        {showForm && (
          <form
            onSubmit={handleIdeaSubmit}
            className="mb-10 rounded-xl bg-mint/70 border border-border-moss p-6 sm:p-7 space-y-4"
          >
            <h3 className="font-serif text-xl font-semibold text-charcoal-green">
              Pitch a Campus Sustainability Build
            </h3>
            <p className="text-xs sm:text-sm text-muted-green">
              Have a hardware, IoT, civil, or circular-design idea for TCET? Add it
              below to preview it in the showcase (saved locally in this browser).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="idea-title"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Project Title
                </label>
                <input
                  id="idea-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Canteen Greywater Bio-Filter"
                  className="w-full px-3.5 py-2 rounded-md border border-border-moss bg-card-white text-charcoal-green text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="idea-category"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Domain
                </label>
                <select
                  id="idea-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-border-moss bg-card-white text-charcoal-green text-sm"
                >
                  <option value="Water & Irrigation">Water &amp; Irrigation</option>
                  <option value="Renewable Energy">Renewable Energy</option>
                  <option value="Waste & Circularity">Waste &amp; Circularity</option>
                  <option value="Biodiversity Tech">Biodiversity Tech</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="idea-team"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Your Name &amp; Branch
                </label>
                <input
                  id="idea-team"
                  type="text"
                  value={team}
                  onChange={(e) => setTeam(e.target.value)}
                  placeholder="e.g. Kunal Rao (TE CIVIL)"
                  className="w-full px-3.5 py-2 rounded-md border border-border-moss bg-card-white text-charcoal-green text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="idea-problem"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Problem Observed on Campus
                </label>
                <textarea
                  id="idea-problem"
                  rows={3}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="Describe the specific issue..."
                  className="w-full px-3.5 py-2 rounded-md border border-border-moss bg-card-white text-charcoal-green text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="idea-solution"
                  className="block text-xs font-semibold text-charcoal-green mb-1"
                >
                  Proposed Engineering Solution
                </label>
                <textarea
                  id="idea-solution"
                  rows={3}
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  placeholder="Components, method, or prototype plan..."
                  className="w-full px-3.5 py-2 rounded-md border border-border-moss bg-card-white text-charcoal-green text-sm"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-md border border-border-moss text-sm text-charcoal-green hover:bg-card-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold"
              >
                Add Idea to Showcase
              </button>
            </div>
          </form>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="rounded-xl bg-card-white border border-border-moss p-6 sm:p-7 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                    <Wrench className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-mint text-forest dark:text-[#98d8a0] border border-border-moss">
                    {project.status} · {project.semester}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal-green">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-green mt-1">
                    <strong className="text-charcoal-green">Team:</strong>{" "}
                    {project.team}
                  </p>
                </div>

                <dl className="space-y-3 pt-2 border-t border-border-moss/70 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-green">
                      Problem
                    </dt>
                    <dd className="text-muted-green mt-0.5 leading-relaxed">
                      {project.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-green">
                      Solution
                    </dt>
                    <dd className="text-muted-green mt-0.5 leading-relaxed">
                      {project.solution}
                    </dd>
                  </div>
                  <div className="p-3.5 rounded-lg bg-earth-beige/55 border border-border-moss/70">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-forest dark:text-[#98d8a0]">
                      Results
                    </dt>
                    <dd className="text-charcoal-green mt-0.5 leading-relaxed">
                      {project.results}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </div>

        <LeafVeinDivider className="mt-14" />
      </div>
    </section>
  );
}
