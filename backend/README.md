# E-Menu PHP Backend

JSON-based API using PHP 8 (OOP, PDO), MySQL, and simple router.

## Setup
1. Copy `.env.example` to `.env` and set DB credentials.
2. Install dependencies:
```bash
cd backend
composer install
```
3. Run migrations and seeds:
```bash
php scripts/migrate.php
php scripts/seed.php
```
4. Run a PHP server (for dev):
```bash
php -S 0.0.0.0:8080 -t public
```

## API
- Auth: `POST /api/auth/register`, `POST /api/auth/login`
- Restaurants: `GET /api/restaurants`, `GET /api/restaurants/{slug}`, `GET /api/restaurants/{slug}/menu`, `POST /api/restaurants/{slug}/review`
- Restaurant Dashboard: stats, menu CRUD, upload image
- Admin: restaurants list, activate, assign plan; plans create/update
