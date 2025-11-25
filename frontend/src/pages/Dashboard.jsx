import React, { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import { getTasks, createTask, updateTask, deleteTask } from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");

  // Get logged-in user's info
  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user?.name || "User";

  useEffect(() => {
    // Check if first time login
    const isFirstLogin = localStorage.getItem("firstLogin");

    if (isFirstLogin === null) {
      // New account
      setWelcomeMessage(`Welcome, ${userName}!`);
      localStorage.setItem("firstLogin", "false");
    } else {
      // Returning user
      setWelcomeMessage(`Welcome back, ${userName}!`);
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTasks(); // user-only
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask(title, description);
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await updateTask(id, updates);
      fetchTasks();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center">
        {welcomeMessage}
      </h2>
      <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
        Dashboard
      </h3>

      {/* Add Task Form */}
      <form
        onSubmit={handleCreateTask}
        className="bg-white shadow-md border rounded-xl p-4 mb-6"
      >
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full p-2 border rounded-lg mb-3 text-gray-700 focus:ring focus:ring-indigo-300"
        />
        <input
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full p-2 border rounded-lg mb-3 text-gray-700 focus:ring focus:ring-indigo-300"
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}
