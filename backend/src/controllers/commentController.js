import { supabase } from "../config/supabaseClient.js";

// Add Comment
export const addComment = async (req, res) => {
  const { complaint_id, message } = req.body;

  const { data, error } = await supabase.from("comments").insert([
    {
      complaint_id,
      user_id: req.user.sub,
      message,
    },
  ]);

  if (error) return res.status(400).json(error);

  res.json(data);
};