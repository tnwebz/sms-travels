-- ==============================================================================
-- SMS TOURS AND TRAVELS — SUPABASE SCHEMA & RLS SETUP
-- ==============================================================================

-- 1. Create table for customer leads (captured phone numbers from entrance modal)
CREATE TABLE IF NOT EXISTS customer_leads (
    id TEXT PRIMARY KEY,
    phone TEXT NOT NULL,
    name TEXT,
    source TEXT DEFAULT 'Entrance Modal',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE customer_leads ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous inserts (for visitors entering their phone number)
CREATE POLICY "Allow public insert to customer_leads"
ON customer_leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Allow select and delete for anon & authenticated (admin access)
CREATE POLICY "Allow select on customer_leads"
ON customer_leads FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Allow delete on customer_leads"
ON customer_leads FOR DELETE
TO anon, authenticated
USING (true);

-- 2. Optional tables for cms persistence
CREATE TABLE IF NOT EXISTS cms_data (
    key TEXT PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE cms_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on cms_data"
ON cms_data FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

