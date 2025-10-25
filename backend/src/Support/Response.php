<?php
declare(strict_types=1);

namespace App\Support;

class Response
{
    public static function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    public static function error(string $message, int $status = 400, array $extra = []): void
    {
        self::json(['ok' => false, 'message' => $message] + $extra, $status);
    }
}
