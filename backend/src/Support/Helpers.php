<?php
declare(strict_types=1);

namespace App\Support;

class Helpers
{
    public static function subdomain(?string $host = null): ?string
    {
        $host = $host ?? ($_SERVER['HTTP_HOST'] ?? '');
        $parts = explode('.', $host);
        if (count($parts) < 3) return null; // no subdomain
        return $parts[0];
    }
}
