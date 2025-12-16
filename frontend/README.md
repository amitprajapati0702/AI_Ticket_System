# Ticketing App Frontend

Responsive React + Vite app styled with Tailwind CSS. Implements auth (login/signup), tickets list + creation, ticket detail view, and an admin users page. Integrates with the backend under `/api/*`.

## Quick Start

1. Create env file:

```
cp .env.example .env
```

2. Start the app:

```
npm install
npm run dev
```

Open the provided local URL in your browser.

## Environment

- `VITE_API_URL`: Base URL of the backend (default: `http://localhost:3000`).

## Routes

- `/login`, `/signup`: Auth pages
- `/tickets`: List and create tickets
- `/tickets/:id`: Ticket details
- `/admin`: Users list and update (admin token required)

## Auth

On successful login/signup, a `token` is stored in `localStorage` and used as `Authorization: Bearer <token>` for all API requests.
