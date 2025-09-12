import type { CollectionConfig } from 'payload'

export const Analytics: CollectionConfig<'analytics'> = {
  slug: 'analytics',
  access: {},
  defaultPopulate: {
    title: true,
    slug: true,
  },
}
