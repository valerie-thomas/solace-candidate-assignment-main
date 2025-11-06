import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET(request: Request) {
  // Uncomment this line to use a database
  // const baseData = await db.select().from(advocates);

  const url = new URL(request.url);
  const query = (url.searchParams.get("query") || "").trim();

  // Using seed data for now
  const baseData = advocateData;

  if (!query) {
    return Response.json({ data: baseData });
  }

  const searchWords = query.split(/\s+/).map((w) => w.toLowerCase());

  const filtered = baseData.filter((advocate) => {
    const firstName = advocate.firstName?.toLowerCase() || "";
    const lastName = advocate.lastName?.toLowerCase() || "";
    const city = advocate.city?.toLowerCase() || "";
    const degree = advocate.degree?.toLowerCase() || "";
    const specialties = (advocate.specialties || []).map((s) => s.toLowerCase());
    const years = advocate.yearsOfExperience?.toString() || "";

    return searchWords.every((word) =>
      firstName.includes(word) ||
      lastName.includes(word) ||
      city.includes(word) ||
      degree.includes(word) ||
      specialties.some((s) => s.includes(word)) ||
      years.includes(word)
    );
  });

  return Response.json({ data: filtered });
}
