# Job Portal Backend API

A REST API for a job portal with three roles: job seeker, employer and admin.

## Features

- Registration, login and logout using JWT stored in an HTTP-only cookie
- Password hashing with bcrypt
- Role-based access control
- Employers can post, update and delete jobs, and view applicants
- Job seekers can apply for jobs and view their applications
- Admins can view and delete users and jobs

## Tech stack

Node.js, Express, MongoDB with Mongoose, JSON Web Tokens, bcryptjs

## Getting started

You need Node.js 20.19 or later and a MongoDB database (local or MongoDB Atlas).

```bash
git clone https://github.com/SathvikaMethuku/job-portal.git
cd job-portal
npm install
```

Create a `.env` file in the root folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:5000`.

## API endpoints

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register as `jobseeker` or `employer` |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/profile` | Logged in | View your profile |
| POST | `/api/auth/logout` | Public | Log out |

### Jobs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/jobs` | Public | List all jobs |
| GET | `/api/jobs/:id` | Public | View one job |
| POST | `/api/jobs` | Employer | Create a job |
| PUT | `/api/jobs/:id` | Employer (owner) | Update a job |
| DELETE | `/api/jobs/:id` | Employer (owner) | Delete a job |
| POST | `/api/jobs/:id/apply` | Job seeker | Apply for a job (send `{}` as the JSON body) |

### Employer, applications and admin

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/employer/jobs` | Employer | List your jobs |
| GET | `/api/employer/jobs/:id/applicants` | Employer (owner) | View applicants |
| GET | `/api/applications/my` | Job seeker | View your applications |
| GET | `/api/admin/users` | Admin | List users |
| GET | `/api/admin/jobs` | Admin | List jobs |
| DELETE | `/api/admin/users/:id` | Admin | Delete a user |
| DELETE | `/api/admin/jobs/:id` | Admin | Delete a job |

Admin accounts can't be created through registration. Set a user's `role` to `admin` directly in the database.

## Example request bodies

Register:

```json
{
  "name": "Asha",
  "email": "asha@example.com",
  "password": "your_password",
  "role": "employer"
}
```

Create a job:

```json
{
  "title": "Backend Developer",
  "description": "Build REST APIs",
  "company": "Example Pvt Ltd",
  "location": "Hyderabad",
  "salary": 600000,
  "skills": ["Node.js", "MongoDB"]
}
```