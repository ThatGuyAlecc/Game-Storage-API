# Game Storage API

A RESTful API for managing a game database with JWT authentication and role-based access control.

## Features

- **User Authentication**: JWT-based authentication system with registration and login
- **Role-Based Access Control**: Admin and Regular user roles with different permissions
- **User Management**: Admin capabilities to create, delete users and manage roles
- **Game Management**: CRUD operations for video game records
- **MongoDB Integration**: Using Mongoose ODM for data persistence
- **Request Logging**: Morgan middleware for HTTP request logging
- **Input Validation**: Joi validation for game data
- **Password Security**: Bcrypt hashing for secure password storage

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js v5
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcrypt
- **Validation**: Joi
- **Logging**: Morgan
- **Environment**: dotenv

## Project Structure

```
week_6_exercises/
├── app.js                    # Main application entry point
├── package.json              # Project dependencies
├── config/
│   └── database.js           # MongoDB connection and schemas
├── controllers/
│   ├── authController.js     # Authentication logic
│   └── gameController.js     # Game CRUD operations
├── middleware/
│   ├── authValidation.js     # JWT token verification
│   ├── gameValidation.js     # Game data validation
│   └── logger.js             # Custom logging middleware
└── routes/
    ├── authRoutes.js         # Authentication endpoints
    └── gameRoutes.js         # Game endpoints
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB instance (local or cloud)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
cd week_6_exercises
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
PORT=<your-port>
MONGODB_URI=<your-mongodb-connection-string>
MONGODB_NAME=<your-database-name>
JWT_SECRET_KEY=<your-secret-key>
```

4. Start the server:
```bash
node app.js
```

## API Endpoints

### Authentication Routes (`/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/auth/register` | Register a new user (creates Regular user) | Public |
| POST | `/auth/login` | Login and receive JWT token | Public |
| POST | `/auth/createAdminUser` | Create a new user with Admin role | Admin only |
| PATCH | `/auth/changeRole/:id` | Change user role | Admin only |
| DELETE | `/auth/deleteUser/:id` | Delete a user by ID | Admin only |
| DELETE | `/auth/deleteStartingAdmin` | Delete the default admin0 user | Admin only |

### Game Routes (`/games`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/games` | Get all games (with optional filters) | Admin, Regular |
| GET | `/games/:id` | Get game by ID | Admin, Regular |
| POST | `/games` | Create a new game | Admin only |
| PUT | `/games/:id` | Update a game | Admin only |
| DELETE | `/games/:id` | Delete a game | Admin only |

### Query Parameters for GET `/games`

- `releaseYear` - Filter by release year
- `title` - Filter by title (case-insensitive regex)
- `developer` - Filter by developer (case-insensitive regex)

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. After successful login, you'll receive a token that must be included in subsequent requests.

**Include the token in the Authorization header:**
```
Authorization: Bearer <your-jwt-token>
```

Tokens expire after 1 hour.

## User Roles

- **Admin**: Full access to all endpoints including:
  - Create, read, update, delete games
  - Create and delete users
  - Change user roles
  - Create additional admin users
  - Delete the default starting admin
- **Regular**: Read-only access to games (default role for new registrations)

## Default Data

The application initializes with:
- 3 sample games (Zelda: BOTW, Resident Evil 4, Minecraft)
- 1 admin user (username: admin0, check database.js for credentials)

## Game Schema

```javascript
{
  id: Number,
  title: String,
  developer: String,
  publisher: String,
  releaseYear: Number
}
```

## User Schema

```javascript
{
  id: Number,
  username: String,
  password: String,  // Hashed with bcrypt
  role: String       // 'Admin' or 'Regular' (default)
}
```

## Example Usage

### Register a new user:
```bash
POST /auth/register
Content-Type: application/json

{
  "username": "newuser",
  "password": "securepassword"
}
```

### Login:
```bash
POST /auth/login
Content-Type: application/json

{
  "username": "newuser",
  "password": "securepassword"
}
```

### Get all games:
```bash
GET /games
Authorization: Bearer <your-token>
```

### Create a new game (Admin only):
```bash
POST /games
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "title": "Portal 2",
  "developer": "Valve",
  "publisher": "Valve",
  "releaseYear": 2011
}
```

### Create an admin user (Admin only):
```bash
POST /auth/createAdminUser
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "username": "newadmin",
  "password": "securepassword"
}
```

### Change user role (Admin only):
```bash
PATCH /auth/changeRole/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "role": "Admin"
}
```

### Delete a user (Admin only):
```bash
DELETE /auth/deleteUser/:id
Authorization: Bearer <admin-token>
```

## Logging

The application includes two types of logging:
- **Console Logging**: HTTP requests logged to console
- **File Logging**: Requests logged to files in the `logs/` directory

## Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT-based authentication
- Role-based access control
- Token expiration (1 hour)
- Input validation with Joi

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `204` - No Content (successful deletion)
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (e.g., username taken)
- `500` - Internal Server Error

## License

ISC

## Author

Developed and authored by [ThatGuyAlecc](https://github.com/ThatGuyAlecc)
