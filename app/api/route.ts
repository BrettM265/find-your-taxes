import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const income = searchParams.get("income");
  const region = searchParams.get("region");
  const filing_status = searchParams.get("filing_status");

  if (!income || !region || !filing_status) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  try {
    const apiRes = await fetch(
      `https://api.api-ninjas.com/v1/taxes?income=${income}&region=${region}&filing_status=${filing_status}`,
      {
        headers: {
          "X-Api-Key": process.env.API_NINJAS_KEY!,
        },
      }
    );

    if (!apiRes.ok) {
      throw new Error(`API error: ${apiRes.status}`);
    }

    const data = await apiRes.json();
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
