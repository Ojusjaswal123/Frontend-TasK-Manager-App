const AUTH_URL = "http://localhost:5000/api/auth";
const TASKS_URL = "http://localhost:5000/api/tasks";

// -------- Auth APIs --------
export const signupUser = async (name, email, password) => {
  try {
    const res = await fetch(`${AUTH_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role: "user" }), // always user
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Signup failed:", err);
    throw err;
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await fetch(`${AUTH_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok)
      return { message: data.message || "Incorrect email or password" };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    return data;
  } catch (error) {
    return { message: "Server error, please try again" };
  }
};

// -------- Helper --------
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// -------- Task APIs --------

// Get tasks for logged-in user
export const getTasks = async () => {
  const res = await fetch(TASKS_URL, {
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  return res.json();
};

// Create a new task
export const createTask = async (title, description) => {
  const res = await fetch(TASKS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ title, description }),
  });
  return res.json();
};

// Update task
export const updateTask = async (id, updates) => {
  const res = await fetch(`${TASKS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(updates),
  });
  return res.json();
};

// Delete task
export const deleteTask = async (id) => {
  const res = await fetch(`${TASKS_URL}/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  return res.json();
};
