const aboutPath = (segment: string) => `/images/about/${segment}`;

export const ABOUT_STORY_IMAGE = aboutPath(
  "WhatsApp Image 2026-04-15 at 3.31.34 PM (1).jpeg"
);

export const ABOUT_WHO_WE_ARE_IMAGE = aboutPath(
  "Collaborative Teamwork Around the Laptop.png"
);

export const ABOUT_TEAM_TABLE_IMAGE = aboutPath(
  "WhatsApp Image 2026-04-15 at 3.31.34 PM.jpeg"
);

export const ABOUT_MISSION_IMAGES = [
  aboutPath("Our_Mission/01_Team_Collaboration.png"),
  aboutPath("Our_Mission/02_Business_Strategy.png"),
  aboutPath("Our_Mission/03_Project_Execution.png"),
] as const;

export const ABOUT_VISION_IMAGES = [
  aboutPath("Our_Vision/01_Technology_Innovation.png"),
  aboutPath("Our_Vision/02_Digital_Transformation.png"),
  aboutPath("Our_Vision/03_Business_Growth.png"),
] as const;

const stock = (name: string) => `/images/about/stock/${name}`;

/** Puzzle tiles — centered groups (avoid tight edge crops in diamonds) */
export const ABOUT_MISSION_PUZZLE_IMAGES = [
  stock("team-meeting-office.jpg"),
  aboutPath("Our_Mission/01_Team_Collaboration.png"),
  stock("mission-03-planning-session.jpg"),
] as const;

export const ABOUT_VISION_PUZZLE_IMAGES = [
  aboutPath("Our_Vision/01_Technology_Innovation.png"),
  stock("vision-01-presentation.jpg"),
  aboutPath("Our_Vision/03_Business_Growth.png"),
] as const;

export const ABOUT_MISSION_PUZZLE_FOCAL = [
  "50% 40%",
  "50% 36%",
  "46% 44%",
] as const;

export const ABOUT_VISION_PUZZLE_FOCAL = [
  "52% 42%",
  "34% 48%",
  "50% 40%",
] as const;

/** About hero marquee — only photos uploaded under public/images/about */
export const ABOUT_HERO_MARQUEE_IMAGES = [
  ABOUT_STORY_IMAGE,
  ABOUT_TEAM_TABLE_IMAGE,
  ABOUT_WHO_WE_ARE_IMAGE,
  ...ABOUT_MISSION_IMAGES,
  ...ABOUT_VISION_IMAGES,
];