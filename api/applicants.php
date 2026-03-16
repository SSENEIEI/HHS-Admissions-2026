<?php
session_start();
require_once 'config.php';

// Check authentication
if (empty($_SESSION['admin_logged_in'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'กรุณาเข้าสู่ระบบ']);
    exit;
}

$grade = $_GET['grade'] ?? '';
$round = $_GET['round'] ?? '';

// Validate grade filter
if ($grade !== '' && !in_array($grade, ['m1', 'm4'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid grade filter']);
    exit;
}

try {
    $where = [];
    $params = [];

    if ($grade) {
        $where[] = "grade_level = ?";
        $params[] = $grade;
    }
    if ($round) {
        $where[] = "admission_round = ?";
        $params[] = $round;
    }

    $sql = "SELECT * FROM applicants";
    if ($where) {
        $sql .= " WHERE " . implode(' AND ', $where);
    }
    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $applicants = $stmt->fetchAll();

    // Count stats
    $total = count($applicants);
    $inZone = 0;
    $outZone = 0;
    foreach ($applicants as $a) {
        if (mb_strpos($a['admission_type'], 'ในเขต') !== false) {
            $inZone++;
        } else {
            $outZone++;
        }
    }

    echo json_encode([
        'success' => true,
        'data' => $applicants,
        'stats' => [
            'total' => $total,
            'in_zone' => $inZone,
            'out_zone' => $outZone
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'ไม่สามารถดึงข้อมูลได้']);
}
