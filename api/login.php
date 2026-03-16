<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

$username = $data['username'] ?? '';
$password = $data['password'] ?? '';

if ($username === 'admin' && $password === '12345') {
    $_SESSION['admin_logged_in'] = true;
    $_SESSION['admin_user'] = 'admin';
    echo json_encode(['success' => true, 'message' => 'เข้าสู่ระบบสำเร็จ']);
} else {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง']);
}
