# Store Rating Platform — Express Backend

## Tech Stack
- Node.js + Express.js
- MySQL (mysql2 with connection pooling)
- JWT authentication (jsonwebtoken)
- bcryptjs (password hashing)

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env` with your MySQL credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_db
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
```

### 3. Run the server
```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

On first run, tables are created automatically and a default admin is seeded:
- Email: `admin@rateit.com`
- Password: `Admin@1234`

## API Endpoints

### Auth
| Method | Route | Access |
|--------|-------|--------|
| POST | /api/auth/signup | Public |
| POST | /api/auth/login | Public |
| PUT | /api/auth/password | Any logged-in user |

### Admin
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/admin/stats | Admin |
| GET | /api/admin/users | Admin |
| GET | /api/admin/users/:id | Admin |
| POST | /api/admin/users | Admin |
| GET | /api/admin/stores | Admin |
| POST | /api/admin/stores | Admin |

### Normal User
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/stores | User |
| POST | /api/stores/:storeId/ratings | User |
| PUT | /api/stores/:storeId/ratings | User |

### Store Owner
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/owner/dashboard | Owner |

## Database Schema
- **users** — id, name, email, password (hashed), address, role (admin/user/owner)
- **stores** — id, name, email, address, owner_id (FK → users)
- **ratings** — id, store_id (FK), user_id (FK), rating (1–5), unique per user+store
