export interface Initiative {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  image: string;
  imageAlt: string;
  frequency: string;
  collaborators: string;
  whatWeDo: string[];
  impactNote: string;
}

export interface ClubEvent {
  id: string;
  title: string;
  status: "upcoming" | "past";
  date: string;
  displayDate: string;
  location: string;
  category: string;
  spotsLeft?: number;
  image: string;
  description: string;
  highlights: string[];
}

export interface HeadlineMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  note: string;
}

export interface StatsData {
  _comment?: string;
  isPlaceholder?: boolean;
  lastUpdated: string;
  headlineMetrics: HeadlineMetric[];
  annualGoal: {
    _comment?: string;
    title: string;
    current: number;
    target: number;
    unit: string;
    summary: string;
  };
  monthlyImpact: {
    month: string;
    wasteKg: number;
    saplings: number;
    volunteers: number;
  }[];
}

export interface StudentProject {
  id: string;
  title: string;
  category: string;
  status: string;
  team: string;
  semester: string;
  problem: string;
  solution: string;
  results: string;
  isUserSubmitted?: boolean;
}

export interface ChallengeItem {
  id: string;
  title: string;
  detail: string;
  points: number;
  category: string;
}

export interface ChallengeBadge {
  id: string;
  title: string;
  threshold: number;
  description: string;
}

export interface ChallengesData {
  demoNotice: string;
  challenges: ChallengeItem[];
  badges: ChallengeBadge[];
}

export interface CampusHotspot {
  id: string;
  name: string;
  zoneType: "Plantation Area" | "Green Zone" | "Water Conservation" | "Waste Point";
  x: number;
  y: number;
  status: string;
  summary: string;
  action: string;
}
