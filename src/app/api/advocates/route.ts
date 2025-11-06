import db from "../../../db";
import { advocates } from "../../../db/schema";
import { sql, or, ilike, and } from "drizzle-orm";
import type { InferSelectModel } from "drizzle-orm";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("query") || "").trim();

  try {
    let dbResults;

    if (!query) {
      dbResults = await db.select().from(advocates);
    } else {
      const searchWords = query.split(/\s+/).filter((w) => w.length > 0);

      const wordConditions = searchWords.map((word) => {
        const searchPattern = `%${word.toLowerCase()}%`;
        
        return or(
          ilike(advocates.firstName, searchPattern),
          ilike(advocates.lastName, searchPattern),
          ilike(advocates.city, searchPattern),
          ilike(advocates.degree, searchPattern),
          sql`EXISTS (
            SELECT 1 FROM jsonb_array_elements_text(${advocates.specialties}) AS specialty
            WHERE LOWER(specialty) LIKE ${searchPattern}
          )`,
          sql`CAST(${advocates.yearsOfExperience} AS TEXT) LIKE ${searchPattern}`
        );
      });

      // All words must match at least one field
      const whereCondition = and(...wordConditions);

      dbResults = await db
        .select()
        .from(advocates)
        .where(whereCondition);
    }

    return Response.json({ data: dbResults });
  } catch (error) {
    console.error("Database query error:", error);
    return Response.json(
      { error: "Failed to fetch advocates from database" },
      { status: 500 }
    );
  }
}
