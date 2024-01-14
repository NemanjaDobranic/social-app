# MERN Skeleton App with Webpack Hot Middleware

## Overview

This repository contains a simple MERN (MongoDB, Express, React, Node.js) skeleton app configured with Webpack Hot Middleware. The purpose of this setup is to facilitate the integration of hot reloading into an existing server without relying on webpack-dev-server. The project utilizes ES modules by default and includes configurations for React, TypeScript, and Node.js with Express.

## Features

1. **Webpack Compilation:**

   - Compiles JavaScript code using Webpack.
   - Manages dependencies and creates optimized bundles.

2. **Server Integration:**

   - Developed with Express, the app runs on port 7000.
   - Utilizes webpack-dev-middleware to serve bundles directly in development, eliminating the need for manual refreshes.

3. **Hot Module Replacement (HMR):**
   - Enables hot module replacement, allowing code changes to be reflected in the browser without requiring full page reloads.
   - Accelerates development by providing a seamless and efficient coding experience.

## Tech Stack

- React
- TypeScript
- Node.js
- Express
- MongoDB

## Getting Started

### Prerequisites

Ensure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/NemanjaDobranic/mern-simplesetup.git
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Usage

1. Start the development server:

```bash
npm run development
```

This will compile your JavaScript code using Webpack, serve the bundles using webpack-dev-middleware, and enable hot module replacement for an optimal development experience.

2. Open your browser and navigate to http://localhost:7000

3. Begin developing your application, and witness changes being automatically reflected in the browser without the need for manual refreshes.

## License

This project is licensed under the [MIT License](https://opensource.org/license/mit/).

## Acknowledgments

Inspired by the need for a simple MERN setup with Webpack Hot Middleware.
