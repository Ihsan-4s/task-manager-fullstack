import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Input from "../components/Input";
import Select from "../components/Select";
import { api } from "../lib/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      todo: tasks.filter((task) => task.status === "todo").length,
      progress: tasks.filter((task) => task.status === "in_progress").length,
      done: tasks.filter((task) => task.status === "done").length,
    };
  }, [tasks]);

  async function fetchTasks() {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;

      const response = await api.get("/tasks", { params });
      setTasks(response.data.data.tasks);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const delay = setTimeout(fetchTasks, 300);
    return () => clearTimeout(delay);
  }, [filters]);

  function updateFilter(event) {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(payload) {
    setSaving(true);

    try {
      if (selectedTask) {
        await api.put(`/tasks/${selectedTask.id}`, payload);
        toast.success("Task updated.");
      } else {
        await api.post("/tasks", payload);
        toast.success("Task created.");
      }

      setSelectedTask(null);
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save task.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted.");
      await fetchTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Dashboard</h1>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Kelola semua task kamu dari satu tempat.
            </p>
          </div>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat title="Total" value={stats.total} />
          <Stat title="To Do" value={stats.todo} />
          <Stat title="In Progress" value={stats.progress} />
          <Stat title="Done" value={stats.done} />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
          <TaskForm
            selectedTask={selectedTask}
            onSubmit={handleSubmit}
            onCancel={() => setSelectedTask(null)}
            loading={saving}
          />

          <div>
            <div className="mb-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-3">
              <Input
                label="Search"
                name="search"
                value={filters.search}
                onChange={updateFilter}
                placeholder="Search task..."
              />

              <Select label="Status" name="status" value={filters.status} onChange={updateFilter}>
                <option value="">All Status</option>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </Select>

              <Select label="Priority" name="priority" value={filters.priority} onChange={updateFilter}>
                <option value="">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Select>
            </div>

            {loading ? (
              <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-600" />
              </div>
            ) : tasks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="font-semibold text-slate-800 dark:text-slate-100">No tasks found.</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Coba ubah filter atau buat task baru.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={setSelectedTask}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}
