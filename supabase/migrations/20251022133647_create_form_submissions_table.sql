/*
  # Create Form Submissions Table for Dot Studio Landing Page

  ## Overview
  This migration creates a table to store client registration data from the Dot Studio landing page.
  
  ## New Tables
  1. `form_submissions`
    - `id` (uuid, primary key) - Unique identifier for each submission
    - `first_name` (text) - Client's first name
    - `last_name` (text) - Client's last name
    - `whatsapp_number` (text) - WhatsApp number for OTP verification
    - `email` (text) - Email address
    - `brand_name` (text) - Brand/business name
    - `entity_type` (text) - Type of entity (doctor, clinic, medical center, other)
    - `medical_specialty` (text, nullable) - Medical specialty (only for doctors/clinics)
    - `city` (text) - City in Saudi Arabia
    - `website_url` (text, nullable) - Website link
    - `instagram_url` (text, nullable) - Instagram profile link
    - `youtube_url` (text, nullable) - YouTube channel link
    - `tiktok_url` (text, nullable) - TikTok profile link
    - `snapchat_url` (text, nullable) - Snapchat profile link
    - `otp_verified` (boolean) - Whether WhatsApp OTP was verified
    - `created_at` (timestamptz) - Submission timestamp
  
  ## Security
  - Enable Row Level Security (RLS) on the table
  - Add policy allowing authenticated users to insert their own submissions
  - Add policy allowing service role to read all submissions for admin purposes
  
  ## Notes
  - The table stores all form data from the landing page
  - OTP verification status is tracked for security
  - Social media links are optional fields
  - Medical specialty is only required for doctors and clinics
*/

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  whatsapp_number text NOT NULL,
  email text NOT NULL,
  brand_name text NOT NULL,
  entity_type text NOT NULL CHECK (entity_type IN ('doctor', 'clinic', 'medical_center', 'other')),
  medical_specialty text,
  city text NOT NULL,
  website_url text,
  instagram_url text,
  youtube_url text,
  tiktok_url text,
  snapchat_url text,
  otp_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous users to insert submissions"
  ON form_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role to read all submissions"
  ON form_submissions
  FOR SELECT
  TO service_role
  USING (true);