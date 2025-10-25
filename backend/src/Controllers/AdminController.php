<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Support\DB;
use App\Support\Response;
use App\Services\Auth;
use App\Services\AdminService;

class AdminController
{
    private Auth $auth;
    private AdminService $admin;

    public function __construct()
    {
        $pdo = DB::pdo();
        $this->auth = new Auth($pdo);
        $this->admin = new AdminService($pdo);
    }

    public function restaurants(): void
    {
        $user = $this->auth->requireRole('superuser');
        if (!$user) return;
        Response::json(['ok' => true, 'data' => $this->admin->listRestaurants()]);
    }

    public function activateRestaurant(array $params): void
    {
        $user = $this->auth->requireRole('superuser');
        if (!$user) return;
        $id = (int)$params['id'];
        $this->admin->activateRestaurant($id);
        Response::json(['ok' => true]);
    }

    public function assignPlan(array $params): void
    {
        $user = $this->auth->requireRole('superuser');
        if (!$user) return;
        $id = (int)$params['id'];
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $planId = (int)($data['plan_id'] ?? 0);
        $ok = $this->admin->assignPlan($id, $planId);
        if (!$ok) return Response::error('Invalid plan', 400);
        Response::json(['ok' => true]);
    }

    public function createPlan(): void
    {
        $user = $this->auth->requireRole('superuser');
        if (!$user) return;
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $id = $this->admin->createPlan($data);
        Response::json(['ok' => true, 'id' => $id]);
    }

    public function updatePlan(array $params): void
    {
        $user = $this->auth->requireRole('superuser');
        if (!$user) return;
        $id = (int)$params['id'];
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $this->admin->updatePlan($id, $data);
        Response::json(['ok' => true]);
    }
}
