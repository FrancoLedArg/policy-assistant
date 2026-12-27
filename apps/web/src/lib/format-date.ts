const dateFormat = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "medium",
  timeZone: "UTC",
});

/** Formats an ISO date such as `2026-06-01`. */
export function formatDate(isoDate: string) {
  return dateFormat.format(new Date(isoDate));
}
