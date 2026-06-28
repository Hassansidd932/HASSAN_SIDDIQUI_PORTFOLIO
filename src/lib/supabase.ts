import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export async function saveContactMessage(payload: { name: string; email: string; message: string }) {
  if (!supabase) {
    return { success: true, mocked: true };
  }

  const { error } = await supabase.from("messages").insert({
    name: payload.name,
    email: payload.email,
    message: payload.message,
  });

  if (error) {
    throw error;
  }

  return { success: true, mocked: false };
}
