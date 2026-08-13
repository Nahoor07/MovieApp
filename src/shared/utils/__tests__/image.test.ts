import {buildImageUrl} from '../image';

describe('buildImageUrl', () => {
  it('builds a sized TMDb url', () => {
    expect(buildImageUrl('/abc.jpg', 'w342')).toBe(
      'https://image.tmdb.org/t/p/w342/abc.jpg',
    );
  });

  it('returns undefined when the path is missing', () => {
    expect(buildImageUrl(null)).toBeUndefined();
    expect(buildImageUrl(undefined)).toBeUndefined();
  });
});
