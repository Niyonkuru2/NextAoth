import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

// Parse DATABASE_URL
const { hostname, port, username, password, pathname } = new URL(process.env.DATABASE_URL!);

export default defineConfig({
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    host: hostname,
    port: Number(port),
    user: username,
    password,
    database: pathname.slice(1), // remove leading slash
    ssl: false, 
  },
});
