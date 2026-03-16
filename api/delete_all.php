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
$grade = $data['grade'] ?? '';

try {
    if ($grade && in_array($grade, ['m1', 'm4'])) {
        $stmt = $pdo->prepare("DELETE FROM applicants WHERE grade_level = ?");
        $stmt->execute([$grade]);
    } else {
        $pdo->exec("DELETE FROM applicants");
    }

    echo json_encode(['success' => true, 'message' => 'ลบข้อมูลทั้งหมดเรียบร้อย']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'ไม่สามารถลบข้อมูลได้']);
}
