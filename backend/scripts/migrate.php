<?php
declare(strict_types=1);

require dirname(__DIR__) . '/vendor/autoload.php';

use App\Support\Config;
use App\Support\DB;

$config = new Config();
DB::init($config);
$pdo = DB::pdo();

$dir = dirname(__DIR__) . '/database/migrations';
$files = glob($dir . '/*.sql');
sort($files);
foreach ($files as $file) {
    echo "Applying migration: $file\n";
    $sql = file_get_contents($file);
    $pdo->exec($sql);
}

echo "Migrations applied.\n";
