<?php
declare(strict_types=1);

namespace App\Services;

use PDO;

class RestaurantService
{
    public function __construct(private PDO $pdo) {}

    public function list(array $filters): array
    {
        $sql = 'SELECT id, name, slug, city, active FROM restaurants WHERE 1=1';
        $args = [];
        if (!empty($filters['city'])) { $sql .= ' AND city = ?'; $args[] = $filters['city']; }
        if (!empty($filters['type'])) { $sql .= ' AND type = ?'; $args[] = $filters['type']; }
        $sql .= ' ORDER BY id DESC LIMIT 100';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($args);
        return $stmt->fetchAll();
    }

    public function getBySlug(string $slug): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM restaurants WHERE slug = ? AND active = 1');
        $stmt->execute([$slug]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function getMenuBySlug(string $slug): array
    {
        $stmt = $this->pdo->prepare('SELECT id FROM restaurants WHERE slug = ? AND active = 1');
        $stmt->execute([$slug]);
        $r = $stmt->fetch();
        if (!$r) return [];
        $rid = (int)$r['id'];
        $stmt = $this->pdo->prepare('SELECT * FROM menu_items WHERE restaurant_id = ? ORDER BY category, name');
        $stmt->execute([$rid]);
        return $stmt->fetchAll();
    }

    public function addReviewBySlug(string $slug, array $data): array
    {
        $rating = (int)($data['rating'] ?? 0);
        $comment = trim((string)($data['comment'] ?? ''));
        if ($rating < 1 || $rating > 5) return ['ok' => false, 'message' => 'Invalid rating'];
        $ip = $_SERVER['REMOTE_ADDR'] ?? null;
        $stmt = $this->pdo->prepare('INSERT INTO reviews (restaurant_id, rating, comment, created_at, ip) SELECT id, ?, ?, NOW(), ? FROM restaurants WHERE slug = ? AND active = 1');
        $stmt->execute([$rating, $comment, $ip, $slug]);
        // Log interaction
        $ridStmt = $this->pdo->prepare('SELECT id FROM restaurants WHERE slug = ? AND active = 1');
        $ridStmt->execute([$slug]);
        if ($rid = $ridStmt->fetchColumn()) {
            $this->logInteraction((int)$rid, 'review');
        }
        return ['ok' => true];
    }

    public function getDashboardStats(int $restaurantId): array
    {
        $counts = [];
        $stmt = $this->pdo->prepare('SELECT COUNT(*) FROM menu_items WHERE restaurant_id = ?');
        $stmt->execute([$restaurantId]);
        $counts['items'] = (int)$stmt->fetchColumn();

        $stmt = $this->pdo->prepare('SELECT COUNT(*) FROM reviews WHERE restaurant_id = ?');
        $stmt->execute([$restaurantId]);
        $counts['reviews'] = (int)$stmt->fetchColumn();

        $stmt = $this->pdo->prepare('SELECT COUNT(*) FROM interactions WHERE restaurant_id = ?');
        $stmt->execute([$restaurantId]);
        $counts['visits'] = (int)$stmt->fetchColumn();
        return $counts;
    }

    public function logInteraction(int $restaurantId, string $eventType): void
    {
        $stmt = $this->pdo->prepare('INSERT INTO interactions (restaurant_id, event_type, ip, created_at) VALUES (?, ?, ?, NOW())');
        $stmt->execute([$restaurantId, $eventType, $_SERVER['REMOTE_ADDR'] ?? null]);
    }

    public function addMenuItem(int $restaurantId, array $data): array
    {
        $name = trim((string)($data['name'] ?? ''));
        $price = (float)($data['price'] ?? 0);
        $category = trim((string)($data['category'] ?? 'General'));
        if ($name === '' || $price <= 0) return ['ok' => false, 'message' => 'Invalid item'];
        $stmt = $this->pdo->prepare('INSERT INTO menu_items (restaurant_id, name, price, category) VALUES (?, ?, ?, ?)');
        $stmt->execute([$restaurantId, $name, $price, $category]);
        return ['ok' => true, 'id' => (int)$this->pdo->lastInsertId()];
    }

    public function updateMenuItem(int $restaurantId, int $id, array $data): array
    {
        $name = trim((string)($data['name'] ?? ''));
        $price = (float)($data['price'] ?? 0);
        $category = trim((string)($data['category'] ?? 'General'));
        if ($name === '' || $price <= 0) return ['ok' => false, 'message' => 'Invalid item'];
        $stmt = $this->pdo->prepare('UPDATE menu_items SET name = ?, price = ?, category = ? WHERE id = ? AND restaurant_id = ?');
        $stmt->execute([$name, $price, $category, $id, $restaurantId]);
        return ['ok' => true];
    }

    public function deleteMenuItem(int $restaurantId, int $id): array
    {
        $stmt = $this->pdo->prepare('DELETE FROM menu_items WHERE id = ? AND restaurant_id = ?');
        $stmt->execute([$id, $restaurantId]);
        return ['ok' => true];
    }
}
