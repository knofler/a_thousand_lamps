import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectEmbedType, relativeTime, tagColor } from '../utils';

describe('relativeTime', () => {
  afterEach(() => vi.useRealTimers());

  it('buckets elapsed time into just now / m / h / d', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-20T12:00:00Z'));
    expect(relativeTime('2026-03-20T11:59:30Z')).toBe('just now');
    expect(relativeTime('2026-03-20T11:55:00Z')).toBe('5m ago');
    expect(relativeTime('2026-03-20T09:00:00Z')).toBe('3h ago');
    expect(relativeTime(new Date('2026-03-17T12:00:00Z'))).toBe('3d ago');
  });

  it('falls back to a calendar date after 30 days', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-20T12:00:00Z'));
    expect(relativeTime('2025-12-25T12:00:00Z')).toBe('25 Dec 2025');
  });
});

describe('detectEmbedType', () => {
  it('recognises Facebook and Instagram URLs', () => {
    expect(detectEmbedType('https://www.facebook.com/x/posts/1')).toBe('facebook');
    expect(detectEmbedType('https://fb.com/x')).toBe('facebook');
    expect(detectEmbedType('https://www.instagram.com/p/abc/')).toBe('instagram');
  });

  it('returns null for anything else', () => {
    expect(detectEmbedType('https://youtube.com/watch?v=1')).toBeNull();
  });
});

describe('tagColor', () => {
  it('maps known tags case-insensitively', () => {
    expect(tagColor('Ramadan')).toBe('bg-green-100 text-green-800');
    expect(tagColor('MEGA-EID')).toBe('bg-purple-100 text-purple-800');
  });

  it('falls back to grey for unknown tags', () => {
    expect(tagColor('other')).toBe('bg-gray-100 text-gray-700');
  });
});
