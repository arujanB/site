
-- SQL to add order tracking columns
-- Run this in your Supabase SQL Editor

ALTER TABLE categories ADD COLUMN IF NOT EXISTS order_index INTEGER DEFAULT 0;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS order_index INTEGER DEFAULT 0;
