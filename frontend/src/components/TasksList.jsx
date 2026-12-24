const STATUS_LABELS = {
  new: "Новая",
  in_progress: "В работе",
  done: "Выполнена",
};

const DATE_FORMATTER = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const TaskListHeader = ({ tasks, completedCount }) => (
  <div className="tasks-list__header">
    <h2 id="tasks-heading">Мои задачи</h2>
    <div
      className="tasks-list__progress"
      aria-label={`${completedCount} из ${tasks.length} задач выполнено`}
    >
      <span className="tasks-list__progress-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="m5 12.5 4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="tasks-list__progress-text">
        <strong>
          {completedCount} из {tasks.length}
        </strong>
        <span>задач выполнено</span>
      </span>
    </div>
  </div>
);

const TasksList = ({
  tasks,
  loading,
  busyTaskId,
  onStatusChange,
  onDelete,
}) => {
  const completedCount = tasks.filter((task) => task.status === "done").length;

  if (loading) {
    return (
      <>
        <TaskListHeader tasks={tasks} completedCount={completedCount} />
        <div className="tasks-list__loading">Загружаем задачи…</div>
      </>
    );
  }

  if (!tasks.length) {
    return (
      <>
        <TaskListHeader tasks={tasks} completedCount={completedCount} />
        <div className="tasks-list__empty">
          <strong>Пока нет задач</strong>
          <p>Добавьте первую задачу с помощью формы выше.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <TaskListHeader tasks={tasks} completedCount={completedCount} />
      <div className="tasks-list">
        <table className="tasks-list__table">
          <thead>
            <tr>
              <th>Задача</th>
              <th>Описание</th>
              <th>Дата создания</th>
              <th>Статус</th>
              <th>
                <span className="visually-hidden">Действие</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="tasks-list__item">
                <td className="tasks-list__item-title">
                  <strong>{task.title}</strong>
                </td>
                <td className="tasks-list__item-description">
                  {task.description}
                </td>
                <td className="tasks-list__item-date">
                  {DATE_FORMATTER.format(new Date(task.created_at))}
                </td>
                <td className="tasks-list__item-status">
                  <label
                    className={`task-status task-status--${task.status.replace("_", "-")}`}
                  >
                    <span className="visually-hidden">
                      Статус задачи «{task.title}»
                    </span>
                    <select
                      value={task.status}
                      disabled={busyTaskId === task.id}
                      onChange={(event) =>
                        onStatusChange(task.id, event.target.value)
                      }
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option value={value} key={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                </td>
                <td className="tasks-list__item-actions">
                  <button
                    className="button-icon button-icon--delete"
                    type="button"
                    aria-label={`Удалить задачу «${task.title}»`}
                    title="Удалить задачу"
                    disabled={busyTaskId === task.id}
                    onClick={() => onDelete(task)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
                      <path
                        transform="translate(2 2)"
                        d="M4.5 6h11M8 6V4.5h4V6m2 0-.6 9H6.6L6 6m2.5 2.5v4m3-4v4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TasksList;
