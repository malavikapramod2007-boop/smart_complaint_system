import { supabase } from "./supabaseClient";

export const login = (email, password) =>
  supabase.auth.signInWithPassword({ email, password });

export const register = (email, password) =>
  supabase.auth.signUp({ email, password });
