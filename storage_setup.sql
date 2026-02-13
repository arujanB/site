
-- SQL to setup Storage Buckets and Policies (Safe Version)
-- Run this in your Supabase SQL Editor

-- 1. Create buckets using internal functions (bypasses some owner restrictions)
-- For 'documents' (private)
-- First check if exists, then create
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'documents') THEN
        INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', false);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'photos') THEN
        INSERT INTO storage.buckets (id, name, public) VALUES ('photos', 'photos', true);
    END IF;
END $$;

-- 2. Policies for 'documents' bucket
-- We use a DO block to avoid 'already exists' errors if you run this multiple times
DO $$
BEGIN
    -- Select policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Authenticated users can read documents') THEN
        CREATE POLICY "Authenticated users can read documents" ON storage.objects
        FOR SELECT TO authenticated USING (bucket_id = 'documents');
    END IF;

    -- Insert policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins can upload documents') THEN
        CREATE POLICY "Admins can upload documents" ON storage.objects
        FOR INSERT TO authenticated WITH CHECK (
            bucket_id = 'documents' AND
            EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
        );
    END IF;

    -- Delete policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins can delete documents') THEN
        CREATE POLICY "Admins can delete documents" ON storage.objects
        FOR DELETE TO authenticated USING (
            bucket_id = 'documents' AND
            EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
        );
    END IF;

    -- Policies for 'photos' bucket
    
    -- Select policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public can read photos') THEN
        CREATE POLICY "Public can read photos" ON storage.objects
        FOR SELECT TO public USING (bucket_id = 'photos');
    END IF;

    -- Insert policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins can upload photos') THEN
        CREATE POLICY "Admins can upload photos" ON storage.objects
        FOR INSERT TO authenticated WITH CHECK (
            bucket_id = 'photos' AND
            EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
        );
    END IF;

    -- Delete policy
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Admins can delete photos') THEN
        CREATE POLICY "Admins can delete photos" ON storage.objects
        FOR DELETE TO authenticated USING (
            bucket_id = 'photos' AND
            EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
        );
    END IF;
END $$;
