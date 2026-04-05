import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { Products } from './collections/Products'
import { Media } from './collections/media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
    admin: {
        // This uses the Next.js bundler for the admin panel
        importMap: {
            baseDir: path.resolve(dirname),
        },
    },
    // Use your existing PostgreSQL connection
    db: postgresAdapter({
        pool: {
            connectionString: process.env.DATABASE_URL || '',
        },
    }),
    editor: lexicalEditor({}),
    secret: process.env.PAYLOAD_SECRET || '',
    collections: [
        Products,
        Media
    ],
    typescript: {
        outputFile: path.resolve(dirname, 'payload-types.ts'),
    },
})