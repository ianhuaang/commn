export const PROMPT_OPTIONS = [
  {
    key: "apartment_aesthetic",
    label: "My apartment aesthetic is closer to...",
    suggestions: [
      "Cozy and lived-in",
      "Minimal and clean",
      "Eclectic / lots of character",
      "Modern and sleek",
      "Plants everywhere",
    ],
  },
  {
    key: "work_situation",
    label: "My work situation is...",
    suggestions: [
      "WFH most days",
      "In-office full time",
      "Hybrid",
      "Freelance / variable",
      "Student",
    ],
  },
  {
    key: "weeknights",
    label: "On weeknights I'm usually...",
    suggestions: [
      "Home early and low-key",
      "At the gym or running errands",
      "Out with friends",
      "Working late",
      "Cooking at home",
    ],
  },
  {
    key: "living_value",
    label: "The thing I value most in a living situation is...",
    suggestions: [
      "Peace and quiet",
      "A social home base",
      "Clean shared spaces",
      "Flexibility and respect",
      "Good communication",
    ],
  },
  {
    key: "social_life",
    label: "I'd describe my social life as...",
    suggestions: [
      "Homebody with close friends",
      "Out a few nights a week",
      "Very social — always plans",
      "Seasonal — busy sometimes, quiet others",
      "Partner/friends visit often",
    ],
  },
  {
    key: "sunday_morning",
    label: "My ideal Sunday morning looks like...",
    suggestions: [
      "Coffee, farmers market, slow start",
      "Brunch with friends",
      "Long run or workout",
      "Sleeping in until noon",
      "Meal prep for the week",
    ],
  },
  {
    key: "best_described",
    label: "I'm best described as a...",
    suggestions: [
      "Planner",
      "Go-with-the-flow type",
      "Early bird",
      "Night owl",
      "Host",
    ],
  },
  {
    key: "non_negotiable",
    label: "The non-negotiable in my next place is...",
    suggestions: [
      "Natural light",
      "In-unit laundry",
      "No broker fee",
      "Pet-friendly building",
      "Quiet after 10pm",
      "Private bathroom",
    ],
  },
  {
    key: "cleaning_style",
    label: "My cleaning style is...",
    suggestions: [
      "Clean as I go",
      "Weekly deep clean",
      "Relaxed — tidy when needed",
      "Split chores on a schedule",
      "Hire a cleaner for common areas",
    ],
  },
  {
    key: "roommate_who",
    label: "I'm looking for a roommate who...",
    suggestions: [
      "Is communicative and direct",
      "Keeps common areas tidy",
      "Is social but respectful",
      "Is independent and low-drama",
      "Shares similar routines",
    ],
  },
  {
    key: "home_vibe",
    label: "The vibe I want at home is...",
    suggestions: [
      "Calm sanctuary",
      "Friendly and chatty",
      "Independent — do our own thing",
      "Occasional hangs, mostly quiet",
      "Active and energetic",
    ],
  },
  {
    key: "fridge_approach",
    label: "My approach to the shared fridge is...",
    suggestions: [
      "Labeled shelves — keep it separate",
      "Share basics (condiments, etc.)",
      "Minimal overlap, ask first",
      "Happy to share most things",
    ],
  },
  {
    key: "conflict_style",
    label: "When something bothers me, I...",
    suggestions: [
      "Bring it up right away",
      "Wait and mention it calmly",
      "Text before talking in person",
      "Prefer a house meeting cadence",
    ],
  },
  {
    key: "morning_routine",
    label: "My morning routine is...",
    suggestions: [
      "Up early — kitchen by 7am",
      "Mid-morning start",
      "Quiet until I've had coffee",
      "Out the door fast — barely home mornings",
    ],
  },
  {
    key: "pet_peeve",
    label: "My biggest roommate pet peeve is...",
    suggestions: [
      "Dishes in the sink",
      "Loud after 10pm",
      "Guests with no heads-up",
      "Messy bathroom",
      "Unpaid shared bills",
    ],
  },
  {
    key: "weekend_neighborhood",
    label: "On weekends you'll usually find me...",
    suggestions: [
      "Exploring my neighborhood",
      "Parks and outdoor plans",
      "Museums / culture",
      "Staying in to recharge",
      "Visiting friends in other boroughs",
    ],
  },
  {
    key: "budget_philosophy",
    label: "When it comes to shared household stuff, I...",
    suggestions: [
      "Split everything evenly",
      "Pay for what I use",
      "Buy communal items together",
      "Keep it separate unless we agree",
    ],
  },
  {
    key: "communication_style",
    label: "I prefer household communication via...",
    suggestions: [
      "Group chat",
      "In-person check-ins",
      "Shared notes / doc",
      "Quick texts as needed",
    ],
  },
  {
    key: "move_in_energy",
    label: "My energy during move-in season is...",
    suggestions: [
      "Ready to tour and decide fast",
      "Taking my time — no rush",
      "Already have a place — filling a room",
      "Flexible on timing",
    ],
  },
  {
    key: "temperature",
    label: "Thermostat-wise, I'm team...",
    suggestions: [
      "Keep it cool",
      "Warm and cozy",
      "Whatever saves on utilities",
      "Open windows over AC when possible",
    ],
  },
] as const;

