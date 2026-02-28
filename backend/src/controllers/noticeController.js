import { supabase } from "../config/supabaseClient.js";

// Create Notice
export const createNotice = async (req, res) => {
  const { title, description } = req.body;

  const { data, error } = await supabase.from("notices").insert([
    {
      title,
      description,
      published_by: req.user.sub,
    },
  ]);

  if (error) return res.status(400).json(error);

  res.json(data);
};

// Get Notices
export const getNotices = async (req, res) => {
  const { data, error } = await supabase
    .from("notices")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);

  res.json(data);
};