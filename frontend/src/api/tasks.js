const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const request = async (path, options = {}) => {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new Error(
      "Не удалось подключиться к серверу. Проверьте, что API запущено.",
    );
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Произошла ошибка запроса.");
  return data;
};

export const tasksApi = {
  list: () => request("/tasks"),
  create: (task) =>
    request("/tasks", { method: "POST", body: JSON.stringify(task) }),
  updateStatus: (id, status) =>
    request(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  remove: (id) => request(`/tasks/${id}`, { method: "DELETE" }),
};
