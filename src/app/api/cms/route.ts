import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  try {
    const { key, data } = await req.json();

    if (!key || !data) {
      return NextResponse.json({ error: "Missing key or data" }, { status: 400 });
    }

    const { error } = await supabaseAdmin.storage
      .from("travel-uploads")
      .upload(`data/${key}.json`, Buffer.from(JSON.stringify(data)), {
        contentType: "application/json",
        upsert: true,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to save CMS data" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json({ error: "Missing key parameter" }, { status: 400 });
    }

    const { data: fileData, error } = await supabaseAdmin.storage
      .from("travel-uploads")
      .download(`data/${key}.json`);

    if (fileData) {
      const text = await fileData.text();
      return NextResponse.json({ data: JSON.parse(text) });
    }

    return NextResponse.json({ data: null });
  } catch (err: any) {
    return NextResponse.json({ data: null });
  }
}

