import { useState } from "react";
import { supabase } from "../../services/supabaseClient";
import { useNavigate } from "react-router-dom";


export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    console.log("Attempting to register with email:", email);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    console.log("fetched supabase")

    if (error) {
      console.error("Registration error:", error);
      alert(error.message);
      return;
    }

    alert("Account created successfully! Please login.");
    navigate("/"); // Redirect to Login page
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <div className="auth-link">
        Already have an account?{" "}
        <span onClick={() => navigate("/")}>Login</span>
      </div>
    </div>
  );
}