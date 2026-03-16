<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$host = 'localhost';
$dbname = 'hhs_admissions_2026';
$username = 'root';
$password = '';

try {
    // Auto-create database if it doesn't exist
    $pdo = new PDO(
        "mysql:host=$host;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`
                 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$dbname`");

    // Auto-create table if it doesn't exist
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

    // Auto-create system_settings table
    $pdo->exec("CREATE TABLE IF NOT EXISTS system_settings (
        setting_key VARCHAR(50) PRIMARY KEY,
        setting_value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

    // Insert default settings if not exist
    $pdo->exec("INSERT IGNORE INTO system_settings (setting_key, setting_value) VALUES
        ('system_open_m1', '1'),
        ('system_open_m4', '1'),
        ('close_message_m1', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.1 ปิดรับสมัครแล้ว'),
        ('close_message_m4', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.4 ปิดรับสมัครแล้ว'),
        ('announcement', 'โรงเรียนหัวหินเปิดรับสมัครนักเรียนระดับชั้น ม.1 และ ม.4 ภายในวันที่ 18 มีนาคม ถึง 29 มีนาคม พ.ศ. 2569')");

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database connection failed']);
    exit;
}
