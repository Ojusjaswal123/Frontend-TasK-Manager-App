import React, { useState } from "react";

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    onUpdate(task._id, { title, description });
    setIsEditing(false);
  };

  const toggleStatus = () => {
    onUpdate(task._id, { completed: !task.completed });
  };

  return (
    <div className="border p-4 rounded-lg shadow flex flex-col gap-2 bg-white">
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-2 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-2 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3
            className={`text-lg font-bold ${
              task.completed ? "line-through text-gray-500" : ""
            }`}
          >
            Title: {task.title}
          </h3>
          <p
            className={`${task.completed ? "line-through text-gray-500" : ""}`}
          >
            Description: {task.description}
          </p>
          <p>
            Status:{" "}
            <span
              className={`font-semibold ${
                task.completed ? "text-green-600" : "text-red-600"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
          </p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 text-white px-2 py-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
            <button
              onClick={toggleStatus}
              className={`px-2 py-1 rounded ${
                task.completed
                  ? "bg-yellow-500 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              {task.completed ? "Mark Pending" : "Mark Complete"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
