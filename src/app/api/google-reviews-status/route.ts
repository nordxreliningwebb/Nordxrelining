import { NextResponse } from "next/server";
import { diagnoseGoogleReviews } from "@/lib/google-reviews";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const diagnosis = await diagnoseGoogleReviews();
    return NextResponse.json(diagnosis);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to diagnose Google Reviews" },
      { status: 500 }
    );
  }
}