export type PromptKey = (typeof PROMPT_OPTIONS)[number]["key"];

export const COMPATIBILITY_DIMENSIONS = [
  {
    key: "work_arrangement",
    label: "Work arrangement",
    selfOptions: [
      "WFH full-time",
      "Hybrid (2–3 days office)",
      "In-office daily",
      "Variable / freelance",
      "Student schedule",
    ],
    wantOptions: [
      "Prefer WFH roommate",
      "OK with in-office roommate",
      "No preference",
      "Prefer similar schedule to mine",
    ],
  },
  {
    key: "sleep_schedule",
    label: "Sleep schedule",
    selfOptions: [
      "Early bird (bed by 10–11pm)",
      "Night owl (bed after midnight)",
      "Flexible",
      "Shift / irregular hours",
    ],
    wantOptions: [
      "Similar sleep schedule",
      "Quiet after 10pm",
      "Quiet after midnight OK",
      "No preference",
    ],
  },
  {
    key: "guest_frequency",
    label: "Guest frequency",
    selfOptions: [
      "Rarely host",
      "Occasional daytime guests",
      "Frequent host (daytime)",
      "Frequent host (evening)",
      "Frequent host (overnight)",
    ],
    wantOptions: [
      "Rarely hosts guests",
      "Daytime guests OK",
      "Evening guests OK with heads-up",
      "Overnight guests OK with heads-up",
      "Open to frequent hosting",
    ],
  },
  {
    key: "so_overnight",
    label: "Significant other overnight stays",
    selfOptions: [
      "Never",
      "Rarely (1x/month or less)",
      "Sometimes (a few nights/month)",
      "Often (weekly)",
      "Partner stays over regularly",
    ],
    wantOptions: [
      "No overnight guests",
      "Rare overnight guests OK",
      "A few nights/month OK",
      "Weekly OK with heads-up",
      "No preference",
    ],
  },
  {
    key: "cleanliness",
    label: "Cleanliness standard",
    selfOptions: [
      "Very tidy — everything in its place",
      "Clean common areas, relaxed bedroom",
      "Tidy weekly reset",
      "Relaxed — clean when it bothers me",
    ],
    wantOptions: [
      "Very tidy roommate",
      "Clean shared spaces, flexible on rooms",
      "Similar to my level",
      "Relaxed is fine",
    ],
  },
  {
    key: "noise_tolerance",
    label: "Noise tolerance",
    selfOptions: [
      "Need a quiet home",
      "Moderate noise OK",
      "Noise doesn't bother me",
      "I play music / TV often",
    ],
    wantOptions: [
      "Quiet roommate",
      "Moderate noise OK",
      "Doesn't mind my noise",
      "No preference",
    ],
  },
  {
    key: "pets",
    label: "Pets",
    selfOptions: [
      "No pets",
      "Have a cat",
      "Have a dog",
      "Allergic to cats",
      "Allergic to dogs",
      "Open to pets",
    ],
    wantOptions: [
      "No pets in the apartment",
      "Cat OK",
      "Dog OK",
      "Any pet OK",
      "Must be pet-free (allergies)",
    ],
  },
  {
    key: "smoking_substances",
    label: "Smoking & substances",
    selfOptions: [
      "Non-smoker",
      "420 friendly (not in common areas)",
      "Occasional smoker (outside only)",
      "Smoker (outside only)",
    ],
    wantOptions: [
      "Non-smoker household",
      "420 friendly OK",
      "Outside smoking only",
      "No preference",
    ],
  },
  {
    key: "cooking_frequency",
    label: "Cooking frequency",
    selfOptions: [
      "Rarely cook",
      "Cook a few times a week",
      "Cook most nights",
      "Love hosting dinners",
    ],
    wantOptions: [
      "Shares kitchen respectfully",
      "Cooks similar amount to me",
      "OK with heavy kitchen use",
      "Light kitchen use preferred",
    ],
  },
] as const;

