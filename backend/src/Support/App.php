<?php
declare(strict_types=1);

namespace App\Support;

use App\Support\Config;
use App\Support\Router;
use App\Support\Response;
use App\Support\DB;

class App
{
    private Config $config;
    private Router $router;

    public function __construct()
    {
        $this->config = new Config();
        $this->router = new Router();
        $this->registerRoutes();
    }

    private function registerRoutes(): void
    {
        // Auth
        $this->router->post('/api/auth/register', [\App\Controllers\AuthController::class, 'register']);
        $this->router->post('/api/auth/login', [\App\Controllers\AuthController::class, 'login']);
        // CSRF
        $this->router->get('/api/auth/csrf-token', [\App\Controllers\CsrfController::class, 'token']);

        // Public
        $this->router->get('/api/restaurants', [\App\Controllers\RestaurantController::class, 'list']);
        $this->router->get('/api/restaurants/by-subdomain', [\App\Controllers\RestaurantController::class, 'bySubdomain']);
        $this->router->get('/api/restaurants/{slug}', [\App\Controllers\RestaurantController::class, 'show']);
        $this->router->get('/api/restaurants/{slug}/menu', [\App\Controllers\RestaurantController::class, 'menu']);
        $this->router->post('/api/restaurants/{slug}/review', [\App\Controllers\RestaurantController::class, 'review']);

        // Restaurant dashboard (auth required inside controller)
        $this->router->get('/api/restaurant/dashboard', [\App\Controllers\RestaurantController::class, 'dashboard']);
        $this->router->post('/api/restaurant/menu', [\App\Controllers\RestaurantController::class, 'addMenuItem']);
        $this->router->put('/api/restaurant/menu/{id}', [\App\Controllers\RestaurantController::class, 'updateMenuItem']);
        $this->router->delete('/api/restaurant/menu/{id}', [\App\Controllers\RestaurantController::class, 'deleteMenuItem']);
        $this->router->post('/api/restaurant/upload-image', [\App\Controllers\UploadController::class, 'upload']);

        // Admin
        $this->router->get('/api/admin/restaurants', [\App\Controllers\AdminController::class, 'restaurants']);
        $this->router->put('/api/admin/restaurants/{id}/activate', [\App\Controllers\AdminController::class, 'activateRestaurant']);
        $this->router->put('/api/admin/restaurants/{id}/assign-plan', [\App\Controllers\AdminController::class, 'assignPlan']);
        $this->router->post('/api/admin/plans', [\App\Controllers\AdminController::class, 'createPlan']);
        $this->router->put('/api/admin/plans/{id}', [\App\Controllers\AdminController::class, 'updatePlan']);

        // Health
        $this->router->get('/api/health', fn() => Response::json(['ok' => true]));
    }

    public function run(): void
    {
        header('Content-Type: application/json; charset=utf-8');
        // CORS (adjust in Config)
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '*';
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

        if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
            http_response_code(204);
            exit;
        }

        session_name($this->config->get('SESSION_NAME', 'e_menu_session'));
        session_start();

        DB::init($this->config);

        $this->router->dispatch($_SERVER['REQUEST_METHOD'] ?? 'GET', $_SERVER['REQUEST_URI'] ?? '/');
    }
}
