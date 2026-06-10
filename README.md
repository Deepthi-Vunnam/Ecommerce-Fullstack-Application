# ProductHub

React ecommerce frontend with a Django backend for signup/login.

## Folder Structure

```text
PRODUTHUB/
  backend/    Django API and database
  frontend/   React + Vite ecommerce app
```

## Setup

Install frontend dependencies:

```bash
cd frontend
npm install
```

Create frontend environment file:

```bash
copy .env.example .env
```

Install Django if needed:

```bash
cd ..\backend
pip install -r requirements.txt
```

Create the MySQL database first:

```sql
CREATE DATABASE producthub_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

By default Django will connect with:

```text
database: producthub_db
user: root
password: empty
host: 127.0.0.1
port: 3306
```

You can change these values with environment variables shown in `backend/.env.example`.
For local setup, copy `backend/.env.example` to `backend/.env` and put your MySQL password in `MYSQL_PASSWORD`.

Create the Django tables:

```bash
python manage.py migrate
```

Run the backend:

```bash
python manage.py runserver
```

Run the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Auth API endpoints:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Passwords are hashed by Django before saving to the database.
Login state uses Django's server-side session cookie. Auth credentials are not stored in `localStorage`.

The frontend expects the Django API at `http://127.0.0.1:8000/api`.