/** Annual gross income — used to gauge self-guarantor eligibility (NYC often ~40× rent) */
export const INCOME_BRACKETS = [
  { value: "under_50k", label: "Under $50,000" },
  { value: "50k_65k", label: "$50,000 – $64,999" },
  { value: "65k_80k", label: "$65,000 – $79,999" },
  { value: "80k_100k", label: "$80,000 – $99,999" },
  { value: "100k_125k", label: "$100,000 – $124,999" },
  { value: "125k_150k", label: "$125,000 – $149,999" },
  { value: "150k_200k", label: "$150,000 – $199,999" },
  { value: "200k_plus", label: "$200,000+" },
  { value: "prefer_not_say", label: "Prefer not to say" },
] as const;

export const CREDIT_RANGES = [
  { value: "750_plus", label: "750+ (Excellent)" },
  { value: "700_749", label: "700–749 (Good)" },
  { value: "650_699", label: "650–699 (Fair)" },
  { value: "600_649", label: "600–649 (Below average)" },
  { value: "below_600", label: "Below 600" },
  { value: "prefer_not_say", label: "Prefer not to say" },
] as const;

export const GUARANTOR_OPTIONS = [
  { value: "self", label: "Self-guarantor (I meet income requirements)" },
  { value: "have_personal", label: "Have a personal guarantor lined up" },
  { value: "need_guarantor", label: "Would need a guarantor" },
  { value: "employer", label: "Employer guarantor" },
  { value: "not_sure", label: "Not sure yet" },
] as const;

export const VISA_STATUS_OPTIONS = [
  "US citizen",
  "Green card",
  "H-1B / work visa",
  "OPT / student visa",
  "Other visa",
  "Prefer not to say",
] as const;

export const SOCIAL_PLATFORMS = [
  { key: "instagram", label: "Instagram", placeholder: "@username", layer: 2 as const },
  { key: "tiktok", label: "TikTok", placeholder: "@username", layer: 2 as const },
  { key: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/...", layer: 2 as const },
  { key: "twitter", label: "X (Twitter)", placeholder: "@username", layer: 2 as const },
] as const;

export const NYC_NEIGHBORHOODS = [
  "East Village",
  "West Village",
  "Lower East Side",
  "Williamsburg",
  "Bushwick",
  "Bed-Stuy",
  "Harlem",
  "Upper West Side",
  "Upper East Side",
  "Astoria",
  "Long Island City",
  "Financial District",
  "Chelsea",
  "Hell's Kitchen",
  "Washington Heights",
] as const;

export const SEARCH_STATUS_LABELS: Record<string, { emoji: string; label: string }> = {
  ACTIVELY_LOOKING: { emoji: "🔍", label: "Actively looking" },
  IN_CONVERSATIONS: { emoji: "💬", label: "In conversations" },
  FOUND_ROOMMATE: { emoji: "✅", label: "Found roommate" },
  PAUSING: { emoji: "⏸", label: "Pausing search" },
};

export const SEARCH_SITUATION_LABELS: Record<string, string> = {
  LOOKING_SOLO: "Looking for roommates",
  LOOKING_WITH_FRIEND: "Finding apartment together",
  FILLING_ROOM: "Filling a room",
};

export const IMPORTANCE_OPTIONS = [
  { value: "DEALBREAKER", label: "Dealbreaker" },
  { value: "MATTERS", label: "Matters" },
  { value: "FLEXIBLE", label: "Flexible" },
] as const;
