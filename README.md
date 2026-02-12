# Setup Instructions

## 1. Clone repository

`git clone <your-repo-url>
`

`
cd <project-folder>
`

## 2. Install dependencies

`npm install
`
## 3. Setup env variables

Create `.env` file in the root directory:

    DATABASE_URL="postgresql://postgres:postgres@localhost:5432/auth_task_db"
    JWT_SECRET="your_jwt_secret"
    PORT=3000

## 4. Start Postgres (Docker)


`docker compose up -d
`

## 5. Run database migration

If running locally for the first time:

`npx prisma migrate dev --name init
`

`npm run setup
`


## 6. Start server

`npm run dev
`

Server runs at:

    http://localhost:3000


# Authentication APIs

## Register

**POST** `/api/auth/register`

Request body:

``` json
{
  "email": "admin@test.com",
  "password": "123456",
  "role": "ADMIN"
}
```

### Register for Admin
![img_1.png](public/img_1.png)


### Register for User
![img_2.png](public/img_2.png)

## Login

**POST** `/api/auth/login`

Request body:

``` json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

Response:

``` json
{
  "token": "JWT_TOKEN"
}
```

### Login as Admin
![img_3.png](public/img_3.png)

### Login as User
![img_4.png](public/img_4.png)


Use the token for Task features:

    Authorization: Bearer <token>


# Task APIs

## Create Task (Admin only)

**POST** `/api/tasks`

Headers:

    Authorization: Bearer <ADMIN_TOKEN>

Request body:

``` json
{
  "title": "My task",
  "description": "My task description",
  "assignedToId": "USER_ID"
}
```
![img.png](public/img.png)

## Get Tasks

**GET** `/api/tasks`

### Admin -> Returns all tasks

![img_6.png](public/img_6.png)

### Worker -> Returns only tasks assigned to them
![img_7.png](public/img_7.png)


# User Management APIs (Admin only)

## Get All Users

**GET** `/api/users`

![img_8.png](public/img_8.png)


# Role Summary
- ADMIN: Manage users, assign tasks, view all tasks
- WORKER: View only assigned tasks


# Tech Stacks

-   Express
-   Prisma ORM
-   PostgreSQL
-   JWT
-   Docker
