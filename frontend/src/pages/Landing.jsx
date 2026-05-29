import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, LayoutDashboard, Shield } from "lucide-react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-16">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              Full-stack Task Manager
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
              Kelola task harian dengan UI rapi dan API aman.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Aplikasi CRUD task dengan JWT authentication, MySQL database, dark mode,
              filter task, dan responsive dashboard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button className="gap-2">
                  Get Started <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary">Login Demo</Button>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-950">
              {["Design dashboard", "Build REST API", "Connect MySQL"].map((item, index) => (
                <div
                  key={item}
                  className="mb-3 flex items-center justify-between rounded-xl bg-white p-4 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-indigo-500" />
                    <span className="font-semibold">{item}</span>
                  </div>
                  <span className="text-sm text-slate-500">#{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-3">
          <Feature icon={<Shield />} title="JWT Auth" text="Register, login, dan route protection." />
          <Feature icon={<LayoutDashboard />} title="Dashboard" text="CRUD task, filter, statistik, dan loading state." />
          <Feature icon={<CheckCircle2 />} title="MySQL" text="Schema migration dan seed data contoh." />
        </section>
      </main>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
        {icon}
      </div>
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  );
}
