
import { use, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      
      if (error) {
  alert(error.message);
} else {
  navigate("/dashboard");   // ✅ redirect
}
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) return alert(error.message);
      alert("Account created! Please login.");
      setIsLogin(true);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo">SC</div>

        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        <form onSubmit={handleAuth}>
          <input
            type="email"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <div className="switch-link">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register" : "Login"}
          </span>
        </div>
      </div>
    </div>
  );
}