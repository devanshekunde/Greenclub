import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { InitiativesSection } from "@/components/InitiativesSection";
import { EventsSection } from "@/components/EventsSection";
import { ImpactSection } from "@/components/ImpactSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ChallengesSection } from "@/components/ChallengesSection";
import { CampusMapSection } from "@/components/CampusMapSection";
import { JoinUsSection } from "@/components/JoinUsSection";
import { Footer } from "@/components/Footer";

import initiativesData from "@/data/initiatives.json";
import eventsData from "@/data/events.json";
import statsData from "@/data/stats.json";
import projectsData from "@/data/projects.json";
import challengesData from "@/data/challenges.json";
import campusMapData from "@/data/campus-map.json";

import type {
  CampusHotspot,
  ChallengesData,
  ClubEvent,
  Initiative,
  StatsData,
  StudentProject,
} from "@/types/club";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-natural-white text-charcoal-green">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <InitiativesSection initiatives={initiativesData as Initiative[]} />
        <EventsSection events={eventsData as ClubEvent[]} />
        <ImpactSection stats={statsData as StatsData} />
        <ProjectsSection initialProjects={projectsData as StudentProject[]} />
        <ChallengesSection data={challengesData as ChallengesData} />
        <CampusMapSection hotspots={campusMapData as CampusHotspot[]} />
        <JoinUsSection />
      </main>
      <Footer />
    </div>
  );
}
