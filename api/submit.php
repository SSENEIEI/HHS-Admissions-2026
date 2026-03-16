<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

// --- Check if system is open ---
$roundSuffix = (isset($data['admission_round']) && $data['admission_round'] === 'ความสามารถพิเศษ') ? '_talent' : '';
$gradeKey = 'system_open_' . ($data['grade_level'] ?? '') . $roundSuffix;
$stmt = $pdo->prepare("SELECT setting_value FROM system_settings WHERE setting_key = ?");
$stmt->execute([$gradeKey]);
$isOpen = $stmt->fetchColumn();
if ($isOpen === '0') {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'ระบบปิดรับสมัครแล้ว']);
    exit;
}

// --- Validation ---
$required = [
    'grade_level' => 'ระดับชั้น',
    'prefix' => 'คำนำหน้า',
    'first_name' => 'ชื่อ',
    'last_name' => 'นามสกุล',
    'national_id' => 'เลขประจำตัวประชาชน',
    'date_of_birth' => 'วันเกิด',
    'phone' => 'เบอร์โทรศัพท์'
];

foreach ($required as $field => $label) {
    if (empty(trim($data[$field] ?? ''))) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => "กรุณากรอก{$label}"]);
        exit;
    }
}

// Validate grade level
if (!in_array($data['grade_level'], ['m1', 'm4'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'ระดับชั้นไม่ถูกต้อง']);
    exit;
}

// Validate national ID: 13 digits + checksum
$nid = trim($data['national_id']);
if (!preg_match('/^\d{13}$/', $nid)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'เลขประจำตัวประชาชนต้องเป็นตัวเลข 13 หลัก']);
    exit;
}
$sum = 0;
for ($i = 0; $i < 12; $i++) {
    $sum += intval($nid[$i]) * (13 - $i);
}
$check = (11 - ($sum % 11)) % 10;
if ($check !== intval($nid[12])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'เลขประจำตัวประชาชนไม่ถูกต้อง (Checksum ไม่ผ่าน)']);
    exit;
}

// Validate phone
$phone = preg_replace('/[-\s]/', '', trim($data['phone']));
if (!preg_match('/^0\d{8,9}$/', $phone)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง']);
    exit;
}

// Validate date of birth
$dob = $data['date_of_birth'];
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $dob)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'รูปแบบวันเกิดไม่ถูกต้อง']);
    exit;
}

// Sanitize text fields
$firstName = trim($data['first_name']);
$lastName = trim($data['last_name']);
$prefix = trim($data['prefix']);
$religion = trim($data['religion'] ?? '');
$nationality = trim($data['nationality'] ?? 'ไทย');
$houseNumber = trim($data['house_number'] ?? '');
$villageNo = trim($data['village_no'] ?? '');
$soi = trim($data['soi'] ?? '');
$road = trim($data['road'] ?? '');
$subDistrict = trim($data['sub_district'] ?? '');
$district = trim($data['district'] ?? '');
$province = trim($data['province'] ?? '');
$postalCode = trim($data['postal_code'] ?? '');
$moveInDate = !empty($data['move_in_date']) ? trim($data['move_in_date']) : null;
$admissionType = trim($data['admission_type'] ?? '');
$admissionRound = trim($data['admission_round'] ?? 'ปกติ');
$talentType = trim($data['talent_type'] ?? '');
$studyPlan = trim($data['study_plan'] ?? '');

// Validate admission round
if (!in_array($admissionRound, ['ปกติ', 'ความสามารถพิเศษ'])) {
    $admissionRound = 'ปกติ';
}

// Validate talent type if talent round
if ($admissionRound === 'ความสามารถพิเศษ' && !in_array($talentType, ['ดนตรีไทย', 'ดนตรีสากล', 'ทัศนศิลป์'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'กรุณาเลือกด้านความสามารถพิเศษ']);
    exit;
}

// Validate study plan for ม.4
$validPlans = ['วิทยาศาสตร์-คณิตศาสตร์', 'ภาษาอังกฤษ-คณิตศาสตร์', 'ภาษาอังกฤษ-ภาษาจีน', 'ภาษาอังกฤษ-ภาษาญี่ปุ่น', 'ศิลป์-ภาษาอังกฤษ', 'ศิลป์-การงานอาชีพ'];
if ($data['grade_level'] === 'm4' && !in_array($studyPlan, $validPlans)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'กรุณาเลือกแผนการเรียน']);
    exit;
}

// Check duplicate national ID
$stmt = $pdo->prepare("SELECT id FROM applicants WHERE national_id = ?");
$stmt->execute([$nid]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['success' => false, 'error' => 'เลขประจำตัวประชาชนนี้ได้ลงทะเบียนแล้ว']);
    exit;
}

// Generate application number
// ม.1 ในเขต = 11xxxx, ม.1 นอกเขต = 12xxxx, ม.4 = 41xxxx
if ($data['grade_level'] === 'm1') {
    $isInZone = $admissionType === 'ในเขตบริการ';
    $appPrefix = $isInZone ? '11' : '12';
} else {
    $appPrefix = '41';
}

$stmt = $pdo->prepare("SELECT application_no FROM applicants WHERE application_no LIKE ? ORDER BY application_no DESC LIMIT 1");
$stmt->execute([$appPrefix . '%']);
$last = $stmt->fetchColumn();
if ($last) {
    $lastNum = intval(substr($last, 2));
    $nextNum = $lastNum + 1;
} else {
    $nextNum = 1;
}
$applicationNo = $appPrefix . str_pad($nextNum, 4, '0', STR_PAD_LEFT);

// Ensure unique application_no (handle race condition)
$stmt = $pdo->prepare("SELECT id FROM applicants WHERE application_no = ?");
$stmt->execute([$applicationNo]);
while ($stmt->fetch()) {
    $nextNum++;
    $applicationNo = $appPrefix . str_pad($nextNum, 4, '0', STR_PAD_LEFT);
    $stmt->execute([$applicationNo]);
}

// Insert
try {
    $stmt = $pdo->prepare("INSERT INTO applicants
        (application_no, grade_level, admission_round, talent_type, study_plan,
         prefix, first_name, last_name, national_id,
         date_of_birth, religion, nationality, house_number, village_no, soi, road,
         sub_district, district, province, postal_code, move_in_date, phone, admission_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

    $stmt->execute([
        $applicationNo,
        $data['grade_level'],
        $admissionRound,
        $talentType,
        $studyPlan,
        $prefix,
        $firstName,
        $lastName,
        $nid,
        $dob,
        $religion,
        $nationality,
        $houseNumber,
        $villageNo,
        $soi,
        $road,
        $subDistrict,
        $district,
        $province,
        $postalCode,
        $moveInDate,
        $phone,
        $admissionType
    ]);

    echo json_encode([
        'success' => true,
        'application_no' => $applicationNo,
        'message' => 'ลงทะเบียนสำเร็จ'
    ]);

} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        http_response_code(409);
        echo json_encode(['success' => false, 'error' => 'ข้อมูลซ้ำ กรุณาตรวจสอบเลขประจำตัวประชาชน']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'เกิดข้อผิดพลาดในการบันทึกข้อมูล']);
    }
}
