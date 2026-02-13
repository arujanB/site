
-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Create specific types
create type user_role as enum ('admin', 'user');

-- Create profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  role user_role default 'user',
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Upload security/RLS for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create site_info table
create table site_info (
  id uuid default uuid_generate_v4() primary key,
  name text not null default 'My Kindergarten',
  description text,
  contact_info text,
  updated_at timestamp with time zone
);

alter table site_info enable row level security;
create policy "Site info is viewable by everyone" on site_info for select using (true);
create policy "Admins can update site info" on site_info for update using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- Insert default site info
insert into site_info (name, description) values ('Kindergarten Name', 'Welcome to our kindergarten!');

-- Create categories for documents
create table categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table categories enable row level security;
create policy "Categories viewable by everyone" on categories for select using (true);
create policy "Admins can insert categories" on categories for insert with check (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can update categories" on categories for update using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can delete categories" on categories for delete using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- Create documents table
create table documents (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  file_url text not null,
  file_type text, -- 'pdf', 'doc', 'pptx'
  category_id uuid references categories(id) on delete set null,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table documents enable row level security;
create policy "Documents viewable by authenticated users" on documents for select using (
  auth.role() = 'authenticated'
);
create policy "Admins can insert documents" on documents for insert with check (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can update documents" on documents for update using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can delete documents" on documents for delete using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- Create photos table (for carousel)
create table photos (
  id uuid default uuid_generate_v4() primary key,
  url text not null,
  caption text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table photos enable row level security;
create policy "Photos viewable by everyone" on photos for select using (true);
create policy "Admins can manage photos" on photos for all using (
  exists (select 1 from profiles where id = auth.uid() and role = 'admin')
);

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url, role)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url', 'user');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Storage Buckets Setup (You need to create these manually or via API)
-- Bucket: 'documents' (authenticated only read, admin write)
-- Bucket: 'photos' (public read, admin write)
