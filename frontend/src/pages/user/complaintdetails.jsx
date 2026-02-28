import { useState } from "react";
import { supabase } from "../../services/supabaseClient";

export default function ComplaintForm() {
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await supabase.from("complaints").insert([
      { category, description }
    ]);

    alert("Complaint submitted");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <textarea
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>Submit</button>
    </form>
  );
}