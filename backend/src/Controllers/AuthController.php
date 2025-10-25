<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Support\DB;
use App\Support\Response;
use App\Support\Config;
use App\Services\Auth;
use App\Security\Csrf;

class AuthController
{
    private Auth $auth;

    public function __construct()
    {
        $this->auth = new Auth(DB::pdo());
    }

    public function register(): void
    {
        if (!Csrf::requireToken()) return;
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $required = ['restaurantName','ownerName','email','phone','city','password'];
        foreach ($required as $key) {
            if (empty($data[$key])) {
                return Response::error("Missing field: $key", 422);
            }
        }
        $result = $this->auth->registerRestaurant(
            $data['restaurantName'],
            $data['ownerName'],
            $data['email'],
            $data['phone'],
            $data['city'],
            $data['password']
        );
        if (!$result['ok']) return Response::error($result['message'], 400);
        Response::json(['ok' => true, 'message' => 'registered']);
    }

    public function login(): void
    {
        if (!Csrf::requireToken()) return;
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';
        $result = $this->auth->login($email, $password);
        if (!$result['ok']) return Response::error($result['message'], 401);
        Response::json(['ok' => true, 'user' => $result['user']]);
    }
}
