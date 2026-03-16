<?php
session_start();
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

if (empty($_SESSION['admin_logged_in'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'ไม่ได้เข้าสู่ระบบ']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$currentPassword = $data['current_password'] ?? '';
$newPassword = $data['new_password'] ?? '';

if (!$currentPassword || !$newPassword) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'กรุณากรอกรหัสผ่านให้ครบ']);
    exit;
}

if (mb_strlen($newPassword) < 4) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร']);
    exit;
}

try {
    // Get current password hash from DB
    $stmt = $pdo->prepare("SELECT setting_value FROM system_settings WHERE setting_key = 'admin_password'");
    $stmt->execute();
    $row = $stmt->fetch();

    if (!$row) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'ไม่พบการตั้งค่ารหัสผ่าน']);
        exit;
    }

    $storedHash = $row['setting_value'];

    // Verify current password
    if (!password_verify($currentPassword, $storedHash)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'รหัสผ่านปัจจุบันไม่ถูกต้อง']);
        exit;
    }

    // Hash new password and save
    $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare("UPDATE system_settings SET setting_value = ? WHERE setting_key = 'admin_password'");
    $stmt->execute([$newHash]);

    echo json_encode(['success' => true, 'message' => 'เปลี่ยนรหัสผ่านเรียบร้อย']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'ไม่สามารถเปลี่ยนรหัสผ่านได้']);
}
