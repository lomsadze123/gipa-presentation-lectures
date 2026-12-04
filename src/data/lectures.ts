export interface LectureInfo {
  /** Zero-padded number. Must match the folder name src/lectures/lecture-NN. */
  id: string;
  title: string;
  tagline: string;
  tags?: string[];
  /** "locked" lectures are listed but cannot be opened yet. */
  status: "open" | "locked";
  /**
   * SHA-256 hex of a password students must enter before an "open" lecture shows. Remove to open it for everyone.
   * Generate: node -e "console.log(require('crypto').createHash('sha256').update('PASSWORD').digest('hex'))"
   */
  passwordHash?: string;
}

const locked = (id: string): LectureInfo => ({
  id,
  title: "Coming soon",
  tagline: "This lecture opens later in the semester.",
  status: "locked",
});

export const lectures: LectureInfo[] = [
  {
    id: "01",
    title: "Words That Connect",
    tagline:
      "How to communicate ideas clearly, confidently, and effectively.",
    tags: ["Communication", "Public speaking", "Practical workshop"],
    status: "open",
  },
  {
    id: "02",
    title: "The Art of an Effective Presentation",
    tagline:
      "Build a clear message, engage your audience, and deliver it with confidence.",
    tags: ["5P model", "Structure", "Delivery", "Business case"],
    status: "open",
    passwordHash:
      "70d34a2e87f46e44f8f1c7e764feab30cf674a4707c6ab4837ebd12995b14e77",
  },
  {
    id: "03",
    title: "Student Presentations",
    tagline: "Students present two business case scenarios: Tesla and Apple.",
    tags: ["Case scenarios", "Tesla", "Apple"],
    status: "open",
  },
  {
    id: "04",
    title: "Digital Marketing Services & Campaign Planning",
    tagline:
      "What agencies do, which ad channels fit which goal, and how campaigns are measured and paid for.",
    tags: [
      "Agencies",
      "Google Ads",
      "Meta Ads",
      "Metrics & pricing",
    ],
    status: "open",
  },
  {
    id: "05",
    title: "Student Presentations",
    tagline:
      "Students act as a Georgian digital agency and pitch a full campaign for a real brand.",
    tags: ["Client pitch", "Campaign strategy", "Homework 02"],
    status: "open",
  },
  {
    id: "06",
    title: "The Power of You",
    tagline:
      "Professional identity, communication, and self-confidence.",
    tags: [
      "Self-introduction",
      "Job interviews",
      "Conversation",
      "Confidence",
      "Growth mindset",
    ],
    status: "open",
  },
  locked("07"),
  locked("08"),
];

export const openLectures = lectures.filter((l) => l.status === "open");
