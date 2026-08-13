const FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

/** "2021-12-22" -> "In Theaters December 22, 2021" */
export const formatReleaseLine = (releaseDate?: string): string => {
  const formatted = formatLongDate(releaseDate);
  return formatted ? `In Theaters ${formatted}` : 'Release date to be announced';
};

/** "2021-12-22" -> "December 22, 2021" */
export const formatLongDate = (date?: string): string | undefined => {
  if (!date) {
    return undefined;
  }
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : FORMATTER.format(parsed);
};

/** 125 -> "2h 5min" */
export const formatRuntime = (minutes?: number | null): string | undefined => {
  if (!minutes) {
    return undefined;
  }
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours}h ${rest}min` : `${rest}min`;
};
