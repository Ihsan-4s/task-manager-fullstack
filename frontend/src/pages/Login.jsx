import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/Button";
import Input from "../components/Input";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "demo@example.com", password: "password123" });
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form);
      toast.success("Login successful.");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto flex max-w-md px-4 py-16">
        <form onSubmit={handleSubmit} className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Login</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Masuk untuk mengelola task kamu.
          </p>

          <div className="mt-6 space-y-4">
            <Input label="Email" type="email" name="email" value={form.email} onChange={updateField} required />
            <Input label="Password" type="password" name="password" value={form.password} onChange={updateField} required />
          </div>

          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? "Loading..." : "Login"}
          </Button>

          <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
            Belum punya akun?{" "}
            <Link className="font-semibold text-indigo-600" to="/register">
              Register
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
