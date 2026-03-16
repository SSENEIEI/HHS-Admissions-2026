/**
 * form.js — Application Form Logic
 * Handles validation, address cascading, age/admission calculation
 */
(function () {
    'use strict';

    // --- Grade Level from URL ---
    const params = new URLSearchParams(window.location.search);
    const grade = params.get('grade');
    const round = params.get('round') || 'normal';

    if (!grade || !['m1', 'm4'].includes(grade)) {
        window.location.href = 'index.php';
        return;
    }
    if (!['normal', 'talent'].includes(round)) {
        window.location.href = 'index.php';
        return;
    }

    document.getElementById('gradeLevel').value = grade;
    const roundLabel = round === 'talent' ? 'ความสามารถพิเศษ' : 'ปกติ';
    document.getElementById('admissionRound').value = roundLabel;

    const gradeLabel = grade === 'm1' ? 'มัธยมศึกษาปีที่ 1' : 'มัธยมศึกษาปีที่ 4';
    document.getElementById('gradeText').textContent = gradeLabel + ' (รอบ' + roundLabel + ')';

    // Show talent section for talent round
    if (round === 'talent') {
        document.getElementById('talentSection').classList.remove('hidden');
        document.getElementById('talentType').setAttribute('required', '');
    }

    // Show study plan section for ม.4
    if (grade === 'm4') {
        document.getElementById('studyPlanSection').classList.remove('hidden');
        document.getElementById('studyPlan').setAttribute('required', '');

        // ม.4 ไม่ต้องกรอกวันที่ย้ายเข้า, ระยะเวลาอยู่อาศัย, ประเภทการสมัคร
        document.getElementById('moveInDateGroup').classList.add('hidden');
        document.getElementById('residenceDurationGroup').classList.add('hidden');
        document.getElementById('admissionTypeSection').classList.add('hidden');
        // Remove required from move-in date and address selects
        ['province', 'district', 'subDistrict', 'moveInDate'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.removeAttribute('required');
        });
        document.getElementById('admissionType').value = 'นอกเขตบริการ';
    }

    // --- Check system status ---
    (async function checkSystemStatus() {
        try {
            const res = await fetch('api/settings.php');
            const result = await res.json();
            if (result.success) {
                const suffix = round === 'talent' ? '_talent' : '';
                const key = 'system_open_' + grade + suffix;
                const msgKey = 'close_message_' + grade + suffix;
                if (result.settings[key] === '0') {
                    const msg = result.settings[msgKey] || 'ระบบปิดรับสมัครแล้ว';
                    document.querySelector('main').innerHTML = `
                        <div class="container py-5">
                            <div class="card-section text-center py-5">
                                <i class="fas fa-lock" style="font-size: 4rem; color: var(--gray-400); margin-bottom: 1rem;"></i>
                                <h3 class="fw-bold mb-3" style="color: var(--primary-dark);">ปิดรับสมัครแล้ว</h3>
                                <p class="text-muted mb-4" style="font-size: 1.1rem;">${msg}</p>
                                <a href="index.php" class="btn btn-primary">
                                    <i class="fas fa-arrow-left me-2"></i> กลับหน้าหลัก
                                </a>
                            </div>
                        </div>
                    `;
                }
            }
        } catch (e) { /* allow form to work if settings unreachable */ }
    })();

    // --- Populate Province Dropdown ---
    const provinceSelect = document.getElementById('province');
    const districtSelect = document.getElementById('district');
    const subDistrictSelect = document.getElementById('subDistrict');
    const postalCodeInput = document.getElementById('postalCode');

    THAI_ADDRESSES.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.name;
        opt.textContent = p.name;
        provinceSelect.appendChild(opt);
    });

    // --- Cascading Dropdowns ---
    provinceSelect.addEventListener('change', function () {
        const districts = getDistricts(this.value);
        districtSelect.innerHTML = '<option value="">-- เลือกอำเภอ --</option>';
        subDistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
        postalCodeInput.value = '';

        if (districts.length > 0) {
            districtSelect.disabled = false;
            districts.forEach(d => {
                const opt = document.createElement('option');
                opt.value = d.name;
                opt.textContent = d.name;
                districtSelect.appendChild(opt);
            });
        } else {
            districtSelect.disabled = true;
        }
        subDistrictSelect.disabled = true;
        updateAdmissionType();
    });

    districtSelect.addEventListener('change', function () {
        const subDistricts = getSubDistricts(provinceSelect.value, this.value);
        subDistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
        postalCodeInput.value = '';

        if (subDistricts.length > 0) {
            subDistrictSelect.disabled = false;
            subDistricts.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.name;
                opt.textContent = s.name;
                subDistrictSelect.appendChild(opt);
            });
        } else {
            subDistrictSelect.disabled = true;
        }
        updateAdmissionType();
    });

    subDistrictSelect.addEventListener('change', function () {
        const zip = getPostalCode(provinceSelect.value, districtSelect.value, this.value);
        postalCodeInput.value = zip;
        updateAdmissionType();
    });

    // --- Date of Birth → Age ---
    const dobInput = document.getElementById('dob');
    const ageInput = document.getElementById('age');

    dobInput.addEventListener('change', function () {
        if (!this.value) {
            ageInput.value = '';
            return;
        }
        const age = calculateAge(this.value);
        ageInput.value = age >= 0 ? age + ' ปี' : '';
    });

    function calculateAge(dobStr) {
        const dob = new Date(dobStr + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        return age;
    }

    // --- Move-in Date → Residence Duration ---
    const moveInInput = document.getElementById('moveInDate');
    const durationInput = document.getElementById('residenceDuration');

    moveInInput.addEventListener('change', function () {
        updateResidenceDuration();
        updateAdmissionType();
    });

    function updateResidenceDuration() {
        const moveInVal = moveInInput.value;
        if (!moveInVal) {
            durationInput.value = '';
            return;
        }
        const moveIn = new Date(moveInVal + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (moveIn > today) {
            durationInput.value = 'วันที่ไม่ถูกต้อง';
            return;
        }

        let years = today.getFullYear() - moveIn.getFullYear();
        let months = today.getMonth() - moveIn.getMonth();
        let days = today.getDate() - moveIn.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        let parts = [];
        if (years > 0) parts.push(years + ' ปี');
        if (months > 0) parts.push(months + ' เดือน');
        if (days > 0) parts.push(days + ' วัน');
        durationInput.value = parts.length > 0 ? parts.join(' ') : '0 วัน';
    }

    // --- Admission Type Auto-Calculation ---
    function updateAdmissionType() {
        const province = provinceSelect.value;
        const district = districtSelect.value;
        const subDistrict = subDistrictSelect.value;
        const moveInDate = moveInInput.value;

        const type = determineAdmissionType(province, district, subDistrict, moveInDate);
        document.getElementById('admissionType').value = type;

        const cardIn = document.getElementById('statusInZone');
        const cardOut = document.getElementById('statusOutZone');

        // Reset both
        cardIn.className = 'admission-status-card w-100';
        cardOut.className = 'admission-status-card w-100';

        if (!province || !district || !subDistrict || !moveInDate) {
            cardIn.classList.add('pending');
            cardOut.classList.add('pending');
            return;
        }

        if (type === 'ในเขตบริการ') {
            cardIn.classList.add('in-zone');
            cardOut.classList.add('pending');
        } else {
            cardIn.classList.add('pending');
            cardOut.classList.add('out-zone');
        }
    }

    // --- National ID Formatting ---
    const nidInput = document.getElementById('nationalId');
    nidInput.addEventListener('input', function () {
        let raw = this.value.replace(/\D/g, '').slice(0, 13);
        let formatted = '';
        if (raw.length > 0) formatted += raw[0];
        if (raw.length > 1) formatted += '-' + raw.slice(1, 5);
        if (raw.length > 5) formatted += '-' + raw.slice(5, 10);
        if (raw.length > 10) formatted += '-' + raw.slice(10, 12);
        if (raw.length > 12) formatted += '-' + raw[12];
        this.value = formatted;
    });

    // --- Phone Formatting ---
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function () {
        let raw = this.value.replace(/\D/g, '').slice(0, 10);
        let formatted = '';
        if (raw.length > 0) formatted += raw.slice(0, 3);
        if (raw.length > 3) formatted += '-' + raw.slice(3, 6);
        if (raw.length > 6) formatted += '-' + raw.slice(6, 10);
        this.value = formatted;
    });

    // --- Validate National ID ---
    function validateNationalId(formatted) {
        const raw = formatted.replace(/\D/g, '');
        if (raw.length !== 13) return false;
        let sum = 0;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(raw[i]) * (13 - i);
        }
        const check = (11 - (sum % 11)) % 10;
        return check === parseInt(raw[12]);
    }

    // --- Validate Phone ---
    function validatePhone(formatted) {
        const raw = formatted.replace(/\D/g, '');
        return /^0\d{8,9}$/.test(raw);
    }

    // --- Form Submission ---
    const form = document.getElementById('admissionForm');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Clear previous validation
        form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

        let isValid = true;

        // Required field checks
        const requiredFields = [
            { id: 'prefix', type: 'select' },
            { id: 'firstName', type: 'text' },
            { id: 'lastName', type: 'text' },
            { id: 'nationalId', type: 'text' },
            { id: 'dob', type: 'date' },
            { id: 'phone', type: 'text' }
        ];

        // Address fields required only for ม.1
        if (grade === 'm1') {
            requiredFields.push(
                { id: 'province', type: 'select' },
                { id: 'district', type: 'select' },
                { id: 'subDistrict', type: 'select' },
                { id: 'moveInDate', type: 'date' }
            );
        }

        // Talent type required for talent round
        if (round === 'talent') {
            requiredFields.push({ id: 'talentType', type: 'select' });
        }

        // Study plan required for ม.4
        if (grade === 'm4') {
            requiredFields.push({ id: 'studyPlan', type: 'select' });
        }

        requiredFields.forEach(f => {
            const el = document.getElementById(f.id);
            if (!el.value || el.value.trim() === '') {
                el.classList.add('is-invalid');
                isValid = false;
            }
        });

        // Validate national ID
        const nidField = document.getElementById('nationalId');
        if (nidField.value && !validateNationalId(nidField.value)) {
            nidField.classList.add('is-invalid');
            document.getElementById('nidError').textContent =
                'เลขประจำตัวประชาชนไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
            isValid = false;
        }

        // Validate phone
        const phoneField = document.getElementById('phone');
        if (phoneField.value && !validatePhone(phoneField.value)) {
            phoneField.classList.add('is-invalid');
            document.getElementById('phoneError').textContent =
                'กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (เช่น 08X-XXX-XXXX)';
            isValid = false;
        }

        // Validate move-in date is not in the future (ม.1 only)
        if (grade === 'm1') {
            const moveInVal = moveInInput.value;
            if (moveInVal) {
                const moveInDate = new Date(moveInVal + 'T00:00:00');
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (moveInDate > today) {
                    moveInInput.classList.add('is-invalid');
                    isValid = false;
                }
            }
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = form.querySelector('.is-invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Prepare data
        const payload = {
            grade_level: document.getElementById('gradeLevel').value,
            admission_round: document.getElementById('admissionRound').value,
            talent_type: document.getElementById('talentType') ? document.getElementById('talentType').value : '',
            study_plan: document.getElementById('studyPlan') ? document.getElementById('studyPlan').value : '',
            prefix: document.getElementById('prefix').value,
            first_name: document.getElementById('firstName').value.trim(),
            last_name: document.getElementById('lastName').value.trim(),
            national_id: nidInput.value.replace(/\D/g, ''),
            date_of_birth: document.getElementById('dob').value,
            religion: document.getElementById('religion').value,
            nationality: document.getElementById('nationality').value,
            house_number: document.getElementById('houseNumber').value.trim(),
            village_no: document.getElementById('villageNo').value.trim(),
            soi: document.getElementById('soi').value.trim(),
            road: document.getElementById('road').value.trim(),
            province: provinceSelect.value,
            district: districtSelect.value,
            sub_district: subDistrictSelect.value,
            postal_code: postalCodeInput.value,
            move_in_date: moveInInput.value,
            phone: phoneInput.value.replace(/\D/g, ''),
            admission_type: document.getElementById('admissionType').value
        };

        // Submit
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> กำลังบันทึก...';

        try {
            const res = await fetch('api/submit.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await res.json();

            if (result.success) {
                document.getElementById('successAppNo').textContent = result.application_no;
                document.getElementById('successOverlay').classList.remove('hidden');
                form.reset();
            } else {
                alert('เกิดข้อผิดพลาด: ' + (result.error || 'ไม่สามารถบันทึกข้อมูลได้'));
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองอีกครั้ง');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i> ยืนยันการสมัคร';
        }
    });

    // Remove invalid class on input
    form.addEventListener('input', function (e) {
        if (e.target.classList.contains('is-invalid')) {
            e.target.classList.remove('is-invalid');
        }
    });
    form.addEventListener('change', function (e) {
        if (e.target.classList.contains('is-invalid')) {
            e.target.classList.remove('is-invalid');
        }
    });
})();
