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

// Validate grade filter
if ($grade !== '' && !in_array($grade, ['m1', 'm4'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid grade filter']);
    exit;
}

try {
    if ($grade) {
        $stmt = $pdo->prepare("SELECT * FROM applicants WHERE grade_level = ? ORDER BY created_at DESC");
        $stmt->execute([$grade]);
    } else {
        $stmt = $pdo->query("SELECT * FROM applicants ORDER BY created_at DESC");
    }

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
