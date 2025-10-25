<?php
declare(strict_types=1);

namespace App\Controllers;

use App\Support\Response;
use App\Support\DB;
use App\Support\Config;
use App\Services\Auth;
use Gumlet\ImageResize;

class UploadController
{
    public function upload(): void
    {
        $auth = new Auth(DB::pdo());
        $user = $auth->requireRole('restaurant');
        if (!$user) return;

        if (!isset($_FILES['image'])) {
            return Response::error('No file', 400);
        }

        $file = $_FILES['image'];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return Response::error('Upload error', 400);
        }

        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($file['tmp_name']);
        if (!in_array($mime, ['image/jpeg','image/png','image/webp'], true)) {
            return Response::error('Invalid type', 400);
        }

        $restaurantId = (int)$user['restaurant_id'];
        $config = new Config();
        $uploadDir = $config->get('UPLOAD_DIR', 'public/uploads');
        $baseDir = dirname(__DIR__, 2) . '/' . trim($uploadDir, '/') . '/' . $restaurantId;
        if (!is_dir($baseDir)) mkdir($baseDir, 0775, true);

        $ext = match ($mime) { 'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', default => 'bin' };
        $name = bin2hex(random_bytes(8)) . '.' . $ext;
        $path = $baseDir . '/' . $name;
        move_uploaded_file($file['tmp_name'], $path);

        // thumbnail
        $thumbPath = $baseDir . '/thumb_' . $name;
        $image = new ImageResize($path);
        $image->resizeToWidth(400);
        $image->save($thumbPath);

        Response::json(['ok' => true, 'path' => '/uploads/' . $restaurantId . '/' . $name, 'thumb' => '/uploads/' . $restaurantId . '/thumb_' . $name]);
    }
}
