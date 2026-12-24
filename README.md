# AI Task Manager

Веб-приложение для управления задачами.
Backend — Node.js и Express.
Frontend — React.
База данных - PostgreSQL.

## Возможности

- Создание и просмотр задач;
- Изменение статуса задачи;
- Удаление задач.

## Требования

- Node.js 20 или новее;
- Yarn;
- Установленный и запущенный PostgreSQL (версия 12 и выше);
- Утилиты `createdb` и `psql` из комплекта PostgreSQL.

## Настройка базы данных

Команды выполняются из корня репозитория.

### 1. Создание базы данных

Подключение к серверу и создание базы данных `task_manager`. Имя создаваемой базы должно совпадать с именем в `.env` backend.

```bash
createdb task_manager
```

### 2. Создание таблицы

Подключение к созданной базе `task_manager` и запуск скрипта `schema.sql`, в котором описана структура таблицы `tasks` (поля `id`, `title`, `description`, `status`, `created_at`).

```bash
psql -d task_manager -f database/schema.sql
```

## Настройка переменных окружения

Создание локальных файлов окружения из примеров:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

В `backend/.env` необходимо указать актуальные учетные данные PostgreSQL в `DATABASE_URL`.
- `PORT` — порт, на котором запускается сервер API.
- `CLIENT_ORIGINS` — разрешенный адрес frontend для CORS.
- `DATABASE_URL` — полная строка подключения к PostgreSQL. Если задана, используется вместо отдельных параметров PG, описанных ниже.
- `PGHOST` — адрес сервера PostgreSQL.
- `PGPORT` — порт PostgreSQL.
- `PGDATABASE` — имя базы данных.
- `PGUSER` — пользователь PostgreSQL.
- `PGPASSWORD` — пароль пользователя PostgreSQL.

Во `frontend/.env` необходимо указать актуальный адрес запущенного сервера API (`VITE_API_URL`).
Для CORS backend по умолчанию разрешает frontend с адресов [http://localhost:5173](http://localhost:5173) (режим разработки) и [http://localhost:4173](http://localhost:4173) (предпросмотр сборки). Дополнительные адреса можно перечислить через запятую в `CLIENT_ORIGINS` в `backend/.env`.

## Запуск в режиме разработки

Установка зависимостей и запуск сервера:

```bash
cd backend
yarn
yarn dev
```

Установка зависимостей и запуск фронтенда:

```bash
cd ../frontend
yarn
yarn dev
```

В браузере необходимо открыть адрес, который Vite покажет в терминале. По умолчанию [http://localhost:5173](http://localhost:5173).

Можно запустить backend без режима наблюдения за файлами, для этого в папке `backend` выполнить команду:

```bash
yarn start
```

## Сборка frontend

Из папки `frontend` необходимо выполнить команды:

```bash
yarn build
yarn preview
```

Вероятно, в backend/.env необходимо будет поменять порт, чтобы не было ошибки CORS.

## Описание API

| Метод | URL | Параметры | Описание |
| --- | --- | --- | --- |
| `GET` | `/tasks` || Получить список задач |
| `POST` | `/tasks` | title, description | Создать задачу |
| `PUT` | `/tasks/:id` | `status` (`new` \| `in_progress` \| `done`) | Изменить статус задачи |
| `DELETE` | `/tasks/:id` || Удалить задачу |

