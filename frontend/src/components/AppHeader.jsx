const AppHeader = ({ onCreateTask }) => (
  <header className="header">
    <a
      className="header__brand"
      href="/"
      aria-label="AI Task Manager, на главную"
    >
      <span className="header__brand-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="m6.5 12.5 3.4 3.3 7.8-8"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>AI Task Manager</span>
    </a>
    <button
      className="button button--primary"
      type="button"
      onClick={onCreateTask}
    >
      <span aria-hidden="true">＋</span> Создать задачу
    </button>
  </header>
);

export default AppHeader;
