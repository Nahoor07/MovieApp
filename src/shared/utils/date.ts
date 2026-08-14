import moment from 'moment';

/**
 * moment rather than Intl.DateTimeFormat: it parses "YYYY-MM-DD" in local time
 * (Date treats it as UTC and can shift the day) and needs no Intl data, which
 * older Android JSC builds ship without.
 */
const LONG_DATE = 'MMMM D, YYYY';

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
  const parsed = moment(date, ['YYYY-MM-DD', moment.ISO_8601]);
  return parsed.isValid() ? parsed.format(LONG_DATE) : undefined;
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
