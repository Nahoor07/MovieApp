import {formatLongDate, formatReleaseLine, formatRuntime} from '../date';

describe('date utils', () => {
  it('formats a release line', () => {
    expect(formatReleaseLine('2021-12-22')).toBe('In Theaters December 22, 2021');
  });

  it('falls back when the release date is missing', () => {
    expect(formatReleaseLine()).toBe('Release date to be announced');
  });

  it('returns undefined for an invalid date', () => {
    expect(formatLongDate('not-a-date')).toBeUndefined();
  });

  it('formats runtime with and without hours', () => {
    expect(formatRuntime(125)).toBe('2h 5min');
    expect(formatRuntime(45)).toBe('45min');
    expect(formatRuntime(null)).toBeUndefined();
  });
});
