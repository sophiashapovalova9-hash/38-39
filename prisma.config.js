import { defineConfig } from 'prisma/config'
import 'dotenv/config'

export default defineConfig({
  schema: './src/prisma/schema/schema.prisma',
  
  migrations: {
    path: './prisma/migrations',
  },
  
  datasource: {
    url: process.env.DIRECT_URL,
  },
  
  generator: {
    output: './src/prisma/generated',
  },
})