// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { getServerSideURL } from './utilities/getURL'
import { Users } from './payloadconfig/collections/Users'
import { Media } from './payloadconfig/collections/Media'
import { Pages } from '@/payloadconfig/collections/Pages'
import { ComponentPaths } from '@componentPaths'
import { ViewPaths } from '@viewPaths'
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    livePreview: {
      url: ({ data, collectionConfig, locale, req }) => {
        console.log(data)
        // const url = data?.slug && typeof data.slug === 'string' ? `/preview?${data.slug}` : ''

        return `/preview?${collectionConfig?.slug === 'pages' ? `${data.slug}` : ''}`
      },
      collections: ['pages'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      header: [ComponentPaths.header],
      beforeNavLinks: [ComponentPaths.beforeLinks],
      beforeDashboard: [ComponentPaths.navigation],
      views: {
        dashboard: {
          Component: ViewPaths.dashboard,
        },
      },
    },
  },
  collections: [Users, Media, Pages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  cors: [getServerSideURL()].filter(Boolean),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})
