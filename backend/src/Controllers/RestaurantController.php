<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Support\DB;
use App\Support\Response;
use App\Services\RestaurantService;
use App\Services\Auth;
use App\Services\PlanManager;

class RestaurantController
{
    private RestaurantService $restaurants;
    private Auth $auth;
    private PlanManager $plans;

    public function __construct()
    {
        $pdo = DB::pdo();
        $this->restaurants = new RestaurantService($pdo);
        $this->auth = new Auth($pdo);
        $this->plans = new PlanManager($pdo);
    }

    public function list(): void
    {
        $query = $_GET ?? [];
        $items = $this->restaurants->list($query);
        Response::json(['ok' => true, 'data' => $items]);
    }

    public function show(array $params): void
    {
        $slug = $params['slug'];
        $restaurant = $this->restaurants->getBySlug($slug);
        if (!$restaurant) return Response::error('Not found', 404);
        Response::json(['ok' => true, 'data' => $restaurant]);
    }

    public function bySubdomain(): void
    {
        $host = $_SERVER['HTTP_HOST'] ?? '';
        $sub = explode('.', $host)[0] ?? '';
        if (!$sub || $sub === 'localhost') {
            return Response::error('No subdomain', 400);
        }
        $restaurant = $this->restaurants->getBySlug($sub);
        if (!$restaurant) return Response::error('Not found', 404);
        Response::json(['ok' => true, 'data' => $restaurant]);
    }

    public function menu(array $params): void
    {
        $slug = $params['slug'];
        $menu = $this->restaurants->getMenuBySlug($slug);
        Response::json(['ok' => true, 'data' => $menu]);
    }

    public function review(array $params): void
    {
        $slug = $params['slug'];
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $result = $this->restaurants->addReviewBySlug($slug, $data);
        if (!$result['ok']) return Response::error($result['message'], 400);
        Response::json(['ok' => true]);
    }

    public function dashboard(): void
    {
        $user = $this->auth->requireRole('restaurant');
        if (!$user) return; // response already sent
        $stats = $this->restaurants->getDashboardStats((int)$user['restaurant_id']);
        Response::json(['ok' => true, 'data' => $stats]);
    }

    public function addMenuItem(): void
    {
        $user = $this->auth->requireRole('restaurant');
        if (!$user) return;
        $check = $this->plans->checkLimit((int)$user['restaurant_id'], 'add_item');
        if (!$check['ok']) return Response::error($check['message'], 403);
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $result = $this->restaurants->addMenuItem((int)$user['restaurant_id'], $data);
        if (!$result['ok']) return Response::error($result['message'], 400);
        Response::json(['ok' => true, 'id' => $result['id']]);
    }

    public function updateMenuItem(array $params): void
    {
        $user = $this->auth->requireRole('restaurant');
        if (!$user) return;
        $id = (int)$params['id'];
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $result = $this->restaurants->updateMenuItem((int)$user['restaurant_id'], $id, $data);
        if (!$result['ok']) return Response::error($result['message'], 400);
        Response::json(['ok' => true]);
    }

    public function deleteMenuItem(array $params): void
    {
        $user = $this->auth->requireRole('restaurant');
        if (!$user) return;
        $id = (int)$params['id'];
        $result = $this->restaurants->deleteMenuItem((int)$user['restaurant_id'], $id);
        if (!$result['ok']) return Response::error($result['message'], 400);
        Response::json(['ok' => true]);
    }
}
