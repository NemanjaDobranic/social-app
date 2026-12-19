# Social App

A full stack user platform built with **React, Express, MongoDB and TypeScript**, with **server-side rendering** and a build setup written from scratch in webpack instead of a starter kit.

## Features

- **Accounts.** Sign up, sign in and sign out. Passwords are salted and hashed, and sessions use a JSON Web Token.
- **Users.** Browse the list of registered users.
- **Profiles.** View a profile, edit your own details and delete your account. Profile routes are protected on both the client and the API.
- **Server-side rendering.** Express renders the React app to HTML, including Material UI styles, and the client hydrates it.
- **Developer setup.** Custom webpack configuration for the client and the server, with hot module replacement and React Fast Refresh in development.

## Screenshots

### Home

![Home](./screenshots/home.png)

### Users

![Users](./screenshots/users.png)

### Sign up

![Sign up](./screenshots/sign-up.png)

### Sign in

![Sign in](./screenshots/sign-in.png)

### Profile

![Profile](./screenshots/profile.png)

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 18, TypeScript, React Router 6, Material UI, Emotion |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB with Mongoose |
| Auth | JWT (`jsonwebtoken`, `express-jwt`), cookies |
| Security | Helmet, CORS, compression |
| Build | webpack 5, `ts-loader`, hot middleware, React Fast Refresh |

## API

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/auth/sign-in` | Sign in |
| `GET` | `/auth/sign-out` | Sign out |
| `GET` | `/api/users` | List users |
| `POST` | `/api/users` | Create a user |
| `GET`, `PUT`, `DELETE` | `/api/users/:userId` | Read, update or delete a user (requires sign in) |

## Project structure

```
client/src/
├── pages/        home, sign-in, user (sign-up, users, profile, edit-profile, delete-user)
├── components/   Menu, LoadingScreen
├── guards/       PrivateRoute
├── hooks/        authentication and SSR hooks
└── types/
server/
├── controllers/  auth and user handlers
├── routes/       auth and user routes
├── models/       user model
├── services/     database connection
└── helpers/      server-side rendering, error handlers
configuration/    webpack and TypeScript configs for client and server
```

## Getting started

Requirements: Node.js and a MongoDB database.

```bash
git clone https://github.com/NemanjaDobranic/social-app.git
cd social-app
npm install
```

Create a `.env` file in the repository root:

```
DB_CONN_STRING=your-mongodb-connection-string
DB_NAME=social-app
JWT_SECRET=a-long-random-secret
PORT=8080
```

Start the development server:

```bash
npm run development
```

Open `http://localhost:8080`.
