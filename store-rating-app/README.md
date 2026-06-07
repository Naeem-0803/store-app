# Store Rating Platform — React Frontend

## Tech Stack
- React 18 + React Router v6
- Axios (API calls with JWT interceptor)
- Custom CSS design system (no external UI library)

## Project Structure
```
src/
├── api/index.js          # All API calls (axios)
├── context/AuthContext.js # Global auth state
├── utils/validators.js    # Form validation (name, email, password, address, rating)
├── components/
│   ├── Sidebar.js         # Role-aware navigation
│   ├── ProtectedRoute.js  # Role-based route guard
│   ├── SortableTable.js   # Reusable sortable table (asc/desc)
│   └── StarRating.js      # Interactive + read-only star ratings
├── pages/
│   ├── auth/
│   │   ├── Login.js       # Shared login for all roles
│   │   └── Signup.js      # Normal user registration
│   ├── admin/
│   │   ├── AdminDashboard.js   # Stats: users, stores, ratings
│   │   ├── AdminUsers.js       # Users list with filters
│   │   ├── AdminStores.js      # Stores list
│   │   ├── UserDetail.js       # Individual user view (shows rating if owner)
│   │   ├── AddUser.js          # Create user (admin/normal)
│   │   └── AddStore.js         # Create store
│   ├── user/
│   │   ├── UserStores.js       # Store listing + submit/edit rating
│   │   └── UpdatePassword.js   # Change password
│   └── owner/
│       └── OwnerDashboard.js   # Ratings list + average rating
└── index.css              # Full design system (dark theme, DM Sans font)
```

## Setup & Run
```bash
npm install
REACT_APP_API_URL=http://localhost:5000/api npm start
```

## API Base URL
Set `REACT_APP_API_URL` in a `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Validation Rules (per spec)
| Field    | Rule                                        |
|----------|---------------------------------------------|
| Name     | Min 20, Max 60 characters                   |
| Address  | Max 400 characters                          |
| Password | 8–16 chars, 1 uppercase, 1 special char     |
| Email    | Standard email format                       |
| Rating   | Integer between 1–5                         |

## Role Access
| Role  | Accessible Routes                                         |
|-------|-----------------------------------------------------------|
| admin | /admin/dashboard, /admin/users, /admin/stores, add forms  |
| user  | /user/stores (rate/edit), /user/password                  |
| owner | /owner/dashboard (view raters + avg), /owner/password     |
