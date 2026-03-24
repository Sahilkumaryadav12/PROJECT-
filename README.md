# SkillSphere – Frontend

A full-featured React frontend for the SkillSphere online course platform, built for a MERN stack project.

## Tech Stack

- **React 18** + **Vite**
- **React Router DOM v6** – client-side routing
- **Axios** – HTTP client with auto token injection
- **Context API** – global auth & role state
- **Tailwind CSS** – utility-first styling
- **react-hot-toast** – toast notifications

## Project Structure

```
src/
├── components/
│   ├── layouts/
│   │   ├── PublicLayout.jsx       # Navbar + Footer wrapper
│   │   └── DashboardLayout.jsx    # Sidebar + Outlet wrapper
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx              # Input, Select, Textarea
│   │   ├── Loader.jsx
│   │   └── StatCard.jsx
│   ├── CourseCard.jsx
│   ├── DashboardSidebar.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── context/
│   └── AuthContext.jsx            # JWT auth state, login/register/logout
├── hooks/
│   └── useFetch.js                # Generic data-fetching hook
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── student/
│   │   ├── StudentDashboard.jsx
│   │   └── StudentCourses.jsx
│   ├── instructor/
│   │   ├── InstructorDashboard.jsx
│   │   ├── MyCourses.jsx
│   │   ├── AddCoursePage.jsx
│   │   └── EditCoursePage.jsx
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminUsers.jsx
│   │   └── AdminCourses.jsx
│   ├── HomePage.jsx
│   ├── CoursesPage.jsx
│   ├── CourseDetailPage.jsx
│   ├── ProfilePage.jsx
│   └── NotFoundPage.jsx
├── routes/
│   ├── ProtectedRoute.jsx         # Redirects unauthenticated users
│   └── RoleRoute.jsx              # Role-based access control
├── services/
│   └── api.js                     # Axios instance + authService + courseService + userService
├── App.jsx                        # All routes defined here
└── main.jsx                       # Entry point
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variable
```bash
cp .env.example .env
# Edit .env and set your backend URL:
# VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Start dev server
```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

## Expected Backend API

### Auth
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | /api/auth/register    | Register user        |
| POST   | /api/auth/login       | Login, returns JWT   |
| GET    | /api/auth/me          | Get current user     |
| PUT    | /api/auth/profile     | Update name/avatar   |
| PUT    | /api/auth/change-password | Change password  |

### Courses
| Method | Endpoint                         | Description              |
|--------|----------------------------------|--------------------------|
| GET    | /api/courses                     | List (supports ?search, ?category, ?sort, ?limit) |
| GET    | /api/courses/:id                 | Course detail            |
| POST   | /api/courses                     | Create (instructor)      |
| PUT    | /api/courses/:id                 | Update (instructor)      |
| DELETE | /api/courses/:id                 | Delete                   |
| POST   | /api/courses/:id/enroll          | Enroll (student)         |
| GET    | /api/courses/enrolled            | My enrolled courses      |
| GET    | /api/courses/instructor/my-courses | Instructor's courses   |

### Users (Admin)
| Method | Endpoint           | Description      |
|--------|--------------------|------------------|
| GET    | /api/users         | All users        |
| GET    | /api/users/:id     | Single user      |
| PUT    | /api/users/:id     | Update user      |
| DELETE | /api/users/:id     | Delete user      |
| PUT    | /api/users/:id/suspend | Suspend user |

## Role-Based Routing

| Role       | Dashboard path  |
|------------|-----------------|
| student    | /dashboard      |
| instructor | /instructor     |
| admin      | /admin          |

Unauthorized role access redirects to the user's correct dashboard automatically.
