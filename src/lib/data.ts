export const SUBJECT = {
  fullName: "Elaine Portia Mashego",
  firstName: "Elaine",
  alias: "Sis, Detective, The One Who Always Knows",
  caseNo: "EPM–001",
  classification: "Top Secret · Heart Level 5",
  jurisdiction: "Republic of South Africa",
  dateOfIncident: "Her birthday (obviously)",
  filedBy: "The Mashego family",
  status: "Open until cake",
};

/* ────────────────────────────────────────────────────────────
   Elaine's birthday — the vault code
   ────────────────────────────────────────────────────────────
   The date on file (format: "YYYY-MM-DD") drives the vault code,
   the dossier date, and the code hint. Update it in one place.

   Vault code format:  year · P · month · E · day · M
   Current code:       2026P12E06M
*/
export const BIRTH_DATE = "2026-12-06";

const [birthYear, birthMonth, birthDay] = BIRTH_DATE.split("-").map((part) =>
  Number(part),
);

export const VAULT_CODE = `${birthYear}P${String(birthMonth).padStart(2, "0")}E${String(
  birthDay,
).padStart(2, "0")}M`;

export const BIRTH_DATE_LABEL = new Date(
  birthYear,
  birthMonth - 1,
  birthDay,
).toLocaleDateString("en-ZA", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/* ────────────────────────────────────────────────────────────
   Her real photographs
   ────────────────────────────────────────────────────────────
   Photos live in  public/images/  as 1.png … 9.png.
   9.png is the docket cover (dossier); the rest are mapped
   across the evidence board, hero, record, and mystery boxes.
*/
export type CasePhoto = {
  src: string;
  caption: string;
  alt: string;
};

export const PHOTOS = {
  dossier: {
    src: "/images/9.png",
    caption: "The detective herself",
    alt: "Elaine Portia Mashego smiling",
  },
  boardA: {
    src: "/images/1.png",
    caption: "World traveller.",
    alt: "Elaine standing outdoors",
  },
  boardB: {
    src: "/images/4.png",
    caption: "Caught mid-scroll.",
    alt: "Elaine relaxing",
  },
  hero: {
    src: "/images/3.png",
    caption: "The birthday girl, off duty.",
    alt: "Elaine dressed up",
  },
  record: {
    src: "/images/2.png",
    caption: "The detective, on duty.",
    alt: "Elaine at an evening event",
  },
} satisfies Record<string, CasePhoto>;

export type MysteryBox = {
  src: string;
  caption: string;
  note: string;
  alt: string;
};

export const MYSTERY_BOXES: MysteryBox[] = [
  {
    src: "/images/3.png",
    caption: "On duty, in style.",
    note: "Pink, blue, and absolutely unbothered.",
    alt: "Elaine dressed up",
  },
  {
    src: "/images/5.png",
    caption: "Elegance, always.",
    note: "Headwrap game: undefeated.",
    alt: "Elaine smiling",
  },
  {
    src: "/images/2.png",
    caption: "The life of the party.",
    note: "When she arrives, the evening begins.",
    alt: "Elaine at an evening event",
  },
  {
    src: "/images/6.png",
    caption: "Sunday best.",
    note: "Green is a power colour.",
    alt: "Elaine outdoors",
  },
  {
    src: "/images/7.png",
    caption: "Always on the move.",
    note: "Even on her day off.",
    alt: "Elaine standing by a wall",
  },
  {
    src: "/images/8.png",
    caption: "The heart of the home.",
    note: "Wherever she is, home follows.",
    alt: "Elaine with family",
  },
];

/* ────────────────────────────────────────────────────────────
   The birthday love message (from her sister)
*/
export const BIRTHDAY_MESSAGE: string[] = [
  "You know, truth be told, we had it rough. We walked it rough, we lived it rough. One would even believe that perhaps we did something wrong. But that doesn't take away the fact that you showed resilience, courage, and the willingness to stand there, holding the butter with bare hands, doing everything in your power to ensure that it doesn't melt.",
  "As you grow older, let's find it within ourselves to heal, to smile at the dawn, and to appreciate the beauty of the dusk.",
  "Sisters, a lot can be said, but I just wanted you to know that, of everything happening in this cosmos, I'll forever be proud to have you as a sister and cousin.",
  "Hai, hai, hai! No, maan! As a WIFE! 😇 Yeeees! 😹",
  "But overall, HAPPY BIRTHDAY! ❤️",
  "And when you make a wish today, wish that by your next birthday, I'll have learned how to sing, because I want to be able to sing for you the entire day. ☺️🙃",
];

export const MESSAGE_SIGN_OFF = "With all my love, always — your HUBBY -BROTHER-MOTSWALA";

/* ────────────────────────────────────────────────────────────
   Exhibit 01 — The Alibi
*/
export type Suspect = {
  id: string;
  name: string;
  role: string;
  initials: string;
  height: string;
  glasses: string;
  scarf: string;
  shoes: string;
  quote: string;
};

export const SUSPECTS: Suspect[] = [
  {
    id: "thabo",
    name: "Thabo M.",
    role: "The DJ",
    initials: "TM",
    height: "1.84 m",
    glasses: "Wears glasses",
    scarf: "Blue scarf",
    shoes: "Boots · size 9",
    quote: "I was on playlist duty the whole time.",
  },
  {
    id: "naledi",
    name: "Naledi D.",
    role: "The photographer",
    initials: "ND",
    height: "1.58 m",
    glasses: "No glasses",
    scarf: "Blue scarf",
    shoes: "Sneakers · size 6",
    quote: "I was taking pictures of the decorations.",
  },
  {
    id: "sipho",
    name: "Sipho N.",
    role: "Braai master",
    initials: "SN",
    height: "1.79 m",
    glasses: "No glasses",
    scarf: "Green scarf",
    shoes: "Boots · size 9",
    quote: "I only stepped out to check the braai.",
  },
  {
    id: "karabo",
    name: "Karabo M.",
    role: "Cake security",
    initials: "KM",
    height: "1.81 m",
    glasses: "No glasses",
    scarf: "Blue scarf",
    shoes: "Boots · size 9",
    quote: "Me? I've been guarding the cake all evening.",
  },
];

export const SUSPECT_CLUES = [
  "The culprit left a size 9 boot print near the table.",
  "No glasses were found at the scene — they fled in a hurry.",
  "A single blue thread was caught on the garden gate.",
  "A witness heard them say: “I'm about 1.8 metres.”",
];

/* ────────────────────────────────────────────────────────────
   Exhibit 02 — The Cipher
*/
export const CIPHER_PLAINTEXT = "HAPPY BIRTHDAY ELAINE";
export const CIPHER_SHIFT = 6;

export function encodeCaesar(text: string, shift: number) {
  return text
    .toUpperCase()
    .split("")
    .map((char) => {
      if (char < "A" || char > "Z") return char;
      return String.fromCharCode(((char.charCodeAt(0) - 65 + shift + 26) % 26) + 65);
    })
    .join("");
}

/* ────────────────────────────────────────────────────────────
   Exhibit 03 — The Shredded File
*/
export type Anagram = {
  answer: string;
  scrambled: string;
  hint: string;
};

export const ANAGRAMS: Anagram[] = [
  {
    answer: "DETECTIVE",
    scrambled: "CITEVEDTE",
    hint: "Not just a job title — a way of noticing the world.",
  },
  {
    answer: "COURAGE",
    scrambled: "GARUCEO",
    hint: "The quiet kind. Usually found in people who say “I'm fine.”",
  },
  {
    answer: "BIRTHDAY",
    scrambled: "THYDARIB",
    hint: "The occasion currently under investigation.",
  },
  {
    answer: "SISTER",
    scrambled: "RETSIS",
    hint: "Our favourite title of yours. Count its letters for Exhibit 02.",
  },
];

/* ────────────────────────────────────────────────────────────
   Exhibit 04 — The Evidence Room
*/
export type MemoryItem = {
  id: string;
  label: string;
  icon: "badge" | "fingerprint" | "camera" | "coffee" | "cake" | "heart";
};

export const MEMORY_ITEMS: MemoryItem[] = [
  { id: "badge", label: "Badge", icon: "badge" },
  { id: "fingerprint", label: "Fingerprint", icon: "fingerprint" },
  { id: "camera", label: "Evidence camera", icon: "camera" },
  { id: "coffee", label: "Night-shift coffee", icon: "coffee" },
  { id: "cake", label: "The cake", icon: "cake" },
  { id: "heart", label: "Heart of gold", icon: "heart" },
];

/* ────────────────────────────────────────────────────────────
   Exhibits
*/
export type Exhibit = {
  id: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  category: string;
  blurb: string;
  instruction: string;
  difficulty: string;
  time: string;
};

export const EXHIBITS: Exhibit[] = [
  {
    id: 1,
    title: "The Alibi",
    shortTitle: "The Alibi",
    category: "Witness & suspect analysis",
    blurb: "Four guests, one missing cake, and a set of clues with one messy common denominator.",
    instruction:
      "Cross-check the four clues from the scene and identify which guest matches all of them.",
    difficulty: "Warm-up",
    time: "4 min",
  },
  {
    id: 2,
    title: "The Cipher",
    shortTitle: "The Cipher",
    category: "Intercepted radio chatter",
    blurb: "The party planners got sloppy. A coded message is sitting in the evidence bag.",
    instruction:
      "Turn the dial until the intercepted letters become a message. The key is hiding in Exhibit 03.",
    difficulty: "Detective level",
    time: "5 min",
  },
  {
    id: 3,
    title: "The Shredded File",
    shortTitle: "Shredded file",
    category: "Documents & wordplay",
    blurb: "Someone put four important words through the office shredder. Reconstruction required.",
    instruction:
      "Unscramble all four words. Need a nudge? Open a hint — no penalty, Detective.",
    difficulty: "Thinker",
    time: "6 min",
  },
  {
    id: 4,
    title: "The Evidence Room",
    shortTitle: "Evidence room",
    category: "Memory & observation",
    blurb: "The evidence tags were shuffled overnight. Match every item to restore the file.",
    instruction:
      "Flip the cards and pair all six pieces of evidence. Try to do it in as few moves as possible.",
    difficulty: "Sharp eyes",
    time: "5 min",
  },
];

/* ────────────────────────────────────────────────────────────
   Findings (reveal page)
*/
export const FINDINGS = [
  {
    label: "Finding 01",
    title: "Courage runs in her blood.",
    body: "She walks toward the difficult things — on duty and in the family — with a steady hand and a soft heart. That is a rare kind of brave.",
  },
  {
    label: "Finding 02",
    title: "She makes the world feel safer.",
    body: "Not only because of the badge. Because she listens, she shows up, and she somehow always knows when someone needs her.",
  },
  {
    label: "Finding 03",
    title: "The evidence is unanimous.",
    body: "She is deeply loved. Not just today, with cake and confetti, but every ordinary Tuesday in between.",
  },
];

