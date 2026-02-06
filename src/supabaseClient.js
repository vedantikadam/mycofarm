import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bwplqqbpmwbaepboakxu.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3cGxxcWJwbXdiYWVwYm9ha3h1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwMjgzOTksImV4cCI6MjA4NTYwNDM5OX0.ZDp-4MUkSwVm9_SkKhLpW_UZJYkCgRcb_2d1GKlEvnY";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
