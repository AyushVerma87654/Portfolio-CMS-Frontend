export const calculateWorkingDuration = (
  stillWorking: boolean,
  startingDate: string,
  endingDate: string | null
): string => {
  const start = new Date(startingDate);
  const end = stillWorking ? new Date() : new Date(endingDate || startingDate);

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  // Adjust if day difference is negative
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0); // Last day of previous month
    days += prevMonth.getDate();
  }

  // Round up months if days exceed threshold (10 days)
  const DAY_THRESHOLD = 15;
  if (days > DAY_THRESHOLD) {
    months += 1;
  }

  // Adjust if month difference is negative
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Build result string
  let result = "";
  if (years > 0) result += `${years} Year${years > 1 ? "s" : ""} `;
  if (months > 0) result += `${months} Month${months > 1 ? "s" : ""}`;

  // If both years and months are 0
  if (!result) result = "Less than a month";

  return result.trim();
};
