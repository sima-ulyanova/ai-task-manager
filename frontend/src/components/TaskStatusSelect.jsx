import { useState } from "react";

const STATUS_LABELS = {
  new: "Новая",
  in_progress: "В работе",
  done: "Выполнена",
};

const TaskStatusSelect = ({ task, onStatusChange }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [pendingStatus, setPendingStatus] = useState(null);

  const handleChange = async (event) => {
    const nextStatus = event.target.value;
    setPendingStatus(nextStatus);
    setIsUpdating(true);

    try {
      await onStatusChange(task.id, nextStatus);
    } finally {
      setPendingStatus(null);
      setIsUpdating(false);
    }
  };

  const selectedStatus = pendingStatus ?? task.status;

  return (
    <label
      className={`task-status task-status--${selectedStatus.replace("_", "-")}`}
    >
      <span className="visually-hidden">Статус задачи «{task.title}»</span>
      <select
        value={selectedStatus}
        disabled={isUpdating}
        onChange={handleChange}
      >
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default TaskStatusSelect;
