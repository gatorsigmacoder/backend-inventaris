import { sql } from "drizzle-orm";

export const up = () => sql`
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
`;

export const down = () => sql`
  DROP EXTENSION IF EXISTS "uuid-ossp";
`;
