import postgres from "postgres";
import { DATABASE_URL } from "astro:env/server";

export const db = postgres(DATABASE_URL || "", {
    idle_timeout: 20,
});
