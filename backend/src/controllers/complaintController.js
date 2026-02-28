import { supabase } from "../config/supabaseClient.js";

// Create Complaint
export const createComplaint = async (req, res) => {
  const { category, description } = req.body;

  let priority = "Normal";
  if (
    description.toLowerCase().includes("urgent") ||
    description.toLowerCase().includes("danger")
  ) {
    priority = "High";
  }

  const { data, error } = await supabase.from("complaints").insert([
    {
      user_id: req.user.sub,
      category,
      description,
      priority,
    },
  ]);

  if (error) return res.status(400).json(error);

  res.json(data);
};

// Get My Complaints
export const getMyComplaints = async (req, res) => {
  const { data, error } = await supabase
    .from("complaints")
    .select("*")
    .eq("user_id", req.user.sub);

  if (error) return res.status(400).json(error);

  res.json(data);
};

// Update Complaint Status (Authority Only)
export const updateStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  const { data, error } = await supabase
    .from("complaints")
    .update({ status })
    .eq("id", id);

  if (error) return res.status(400).json(error);

  res.json(data);
};
// Get All Complaints (Authority Only)
export const getAllComplaints = async (req, res) => {
  const { data, error } = await supabase
    .from("complaints")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);

  res.json(data);
};