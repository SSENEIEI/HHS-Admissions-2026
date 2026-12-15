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

// Load .env file if exists (local dev)
$envFile = __DIR__ . '/../.env';
if (file_exists($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        if (strpos($line, '=') !== false) {
            [$key, $val] = explode('=', $line, 2);
            $_ENV[trim($key)] = trim($val);
        }
    }
}

$host     = $_ENV['DB_HOST'] ?? getenv('DB_HOST') ?: 'localhost';
$port     = $_ENV['DB_PORT'] ?? getenv('DB_PORT') ?: '3306';
$dbname   = $_ENV['DB_NAME'] ?? getenv('DB_NAME') ?: 'hhs_admissions_2026';
$username = $_ENV['DB_USER'] ?? getenv('DB_USER') ?: 'root';
$password = $_ENV['DB_PASS'] ?? getenv('DB_PASS') ?: '';
$initialAdminPassword = $_ENV['ADMIN_INITIAL_PASSWORD'] ?? getenv('ADMIN_INITIAL_PASSWORD') ?: '';
$useSSL   = ($_ENV['DB_SSL'] ?? getenv('DB_SSL') ?: 'false') === 'true';

try {
    $dsn = "mysql:host=$host;port=$port;charset=utf8mb4";
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    if ($useSSL) {
        $caPaths = [
            '/etc/ssl/certs/ca-certificates.crt',
            '/etc/pki/tls/certs/ca-bundle.crt',
            '/etc/ssl/cert.pem',
            '/usr/local/etc/openssl/cert.pem',
            '/usr/local/etc/openssl@3/cert.pem',
        ];
        foreach ($caPaths as $p) {
            if (file_exists($p)) {
                $options[PDO::MYSQL_ATTR_SSL_CA] = $p;
                break;
            }
        }
        $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = true;
    }

    $pdo = new PDO($dsn, $username, $password, $options);

    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`
                 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$dbname`");

    // Auto-create table if it doesn't exist
    $pdo->exec("CREATE TABLE IF NOT EXISTS applicants (
        id INT AUTO_INCREMENT PRIMARY KEY,
        application_no VARCHAR(20) NOT NULL UNIQUE,
        grade_level ENUM('m1', 'm4') NOT NULL,
        admission_round VARCHAR(30) NOT NULL DEFAULT 'ปกติ',
        talent_type VARCHAR(50) NOT NULL DEFAULT '',
        study_plan VARCHAR(100) NOT NULL DEFAULT '',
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
        INDEX idx_round (admission_round),
        INDEX idx_type (admission_type),
        INDEX idx_date (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

    // Add columns if they don't exist (for existing installations)
    try { $pdo->exec("ALTER TABLE applicants ADD COLUMN admission_round VARCHAR(30) NOT NULL DEFAULT 'ปกติ' AFTER grade_level"); } catch (PDOException $e) {}
    try { $pdo->exec("ALTER TABLE applicants ADD COLUMN talent_type VARCHAR(50) NOT NULL DEFAULT '' AFTER admission_round"); } catch (PDOException $e) {}
    try { $pdo->exec("ALTER TABLE applicants ADD COLUMN study_plan VARCHAR(100) NOT NULL DEFAULT '' AFTER talent_type"); } catch (PDOException $e) {}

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
        ('system_open_m1_talent', '1'),
        ('system_open_m4_talent', '1'),
        ('close_message_m1', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.1 (รอบปกติ) ปิดรับสมัครแล้ว'),
        ('close_message_m4', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.4 (รอบปกติ) ปิดรับสมัครแล้ว'),
        ('close_message_m1_talent', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.1 (ความสามารถพิเศษ) ปิดรับสมัครแล้ว'),
        ('close_message_m4_talent', 'ขณะนี้ระบบรับสมัครนักเรียนชั้น ม.4 (ความสามารถพิเศษ) ปิดรับสมัครแล้ว'),
        ('announcement', 'โรงเรียนหัวหินเปิดรับสมัครนักเรียนระดับชั้น ม.1 และ ม.4 ภายในวันที่ 18 มีนาคม ถึง 29 มีนาคม พ.ศ. 2569')");

    // Set an initial admin password from local environment configuration.
    $checkPw = $pdo->query("SELECT 1 FROM system_settings WHERE setting_key = 'admin_password'");
    if ($checkPw->rowCount() === 0 && $initialAdminPassword !== '') {
        $stmt = $pdo->prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES ('admin_password', ?)");
        $stmt->execute([password_hash($initialAdminPassword, PASSWORD_DEFAULT)]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database connection failed']);
    exit;
}
