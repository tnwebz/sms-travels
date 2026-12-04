import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  try {
    const { phone, source, name } = await req.json();

    if (!phone || typeof phone !== "string") {
      return NextResponse.json({ error: "Valid phone number required" }, { status: 400 });
    }

    const cleanPhone = phone.trim();
    const newLead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      phone: cleanPhone,
      name: name || null,
      source: source || "Entrance Modal",
      created_at: new Date().toISOString(),
    };

    // 1. Try table insertion
    try {
      const { data, error } = await supabaseAdmin
        .from("customer_leads")
        .insert([newLead])
        .select();

      if (!error && data && data.length > 0) {
        return NextResponse.json({ success: true, lead: data[0] });
      }
    } catch (e) {
      // Table doesn't exist yet
    }

    // 2. Storage fallback
    const { data: fileData } = await supabaseAdmin.storage
      .from("travel-uploads")
      .download("data/leads.json");

    let leads: any[] = [];
    if (fileData) {
      try {
        leads = JSON.parse(await fileData.text());
      } catch (e) {
        leads = [];
      }
    }

    // Avoid duplicate consecutive entry
    leads = [newLead, ...leads.filter((l: any) => l.phone !== cleanPhone)];

    await supabaseAdmin.storage
      .from("travel-uploads")
      .upload("data/leads.json", Buffer.from(JSON.stringify(leads)), {
        contentType: "application/json",
        upsert: true,
      });

    return NextResponse.json({ success: true, lead: newLead });
  } catch (err: any) {
    console.error("Lead route error:", err);
    return NextResponse.json({ error: err.message || "Failed to save lead" }, { status: 500 });
  }
}

export async function GET() {
  try {
    // 1. Try table
    try {
      const { data, error } = await supabaseAdmin
        .from("customer_leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return NextResponse.json({ leads: data });
      }
    } catch (e) {}

    // 2. Storage fallback
    const { data: fileData } = await supabaseAdmin.storage
      .from("travel-uploads")
      .download("data/leads.json");

    if (fileData) {
      const text = await fileData.text();
      return NextResponse.json({ leads: JSON.parse(text) });
    }

    return NextResponse.json({ leads: [] });
  } catch (err: any) {
    console.error("Lead fetch error:", err);
    return NextResponse.json({ leads: [] });
  }
}

