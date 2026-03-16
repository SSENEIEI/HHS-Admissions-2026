<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ระบบผู้ดูแล — โรงเรียนหัวหิน</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
</head>
<body>
    <!-- Login Overlay -->
    <div class="login-overlay" id="loginOverlay">
        <div class="login-card">
            <div class="login-icon">
                <i class="fas fa-user-shield"></i>
            </div>
            <h3>เข้าสู่ระบบผู้ดูแล</h3>
            <p class="login-subtitle">ระบบรับสมัครนักเรียน โรงเรียนหัวหิน</p>
            <div class="login-error" id="loginError"></div>
            <form id="loginForm">
                <div class="mb-3">
                    <label class="form-label fw-bold" for="loginUser">ชื่อผู้ใช้</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="fas fa-user"></i></span>
                        <input type="text" class="form-control" id="loginUser" placeholder="Username" required autocomplete="username">
                    </div>
                </div>
                <div class="mb-4">
                    <label class="form-label fw-bold" for="loginPass">รหัสผ่าน</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="fas fa-lock"></i></span>
                        <input type="password" class="form-control" id="loginPass" placeholder="Password" required autocomplete="current-password">
                    </div>
                </div>
                <button type="submit" class="btn btn-primary w-100 py-2 fw-bold" id="loginBtn">
                    <i class="fas fa-sign-in-alt me-2"></i> เข้าสู่ระบบ
                </button>
            </form>
            <div class="text-center mt-3">
                <a href="index.php" class="text-muted" style="font-size: 0.85rem;">
                    <i class="fas fa-arrow-left me-1"></i> กลับหน้าหลัก
                </a>
            </div>
        </div>
    </div>

    <!-- Admin Dashboard (hidden until login) -->
    <div id="adminDashboard" class="hidden">
        <!-- Navbar -->
        <nav class="admin-navbar navbar">
            <div class="container-fluid px-3">
                <span class="navbar-brand d-flex align-items-center">
                    <img src="logo.png" alt="Logo" onerror="this.style.display='none';">
                    ระบบผู้ดูแล — โรงเรียนหัวหิน
                </span>
                <button class="btn btn-logout" id="logoutBtn">
                    <i class="fas fa-sign-out-alt me-1"></i><span> ออกจากระบบ</span>
                </button>
            </div>
        </nav>

        <!-- Tabs -->
        <div class="admin-tabs">
            <div class="container-fluid px-3">
                <ul class="nav" id="gradeTabs">
                    <li class="nav-item">
                        <button class="nav-link active" data-grade="m1" data-round="ปกติ">
                            <i class="fas fa-users me-1"></i> ม.1 ปกติ
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" data-grade="m1" data-round="ความสามารถพิเศษ">
                            <i class="fas fa-star me-1"></i> ม.1 พิเศษ
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" data-grade="m4" data-round="ปกติ">
                            <i class="fas fa-users me-1"></i> ม.4 ปกติ
                        </button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link" data-grade="m4" data-round="ความสามารถพิเศษ">
                            <i class="fas fa-star me-1"></i> ม.4 พิเศษ
                        </button>
                    </li>
                    <li class="nav-item ms-auto">
                        <button class="nav-link" id="settingsTabBtn">
                            <i class="fas fa-cogs me-1"></i> จัดการระบบ
                        </button>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Dashboard Content -->
        <div class="container-fluid px-3 py-4" id="dataPanel">
            <!-- Stats -->
            <div class="row g-3 mb-4" id="statsRow">
                <div class="col-md-4">
                    <div class="stat-card">
                        <div class="stat-icon blue"><i class="fas fa-users"></i></div>
                        <div>
                            <div class="stat-number" id="statTotal">0</div>
                            <div class="stat-label">ผู้สมัครทั้งหมด</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4" id="statInZoneCard">
                    <div class="stat-card">
                        <div class="stat-icon green"><i class="fas fa-map-marker-alt"></i></div>
                        <div>
                            <div class="stat-number" id="statInZone">0</div>
                            <div class="stat-label">ในเขตบริการ</div>
                        </div>
                    </div>
                </div>
                <div class="col-md-4" id="statOutZoneCard">
                    <div class="stat-card">
                        <div class="stat-icon orange"><i class="fas fa-map-pin"></i></div>
                        <div>
                            <div class="stat-number" id="statOutZone">0</div>
                            <div class="stat-label">นอกเขตบริการ</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Data Table -->
            <div class="table-container">
                <div class="table-toolbar">
                    <div class="search-box flex-grow-1">
                        <i class="fas fa-search"></i>
                        <input type="text" class="form-control" id="searchInput"
                               placeholder="ค้นหาชื่อ, นามสกุล, เลขประจำตัว...">
                    </div>
                    <button class="btn btn-export" id="exportBtn">
                        <i class="fas fa-file-excel"></i> ดาวน์โหลด Excel
                    </button>
                </div>
                <div class="table-responsive">
                    <table class="data-table">
                        <thead id="tableHead">
                            <tr>
                                <th>ลำดับ</th>
                                <th>เลขที่สมัคร</th>
                                <th>ชื่อ-นามสกุล</th>
                                <th>เลขประจำตัวประชาชน</th>
                                <th>เบอร์โทร</th>
                                <th>ประเภท</th>
                                <th>วันที่สมัคร</th>
                                <th>จัดการ</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody">
                        </tbody>
                    </table>
                </div>
                <div class="empty-state hidden" id="emptyState">
                    <i class="fas fa-inbox"></i>
                    <p>ยังไม่มีข้อมูลผู้สมัคร</p>
                </div>
            </div>
        </div>

    <!-- Settings Panel (hidden by default) -->
            <div class="container-fluid px-3 py-4 hidden" id="settingsPanel">
                <div class="row g-4">
                    <!-- ม.1 ปกติ Toggle -->
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-door-open me-2 text-primary"></i>ม.1 รอบปกติ</h6>
                            </div>
                            <div class="card-body p-4">
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <span class="fw-semibold">สถานะระบบ</span>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input system-toggle" type="checkbox" id="toggleM1" style="width: 3em; height: 1.5em; cursor: pointer;">
                                        <label class="form-check-label fw-bold ms-2" id="toggleM1Label" for="toggleM1">เปิดรับสมัคร</label>
                                    </div>
                                </div>
                                <div class="mb-0">
                                    <label class="form-label text-muted small">ข้อความเมื่อปิดระบบ</label>
                                    <textarea class="form-control" id="closeMsgM1" rows="2" placeholder="ข้อความแจ้งเมื่อปิดรับสมัคร..."></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- ม.1 พิเศษ Toggle -->
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-star me-2 text-warning"></i>ม.1 ความสามารถพิเศษ</h6>
                            </div>
                            <div class="card-body p-4">
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <span class="fw-semibold">สถานะระบบ</span>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input system-toggle" type="checkbox" id="toggleM1Talent" style="width: 3em; height: 1.5em; cursor: pointer;">
                                        <label class="form-check-label fw-bold ms-2" id="toggleM1TalentLabel" for="toggleM1Talent">เปิดรับสมัคร</label>
                                    </div>
                                </div>
                                <div class="mb-0">
                                    <label class="form-label text-muted small">ข้อความเมื่อปิดระบบ</label>
                                    <textarea class="form-control" id="closeMsgM1Talent" rows="2" placeholder="ข้อความแจ้งเมื่อปิดรับสมัคร..."></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- ม.4 ปกติ Toggle -->
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-door-open me-2 text-primary"></i>ม.4 รอบปกติ</h6>
                            </div>
                            <div class="card-body p-4">
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <span class="fw-semibold">สถานะระบบ</span>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input system-toggle" type="checkbox" id="toggleM4" style="width: 3em; height: 1.5em; cursor: pointer;">
                                        <label class="form-check-label fw-bold ms-2" id="toggleM4Label" for="toggleM4">เปิดรับสมัคร</label>
                                    </div>
                                </div>
                                <div class="mb-0">
                                    <label class="form-label text-muted small">ข้อความเมื่อปิดระบบ</label>
                                    <textarea class="form-control" id="closeMsgM4" rows="2" placeholder="ข้อความแจ้งเมื่อปิดรับสมัคร..."></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- ม.4 พิเศษ Toggle -->
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-star me-2 text-warning"></i>ม.4 ความสามารถพิเศษ</h6>
                            </div>
                            <div class="card-body p-4">
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <span class="fw-semibold">สถานะระบบ</span>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input system-toggle" type="checkbox" id="toggleM4Talent" style="width: 3em; height: 1.5em; cursor: pointer;">
                                        <label class="form-check-label fw-bold ms-2" id="toggleM4TalentLabel" for="toggleM4Talent">เปิดรับสมัคร</label>
                                    </div>
                                </div>
                                <div class="mb-0">
                                    <label class="form-label text-muted small">ข้อความเมื่อปิดระบบ</label>
                                    <textarea class="form-control" id="closeMsgM4Talent" rows="2" placeholder="ข้อความแจ้งเมื่อปิดรับสมัคร..."></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- ข้อความประกาศ -->
                <div class="row g-4 mt-0">
                    <div class="col-12">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-bullhorn me-2 text-warning"></i>ข้อความประกาศ (แสดงหน้าหลัก)</h6>
                            </div>
                            <div class="card-body p-4">
                                <label class="form-label text-muted small">ข้อความจะแสดงเป็นแถบเลื่อนหน้าหลัก (เว้นว่างเพื่อไม่แสดง)</label>
                                <textarea class="form-control" id="announcementText" rows="3" placeholder="เช่น โรงเรียนหัวหินเปิดรับสมัครนักเรียน ม.1 และ ม.4 ..."></textarea>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-center mt-4">
                    <button class="btn btn-primary px-4 py-2 fw-bold" id="saveSettingsBtn">
                        <i class="fas fa-save me-2"></i> บันทึกการตั้งค่า
                    </button>
                    <span class="ms-3 text-success fw-bold hidden" id="settingsSaveMsg"><i class="fas fa-check-circle me-1"></i> บันทึกเรียบร้อย</span>
                </div>

                <!-- ตั้งค่ารหัสผ่าน -->
                <div class="row g-4 mt-0">
                    <div class="col-12">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold"><i class="fas fa-key me-2 text-info"></i>เปลี่ยนรหัสผ่านผู้ดูแล</h6>
                            </div>
                            <div class="card-body p-4">
                                <div class="row g-3">
                                    <div class="col-md-4">
                                        <label class="form-label text-muted small">รหัสผ่านปัจจุบัน</label>
                                        <input type="password" class="form-control" id="currentPassword" placeholder="กรอกรหัสผ่านปัจจุบัน" autocomplete="current-password">
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label text-muted small">รหัสผ่านใหม่</label>
                                        <input type="password" class="form-control" id="newPassword" placeholder="กรอกรหัสผ่านใหม่ (อย่างน้อย 4 ตัว)" autocomplete="new-password">
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label text-muted small">ยืนยันรหัสผ่านใหม่</label>
                                        <input type="password" class="form-control" id="confirmPassword" placeholder="กรอกรหัสผ่านใหม่อีกครั้ง" autocomplete="new-password">
                                    </div>
                                </div>
                                <div class="mt-3">
                                    <button class="btn btn-info text-white fw-bold" id="changePasswordBtn">
                                        <i class="fas fa-key me-2"></i> เปลี่ยนรหัสผ่าน
                                    </button>
                                    <span class="ms-3 text-success fw-bold hidden" id="passwordSaveMsg"><i class="fas fa-check-circle me-1"></i> เปลี่ยนรหัสผ่านเรียบร้อย</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ลบข้อมูลทั้งหมด -->
                <div class="row g-4 mt-0">
                    <div class="col-12">
                        <div class="card border-0 shadow-sm border-danger">
                            <div class="card-header bg-white border-bottom py-3">
                                <h6 class="mb-0 fw-bold text-danger"><i class="fas fa-exclamation-triangle me-2"></i>เขตอันตราย — ลบข้อมูล</h6>
                            </div>
                            <div class="card-body p-4">
                                <p class="text-muted small mb-3">การลบข้อมูลจะไม่สามารถกู้คืนได้ กรุณาดาวน์โหลด Excel ก่อนลบ</p>
                                <div class="d-flex flex-wrap gap-2">
                                    <button class="btn btn-outline-danger fw-bold" id="deleteAllM1Btn">
                                        <i class="fas fa-trash-alt me-1"></i> ลบข้อมูล ม.1 ทั้งหมด
                                    </button>
                                    <button class="btn btn-outline-danger fw-bold" id="deleteAllM4Btn">
                                        <i class="fas fa-trash-alt me-1"></i> ลบข้อมูล ม.4 ทั้งหมด
                                    </button>
                                    <button class="btn btn-danger fw-bold" id="deleteAllBtn">
                                        <i class="fas fa-trash-alt me-1"></i> ลบข้อมูลทั้งหมด
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Edit Modal -->
    <div class="modal fade" id="editModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header" style="background: var(--primary); color: white;">
                    <h5 class="modal-title">
                        <i class="fas fa-edit me-2"></i> แก้ไขข้อมูลผู้สมัคร
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <input type="hidden" id="editId">
                    <div class="row g-3">
                        <div class="col-md-3">
                            <label class="form-label fw-bold">คำนำหน้า</label>
                            <select class="form-select" id="editPrefix">
                                <option value="เด็กชาย">เด็กชาย</option>
                                <option value="เด็กหญิง">เด็กหญิง</option>
                                <option value="นาย">นาย</option>
                                <option value="นางสาว">นางสาว</option>
                            </select>
                        </div>
                        <div class="col-md-4">
                            <label class="form-label fw-bold">ชื่อ</label>
                            <input type="text" class="form-control" id="editFirstName">
                        </div>
                        <div class="col-md-5">
                            <label class="form-label fw-bold">นามสกุล</label>
                            <input type="text" class="form-control" id="editLastName">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-bold">เลขประจำตัวประชาชน</label>
                            <input type="text" class="form-control" id="editNationalId" maxlength="13">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label fw-bold">วันเกิด</label>
                            <input type="date" class="form-control" id="editDob">
                        </div>
                        <div class="col-md-4">
                            <label class="form-label fw-bold">ศาสนา</label>
                            <input type="text" class="form-control" id="editReligion">
                        </div>
                        <div class="col-md-4">
                            <label class="form-label fw-bold">สัญชาติ</label>
                            <input type="text" class="form-control" id="editNationality">
                        </div>
                        <div class="col-md-4">
                            <label class="form-label fw-bold">เบอร์โทรศัพท์</label>
                            <input type="text" class="form-control" id="editPhone" maxlength="10">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">บ้านเลขที่</label>
                            <input type="text" class="form-control" id="editHouseNumber">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">หมู่ที่</label>
                            <input type="text" class="form-control" id="editVillageNo">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">ซอย</label>
                            <input type="text" class="form-control" id="editSoi">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">ถนน</label>
                            <input type="text" class="form-control" id="editRoad">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">ตำบล</label>
                            <input type="text" class="form-control" id="editSubDistrict">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">อำเภอ</label>
                            <input type="text" class="form-control" id="editDistrict">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">จังหวัด</label>
                            <input type="text" class="form-control" id="editProvince">
                        </div>
                        <div class="col-md-3">
                            <label class="form-label fw-bold">รหัสไปรษณีย์</label>
                            <input type="text" class="form-control" id="editPostalCode" maxlength="5">
                        </div>
                        <div class="col-md-6" id="editMoveInDateGroup">
                            <label class="form-label fw-bold">วันที่ย้ายเข้า</label>
                            <input type="date" class="form-control" id="editMoveInDate">
                        </div>
                        <div class="col-md-6" id="editAdmissionTypeGroup">
                            <label class="form-label fw-bold">ประเภทการสมัคร</label>
                            <input type="text" class="form-control" id="editAdmissionType" readonly>
                        </div>
                        <div class="col-md-4 hidden" id="editTalentGroup">
                            <label class="form-label fw-bold">ความสามารถพิเศษ</label>
                            <select class="form-select" id="editTalentType">
                                <option value="">-- ไม่ระบุ --</option>
                                <option value="ดนตรีไทย">ด้านดนตรีไทย</option>
                                <option value="ดนตรีสากล">ด้านดนตรีสากล</option>
                                <option value="ทัศนศิลป์">ด้านทัศนศิลป์</option>
                            </select>
                        </div>
                        <div class="col-md-4 hidden" id="editStudyPlanGroup">
                            <label class="form-label fw-bold">แผนการเรียน</label>
                            <select class="form-select" id="editStudyPlan">
                                <option value="">-- ไม่ระบุ --</option>
                                <option value="วิทยาศาสตร์-คณิตศาสตร์">วิทยาศาสตร์-คณิตศาสตร์</option>
                                <option value="ภาษาอังกฤษ-คณิตศาสตร์">ภาษาอังกฤษ-คณิตศาสตร์</option>
                                <option value="ภาษาอังกฤษ-ภาษาจีน">ภาษาอังกฤษ-ภาษาจีน</option>
                                <option value="ภาษาอังกฤษ-ภาษาญี่ปุ่น">ภาษาอังกฤษ-ภาษาญี่ปุ่น</option>
                                <option value="ศิลป์-ภาษาอังกฤษ">ศิลป์-ภาษาอังกฤษ</option>
                                <option value="ศิลป์-การงานอาชีพ">ศิลป์-การงานอาชีพ</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        <i class="fas fa-times me-1"></i> ยกเลิก
                    </button>
                    <button type="button" class="btn btn-primary" id="saveEditBtn">
                        <i class="fas fa-save me-1"></i> บันทึกการแก้ไข
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div class="modal fade" id="deleteConfirmModal" tabindex="-1">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header bg-danger text-white">
                    <h5 class="modal-title">
                        <i class="fas fa-exclamation-triangle me-2"></i> ยืนยันการลบ
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <p id="deleteConfirmText" class="mb-3"></p>
                    <div id="deleteConfirmInputGroup" class="hidden">
                        <label class="form-label fw-bold text-danger">พิมพ์ "ยืนยันลบ" เพื่อดำเนินการ</label>
                        <input type="text" class="form-control" id="deleteConfirmInput" placeholder="ยืนยันลบ">
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">ยกเลิก</button>
                    <button type="button" class="btn btn-danger" id="confirmDeleteBtn">
                        <i class="fas fa-trash-alt me-1"></i> ลบข้อมูล
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Detail Modal -->
    <div class="modal fade" id="detailModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header" style="background: var(--primary); color: white;">
                    <h5 class="modal-title">
                        <i class="fas fa-user-circle me-2"></i> รายละเอียดผู้สมัคร
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4" id="detailContent">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        <i class="fas fa-times me-1"></i> ปิด
                    </button>
                    <button type="button" class="btn btn-primary" onclick="window.print()">
                        <i class="fas fa-print me-1"></i> พิมพ์
                    </button>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.sheetjs.com/xlsx-0.20.1/package/dist/xlsx.full.min.js"></script>
    <script src="js/admin.js"></script>
</body>
</html>
