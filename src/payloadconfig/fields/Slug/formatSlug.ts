import type { FieldHook } from 'payload'
export function formatSlug(val: string): string | undefined {
  return val
    ?.replace(/ /g, '-')
    .replace(/[^\w-]+/g, '')
    .toLowerCase()
}

export function formatSlugHook(fallback: string): FieldHook {
  return function ({ data, operation, value }) {
    if (typeof value === 'string') {
      formatSlug(value)
    }

    if (operation === 'create') {
      const fallbackData = data?.[fallback]

      if (typeof fallbackData === 'string') {
        return formatSlug(fallbackData)
      }
    }

    return value
  }
}

export default formatSlug
