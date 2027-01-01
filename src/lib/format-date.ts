const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
  timeZoneName: "short",
});

export function formatDate(date: string, { includeTime = false } = {}) {
  const formatter =
    includeTime && date.includes("T") ? dateTimeFormatter : dateFormatter;
  return formatter.format(new Date(date));
}
