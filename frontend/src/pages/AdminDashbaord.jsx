import React, { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";
import { getAllTasks, updateTask, deleteTask } from "../services/api";

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchAllTasks();
  }, []);

  const fetchAllTasks = async () => {
    const data = await getAllTasks(); // backend returns all tasks with user info
    setTasks(data);
  };

  const handleUpdateTask = async (id, updates) => {
    await updateTask(id, updates);
    fetchAllTasks();
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    fetchAllTasks();
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Admin Dashboard
      </h2>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
            showUser={true} // show owner for admin
          />
        ))}
      </div>
    </div>
  );
}
