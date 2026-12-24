import { useEffect, useRef, useState } from "react";

const CreateTaskModal = ({ disabled, error, onCreate, onCancel }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalRef = useRef(null);
  const titleInputRef = useRef(null);
  const descriptionInputRef = useRef(null);

  const handleTitleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      descriptionInputRef.current?.focus();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || !title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim() });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropMouseDown = (event) => {
    if (event.target === event.currentTarget) onCancel();
  };

  useEffect(() => {
    titleInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCancel();
        return;
      }
      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div
      className="dialog-backdrop create-task-modal"
      onMouseDown={handleBackdropMouseDown}
    >
      <section
        ref={modalRef}
        className="create-task-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Создание новой задачи"
      >
        <button
          className="create-task-modal__close"
          type="button"
          aria-label="Закрыть окно создания задачи"
          onClick={onCancel}
        >
          ×
        </button>
        <div className="task-create">
          <h3 className="task-create__header">Создание новой задачи</h3>
          {error && (
            <div className="create-task-modal__error" role="alert">
              {error}
            </div>
          )}
          <form className="task-form" onSubmit={handleSubmit}>
            <div className="task-form__fields">
              <label className="form-field">
                <span className="form-field__heading">
                  Название задачи <small>{title.length} / 200</small>
                </span>
                <input
                  ref={titleInputRef}
                  value={title}
                  placeholder="Например, Изучить React"
                  maxLength={200}
                  required
                  disabled={disabled || isSubmitting}
                  onChange={(event) => setTitle(event.target.value)}
                  onKeyDown={handleTitleKeyDown}
                />
              </label>
              <label className="form-field">
                <span className="form-field__heading">
                  Описание <small>{description.length} / 3000</small>
                </span>
                <textarea
                  ref={descriptionInputRef}
                  value={description}
                  placeholder="Например, Пройти базовый курс"
                  maxLength={3000}
                  required
                  disabled={disabled || isSubmitting}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </label>
            </div>
            <button
              className="button button--primary"
              type="submit"
              disabled={
                disabled || isSubmitting || !title.trim() || !description.trim()
              }
            >
              <span aria-hidden="true">＋</span>
              {isSubmitting ? "Создаём…" : "Добавить задачу"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CreateTaskModal;
