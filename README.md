# Blog API — Backend

A RESTful API for a blog platform with authentication, role-based authorization, post management, and comment management.

This backend serves as the API layer for the Blog API project and is consumed by separate public and admin frontends.

---

## Features

### Authentication & Authorization

- User registration and login
- JWT-based authentication
- Current user endpoint
- Role-based authorization
- `ADMIN` and `USER` roles
- Protected admin operations
- Optional authentication for public resources

### Post Management

- Create, read, update, and delete posts
- Draft and published statuses
- Publish and unpublish posts
- Paginated post listing
- Public post access
- Admin-only post management

### Comment Management

- Create comments for posts
- View comments for a post
- Paginated comments
- Admin comment management
- Update comments
- Delete comments

### API Infrastructure

- Request validation
- Centralized error handling
- 404 handling
- CORS support
- Prisma ORM
- PostgreSQL database

---

## Tech Stack

| Technology              | Purpose                   |
| ----------------------- | ------------------------- |
| Node.js                 | Runtime                   |
| Express 5               | REST API framework        |
| JavaScript (ES Modules) | Application language      |
| Prisma 7                | ORM and database access   |
| PostgreSQL              | Database                  |
| JWT                     | Authentication            |
| bcrypt                  | Password hashing          |
| express-validator       | Request validation        |
| CORS                    | Cross-origin requests     |
| dotenv                  | Environment configuration |
| Nodemon                 | Development server        |

---

## Project Structure

```text
src/
├── configs/          # Environment configuration
├── controllers/      # HTTP request handlers
├── lib/              # Prisma and authentication utilities
├── middlewares/      # Authentication, validation, and error handling
├── repositories/     # Database access
├── routes/           # API route definitions
├── services/         # Application/business logic
├── utils/            # Shared utilities
├── validators/       # Request validation rules
│
├── app.js            # Express application
└── server.js         # Application entry point

prisma/
├── migrations/       # Database migrations
├── schema.prisma     # Database schema
└── seed.js           # Development seed data

prisma.config.js
package.json
```

The backend separates HTTP handling, business logic, database access, validation, and infrastructure concerns.

---

## Requirements

- Node.js
- npm
- PostgreSQL

---

## Installation

Clone the repository:

```bash
git clone https://github.com/AlfiZain/blog-api-backend.git
cd blog-api-backend
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=your_token_expiration
```

`DATABASE_URL` is used by Prisma, while `PORT`, `JWT_SECRET`, and `JWT_EXPIRES_IN` are used by the application configuration.

---

## Database Setup

Generate the Prisma client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Seed the database with development data:

```bash
npx prisma db seed
```

The seed creates an admin user together with sample posts and comments.

---

## Development

Start the development server:

```bash
npm run dev
```

Start the server normally:

```bash
npm start
```

The API runs on:

```text
http://localhost:3000
```

The API base path is:

```text
/api
```

---

## API Routes

### Authentication

| Method | Endpoint             | Access        |
| ------ | -------------------- | ------------- |
| `POST` | `/api/auth/register` | Public        |
| `POST` | `/api/auth/login`    | Public        |
| `GET`  | `/api/auth/me`       | Authenticated |

### Posts

| Method   | Endpoint                       | Access |
| -------- | ------------------------------ | ------ |
| `GET`    | `/api/posts`                   | Public |
| `GET`    | `/api/posts/:postId`           | Public |
| `POST`   | `/api/posts`                   | Admin  |
| `PUT`    | `/api/posts/:postId`           | Admin  |
| `DELETE` | `/api/posts/:postId`           | Admin  |
| `PATCH`  | `/api/posts/:postId/publish`   | Admin  |
| `PATCH`  | `/api/posts/:postId/unpublish` | Admin  |

### Comments

| Method   | Endpoint                      | Access        |
| -------- | ----------------------------- | ------------- |
| `GET`    | `/api/posts/:postId/comments` | Public        |
| `POST`   | `/api/posts/:postId/comments` | Authenticated |
| `GET`    | `/api/comments`               | Admin         |
| `PUT`    | `/api/comments/:commentId`    | Authenticated |
| `DELETE` | `/api/comments/:commentId`    | Authenticated |

---

## Authentication

Protected endpoints use JWT Bearer authentication:

```http
Authorization: Bearer <access_token>
```

The API validates the token before allowing access to protected resources.

Role-based authorization is enforced server-side, with `ADMIN` users receiving administrative permissions.

---

## Post Status

Posts support two statuses:

```text
DRAFT
PUBLISHED
```

Administrators can change post status through dedicated publish and unpublish endpoints.

---

## Pagination

Post and comment listing endpoints support server-side pagination.

Example:

```text
GET /api/posts?limit=10&page=1
GET /api/comments?limit=10&page=1
GET /api/posts/:postId/comments?limit=10&page=1
```

Pagination parameters are validated before reaching the controllers.

---

## Validation & Error Handling

The API uses `express-validator` for request validation.

Validation is applied to authentication, post, comment, and query parameters.

The application also provides centralized handling for:

- Validation errors
- Authentication errors
- Authorization errors
- Not found errors
- Application errors

---

## Database

The application uses Prisma with PostgreSQL.

The main database models are:

```text
User
 ├── Posts
 └── Comments

Post
 └── Comments

Comment
 ├── User
 └── Post
```

Roles:

```text
ADMIN
USER
```

Post statuses:

```text
PUBLISHED
DRAFT
```

---

## Related Project

This backend is part of a larger Blog API project:

```text
Blog API
│
├── Backend API
├── Public Blog Frontend
└── Admin Frontend
```

The backend provides the API consumed by both frontend applications.

## Project Links

| Project         | Repository                                                     | Live Site                         |
| --------------- | -------------------------------------------------------------- | --------------------------------- |
| Backend API     | [GitHub](https://github.com/AlfiZain/blog-api-backend)         | —                                 |
| Public Blog     | [GitHub](https://github.com/AlfiZain/blog-api-frontend-public) | [Live](YOUR_PUBLIC_BLOG_LIVE_URL) |
| Admin Dashboard | [GitHub](https://github.com/AlfiZain/blog-api-frontend-admin)  | [Live](YOUR_ADMIN_LIVE_URL)       |
