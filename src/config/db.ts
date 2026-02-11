import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export const connectDatabase = async () => {
  try {
    // Test the connection
    const { error } = await supabase.from("users").select("count").limit(1);
    
    if (error && error.message !== "relation \"public.users\" does not exist") {
      console.error("Database connection error:", error.message);
      throw error;
    }
    
    console.log("✅ Successfully connected to Supabase");
  } catch (error) {
    console.error("❌ Failed to connect to Supabase:", error);
    throw error;
  }
};
