<?php
declare(strict_types=1);

namespace App\Support;

use PDO;

class DB
{
    private static ?PDO $pdo = null;

    public static function init(Config $config): void
    {
        if (self::$pdo) return;
        $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
            $config->get('DB_HOST', '127.0.0.1'),
            $config->get('DB_PORT', '3306'),
            $config->get('DB_NAME', 'e_menu'));
        $user = $config->get('DB_USER', 'root');
        $pass = $config->get('DB_PASS', '');
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];
        self::$pdo = new PDO($dsn, $user, $pass, $options);
    }

    public static function pdo(): PDO
    {
        if (!self::$pdo) {
            throw new \RuntimeException('Database not initialized');
        }
        return self::$pdo;
    }
}
