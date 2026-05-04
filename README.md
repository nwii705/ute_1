# CRUD Sequelize + Babel

This project uses Express, EJS, Sequelize, and Babel.

## Prerequisites

- Node.js 18+
- MySQL server running locally on `127.0.0.1:3306`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a MySQL database named `crud_sequelize`.

3. If needed, update `.env` and `src/config/config.json` to match your MySQL credentials.

4. Run migrations:

```bash
npx sequelize-cli db:migrate
```

5. Start the app:

```bash
npm start
```

6. Open:

```text
http://localhost:8088/get-crud
```

## Structure

- `src/server.js`: Express entry point
- `src/config/config.json`: Sequelize CLI configuration
- `src/config/configdb.js`: Sequelize runtime connection config
- `src/models`: Sequelize models
- `src/migrations`: database migrations
- `src/services`: database logic
- `src/controllers`: request handlers
- `src/route`: route definitions
- `src/views`: EJS templates
- `src/public`: static assets
