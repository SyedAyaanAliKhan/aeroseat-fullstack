# ✈️ AeroSeat

> A full-stack flight seat booking app. Passengers create an account, pick a seat from an interactive aircraft cabin, log in with JWT authentication, and manage their boarding pass. Built with a FastAPI + PostgreSQL backend and a Next.js frontend, deployed on Vercel.

### 🚀 **Live demo: [https://aeroseat-app.vercel.app](https://aeroseat-app.vercel.app)**

> ⏳ The database runs on a free tier and sleeps when idle, so the very first request after a quiet period can take a few seconds.

![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-ORM-red)
![Alembic](https://img.shields.io/badge/Alembic-Migrations-orange)
![Pydantic](https://img.shields.io/badge/Pydantic-v2-e92063)
![JWT](https://img.shields.io/badge/Auth-JWT-black?logo=jsonwebtokens)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
![Neon](https://img.shields.io/badge/Database-Neon-00E599)

---

## 📖 About

> 🧑‍💻 **Note:** The **backend was written completely by me**. The **HTML/CSS was vibe coded**. The part I'm proudest of is the **JavaScript that fetches data from the API**. It was my first time using `await api.get(...)`, and it is explained step by step in [Frontend ↔ Backend](#-how-the-frontend-talks-to-the-backend).

AeroSeat connects a React/Next.js interface to a FastAPI REST API. A passenger registers with a seat chosen from a visual cabin map, logs in to receive a JWT, and then lands on a boarding pass page where they can change their seat or delete their account.

| Part | What I built | What I learned |
|------|--------------|----------------|
| **Backend** | FastAPI routes, SQLAlchemy models, Pydantic schemas | Structuring an API into routers, models, schemas and config |
| **Auth** | JWT login with bcrypt-hashed passwords | OAuth2 password flow, protected routes, ownership checks |
| **Database** | PostgreSQL with unique constraints and Alembic migrations | Preventing double-booked seats at the database level, versioned schema changes |
| **Frontend logic** | Axios calls with `async/await` | Fetching data, sending tokens, loading and error states |
| **Deployment** | Frontend and backend on Vercel, database on Neon | Environment variables, serverless functions, CORS, database drivers |

## ✨ Features

- 👤 **Registration** with name, email, password and a seat chosen from the cabin
- 💺 **Interactive cabin map** with rows 1-10, seats A-F, an aisle, and a legend (available, occupied, selected)
- 🔐 **JWT authentication** via the OAuth2 password flow (Bearer tokens with expiry)
- 🎫 **Boarding pass page** showing passenger name, ID, email, seat and account creation date
- 🔄 **Change seat**: the seat number is unique, so a seat that is already taken returns `409 Conflict`
- 🗑️ **Delete account**, confirmed by typing the passenger ID
- 🛡️ **Ownership checks**: users can only read, update or delete their own account (`403` otherwise)
- 🔒 **Hashed passwords** with bcrypt, never returned by the API
- ⚙️ **Typed settings** loaded from environment variables with `pydantic-settings`
- 🗂️ **Database migrations** with Alembic
- 📚 **Auto-generated interactive docs** (Swagger UI and ReDoc)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS, Axios |
| Backend framework | FastAPI |
| Database | PostgreSQL (Neon in production) |
| ORM and migrations | SQLAlchemy, Alembic |
| Validation | Pydantic v2 / pydantic-settings |
| Auth | python-jose (JWT), passlib (bcrypt) |
| Server | Uvicorn (local), Vercel serverless functions (production) |
| Hosting | Vercel (frontend and backend as two projects), Neon (database) |

## 📂 Project Structure

```
AeroSeat/
├── aeroseat-frontend/
│   ├── app/
│   │   ├── page.tsx              # Redirects to /login
│   │   ├── layout.tsx            # Root layout and fonts
│   │   ├── globals.css           # Styles for login, register and cabin
│   │   ├── login/page.tsx        # Login form
│   │   ├── register/page.tsx     # Registration form + seat selector
│   │   └── boarding-pass/page.tsx # Boarding pass, change seat, delete account
│   └── lib/api.ts                # Axios instance used by every page
├── backend/
│   ├── app/
│   │   ├── main.py               # App entry point, router registration
│   │   ├── config.py             # Settings loaded from environment variables
│   │   ├── database.py           # Engine, SessionLocal, Base, get_db dependency
│   │   ├── models.py             # SQLAlchemy model: User
│   │   ├── schemas.py            # Pydantic schemas
│   │   ├── oauth2.py             # JWT creation/verification, get_user dependency
│   │   ├── utils.py              # Password hashing helpers
│   │   └── routers/
│   │       ├── auth.py           # Login
│   │       └── users.py          # User CRUD
│   ├── alembic/                  # Database migrations
│   ├── alembic.ini
│   ├── index.py                  # Vercel entry point (exposes the FastAPI app)
│   ├── requirements.txt
│   └── .env                      # Local environment variables (not committed)
├── .gitignore
└── README.md
```

## 🗄️ Database Schema

```
users
─────
id (PK)
name
email (unique)
password (hashed)
seat_no (unique, not null)
created_at
```

The unique constraint on `seat_no` guarantees two passengers can never hold the same seat. The API catches the database `IntegrityError` and returns `409 Conflict`.

## ⚙️ Getting Started (run it locally)

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL running locally or remotely

### 1. Clone the repository

```bash
git clone https://github.com/SyedAyaanAliKhan/aeroseat-fullstack.git
cd aeroseat-fullstack
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # macOS/Linux
venv\Scripts\activate           # Windows
pip install -r requirements.txt
```

### 3. Create the database

```sql
CREATE DATABASE your_database_name;
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
DATABASE_HOSTNAME=localhost
DATABASE_PORT=5432
DATABASE_PASSWORD=your_db_password
DATABASE_NAME=your_database_name
DATABASE_USERNAME=postgres
SECRET_KEY=your_long_random_secret
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Instead of the five `DATABASE_*` values, you can set a single `DATABASE_URL` (a full Postgres connection string). If it is present, it takes priority.

Generate a strong secret key with:

```bash
openssl rand -hex 32
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### 5. Create the tables

```bash
python -m alembic upgrade head
```

### 6. Start the backend

Run this from inside the `backend` folder (the app uses relative imports and reads `.env` from the current folder).

```bash
uvicorn app.main:app --reload
```

The API is now running at **http://127.0.0.1:8000**

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

### 7. Start the frontend

In a second terminal:

```bash
cd aeroseat-frontend
npm install
npm run dev
```

Open **http://localhost:3000**. The frontend reads the backend address from `NEXT_PUBLIC_API_URL` and falls back to `http://127.0.0.1:8000` when it is not set, so local development works without any extra setup.

## ☁️ Deployment

AeroSeat is deployed as two separate Vercel projects from the same repository, plus a Neon Postgres database.

| Piece | Where | Root directory |
|-------|-------|----------------|
| Frontend (Next.js) | Vercel | `aeroseat-frontend` |
| Backend (FastAPI) | Vercel serverless function | `backend` |
| Database | Neon (Postgres) | n/a |

**Backend environment variables:** `DATABASE_URL` (Neon pooled connection string), `SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`.

**Frontend environment variable:** `NEXT_PUBLIC_API_URL` (the deployed backend URL).

Migrations are run from my machine against the Neon database with `python -m alembic upgrade head`.

A few things I ran into while deploying:

- The newer SQLAlchemy defaults to the `psycopg` driver for `postgresql://` URLs, but my `requirements.txt` uses `psycopg2-binary`. The fix was to switch the URL to `postgresql+psycopg2://` in `database.py`.
- Serverless functions are short-lived, so the connection string needs to be the pooled one, and `pool_pre_ping=True` keeps connections healthy when the database wakes up from sleep.
- The frontend and backend live on different origins, so CORS has to allow the deployed frontend URL.

## 🔐 Authentication Flow

1. **Register**: `POST /users/` with name, email, password and seat. The password is hashed with bcrypt before it is stored.
2. **Login**: `POST /login` with form data (`username` = email, `password`). The API returns a JWT access token.
3. **Authorize**: send the token on protected requests:

   ```
   Authorization: Bearer <access_token>
   ```

4. **Verify**: `oauth2.get_user` decodes the token, reads the `id` claim, and loads the user from the database. Invalid or expired tokens return `401 Unauthorized`.

Tokens are signed with the algorithm and secret from your environment variables and expire after `ACCESS_TOKEN_EXPIRE_MINUTES`.

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|:----:|
| `GET` | `/` | Health check / hello world | ❌ |
| `POST` | `/users/` | Register a new user with a seat | ❌ |
| `POST` | `/login` | Log in and receive a JWT | ❌ |
| `GET` | `/users/{id}` | Get your own details | ✅ |
| `PUT` | `/users/{seat_no}` | Change your seat (path = current seat, body = new seat) | ✅ |
| `DELETE` | `/users/{id}` | Delete your own account | ✅ |

## 🧪 Example Requests

These use the local server. For a deployed backend, replace the base URL.

**Register a user**

```bash
curl -X POST http://127.0.0.1:8000/users/ \
  -H "Content-Type: application/json" \
  -d '{"name": "Ayaan", "email": "user@example.com", "password": "strongpassword", "seat_no": "12A"}'
```

**Log in**

```bash
curl -X POST http://127.0.0.1:8000/login \
  -d "username=user@example.com&password=strongpassword"
```

Response:

```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer"
}
```

**Get your details**

```bash
curl http://127.0.0.1:8000/users/1 \
  -H "Authorization: Bearer <access_token>"
```

**Change your seat** (from `12A` to `5C`)

```bash
curl -X PUT http://127.0.0.1:8000/users/12A \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"seat_no": "5C"}'
```

**Delete your account**

```bash
curl -X DELETE http://127.0.0.1:8000/users/1 \
  -H "Authorization: Bearer <access_token>"
```

## 🌐 How the Frontend Talks to the Backend

This was my first time fetching data in JavaScript, and it is the key part of the frontend. Every page uses one Axios instance from `lib/api.ts`, so the backend URL lives in a single place and comes from an environment variable.

### 1. Registering: `api.post` with JSON

```ts
const response = await api.post("/users/", {
  name,
  email,
  password,
  seat_no: seat,
});
```

If the backend returns an error (for example `409 Seat or email already taken`), Axios throws, and I read the message from `error.response?.data?.detail` inside a `try/catch`.

### 2. Logging in: form data, not JSON

FastAPI's `OAuth2PasswordRequestForm` expects **form data** with a field named `username`, so the login page sends a `URLSearchParams` body:

```ts
const formData = new URLSearchParams();
formData.append("username", email);
formData.append("password", password);

const response = await api.post("/login", formData, {
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
});

sessionStorage.setItem("access_token", response.data.access_token);
```

The token is kept in `sessionStorage`, so it disappears when the tab is closed.

### 3. Fetching data: `await api.get`

The boarding pass page loads the logged-in passenger. The backend stores the user's `id` inside the JWT, so the page:

1. reads the token from `sessionStorage`
2. decodes the middle part of the JWT (the payload) with `atob` to get the `id`
3. calls the protected endpoint with the token in an `Authorization` header

```ts
const token = sessionStorage.getItem("access_token");
// ...decode the payload to get userId...

const response = await api.get(`/users/${userId}`, {
  headers: { Authorization: `Bearer ${token}` },
});

setPassenger(response.data);
```

The same `Authorization: Bearer <token>` header is used for `api.put` (change seat) and `api.delete` (delete account).

### 4. Loading and error states

Each fetch uses `useState` for `loading`, `error` and the data, `useEffect` to run the fetch when the page opens, and `finally { setLoading(false) }` so the loading message always goes away.

## 🧠 Design Notes

- **Models vs. schemas:** the SQLAlchemy model (`models.py`) describes the database, while Pydantic schemas (`schemas.py`) describe what the API accepts and returns. Password hashes never leave the API because responses use dedicated output schemas.
- **Dependency injection:** `get_db` provides a session per request and always closes it; `get_user` protects routes by resolving the current user from the token.
- **Ownership checks:** every protected route compares the requested user with the token's user and returns `403` if they differ, so one passenger can never touch another's booking.
- **Unique seats at the database level:** `seat_no` is `unique` and `not null`, so double-booking is impossible even if two requests arrive at the same time. The API turns the `IntegrityError` into a clean `409`.
- **Typed configuration:** `pydantic-settings` validates environment variables at startup, so a missing value fails fast instead of at runtime.
- **Versioned schema:** Alembic migrations keep the database structure in version control, so the same schema can be recreated on any database.

## 🗺️ Roadmap

- [x] Alembic migrations for version-controlled schema changes
- [x] Deploy the frontend and backend on Vercel with a Neon Postgres database
- [ ] Load occupied seats from the API instead of a hardcoded list
- [ ] Separate `flights` and `bookings` tables
- [ ] Redirect to the login page when the boarding pass is opened logged out
- [ ] Automated tests with pytest
- [ ] Docker and docker-compose setup

## 🤝 Contributing

Issues and pull requests are welcome. Feel free to open an issue to discuss a change.

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

## 👤 Author

**Syed Ayaan Ali Khan**
GitHub: [@SyedAyaanAliKhan](https://github.com/SyedAyaanAliKhan)

---

⭐ If this project helped you, consider giving it a star!