import { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      const { data } = await supabase
        .from("complaints")
        .select("*");
      setComplaints(data);
    };

    fetchComplaints();
  }, []);

  return (
    <div>
      <h2>My Complaints</h2>
      {complaints.map((c) => (
        <div key={c.id}>
          <h4>{c.category}</h4>
          <p>{c.status}</p>
        </div>
      ))}
    </div>
  );
}