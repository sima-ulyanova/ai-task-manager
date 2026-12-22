# AI Task Manager

Веб-приложение для управления задачами. Backend — Node.js и Express, frontend — React, данные хранятся в PostgreSQL.

## Настройка базы данных

### Требования

- Установленный и запущенный PostgreSQL (версия 12 и выше)
- Утилиты `createdb` и `psql` доступны в терминале (идут вместе с PostgreSQL)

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
