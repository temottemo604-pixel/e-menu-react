<?php
declare(strict_types=1);

require dirname(__DIR__) . '/vendor/autoload.php';

use App\Support\Config;
use App\Support\DB;

$config = new Config();
DB::init($config);
$pdo = DB::pdo();

$dir = dirname(__DIR__) . '/database/seeds';
$files = glob($dir . '/*.sql');
sort($files);
foreach ($files as $file) {
    echo "Seeding: $file\n";
    $sql = file_get_contents($file);
    $pdo->exec($sql);
}

echo "Seeding done.\n";
