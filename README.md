# MERN Skeleton App with Webpack Hot Middleware and User Authentication

## Overview

This repository builds upon the simple MERN simple setup app, adding user authentication features. It includes user schema definition with fields for name, email, created and updated timestamps, hashed password, and salt. Additionally, it implements validation, authentication using JSON Web Token (JWT), error handling, and user CRUD (Create, Read, Update, Delete) APIs. The app also integrates user authentication for sign-in, sign-out, and protected routes using express-jwt middleware.

## Features

1. **User Schema:**

   - Defines a user schema with fields for name, email, created and updated timestamps, hashed password, and salt.

2. **Validation:**

   - Validates user input for registration and login forms to ensure data integrity.

3. **Authentication**

   - Implements user authentication using JSON Web Token (JWT).
   - Generates a JWT token upon successful login and stores it in the client's local storage.

4. **Error Handling**

   - Handles errors gracefully, providing meaningful responses to clients.

5. **CRUD APIs**

   - Implements CRUD APIs for managing users, including create, read, update, and delete operations.

6. **Protected Routes**
   - Uses express-jwt middleware to protect routes that require authentication.
   - Redirects unauthenticated users to the login page.

## Tech Stack

- React
- TypeScript
- Material-UI (for styling)
- Node.js
- Express
- MongoDB
- JSON Web Token (JWT)

## Getting Started

### Prerequisites

Ensure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:

   ```bash
   https://github.com/NemanjaDobranic/mern-skeleton.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up MongoDB database, configure the connection and miscellaneous in **.env** file.

4. Start the development server:

```bash
npm run development
```

5. Open your browser and navigate to http://localhost:7000

## License

This project is licensed under the [MIT License](https://opensource.org/license/mit/).

## Acknowledgments

Inspired by the need for a simple MERN setup with Webpack Hot Middleware.
