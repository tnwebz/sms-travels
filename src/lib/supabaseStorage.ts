import { supabase } from "./supabase";
import { supabaseAdmin } from "./supabaseAdmin";

export interface CustomerLead {
  id: string;
  phone: string;
  name?: string;
  source: string;
  created_at: string;
}

const BUCKET_NAME = "travel-uploads";

/**
 * Upload an image file to Supabase Storage and return its public URL
 */
export async function uploadImageToSupabase(file: File): Promise<string> {
  try {
    const fileExt = file.name.split(".").pop();
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9]/g, "_");
    const fileName = `images/${Date.now()}_${cleanFileName}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: true,
      });

    if (error) {
      console.warn("Client upload error, attempting admin fallback:", error);
      // Fallback with admin client if RLS is restrictive
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const { data: adminData, error: adminErr } = await supabaseAdmin.storage
        .from(BUCKET_NAME)
        .upload(fileName, buffer, {
          contentType: file.type,
          upsert: true,
        });

      if (adminErr) throw adminErr;
    }

    const { data: publicUrlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);

    return publicUrlData.publicUrl;
  } catch (err) {
    console.error("Failed to upload image to Supabase:", err);
    throw err;
  }
}

/**
 * Save customer lead phone number to Supabase
 */
export async function saveCustomerLead(phone: string, source = "Initial Entrance Prompt"): Promise<CustomerLead> {
  const newLead: CustomerLead = {
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    phone: phone.trim(),
    source,
    created_at: new Date().toISOString(),
  };

  try {
    // 1. Attempt insertion into 'customer_leads' table if it exists
    const { data, error } = await supabase
      .from("customer_leads")
      .insert([newLead])
      .select();

    if (!error && data && data.length > 0) {
      return data[0] as CustomerLead;
    }
  } catch (e) {
    // Table doesn't exist yet, proceed to storage fallback
  }

  // 2. Resilient Storage JSON fallback
  try {
    const existing = await fetchCustomerLeads();
    const updated = [newLead, ...existing.filter((l) => l.phone !== newLead.phone)];

    await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload("data/leads.json", Buffer.from(JSON.stringify(updated)), {
        contentType: "application/json",
        upsert: true,
      });
  } catch (storageErr) {
    console.error("Storage lead save fallback error:", storageErr);
  }

  return newLead;
}

/**
 * Fetch all customer leads from Supabase
 */
export async function fetchCustomerLeads(): Promise<CustomerLead[]> {
  try {
    // 1. Try table
    const { data, error } = await supabase
      .from("customer_leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data && Array.isArray(data) && data.length > 0) {
      return data as CustomerLead[];
    }
  } catch (e) {
    // Fall back to storage
  }

  try {
    // 2. Try storage JSON
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .download("data/leads.json");

    if (data) {
      const text = await data.text();
      return JSON.parse(text) as CustomerLead[];
    }
  } catch (e) {
    // Return empty list
  }

  return [];
}

/**
 * Save custom site dataset to Supabase Storage (vehicles, destinations, packages, services)
 */
export async function saveCustomDataset<T>(key: string, data: T[]): Promise<boolean> {
  try {
    const jsonString = JSON.stringify(data);
    const { error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .upload(`data/${key}.json`, Buffer.from(jsonString), {
        contentType: "application/json",
        upsert: true,
      });

    if (error) {
      console.error(`Error saving ${key} to Supabase:`, error);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`Exception saving ${key}:`, err);
    return false;
  }
}

/**
 * Load custom site dataset from Supabase Storage
 */
export async function loadCustomDataset<T>(key: string): Promise<T[] | null> {
  try {
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .download(`data/${key}.json`);

    if (data) {
      const text = await data.text();
      return JSON.parse(text) as T[];
    }
  } catch (err) {
    // Not saved yet or network error
  }
  return null;
}

