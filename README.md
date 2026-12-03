# MindFull Photography

Responsive multi-page photography catalogue, now being extended into a full-stack application.

## Frontend pages
- `index.html` — homepage and category navigation
- `albums.html`, `frames.html`, `calendars.html`, `polaroids.html` — product categories
- `combos.html` — memory and gift collections
- `product.html?id=...` — product details
- `cart.html` — shopping cart
- `auth.html` — account registration and login connected to `/api/auth`
- `create-memory.html` — Custom Memory Creator design studio
- `admin.html` — administrator moderation dashboard for customer memories and reviews

## Technology
- Frontend: HTML, CSS and vanilla JavaScript
- Backend: Node.js and Express
- Database: MySQL (`mysql2`) or automatic local SQLite fallback (`node:sqlite` on Node 22+)
- Environment configuration: dotenv

## Requirements
- Node.js 22 or later (for built-in SQLite fallback), or Node.js 20+ with MySQL
- npm
- Optional: MySQL Server 8.0 or later + MySQL Workbench (if using MySQL instead of local SQLite)

## Run the application locally

### 1. Install Node dependencies
Open PowerShell in the project folder:

```powershell
npm install
```

### 2. Optional: configure MySQL
By default (`DB_CLIENT=auto`), if MySQL is not running locally, the server automatically uses a local SQLite database at `database/mindfull.db` and seeds the product catalogue on first startup.

To use MySQL instead, copy the example file and import `database/schema.sql`:

```powershell
Copy-Item .env.example .env
```

Open `.env`, set your MySQL credentials (or `DB_CLIENT=mysql`), and execute `database/schema.sql` in MySQL Workbench or the MySQL CLI:

```powershell
mysql -u root -p < database/schema.sql
```

### 3. Seed the product catalogue (optional on SQLite, required on fresh MySQL)
```powershell
npm run seed
```

### 4. Start the Express server

```powershell
npm run dev
```

Open the website at http://localhost:3000.

## API endpoints
- Health check: `GET /api/health` and `GET /api/health/db`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- Products: `GET /api/products`, `GET /api/products/:slug`
- Cart (authenticated): `GET /api/cart`, `POST /api/cart`, `PATCH /api/cart/:slug`, `DELETE /api/cart/:slug`, `DELETE /api/cart`
- Orders (authenticated): `GET /api/orders`, `POST /api/orders`
- Enquiries: `POST /api/enquiries`, `GET /api/enquiries` (authenticated)
- Memories & Reviews: `GET/POST /api/memories*`, `GET/POST /api/reviews*`
- Custom Memory Creator: `GET /api/custom-designs/options`, `POST /api/custom-designs/price`, `GET/POST /api/custom-designs/photos`, `GET/POST/PUT/DELETE /api/custom-designs*`
- Admin (authenticated admin): `GET /api/admin/overview`, `GET/PATCH/DELETE /api/admin/memories*`, `GET/PATCH/DELETE /api/admin/reviews*`

## Current implementation status
- Express server, MySQL connection pool (with automatic local `node:sqlite` fallback), and full REST APIs are connected to the frontend (`js/script.js`, `js/creator.js`, `js/admin.js`).
- Authentication uses `scrypt` password hashing and `HttpOnly` session cookies stored in `user_sessions`.
- Database schema includes `users`, `user_sessions`, `products`, `custom_designs`, `custom_design_photos`, `cart_items`, `orders`, `order_items`, `enquiries`, `customer_memories`, and `customer_reviews`.
- Online payment gateway integration is not yet connected (orders are saved as enquiries with `pending` status).

## Tests
Run the API test suite (runs against an in-memory `node:sqlite` database):

```powershell
npm test
```

## Important
Never commit `.env`, database passwords, API keys or other secrets.
