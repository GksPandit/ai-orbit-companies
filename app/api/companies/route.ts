import { NextRequest, NextResponse } from "next/server";
import { searchCompanies } from "../../../lib/data";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const stage = searchParams.get("stage") || "";
    const location = searchParams.get("location") || "";
    const sort = searchParams.get("sort") || "relevance";

    const companies = searchCompanies(
      search,
      category,
      stage,
      location,
      sort
    );

    return NextResponse.json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    console.error("Companies API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch companies",
      },
      {
        status: 500,
      }
    );
  }
}