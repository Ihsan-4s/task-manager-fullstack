import { Calendar, Edit, Trash2 } from "lucide-react";
import Button from "./Button";

const statusLabel = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

const priorityClass = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  high: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{task.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-slate-500 dark:text-slate-400">
            {task.description || "No description"}
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClass[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-indigo-100 px-3 py-1 font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
          {statusLabel[task.status]}
        </span>

        {task.due_date && (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Calendar size={13} />
            {new Date(task.due_date).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="mt-5 flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={() => onEdit(task)}>
          <Edit className="mr-2" size={15} />
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(task.id)}>
          <Trash2 size={15} />
        </Button>
      </div>
    </article>
  );
}
