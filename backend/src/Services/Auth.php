<?php
declare(strict_types=1);

namespace App\Services;

use PDO;
use App\Support\Response;

class Auth
{
    public function __construct(private PDO $pdo) {}

    public function registerRestaurant(string $restaurantName, string $ownerName, string $email, string $phone, string $city, string $password): array
    {
        // check existing
        $stmt = $this->pdo->prepare('SELECT id FROM users WHERE email = ?');
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            return ['ok' => false, 'message' => 'Email already exists'];
        }

        $this->pdo->beginTransaction();
        try {
            $hash = password_hash($password, PASSWORD_BCRYPT);
            $stmt = $this->pdo->prepare('INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)');
            $stmt->execute([$email, $hash, 'restaurant']);
            $userId = (int)$this->pdo->lastInsertId();

            $slug = $this->slugify($restaurantName);
            $stmt = $this->pdo->prepare('INSERT INTO restaurants (name, slug, owner_name, phone, city, active, subscription_plan_id) VALUES (?, ?, ?, ?, ?, 0, NULL)');
            $stmt->execute([$restaurantName, $slug, $ownerName, $phone, $city]);
            $restaurantId = (int)$this->pdo->lastInsertId();

            $stmt = $this->pdo->prepare('INSERT INTO user_restaurants (user_id, restaurant_id) VALUES (?, ?)');
            $stmt->execute([$userId, $restaurantId]);

            $this->pdo->commit();
            return ['ok' => true];
        } catch (\Throwable $e) {
            $this->pdo->rollBack();
            return ['ok' => false, 'message' => 'Registration failed'];
        }
    }

    public function login(string $email, string $password): array
    {
        $stmt = $this->pdo->prepare('SELECT u.id, u.password_hash, u.role, ur.restaurant_id, r.subscription_plan_id AS plan_id FROM users u LEFT JOIN user_restaurants ur ON u.id = ur.user_id LEFT JOIN restaurants r ON ur.restaurant_id = r.id WHERE u.email = ?');
        $stmt->execute([$email]);
        $row = $stmt->fetch();
        if (!$row || !password_verify($password, $row['password_hash'])) {
            return ['ok' => false, 'message' => 'Invalid credentials'];
        }
        $_SESSION['user'] = [
            'id' => (int)$row['id'],
            'role' => $row['role'],
            'restaurant_id' => $row['restaurant_id'] ? (int)$row['restaurant_id'] : null,
            'plan_id' => $row['plan_id'] ? (int)$row['plan_id'] : null,
            'permissions' => [],
        ];
        return ['ok' => true, 'user' => $_SESSION['user']];
    }

    public function requireRole(string $role): ?array
    {
        $user = $_SESSION['user'] ?? null;
        if (!$user || $user['role'] !== $role) {
            Response::error('Unauthorized', 401);
            return null;
        }
        return $user;
    }

    private function slugify(string $name): string
    {
        $slug = preg_replace('~[\s]+~', '-', trim($name));
        $slug = strtolower(preg_replace('~[^\pL\d-]+~u', '', $slug));
        return $slug ?: 'restaurant-' . time();
    }
}
