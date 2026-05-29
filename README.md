# Task Manager Full-Stack App

Full-stack Task Manager dengan React + Vite + Tailwind CSS, Node.js + Express, MySQL, JWT Auth, dan Dark Mode UI.

## Struktur

```txt
task-manager-fullstack/
├── frontend/
├── backend/
└── docker-compose.yml
```

## Prasyarat

- Node.js 18+
- MySQL 8+
- npm

## Setup Database Manual

Buat database:

```sql
CREATE DATABASE task_manager_db;
```

## Setup Backend

```bash
cd backend
cp .env.example .env
npm install
npm run migrate
npm run seed
npm run dev
```

Backend berjalan di:

```txt
http://localhost:5000
```

## Setup Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di:

```txt
http://localhost:5173
```

## Akun Seed

```txt
Email    : demo@example.com
Password : password123
```

## Docker MySQL Opsional

Kalau ingin MySQL via Docker:

```bash
docker compose up -d
```

Lalu jalankan backend migration dan seed.

## API Utama

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks

Semua endpoint di bawah wajib JWT Bearer Token.

- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
