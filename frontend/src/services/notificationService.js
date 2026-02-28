import { supabase } from "./supabaseClient";

export const fetchNotifications = async () => {
  const { data, error } = await supabase.from("notifications").select("*");
  return { data, error };
};
