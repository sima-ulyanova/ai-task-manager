import { pool } from "../db/pool.js";

const VALID_STATUSES = new Set(["new", "in_progress", "done"]);

export const listTasks = async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, description, status, created_at FROM tasks ORDER BY created_at DESC, id DESC",
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  const { title, description } = req.body ?? {};

  if (typeof title !== "string") {
    return res.status(400).json({ error: "Название должно быть строкой." });
  }
  const cleanTitle = title.trim();
  if (cleanTitle.length === 0) {
    return res.status(400).json({ error: "Название не может быть пустым." });
  }
  if (cleanTitle.length > 200) {
    return res
      .status(400)
      .json({ error: "Название не должно превышать 200 символов." });
  }

  if (typeof description !== "string") {
    return res.status(400).json({ error: "Описание должно быть строкой." });
  }
  const cleanDescription = description.trim();
  if (cleanDescription.length === 0) {
    return res.status(400).json({ error: "Описание не может быть пустым." });
  }
  if (cleanDescription.length > 3000) {
    return res
      .status(400)
      .json({ error: "Описание не должно превышать 3000 символов." });
  }

  try {
    const { rows } = await pool.query(
      "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING id, title, description, status, created_at",
      [cleanTitle, cleanDescription],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const updateTaskStatus = async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный id." });
  }

  const { status } = req.body ?? {};
  if (!VALID_STATUSES.has(status)) {
    return res.status(400).json({ error: "Некорректный статус." });
  }

  try {
    const { rows } = await pool.query(
      "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING id, title, description, status, created_at",
      [status, id],
    );
    if (!rows[0]) return res.status(404).json({ error: "Задача не найдена." });
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный id." });
  }

  try {
    const result = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
    if (!result.rowCount)
      return res.status(404).json({ error: "Задача не найдена." });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
