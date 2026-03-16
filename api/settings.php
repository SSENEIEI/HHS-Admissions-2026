<?php
session_start();
require_once 'config.php';

// GET — anyone can read system status (form needs it)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->query("SELECT setting_key, setting_value FROM system_settings WHERE setting_key != 'admin_password'");
    $settings = [];
    while ($row = $stmt->fetch()) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }
    echo json_encode(['success' => true, 'settings' => $settings]);
    exit;
}

// POST — admin only
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (empty($_SESSION['admin_logged_in'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'ไม่ได้เข้าสู่ระบบ']);
        exit;
    }

    $data = json_decode(file_get_contents('php://input'), true);

    $allowedKeys = ['system_open_m1', 'system_open_m4', 'close_message_m1', 'close_message_m4', 'announcement'];

    $stmt = $pdo->prepare("UPDATE system_settings SET setting_value = ? WHERE setting_key = ?");

    foreach ($allowedKeys as $key) {
        if (isset($data[$key])) {
            $stmt->execute([$data[$key], $key]);
        }
    }

    echo json_encode(['success' => true, 'message' => 'บันทึกการตั้งค่าเรียบร้อย']);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'error' => 'Method not allowed']);
