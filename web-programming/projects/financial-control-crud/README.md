# Financial Control CRUD

A practical web application for recording and managing financial transactions. The project uses a PHP API, a MySQL database, and a JavaScript frontend.

## Features

- Create financial transactions.
- List saved transactions.
- Update transaction details.
- Remove transactions safely.
- Separate income and expense information.

## Technology

- HTML and CSS
- JavaScript
- PHP
- MySQL

## Project structure

- `frontend/` — user interface and client-side behavior.
- `backend/` — PHP endpoints for CRUD operations.
- `database.sql` — database and table setup.

## Running locally

1. Create the database:

```bash
mysql -u root -p < database.sql
```

2. Set local database environment variables:

```bash
export DB_HOST=localhost
export DB_NAME=financas
export DB_USER=root
export DB_PASSWORD="your-local-password"
```

3. Start the PHP server:

```bash
php -S localhost:8000
```

4. Open `frontend/index.html` or serve the project from the repository root.

Database credentials are read from environment variables and should never be committed.
