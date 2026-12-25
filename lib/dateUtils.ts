export interface RelationshipStats {
  totalDays: number;
  years: number;
  months: number;
  subtitle: string;
}

const NUMBER_WORDS: Record<number, string> = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
};

const INDONESIAN_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function numberToWord(value: number): string {
  return NUMBER_WORDS[value] ?? String(value);
}

function capitalize(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// Parse YYYY-MM-DD as local calendar date so UTC midnight never shifts the day.
export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function formatPolaroidDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

export function formatIndonesianDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const monthName = INDONESIAN_MONTHS[date.getMonth()] ?? "";
  return `${date.getDate()} ${monthName} ${date.getFullYear()}`;
}

export function formatCelebrationMonth(now: Date): string {
  const monthName = INDONESIAN_MONTHS[now.getMonth()] ?? "";
  return `${monthName} ${now.getFullYear()}`;
}

export function getRelationshipStats(
  anniversaryIso: string,
  now: Date = new Date()
): RelationshipStats {
  const start = parseLocalDate(anniversaryIso);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = today.getTime() - start.getTime();
  const totalDays = Math.max(0, Math.floor(diffMs / MS_PER_DAY));

  let totalMonths =
    (today.getFullYear() - start.getFullYear()) * 12 +
    (today.getMonth() - start.getMonth());
  if (today.getDate() < start.getDate()) {
    totalMonths -= 1;
  }
  totalMonths = Math.max(0, totalMonths);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  let subtitle: string;
  if (years > 0 && months > 0) {
    const yearLabel = `${capitalize(numberToWord(years))} ${years === 1 ? "year" : "years"}`;
    const monthLabel = `${numberToWord(months)} ${months === 1 ? "month" : "months"}`;
    subtitle = `${yearLabel} & ${monthLabel} of little moments`;
  } else if (years > 0) {
    subtitle = `${capitalize(numberToWord(years))} ${years === 1 ? "year" : "years"} of little moments`;
  } else if (months > 0) {
    subtitle = `${capitalize(numberToWord(months))} ${months === 1 ? "month" : "months"} of little moments`;
  } else if (totalDays === 0) {
    subtitle = "Day one of little moments";
  } else {
    subtitle = `${totalDays} ${totalDays === 1 ? "day" : "days"} of little moments`;
  }

  return { totalDays, years, months, subtitle };
}
