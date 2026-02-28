import { supabase } from "./supabaseClient";

export const createComplaint = async (payload) => {
  const { data, error } = await supabase.from("complaints").insert(payload);
  return { data, error };
};

export const fetchComplaints = async () => {
  const { data, error } = await supabase.from("complaints").select("*");
  return { data, error };
};
