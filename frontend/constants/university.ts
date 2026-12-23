export const UNIVERSITY_EMAIL_DOMAIN = "kpnu.edu.ua";

export interface Faculty {
  value: string;
  label: string;
  clubs: string[];
}

export const FACULTIES: Faculty[] = [
  {
    value: "physics-mathematics",
    label: "Фізико-математичний факультет",
    clubs: ["Digital Department"],
  },
  { value: "history", label: "Історичний факультет", clubs: [] },
  {
    value: "natural-sciences-economics",
    label: "Природничо-економічний факультет",
    clubs: [],
  },
];
