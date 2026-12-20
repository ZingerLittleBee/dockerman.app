export interface InlineSegment {
  code: boolean
  start: number
  text: string
}

const INLINE_CODE_PATTERN = /`([^`]+)`/g

export function splitInlineCode(value: string): InlineSegment[] {
  const segments: InlineSegment[] = []
  let cursor = 0

  for (const match of value.matchAll(INLINE_CODE_PATTERN)) {
    const start = match.index ?? 0
    if (start > cursor) {
      segments.push({ code: false, start: cursor, text: value.slice(cursor, start) })
    }
    segments.push({ code: true, start, text: match[1] ?? '' })
    cursor = start + match[0].length
  }

  if (cursor < value.length) {
    segments.push({ code: false, start: cursor, text: value.slice(cursor) })
  }

  return segments
}

export function stripInlineCode(value: string): string {
  return splitInlineCode(value)
    .map((segment) => segment.text)
    .join('')
}
