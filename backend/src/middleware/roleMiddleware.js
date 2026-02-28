import { supabase } from "../config/supabaseClient.js";

export const requireRole = (role) => {
  return async (req, res, next) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", req.user.sub)
      .single();

    if (error || data.role !== role) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};