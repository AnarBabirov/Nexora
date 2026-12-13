import { useState, useContext } from "react";
import { loginUser } from "../services/api";
import type { LoginUserInput } from "../types/user";
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { Layers } from "lucide-react";

export const Login = () => {
  const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState<LoginUserInput>({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const datas = await loginUser(form);
      setUser(datas.login);
      localStorage.setItem("token", datas.login.token);

      navigate("/app");
    }
    catch (error) {
      if (error instanceof Error)
        setError(error.message);
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <div className="register-logo">
            <Layers size={28} />
            <h1>Nexora</h1>
          </div>

          <h2>Welcome back!</h2>
          <p>Sign in to continue to your workspace</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              disabled={loading}
              onChange={handleOnChange}
              value={form.email}
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              disabled={loading}
              onChange={handleOnChange}
              value={form.password}
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button disabled={loading} type="submit" className="register-btn">
            {loading ? "Logging in..." : "Sign in"}
          </button>

        </form>

        <div className="login-link">
          <p>
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

