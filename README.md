# MERN Monolithic - Quan ly Users & Categories

## Cau truc
- `backend/`: Express + MongoDB + JWT
- `frontend/`: React + React Router v6

## Chay du an
1. Tao file `backend/.env` tu `backend/.env.example` va sua `MONGO_URI`, `JWT_SECRET`.
2. (Tuy chon) Tao tai khoan admin dau tien:

```
npm run seed --prefix backend
```

3. Cai dat va chay:

```
npm install
npm run dev
```

## API chinh
- Public:
  - `GET /api/public/users`
  - `GET /api/public/users/:id`
  - `GET /api/public/categories`
  - `GET /api/public/categories/:id`
- Auth:
  - `POST /api/auth/login`
- Private (JWT):
  - `GET /api/private/users`
  - `POST /api/private/users`
  - `PUT /api/private/users/:id`
  - `PATCH /api/private/users/:id/status`
  - `GET /api/private/categories`
  - `POST /api/private/categories`
  - `PUT /api/private/categories/:id`
  - `PATCH /api/private/categories/:id/status`
