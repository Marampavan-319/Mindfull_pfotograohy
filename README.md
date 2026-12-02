# MindFull Photography

Responsive multi-page photography catalogue, now being extended into a full-stack application.

## Frontend pages
- `index.html` — homepage and category navigation
- `albums.html`, `frames.html`, `calendars.html`, `polaroids.html` — product categories
- `combos.html` — memory and gift collections
- `product.html?id=...` — product details
- `cart.html` — shopping cart
- `auth.html` — demo account interface (frontend-only until backend authentication is implemented)

## Technology
- Frontend: HTML, CSS and vanilla JavaScript
- Backend: Node.js and Express
- Database: MySQL
- Database driver: mysql2
- Environment configuration: dotenv

## Requirements
- Node.js 20 or later
- npm
- MySQL Server 8.0 or later
- MySQL Workbench (recommended for running the schema)

## Run the application locally

### 1. Install Node dependencies
Open PowerShell in the project folder:

```powershell
npm install
```

### 2. Create the local environment file
Copy the example file:

```powershell
Copy-Item .env.example .env
```

Open `.env` and enter the username and password for your local MySQL installation. Do not commit this file or share its contents.

### 3. Create the database and tables
In MySQL Workbench, open `database/schema.sql` and execute the complete script.

Alternatively, from a terminal with the MySQL client installed:

```powershell
mysql -u root -p < database/schema.sql
```

### 4. Start the Express server

```powershell
npm run dev
```

Open the website at http://localhost:3000.

## Phase 1 API checks
- API status: http://localhost:3000/api/health
- MySQL status: http://localhost:3000/api/health/db

The database health endpoint should return a successful response after MySQL is running, the schema has been imported, and the `.env` credentials are correct.

## Current implementation status
- Existing static frontend is preserved.
- Express server and JSON API foundation are added.
- MySQL connection pool is configured using environment variables.
- Initial database schema includes users, products, orders, order items and enquiries.
- Authentication, product APIs, persistent cart, order processing and payments are planned for later phases.

## Important
The existing browser-based demo login is not production authentication. Do not use it to protect real customer data or accept real payments. Backend authentication with secure password hashing and server-side sessions will be implemented in a later phase.

Never commit `.env`, database passwords, API keys or other secrets.
