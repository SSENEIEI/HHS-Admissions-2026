<?php
header('Content-Type: application/json; charset=utf-8');

$host = 'localhost';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $pdo->exec("CREATE DATABASE IF NOT EXISTS hhs_admissions_2026
                 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE hhs_admissions_2026");

    $pdo->exec("CREATE TABLE IF NOT EXISTS applicants (
        id INT AUTO_INCREMENT PRIMARY KEY,
        application_no VARCHAR(20) NOT NULL UNIQUE,
        grade_level ENUM('m1', 'm4') NOT NULL,
        prefix VARCHAR(20) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        national_id CHAR(13) NOT NULL UNIQUE,
        date_of_birth DATE NOT NULL,
        religion VARCHAR(50) NOT NULL DEFAULT '',
        nationality VARCHAR(50) NOT NULL DEFAULT 'ไทย',
        house_number VARCHAR(50) NOT NULL DEFAULT '',
        village_no VARCHAR(10) NOT NULL DEFAULT '',
        soi VARCHAR(100) NOT NULL DEFAULT '',
        road VARCHAR(100) NOT NULL DEFAULT '',
        sub_district VARCHAR(100) NOT NULL DEFAULT '',
        district VARCHAR(100) NOT NULL DEFAULT '',
        province VARCHAR(100) NOT NULL DEFAULT '',
        postal_code VARCHAR(5) NOT NULL DEFAULT '',
        move_in_date DATE DEFAULT NULL,
        phone VARCHAR(15) NOT NULL DEFAULT '',
        admission_type VARCHAR(50) NOT NULL DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_grade (grade_level),
        INDEX idx_type (admission_type),
        INDEX idx_date (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

    echo json_encode(['success' => true, 'message' => 'ติดตั้งฐานข้อมูลสำเร็จ (Database setup complete)']);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
