<?php
declare(strict_types=1);

namespace App\Support;

use Dotenv\Dotenv;

class Config
{
    private array $env = [];

    public function __construct()
    {
        if (is_file(dirname(__DIR__, 2) . '/.env')) {
            $dotenv = Dotenv::createImmutable(dirname(__DIR__, 2));
            $dotenv->safeLoad();
        }
        $this->env = $_ENV + $_SERVER;
    }

    public function get(string $key, ?string $default = null): ?string
    {
        return $this->env[$key] ?? $default;
    }
}
