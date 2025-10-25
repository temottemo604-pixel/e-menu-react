<?php
declare(strict_types=1);

namespace App\Services;

use PDO;

class AdminService
{
    public function __construct(private PDO $pdo) {}

    public function listRestaurants(): array
    {
        return $this->pdo->query('SELECT id, name, slug, active, subscription_plan_id FROM restaurants ORDER BY id DESC')->fetchAll();
    }

    public function activateRestaurant(int $id): void
    {
        $stmt = $this->pdo->prepare('UPDATE restaurants SET active = 1 WHERE id = ?');
        $stmt->execute([$id]);
    }

    public function assignPlan(int $restaurantId, int $planId): bool
    {
        $exists = $this->pdo->prepare('SELECT id FROM plans WHERE id = ?');
        $exists->execute([$planId]);
        if (!$exists->fetch()) return false;
        $stmt = $this->pdo->prepare('UPDATE restaurants SET subscription_plan_id = ? WHERE id = ?');
        $stmt->execute([$planId, $restaurantId]);
        $stmt = $this->pdo->prepare('INSERT INTO plan_history (restaurant_id, plan_id, changed_at) VALUES (?, ?, NOW())');
        $stmt->execute([$restaurantId, $planId]);
        return true;
    }

    public function createPlan(array $data): int
    {
        $stmt = $this->pdo->prepare('INSERT INTO plans (name, max_categories, max_items, max_options_per_item, max_images_per_item, allow_reviews, allow_statistics, allow_custom_colors, allow_multilang) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $data['name'] ?? 'Plan',
            (int)($data['max_categories'] ?? 0),
            (int)($data['max_items'] ?? 0),
            (int)($data['max_options_per_item'] ?? 0),
            (int)($data['max_images_per_item'] ?? 0),
            (int)($data['allow_reviews'] ?? 0),
            (int)($data['allow_statistics'] ?? 0),
            (int)($data['allow_custom_colors'] ?? 0),
            (int)($data['allow_multilang'] ?? 0),
        ]);
        return (int)$this->pdo->lastInsertId();
    }

    public function updatePlan(int $id, array $data): void
    {
        $stmt = $this->pdo->prepare('UPDATE plans SET name = ?, max_categories = ?, max_items = ?, max_options_per_item = ?, max_images_per_item = ?, allow_reviews = ?, allow_statistics = ?, allow_custom_colors = ?, allow_multilang = ? WHERE id = ?');
        $stmt->execute([
            $data['name'] ?? 'Plan',
            (int)($data['max_categories'] ?? 0),
            (int)($data['max_items'] ?? 0),
            (int)($data['max_options_per_item'] ?? 0),
            (int)($data['max_images_per_item'] ?? 0),
            (int)($data['allow_reviews'] ?? 0),
            (int)($data['allow_statistics'] ?? 0),
            (int)($data['allow_custom_colors'] ?? 0),
            (int)($data['allow_multilang'] ?? 0),
            $id,
        ]);
    }
}
