import { Client } from "@notionhq/client";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const notion = new Client({
      auth: process.env.NOTION_API_KEY,
    });

    const databaseId = process.env.NOTION_DATABASE_ID;

    if (!databaseId) {
      return NextResponse.json(
        { error: "Database ID not configured" },
        { status: 500 },
      );
    }

    // Query the database
    const response = await notion.databases.query({
      database_id: databaseId,
      page_size: 1, // Only get the first row
    });

    if (response.results.length === 0) {
      return NextResponse.json(
        { error: "No data found in database" },
        { status: 404 },
      );
    }

    const page = response.results[0];

    // Extract the "Week Number" property
    // @ts-ignore - Notion types can be complex
    const properties = page.properties;
    let weekNumber = null;

    // Try different property types
    if (properties["Week Number"]) {
      const prop = properties["Week Number"];

      // Handle different property types
      if (prop.type === "number") {
        weekNumber = prop.number;
      } else if (prop.type === "title") {
        weekNumber = prop.title[0]?.plain_text || null;
      } else if (prop.type === "rich_text") {
        weekNumber = prop.rich_text[0]?.plain_text || null;
      } else if (prop.type === "select") {
        weekNumber = prop.select?.name || null;
      }
    }

    return NextResponse.json({
      weekNumber,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error fetching from Notion:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch data" },
      { status: 500 },
    );
  }
}
