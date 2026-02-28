import { supabase } from "../config/supabaseClient.js";

export const sendReminder = async (req, res) => {
  const { complaint_id, message } = req.body;

  const { data, error } = await supabase.from("reminders").insert([
    {
      complaint_id,
      user_id: req.user.sub,
      message,
    },
  ]);

  if (error) return res.status(400).json(error);

  res.json({ message: "Reminder sent successfully", data });
};