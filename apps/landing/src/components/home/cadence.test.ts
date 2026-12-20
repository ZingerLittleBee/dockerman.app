import { afterAll, beforeAll, expect, test } from 'bun:test'
import { formatReleaseDay, parseChangelogDate } from './cadence'

const zone = process.env.TZ

beforeAll(() => {
  process.env.TZ = 'Asia/Shanghai'
})

afterAll(() => {
  process.env.TZ = zone ?? 'Etc/UTC'
})

test('keeps the changelog release day in time zones east of UTC', () => {
  const time = parseChangelogDate('Dec 20, 2026')
  expect(time).not.toBeNull()
  expect(formatReleaseDay(time ?? 0, 'en', '2-digit')).toBe('Dec 20')
})
