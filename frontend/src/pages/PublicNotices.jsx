import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function PublicNotices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const fetchNotices = async () => {
      const { data } = await supabase.from("notices").select("*");
      setNotices(data);
    };

    fetchNotices();
  }, []);

  return (
    <div>
      <h2>Public Notices</h2>
      {notices.map((n) => (
        <div key={n.id}>
          <h4>{n.title}</h4>
          <p>{n.description}</p>
        </div>
      ))}
    </div>
  );
}