# Cadence Authentication

Version: 1.0

---

# Overview

Cadence uses a two-step school registration followed by JWT authentication.

- Access tokens are short lived and sent as `Authorization: Bearer <token>`.
- Refresh tokens are persisted in `RefreshToken` and used to issue new sessions.
- Passwords are hashed with bcrypt.
- Every protected route runs the `auth` middleware, which loads the user with
  the school and roles.

---

# Registration Flow

```
POST /api/auth/register
        │
        ▼
PendingRegistration created
        │
        ▼
OTP generated (6 digits, 10 minutes)
        │
        ▼
POST /api/auth/verify-otp
        │
        ▼
School created (status ACTIVE, isVerified true)
        │
        ▼
SUPER_ADMIN role created for the school
        │
        ▼
Admin User created (password hashed)
        │
        ▼
UserRole assigned
        │
        ▼
PendingRegistration deleted, OTP marked used
```

The OTP is returned in the API response in development so the flow can be tested
without an email provider. Wire `config/mail.js` to a provider for production.

## Payloads

### Register

`POST /api/auth/register`

```json
{
  "schoolName": "Green Valley School",
  "email": "office@greenvalley.edu",
  "phoneNumber": "9876543210",
  "boardId": "uuid",
  "address": "12 MG Road",
  "cityId": "uuid",
  "postalCode": "600001",
  "adminFirstName": "Kavita",
  "adminLastName": "Menon",
  "adminEmail": "principal@greenvalley.edu",
  "adminPhone": "9876543211",
  "password": "minimum-eight-characters",
  "website": "https://greenvalley.edu",
  "logo": null
}
```

### Verify OTP

`POST /api/auth/verify-otp`

```json
{ "email": "office@greenvalley.edu", "otp": "123456" }
```

### Login

`POST /api/auth/login`

```json
{ "email": "principal@greenvalley.edu", "password": "minimum-eight-characters" }
```

Response

```json
{
  "success": true,
  "message": "Login Successful",
  "data": {
    "user": { "...": "..." },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

---

# Protected Requests

```
GET /api/auth/me
Authorization: Bearer <accessToken>
```

The middleware

1. Reads the bearer token.
2. Verifies it with `JWT_ACCESS_SECRET`.
3. Loads the user with school and roles.
4. Rejects deleted or inactive accounts.
5. Attaches `req.user`, which exposes `schoolId` to every controller.

All business services scope queries by `req.user.schoolId`, which is what keeps
schools isolated.

---

# Tokens

| Variable | Used for | Location |
| --- | --- | --- |
| `JWT_ACCESS_SECRET` | Access token signature | `utils/generateTokens.js`, `middleware/auth.middleware.js` |
| `JWT_REFRESH_SECRET` | Refresh token signature | `utils/generateTokens.js` |

`config/env.js` maps both variables and falls back to `JWT_SECRET` for older
environments.

---

# Frontend Note

The current frontend is a self-contained workspace prototype: registration and
sign-in are validated against records stored in `localStorage`
(`schoolData.username` / `schoolData.password`) and the session is represented by
`isLoggedIn`. `ProtectedRoute` guards the dashboard routes. Replacing the
services in `frontend/src/services` with an HTTP client that sends the JWT is the
remaining step to connect the two halves.

---

# Security Checklist

- Passwords hashed with bcrypt (salt rounds in `utils/hashPassword.js`).
- Request bodies validated with zod before controllers run.
- Helmet, CORS and compression enabled in `app.js`.
- Refresh tokens persisted per device with expiry.
- Soft delete keeps historical records for audit.
