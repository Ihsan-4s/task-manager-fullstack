import { useEffect, useState } from "react";
import Button from "./Button";
import Input from "./Input";
import Select from "./Select";
import Textarea from "./Textarea";

const initialState = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

export default function TaskForm({ selectedTask, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        status: selectedTask.status || "todo",
        priority: selectedTask.priority || "medium",
        dueDate: selectedTask.due_date ? selectedTask.due_date.slice(0, 10) : "",
      });
    } else {
      setForm(initialState);
    }
  }, [selectedTask]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
        {selectedTask ? "Edit Task" : "Create Task"}
      </h2>

      <div className="mt-4 space-y-4">
        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={updateField}
          placeholder="Example: Finish frontend page"
          required
        />

        <Textarea
          label="Description"
          name="description"
          value={form.description}
          onChange={updateField}
          placeholder="Write task details..."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Select label="Status" name="status" value={form.status} onChange={updateField}>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </Select>

          <Select label="Priority" name="priority" value={form.priority} onChange={updateField}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>

          <Input
            label="Due Date"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={updateField}
          />
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : selectedTask ? "Update Task" : "Add Task"}
        </Button>

        {selectedTask && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
