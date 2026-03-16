<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ใบสมัครนักเรียน — โรงเรียนหัวหิน ปีการศึกษา 2569</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
</head>
<body>
    <!-- Page Header -->
    <header class="page-header">
        <div class="container">
            <div class="d-flex align-items-center">
                <img src="logo.png" alt="Logo" class="school-logo-sm" onerror="this.style.display='none';">
                <div>
                    <h1>ใบสมัครนักเรียน โรงเรียนหัวหิน</h1>
                    <div class="badge-grade" id="gradeBadge">
                        <i class="fas fa-graduation-cap me-1"></i>
                        <span id="gradeText">มัธยมศึกษาปีที่ 1</span>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <main class="container py-4">
        <div class="form-container">
            <!-- Back link -->
            <div class="mb-3">
                <a href="index.php" class="text-muted" style="font-size: 0.9rem;">
                    <i class="fas fa-arrow-left me-1"></i> กลับหน้าเลือกระดับชั้น
                </a>
            </div>

            <form id="admissionForm" novalidate>
                <input type="hidden" id="gradeLevel" name="grade_level" value="m1">
                <input type="hidden" id="admissionRound" name="admission_round" value="ปกติ">

                <!-- Talent Type Section (shown only for talent round) -->
                <div class="form-section hidden" id="talentSection">
                    <div class="form-section-title">
                        <i class="fas fa-star"></i> ความสามารถพิเศษ
                    </div>
                    <p class="text-muted mb-3" style="font-size: 0.88rem;">
                        <i class="fas fa-info-circle me-1"></i>
                        กรุณาเลือกด้านความสามารถพิเศษที่ต้องการสมัคร
                    </p>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label" for="talentType">ด้านความสามารถพิเศษ <span class="required">*</span></label>
                            <select class="form-select" id="talentType" name="talent_type">
                                <option value="">-- เลือกด้านความสามารถพิเศษ --</option>
                                <option value="ดนตรีไทย">ด้านดนตรีไทย</option>
                                <option value="ดนตรีสากล">ด้านดนตรีสากล</option>
                                <option value="ทัศนศิลป์">ด้านทัศนศิลป์</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกด้านความสามารถพิเศษ</div>
                        </div>
                    </div>
                </div>

                <!-- Study Plan Section (shown only for ม.4) -->
                <div class="form-section hidden" id="studyPlanSection">
                    <div class="form-section-title">
                        <i class="fas fa-book"></i> แผนการเรียน
                    </div>
                    <p class="text-muted mb-3" style="font-size: 0.88rem;">
                        <i class="fas fa-info-circle me-1"></i>
                        กรุณาเลือกแผนการเรียนที่ต้องการ (เฉพาะ ม.4)
                    </p>
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label" for="studyPlan">แผนการเรียน <span class="required">*</span></label>
                            <select class="form-select" id="studyPlan" name="study_plan">
                                <option value="">-- เลือกแผนการเรียน --</option>
                                <option value="วิทยาศาสตร์-คณิตศาสตร์">วิทยาศาสตร์-คณิตศาสตร์</option>
                                <option value="ภาษาอังกฤษ-คณิตศาสตร์">ภาษาอังกฤษ-คณิตศาสตร์</option>
                                <option value="ภาษาอังกฤษ-ภาษาจีน">ภาษาอังกฤษ-ภาษาจีน</option>
                                <option value="ภาษาอังกฤษ-ภาษาญี่ปุ่น">ภาษาอังกฤษ-ภาษาญี่ปุ่น</option>
                                <option value="ศิลป์-ภาษาอังกฤษ">ศิลป์-ภาษาอังกฤษ</option>
                                <option value="ศิลป์-การงานอาชีพ">ศิลป์-การงานอาชีพ</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกแผนการเรียน</div>
                        </div>
                    </div>
                </div>

                <!-- Section 1: Personal Info -->
                <div class="form-section">
                    <div class="form-section-title">
                        <i class="fas fa-user"></i> ข้อมูลนักเรียน
                    </div>

                    <div class="row g-3">
                        <!-- Prefix -->
                        <div class="col-md-3">
                            <label class="form-label" for="prefix">คำนำหน้า <span class="required">*</span></label>
                            <select class="form-select" id="prefix" name="prefix" required>
                                <option value="">-- เลือก --</option>
                                <option value="เด็กชาย">เด็กชาย</option>
                                <option value="เด็กหญิง">เด็กหญิง</option>
                                <option value="นาย">นาย</option>
                                <option value="นางสาว">นางสาว</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกคำนำหน้า</div>
                        </div>

                        <!-- First Name -->
                        <div class="col-md-4">
                            <label class="form-label" for="firstName">ชื่อ <span class="required">*</span></label>
                            <input type="text" class="form-control" id="firstName" name="first_name" placeholder="กรอกชื่อ" required>
                            <div class="invalid-feedback">กรุณากรอกชื่อ</div>
                        </div>

                        <!-- Last Name -->
                        <div class="col-md-5">
                            <label class="form-label" for="lastName">นามสกุล <span class="required">*</span></label>
                            <input type="text" class="form-control" id="lastName" name="last_name" placeholder="กรอกนามสกุล" required>
                            <div class="invalid-feedback">กรุณากรอกนามสกุล</div>
                        </div>

                        <!-- National ID -->
                        <div class="col-md-5">
                            <label class="form-label" for="nationalId">เลขประจำตัวประชาชน <span class="required">*</span></label>
                            <input type="text" class="form-control" id="nationalId" name="national_id"
                                   placeholder="X-XXXX-XXXXX-XX-X" maxlength="17" required
                                   inputmode="numeric" autocomplete="off">
                            <div class="invalid-feedback" id="nidError">กรุณากรอกเลขประจำตัวประชาชน 13 หลัก</div>
                        </div>

                        <!-- Date of Birth -->
                        <div class="col-md-4">
                            <label class="form-label" for="dob">วัน เดือน ปีเกิด <span class="required">*</span></label>
                            <input type="date" class="form-control" id="dob" name="date_of_birth" required>
                            <div class="invalid-feedback">กรุณาเลือกวันเกิด</div>
                        </div>

                        <!-- Age (auto) -->
                        <div class="col-md-3">
                            <label class="form-label" for="age">อายุ (ปี)</label>
                            <input type="text" class="form-control" id="age" readonly placeholder="คำนวณอัตโนมัติ">
                        </div>

                        <!-- Religion -->
                        <div class="col-md-4">
                            <label class="form-label" for="religion">ศาสนา</label>
                            <select class="form-select" id="religion" name="religion">
                                <option value="">-- เลือก --</option>
                                <option value="พุทธ" selected>พุทธ</option>
                                <option value="อิสลาม">อิสลาม</option>
                                <option value="คริสต์">คริสต์</option>
                                <option value="ฮินดู">ฮินดู</option>
                                <option value="ซิกข์">ซิกข์</option>
                                <option value="อื่นๆ">อื่นๆ</option>
                            </select>
                        </div>

                        <!-- Nationality -->
                        <div class="col-md-4">
                            <label class="form-label" for="nationality">สัญชาติ</label>
                            <select class="form-select" id="nationality" name="nationality">
                                <option value="ไทย" selected>ไทย</option>
                                <option value="ลาว">ลาว</option>
                                <option value="เมียนมา">เมียนมา</option>
                                <option value="กัมพูชา">กัมพูชา</option>
                                <option value="จีน">จีน</option>
                                <option value="อื่นๆ">อื่นๆ</option>
                            </select>
                        </div>

                        <!-- Phone -->
                        <div class="col-md-4">
                            <label class="form-label" for="phone">เบอร์โทรศัพท์ <span class="required">*</span></label>
                            <input type="tel" class="form-control" id="phone" name="phone"
                                   placeholder="0XX-XXX-XXXX" maxlength="12" required
                                   inputmode="tel">
                            <div class="invalid-feedback" id="phoneError">กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง</div>
                        </div>
                    </div>
                </div>

                <!-- Section 2: Address -->
                <div class="form-section" id="addressSection">
                    <div class="form-section-title">
                        <i class="fas fa-map-marker-alt"></i> ที่อยู่ปัจจุบันตามทะเบียนบ้าน
                    </div>

                    <div class="row g-3">
                        <!-- House Number -->
                        <div class="col-md-3">
                            <label class="form-label" for="houseNumber">บ้านเลขที่</label>
                            <input type="text" class="form-control" id="houseNumber" name="house_number" placeholder="เช่น 123/4">
                        </div>

                        <!-- Village No. -->
                        <div class="col-md-2">
                            <label class="form-label" for="villageNo">หมู่ที่</label>
                            <input type="text" class="form-control" id="villageNo" name="village_no" placeholder="เช่น 5">
                        </div>

                        <!-- Soi -->
                        <div class="col-md-3">
                            <label class="form-label" for="soi">ซอย</label>
                            <input type="text" class="form-control" id="soi" name="soi" placeholder="ซอย">
                        </div>

                        <!-- Road -->
                        <div class="col-md-4">
                            <label class="form-label" for="road">ถนน</label>
                            <input type="text" class="form-control" id="road" name="road" placeholder="ถนน">
                        </div>

                        <!-- Province -->
                        <div class="col-md-4">
                            <label class="form-label" for="province">จังหวัด <span class="required">*</span></label>
                            <select class="form-select" id="province" name="province" required>
                                <option value="">-- เลือกจังหวัด --</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกจังหวัด</div>
                        </div>

                        <!-- District -->
                        <div class="col-md-4">
                            <label class="form-label" for="district">อำเภอ/เขต <span class="required">*</span></label>
                            <select class="form-select" id="district" name="district" required disabled>
                                <option value="">-- เลือกอำเภอ --</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกอำเภอ</div>
                        </div>

                        <!-- Sub-district -->
                        <div class="col-md-4">
                            <label class="form-label" for="subDistrict">ตำบล/แขวง <span class="required">*</span></label>
                            <select class="form-select" id="subDistrict" name="sub_district" required disabled>
                                <option value="">-- เลือกตำบล --</option>
                            </select>
                            <div class="invalid-feedback">กรุณาเลือกตำบล</div>
                        </div>

                        <!-- Postal Code -->
                        <div class="col-md-3">
                            <label class="form-label" for="postalCode">รหัสไปรษณีย์</label>
                            <input type="text" class="form-control" id="postalCode" name="postal_code"
                                   readonly placeholder="อัตโนมัติ">
                        </div>

                        <!-- Move-in Date -->
                        <div class="col-md-5" id="moveInDateGroup">
                            <label class="form-label" for="moveInDate">วันที่ย้ายเข้าตามทะเบียนบ้าน <span class="required">*</span></label>
                            <input type="date" class="form-control" id="moveInDate" name="move_in_date" required>
                            <div class="invalid-feedback">กรุณาเลือกวันที่ย้ายเข้า</div>
                        </div>

                        <!-- Duration display -->
                        <div class="col-md-4" id="residenceDurationGroup">
                            <label class="form-label">ระยะเวลาอยู่อาศัย</label>
                            <input type="text" class="form-control" id="residenceDuration" readonly placeholder="คำนวณอัตโนมัติ">
                        </div>
                    </div>
                </div>

                <!-- Section 3: Admission Type (auto) -->
                <div class="form-section" id="admissionTypeSection">
                    <div class="form-section-title">
                        <i class="fas fa-clipboard-check"></i> ประเภทการสมัคร
                    </div>
                    <p class="text-muted mb-3" style="font-size: 0.88rem;">
                        <i class="fas fa-info-circle me-1"></i>
                        ระบบจะคำนวณประเภทการสมัครอัตโนมัติจากที่อยู่และระยะเวลาที่ย้ายเข้า
                    </p>
                    <input type="hidden" id="admissionType" name="admission_type" value="">

                    <div class="row g-3 align-items-stretch">
                        <div class="col-md-6 d-flex">
                            <div class="admission-status-card pending w-100" id="statusInZone">
                                <i class="fas fa-map-marker-alt"></i>
                                <span class="status-label">นักเรียนในเขตบริการ</span>
                                <span class="status-desc">ตำบล: หัวหิน, หินเหล็กไฟ, ทับใต้, หนองแก<br>ย้ายเข้า &gt; 2 ปี</span>
                            </div>
                        </div>
                        <div class="col-md-6 d-flex">
                            <div class="admission-status-card pending w-100" id="statusOutZone">
                                <i class="fas fa-map-pin"></i>
                                <span class="status-label">นักเรียนนอกเขตบริการ</span>
                                <span class="status-desc">ไม่เข้าเงื่อนไขเขตบริการ</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Submit -->
                <div class="text-center py-3">
                    <button type="submit" class="btn btn-submit" id="submitBtn">
                        <i class="fas fa-paper-plane me-2"></i> ยืนยันการสมัคร
                    </button>
                </div>
            </form>
        </div>
    </main>

    <!-- Success Modal -->
    <div class="success-overlay hidden" id="successOverlay">
        <div class="success-card">
            <div class="icon-circle">
                <i class="fas fa-check"></i>
            </div>
            <h3>ลงทะเบียนสำเร็จ!</h3>
            <p class="text-muted">ใบสมัครของคุณได้รับการบันทึกเรียบร้อยแล้ว</p>
            <div class="app-no" id="successAppNo">-</div>
            <p class="text-muted mt-2" style="font-size: 0.85rem;">กรุณาจดหมายเลขสมัครเพื่อใช้อ้างอิง</p>
            <a href="index.php" class="btn btn-primary mt-3">
                <i class="fas fa-home me-1"></i> กลับหน้าหลัก
            </a>
        </div>
    </div>

    <!-- Footer -->
    <footer class="main-footer">
        <div class="container text-center">
            <p class="mb-0">&copy; 2569 โรงเรียนหัวหิน — ระบบรับสมัครนักเรียน</p>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="js/thai-address.js"></script>
    <script src="js/form.js"></script>
</body>
</html>
