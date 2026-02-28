import { supabase } from "./supabaseClient";

export const fetchNotices = async () => {
  const { data, error } = await supabase.from("notices").select("*");
  return { data, error };
};
