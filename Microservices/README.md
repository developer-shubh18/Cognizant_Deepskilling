# Microservices

> Owner: Shubham Kumar
> Module: Microservices | Cognizant Deepskilling

Notes and documentation covering Microservices architecture with a focus on JWT-based authentication.

---

## Contents

| # | File | Topic |
|---|------|-------|
| 1 | `1. Microservices - JWT.docx` | JWT authentication in a microservices context |

---

## Key Concepts Covered

- Microservices architecture overview
- Service-to-service communication
- JWT (JSON Web Token) — structure, signing, and validation
- Securing microservice endpoints with Bearer tokens
- Token generation and claims

---

## JWT Flow

```
Client → POST /auth/login → Auth Service
Auth Service → returns JWT token
Client → GET /api/resource (Authorization: Bearer <token>) → Resource Service
Resource Service → validates token → returns data
```

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| ASP.NET Core | Microservice host |
| JWT | Authentication tokens |
| C# / .NET 8 | Implementation language |
