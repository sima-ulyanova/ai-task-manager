import { useCallback, useEffect, useState } from "react";
import AppHeader from "./components/AppHeader.jsx";
import TasksList from "./components/TasksList.jsx";
import CreateTaskModal from "./components/CreateTaskModal.jsx";
import DeleteConfirmModal from "./components/DeleteConfirmModal.jsx";
import { tasksApi } from "./api/tasks.js";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyTaskId, setBusyTaskId] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [error, setError] = useState("");
  const [createError, setCreateError] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await tasksApi.list();
      if (!Array.isArray(data)) {
        throw new Error("Сервер вернул некорректный список задач.");
      }
      setTasks(data);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const createTask = async (task) => {
    setCreateError("");
    try {
      const created = await tasksApi.create(task);
      if (!created?.id) {
        throw new Error("Не удалось создать задачу.");
      }
      setTasks((current) => [created, ...current]);
      setError("");
      setIsCreateModalOpen(false);
      return true;
    } catch (requestError) {
      setCreateError(requestError.message);
      return false;
    }
  };

  const changeStatus = async (id, status) => {
    setBusyTaskId(id);
    try {
      const updated = await tasksApi.updateStatus(id, status);
      if (!updated?.id) {
        throw new Error("Не удалось обновить статус задачи.");
      }
      setTasks((current) =>
        current.map((task) => (task.id === id ? updated : task)),
      );
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyTaskId(null);
    }
  };

  const confirmDeleteTask = async () => {
    if (!taskToDelete) return;

    const id = taskToDelete.id;
    setBusyTaskId(id);
    try {
      await tasksApi.remove(id);
      setTasks((current) => current.filter((task) => task.id !== id));
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setTaskToDelete(null);
      setBusyTaskId(null);
    }
  };

  useEffect(() => {
    const updateScrollPosition = () => setShowScrollTop(window.scrollY > 320);
    updateScrollPosition();
    window.addEventListener("scroll", updateScrollPosition, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollPosition);
  }, []);

  return (
    <main className="ai-task-manager">
      <AppHeader
        onCreateTask={() => {
          setCreateError("");
          setIsCreateModalOpen(true);
        }}
      />

      <section
        className="ai-task-manager__workspace"
        aria-labelledby="tasks-heading"
      >
        {error && (
          <div className="ai-task-manager__notice" role="alert">
            <span>{error}</span>
            {!tasks.length && (
              <button
                className="ai-task-manager__notice-button"
                type="button"
                onClick={loadTasks}
              >
                Повторить
              </button>
            )}
          </div>
        )}

        <TasksList
          tasks={tasks}
          loading={loading}
          busyTaskId={busyTaskId}
          onStatusChange={changeStatus}
          onDelete={setTaskToDelete}
        />
      </section>

      <footer className="ai-task-manager__footer">
        <span>2026</span>
      </footer>

      {showScrollTop && (
        <button
          className="ai-task-manager__scroll-top"
          type="button"
          aria-label="Наверх"
          title="Наверх"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 14 6-6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {isCreateModalOpen && (
        <CreateTaskModal
          onCreate={createTask}
          disabled={loading}
          error={createError}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      )}

      {taskToDelete && (
        <DeleteConfirmModal
          task={taskToDelete}
          busy={busyTaskId === taskToDelete.id}
          onConfirm={confirmDeleteTask}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </main>
  );
};

export default App;
