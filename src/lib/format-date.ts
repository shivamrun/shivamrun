const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatDate(date: string) {
  return dateFormatter.format(new Date(date));
}
