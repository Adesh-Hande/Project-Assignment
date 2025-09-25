import React, { useState, useEffect } from "react";
import API from "../api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // READ - Load all tasks
  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
      setMsg("");
    } catch (err) {
      setMsg("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // CREATE - Add task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setMsg("Task title cannot be empty");
    try {
      await API.post("/tasks", { title });
      setTitle("");
      setMsg("Task added successfully");
      loadTasks();
    } catch (err) {
      setMsg("Error adding task");
    }
  };

  // DELETE - Remove task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setMsg("Task deleted");
      loadTasks();
    } catch (err) {
      setMsg("Error deleting task");
    }
  };

  // UPDATE - Edit task
  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
  };

  const updateTask = async (id) => {
    if (!editTitle.trim()) return setMsg("Updated title cannot be empty");
    try {
      await API.put(`/tasks/${id}`, { title: editTitle });
      setEditId(null);
      setEditTitle("");
      setMsg("Task updated");
      loadTasks();
    } catch (err) {
      setMsg("Error updating task");
    }
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      {/* Add Task Form */}
      <form
        onSubmit={addTask}
        className="flex items-center gap-2 bg-gray-50 p-4 rounded-lg shadow"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
          className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition font-medium"
        >
          Add
        </button>
      </form>

      {/* Task List */}
      {loading ? (
        <p className="text-gray-500 text-center">Loading tasks...</p>
      ) : tasks.length ? (
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
            >
              {editId === task._id ? (
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && updateTask(task._id)}
                  className="flex-1 px-2 py-1 border rounded-md mr-2"
                />
              ) : (
                <span className="text-gray-800">{task.title}</span>
              )}

              <div className="flex gap-2">
                {editId === task._id ? (
                  <>
                    <button
                      onClick={() => updateTask(task._id)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded-md transition font-medium"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => startEdit(task)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md transition font-medium"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No tasks found</p>
      )}

      {/* Message */}
      {msg && (
        <p className="text-sm text-center font-medium text-gray-700">{msg}</p>
      )}
    </div>
  );
}
