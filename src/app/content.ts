import {
  AlertTriangle,
  Bot,
  CloudSun,
  Database,
  Languages,
  Map,
  RadioTower,
  Route,
  Satellite,
  ShieldCheck,
  Sprout,
  WifiOff,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Overview" },
  { href: "/problem", label: "Problem" },
  { href: "/mvp", label: "MVP" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/recommendations", label: "Live Demo" },
];

export const farmerProblems = [
  {
    title: "Crop choice is still a high-stakes guess",
    detail:
      "Small and mid-size farmers often plant based on habit, neighbor trends, or dealer advice, even when soil and weather have shifted.",
    icon: AlertTriangle,
  },
  {
    title: "Data exists, but not at field speed",
    detail:
      "Soil files, weather feeds, and advisories are fragmented. The farmer needs one clear next action, not five dashboards.",
    icon: Database,
  },
  {
    title: "Connectivity drops exactly where advice is needed",
    detail:
      "Field teams and farmers cannot depend on stable mobile data during crop inspection, sowing, or pest-risk checks.",
    icon: WifiOff,
  },
];

export const mvpFlow = [
  {
    label: "Input",
    title: "City + soil CSV",
    detail: "The MVP accepts a city and optional CSV or JSON sensor data.",
    icon: Database,
  },
  {
    label: "Context",
    title: "Weather pull",
    detail: "OpenWeather data gives current temperature, wind, humidity, and conditions.",
    icon: CloudSun,
  },
  {
    label: "Reasoning",
    title: "AI crop ranking",
    detail: "The model converts field context into ranked recommendations and reasons.",
    icon: Bot,
  },
  {
    label: "Delivery",
    title: "Farmer-ready output",
    detail: "Short, local-language-ready guidance is presented for quick action.",
    icon: Languages,
  },
];

export const roadmap = [
  {
    title: "Offline-first field mode",
    detail:
      "Cache farmer profiles, soil history, local crop rules, and draft recommendations so the app keeps working in weak network zones.",
    icon: WifiOff,
    phase: "Near term",
  },
  {
    title: "Satellite + remote soil indicators",
    detail:
      "Use NDVI, moisture stress, and location intelligence to flag soil and crop-health risk before a farmer uploads a file.",
    icon: Satellite,
    phase: "Future scope",
  },
  {
    title: "Village advisory network",
    detail:
      "Route repeat issues to agri officers, FPOs, or local experts with evidence attached: weather, soil, image, and crop stage.",
    icon: RadioTower,
    phase: "Future scope",
  },
  {
    title: "Season plan and risk calendar",
    detail:
      "Convert recommendations into sowing windows, irrigation reminders, pest alerts, and market-aware harvest decisions.",
    icon: Route,
    phase: "Future scope",
  },
];

export const outcomes = [
  "Reduce wrong-crop decisions before sowing capital is locked in.",
  "Give farmers a usable answer even when expert access is far away.",
  "Make soil, weather, and AI reasoning explainable enough to trust.",
  "Prepare the product for real field conditions, not just a demo room.",
];

export const trustSignals = [
  { label: "Works today", value: "Weather + soil + AI" },
  { label: "Built for", value: "Madanapalle field realities" },
  { label: "Next unlock", value: "Offline + satellite intelligence" },
];

export const demoHighlights = [
  {
    title: "Soil Health",
    detail: "Upload a CSV or JSON file and preserve the raw context for the AI prompt.",
    icon: Sprout,
  },
  {
    title: "Weather Forecasting",
    detail: "Fetch live local conditions so guidance is not blind to climate stress.",
    icon: CloudSun,
  },
  {
    title: "Crop Recommendation",
    detail: "Return ranked crop options with practical reasons a farmer can act on.",
    icon: ShieldCheck,
  },
  {
    title: "Regional Readiness",
    detail: "Language support and field-friendly UX prepare the app for wider adoption.",
    icon: Map,
  },
];
