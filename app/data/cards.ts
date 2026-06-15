export type Category = {
  slug: string;
  folder: string;
  title: string;
  tagline: string;
  color: string;
  textColor: string;
  bg: string;
  emoji: string;
  cards: string[];
};

export const categories: Category[] = [
  {
    slug: "breathe",
    folder: "Breathe",
    title: "Your Breath Is Your Edge",
    tagline: "Control your breath, control the moment.",
    color: "bg-teal-500",
    textColor: "text-white",
    bg: "bg-teal-50",
    emoji: "🌬️",
    cards: ["2","3","4","5","6","7","8","9","10","11","12","13"],
  },
  {
    slug: "prepare",
    folder: "Prepare",
    title: "Lock In & Prepare",
    tagline: "Preparation is confidence.",
    color: "bg-yellow-400",
    textColor: "text-yellow-900",
    bg: "bg-yellow-50",
    emoji: "🎯",
    cards: ["14","15","16","17","18","19","20","21","22","23","24","25"],
  },
  {
    slug: "reset",
    folder: "Reset",
    title: "Reset & Refocus",
    tagline: "Next play. Fresh start.",
    color: "bg-green-500",
    textColor: "text-white",
    bg: "bg-green-50",
    emoji: "🔄",
    cards: ["26","27","28","29","30","31","32","33","34","35","36","37"],
  },
  {
    slug: "energy",
    folder: "Energy",
    title: "Bring The Energy",
    tagline: "You set the tone.",
    color: "bg-sky-400",
    textColor: "text-white",
    bg: "bg-sky-50",
    emoji: "⚡",
    cards: ["38","39","40","41","42","43","44","45","46","47","48"],
  },
  {
    slug: "compete",
    folder: "Compete",
    title: "Compete Anyway",
    tagline: "Show up. Fight through. Rise.",
    color: "bg-orange-500",
    textColor: "text-white",
    bg: "bg-orange-50",
    emoji: "🔥",
    cards: ["49","50","51","52","53","54","55","56","57","58","59","60"],
  },
  {
    slug: "recover",
    folder: "Recover",
    title: "Recover & Reflect",
    tagline: "Rest is part of the work.",
    color: "bg-blue-500",
    textColor: "text-white",
    bg: "bg-blue-50",
    emoji: "🌙",
    cards: ["61","62","63","64","65","66","67","68","69","70","71","72"],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
