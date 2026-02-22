import { createClient } from '@supabase/supabase-js'

// IMPORTANT: Replace with your Supabase project URL and anon key.
const supabaseUrl = 'https://gukpbssjggwccnqwbkqr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1a3Bic3NqZ2d3Y2NucXdia3FyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc5MjA2NjEsImV4cCI6MjA4MzQ5NjY2MX0.mE_gDCh_FclWgs38m6luxDwbWYBzbLvi5J0Tn7ewxlo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
