<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Security\Csrf;
use App\Support\Response;

class CsrfController
{
    public function token(): void
    {
        Response::json(['ok' => true, 'token' => Csrf::token()]);
    }
}
