<?php
declare(strict_types=1);

namespace App\Services;

use PDO;

class PlanManager
{
    public function __construct(private PDO $pdo) {}

    public function checkLimit(int $restaurantId, string $action): array
    {
        $plan = $this->getPlanForRestaurant($restaurantId);
        if (!$plan) return ['ok' => false, 'message' => 'No active plan'];

        switch ($action) {
            case 'add_item':
                $max = (int)$plan['max_items'];
                if ($max === 0) return ['ok' => true];
                $cnt = (int)$this->pdo->query("SELECT COUNT(*) FROM menu_items WHERE restaurant_id = $restaurantId")->fetchColumn();
                if ($cnt >= $max) return ['ok' => false, 'message' => 'Item limit reached'];
                return ['ok' => true];
            default:
                return ['ok' => true];
        }
    }

    public function getPlanForRestaurant(int $restaurantId): ?array
    {
        $stmt = $this->pdo->prepare('SELECT p.* FROM plans p JOIN restaurants r ON r.subscription_plan_id = p.id WHERE r.id = ?');
        $stmt->execute([$restaurantId]);
        $row = $stmt->fetch();
        return $row ?: null;
    }
}
