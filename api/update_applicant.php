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
$id = isset($data['id']) ? (int)$data['id'] : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid ID']);
    exit;
}

$allowedFields = [
    'prefix', 'first_name', 'last_name', 'national_id', 'date_of_birth',
    'religion', 'nationality', 'house_number', 'village_no', 'soi', 'road',
    'sub_district', 'district', 'province', 'postal_code', 'move_in_date',
    'phone', 'admission_type', 'admission_round', 'talent_type', 'study_plan'
];

$updates = [];
$values = [];

foreach ($allowedFields as $field) {
    if (isset($data[$field])) {
        $updates[] = "$field = ?";
        $values[] = $data[$field];
    }
}

if (empty($updates)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'ไม่มีข้อมูลที่จะอัปเดต']);
    exit;
}

$values[] = $id;

try {
    $sql = "UPDATE applicants SET " . implode(', ', $updates) . " WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($values);

    if ($stmt->rowCount() >= 0) {
        echo json_encode(['success' => true, 'message' => 'อัปเดตข้อมูลเรียบร้อย']);
    }
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo json_encode(['success' => false, 'error' => 'เลขประจำตัวประชาชนซ้ำกับผู้สมัครอื่น']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'ไม่สามารถอัปเดตข้อมูลได้']);
    }
}
