/**
 * admin.js — Admin Panel Logic
 * Handles login, data fetching, table rendering, search, detail modal, Excel export
 */
(function () {
    'use strict';

    const API_BASE = 'api/';
    let currentGrade = 'm1';
    let currentRound = 'ปกติ';
    let allApplicants = [];
    let currentView = 'data'; // 'data' or 'settings'

    // --- DOM Elements ---
    const loginOverlay = document.getElementById('loginOverlay');
    const dashboard = document.getElementById('adminDashboard');
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const searchInput = document.getElementById('searchInput');
    const tableBody = document.getElementById('tableBody');
    const emptyState = document.getElementById('emptyState');
    const exportBtn = document.getElementById('exportBtn');
    const settingsPanel = document.getElementById('settingsPanel');
    const dataPanel = document.getElementById('dataPanel');

    // --- Login ---
    loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        loginError.style.display = 'none';

        const username = document.getElementById('loginUser').value.trim();
        const password = document.getElementById('loginPass').value;

        if (!username || !password) {
            showLoginError('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
            return;
        }

        loginBtn.disabled = true;
        loginBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> กำลังเข้าสู่ระบบ...';

        try {
            const res = await fetch(API_BASE + 'login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });

            const result = await res.json();

            if (result.success) {
                loginOverlay.classList.add('hidden');
                dashboard.classList.remove('hidden');
                loadData(currentGrade, currentRound);
            } else {
                showLoginError(result.error || 'เข้าสู่ระบบไม่สำเร็จ');
            }
        } catch (err) {
            showLoginError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        } finally {
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i> เข้าสู่ระบบ';
        }
    });

    function showLoginError(msg) {
        loginError.textContent = msg;
        loginError.style.display = 'block';
    }

    // --- Logout ---
    logoutBtn.addEventListener('click', function () {
        dashboard.classList.add('hidden');
        loginOverlay.classList.remove('hidden');
        loginForm.reset();
        loginError.style.display = 'none';
        allApplicants = [];
    });

    // --- Tab Switching ---
    const gradeTabBtns = document.querySelectorAll('#gradeTabs .nav-link[data-grade]');
    const settingsTabBtn = document.getElementById('settingsTabBtn');

    function switchToData(gradeBtn) {
        gradeTabBtns.forEach(b => b.classList.remove('active'));
        settingsTabBtn.classList.remove('active');
        gradeBtn.classList.add('active');
        currentGrade = gradeBtn.dataset.grade;
        currentRound = gradeBtn.dataset.round || 'ปกติ';
        currentView = 'data';
        searchInput.value = '';
        dataPanel.classList.remove('hidden');
        settingsPanel.classList.add('hidden');
        loadData(currentGrade, currentRound);
    }

    gradeTabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            switchToData(this);
        });
    });

    // --- Settings Tab ---
    settingsTabBtn.addEventListener('click', function () {
        gradeTabBtns.forEach(b => b.classList.remove('active'));
        settingsTabBtn.classList.add('active');
        currentView = 'settings';
        dataPanel.classList.add('hidden');
        settingsPanel.classList.remove('hidden');
        loadSettings();
    });

    async function loadSettings() {
        try {
            const res = await fetch(API_BASE + 'settings.php', { credentials: 'include' });
            const result = await res.json();
            if (result.success) {
                const s = result.settings;
                document.getElementById('toggleM1').checked = s.system_open_m1 === '1';
                document.getElementById('toggleM4').checked = s.system_open_m4 === '1';
                document.getElementById('toggleM1Talent').checked = s.system_open_m1_talent === '1';
                document.getElementById('toggleM4Talent').checked = s.system_open_m4_talent === '1';
                document.getElementById('closeMsgM1').value = s.close_message_m1 || '';
                document.getElementById('closeMsgM4').value = s.close_message_m4 || '';
                document.getElementById('closeMsgM1Talent').value = s.close_message_m1_talent || '';
                document.getElementById('closeMsgM4Talent').value = s.close_message_m4_talent || '';
                document.getElementById('announcementText').value = s.announcement || '';
                updateToggleLabels();
            }
        } catch (err) {
            console.error('Failed to load settings', err);
        }
    }

    function updateToggleLabels() {
        ['M1', 'M4', 'M1Talent', 'M4Talent'].forEach(key => {
            const el = document.getElementById('toggle' + key);
            const label = document.getElementById('toggle' + key + 'Label');
            if (el && label) {
                const isOn = el.checked;
                label.textContent = isOn ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร';
                label.style.color = isOn ? 'var(--success, #2e7d32)' : 'var(--danger, #c62828)';
            }
        });
    }

    document.querySelectorAll('.system-toggle').forEach(toggle => {
        toggle.addEventListener('change', updateToggleLabels);
    });

    // --- Save Settings ---
    document.getElementById('saveSettingsBtn').addEventListener('click', async function () {
        const btn = this;
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> กำลังบันทึก...';

        const payload = {
            system_open_m1: document.getElementById('toggleM1').checked ? '1' : '0',
            system_open_m4: document.getElementById('toggleM4').checked ? '1' : '0',
            system_open_m1_talent: document.getElementById('toggleM1Talent').checked ? '1' : '0',
            system_open_m4_talent: document.getElementById('toggleM4Talent').checked ? '1' : '0',
            close_message_m1: document.getElementById('closeMsgM1').value.trim(),
            close_message_m4: document.getElementById('closeMsgM4').value.trim(),
            close_message_m1_talent: document.getElementById('closeMsgM1Talent').value.trim(),
            close_message_m4_talent: document.getElementById('closeMsgM4Talent').value.trim(),
            announcement: document.getElementById('announcementText').value.trim()
        };

        try {
            const res = await fetch(API_BASE + 'settings.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.success) {
                const msg = document.getElementById('settingsSaveMsg');
                msg.classList.remove('hidden');
                setTimeout(() => msg.classList.add('hidden'), 3000);
            } else {
                alert(result.error || 'ไม่สามารถบันทึกได้');
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-save me-2"></i> บันทึกการตั้งค่า';
        }
    });

    // --- Load Data ---
    async function loadData(grade, round) {
        try {
            let url = API_BASE + 'applicants.php?grade=' + encodeURIComponent(grade);
            if (round) url += '&round=' + encodeURIComponent(round);
            const res = await fetch(url, {
                credentials: 'include'
            });

            if (res.status === 401) {
                dashboard.classList.add('hidden');
                loginOverlay.classList.remove('hidden');
                showLoginError('เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง');
                return;
            }

            const result = await res.json();

            if (result.success) {
                allApplicants = result.data;
                updateStats(result.stats);
                renderTable(allApplicants);
            } else {
                allApplicants = [];
                renderTable([]);
            }
        } catch (err) {
            allApplicants = [];
            renderTable([]);
        }
    }

    // --- Update Stats ---
    function updateStats(stats) {
        document.getElementById('statTotal').textContent = stats.total;
        document.getElementById('statInZone').textContent = stats.in_zone;
        document.getElementById('statOutZone').textContent = stats.out_zone;

        // Hide zone stats for ม.4
        const showZone = currentGrade !== 'm4';
        document.getElementById('statInZoneCard').classList.toggle('hidden', !showZone);
        document.getElementById('statOutZoneCard').classList.toggle('hidden', !showZone);
    }

    // --- Render Table ---
    function renderTable(data) {
        tableBody.innerHTML = '';

        // Determine extra columns based on current tab
        const isTalentRound = currentRound === 'ความสามารถพิเศษ';
        const isM4 = currentGrade === 'm4';

        // Update table header dynamically
        const thead = document.getElementById('tableHead');
        let headerHtml = '<tr><th>ลำดับ</th><th>เลขที่สมัคร</th><th>ชื่อ-นามสกุล</th><th>เลขประจำตัวประชาชน</th><th>เบอร์โทร</th>';
        if (isTalentRound) headerHtml += '<th>ความสามารถพิเศษ</th>';
        if (isM4) headerHtml += '<th>แผนการเรียน</th>';
        if (!isM4) headerHtml += '<th>ประเภท</th>';
        headerHtml += '<th>วันที่สมัคร</th><th>จัดการ</th></tr>';
        thead.innerHTML = headerHtml;

        if (data.length === 0) {
            emptyState.classList.remove('hidden');
            document.querySelector('.table-responsive').classList.add('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        document.querySelector('.table-responsive').classList.remove('hidden');

        data.forEach((item, idx) => {
            const tr = document.createElement('tr');
            const isInZone = item.admission_type && item.admission_type.indexOf('ในเขต') !== -1;
            const badgeClass = isInZone ? 'badge-in' : 'badge-out';
            const badgeText = isInZone ? 'ในเขตฯ' : 'นอกเขตฯ';

            // Format national ID
            const nid = item.national_id;
            const formattedNid = nid
                ? nid[0] + '-' + nid.slice(1,5) + '-' + nid.slice(5,10) + '-' + nid.slice(10,12) + '-' + nid[12]
                : '-';

            // Format date
            const createdDate = item.created_at
                ? formatThaiDate(item.created_at)
                : '-';

            let extraCols = '';
            if (isTalentRound) extraCols += `<td>${escapeHtml(item.talent_type) || '-'}</td>`;
            if (isM4) extraCols += `<td>${escapeHtml(item.study_plan) || '-'}</td>`;

            let zoneTd = '';
            if (!isM4) {
                zoneTd = `<td><span class="badge-zone ${badgeClass}">${badgeText}</span></td>`;
            }

            tr.innerHTML = `
                <td>${idx + 1}</td>
                <td><strong>${escapeHtml(item.application_no)}</strong></td>
                <td>${escapeHtml(item.prefix)}${escapeHtml(item.first_name)} ${escapeHtml(item.last_name)}</td>
                <td style="font-family: monospace; font-size: 0.85rem;">${formattedNid}</td>
                <td>${escapeHtml(formatPhone(item.phone))}</td>
                ${extraCols}
                ${zoneTd}
                <td>${createdDate}</td>
                <td>
                    <button class="btn-view" title="ดูรายละเอียด" data-id="${item.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-view" title="แก้ไข" data-edit-id="${item.id}" style="color: var(--primary);">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button class="btn-view" title="ลบ" data-delete-id="${item.id}" style="color: #c62828;">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        // Attach view handlers
        tableBody.querySelectorAll('.btn-view[data-id]').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.dataset.id);
                showDetail(id);
            });
        });

        // Attach edit handlers
        tableBody.querySelectorAll('[data-edit-id]').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.dataset.editId);
                showEditModal(id);
            });
        });

        // Attach delete handlers
        tableBody.querySelectorAll('[data-delete-id]').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.dataset.deleteId);
                const item = allApplicants.find(a => a.id === id || a.id === String(id));
                if (!item) return;
                showDeleteConfirm(
                    `คุณต้องการลบข้อมูลของ <strong>${escapeHtml(item.prefix)}${escapeHtml(item.first_name)} ${escapeHtml(item.last_name)}</strong> (${escapeHtml(item.application_no)}) หรือไม่?`,
                    false,
                    () => deleteSingleApplicant(id)
                );
            });
        });
    }

    // --- Search ---
    searchInput.addEventListener('input', function () {
        const query = this.value.trim().toLowerCase();
        if (!query) {
            renderTable(allApplicants);
            return;
        }
        const filtered = allApplicants.filter(item => {
            const fullName = (item.prefix + item.first_name + ' ' + item.last_name).toLowerCase();
            const nid = item.national_id || '';
            const appNo = (item.application_no || '').toLowerCase();
            return fullName.includes(query) || nid.includes(query) || appNo.includes(query);
        });
        renderTable(filtered);
    });

    // --- Show Detail Modal ---
    function showDetail(id) {
        const item = allApplicants.find(a => a.id === id || a.id === String(id));
        if (!item) return;

        const isInZone = item.admission_type && item.admission_type.indexOf('ในเขต') !== -1;
        const badgeHtml = isInZone
            ? '<span class="badge-zone badge-in" style="font-size: 0.9rem; padding: 0.25rem 0.7rem;">นักเรียนในเขตบริการ</span>'
            : '<span class="badge-zone badge-out" style="font-size: 0.9rem; padding: 0.25rem 0.7rem;">นักเรียนนอกเขตบริการ</span>';

        const gradeName = item.grade_level === 'm1' ? 'มัธยมศึกษาปีที่ 1' : 'มัธยมศึกษาปีที่ 4';
        const roundLabel = item.admission_round || 'ปกติ';

        const nid = item.national_id;
        const formattedNid = nid
            ? nid[0] + '-' + nid.slice(1,5) + '-' + nid.slice(5,10) + '-' + nid.slice(10,12) + '-' + nid[12]
            : '-';

        const html = `
            <div class="text-center mb-3">
                <strong style="font-size: 1.1rem; color: var(--primary-dark);">
                    เลขที่สมัคร: ${escapeHtml(item.application_no)}
                </strong><br>
                <span class="text-muted">${gradeName} (${escapeHtml(roundLabel)})</span><br>
                ${item.grade_level !== 'm4' ? `<div class="mt-2">${badgeHtml}</div>` : ''}
            </div>

            <div class="detail-section-title">
                <i class="fas fa-user me-1"></i> ข้อมูลนักเรียน
            </div>
            <div class="detail-row">
                <span class="detail-label">ชื่อ-นามสกุล</span>
                <span class="detail-value">${escapeHtml(item.prefix)}${escapeHtml(item.first_name)} ${escapeHtml(item.last_name)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">เลขประจำตัวประชาชน</span>
                <span class="detail-value" style="font-family: monospace;">${formattedNid}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">วันเกิด</span>
                <span class="detail-value">${item.date_of_birth ? formatThaiDate(item.date_of_birth) : '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">ศาสนา</span>
                <span class="detail-value">${escapeHtml(item.religion) || '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">สัญชาติ</span>
                <span class="detail-value">${escapeHtml(item.nationality) || '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">เบอร์โทรศัพท์</span>
                <span class="detail-value">${escapeHtml(formatPhone(item.phone))}</span>
            </div>

            <div class="detail-section-title">
                <i class="fas fa-map-marker-alt me-1"></i> ที่อยู่ตามทะเบียนบ้าน
            </div>
            <div class="detail-row">
                <span class="detail-label">ที่อยู่</span>
                <span class="detail-value">${buildAddressString(item)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">จังหวัด</span>
                <span class="detail-value">${escapeHtml(item.province) || '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">อำเภอ</span>
                <span class="detail-value">${escapeHtml(item.district) || '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">ตำบล</span>
                <span class="detail-value">${escapeHtml(item.sub_district) || '-'}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">รหัสไปรษณีย์</span>
                <span class="detail-value">${escapeHtml(item.postal_code) || '-'}</span>
            </div>
            ${item.grade_level !== 'm4' ? `<div class="detail-row">
                <span class="detail-label">วันที่ย้ายเข้า</span>
                <span class="detail-value">${item.move_in_date ? formatThaiDate(item.move_in_date) : '-'}</span>
            </div>` : ''}

            <div class="detail-section-title">
                <i class="fas fa-clipboard-check me-1"></i> ข้อมูลการสมัคร
            </div>
            <div class="detail-row">
                <span class="detail-label">รอบการสมัคร</span>
                <span class="detail-value">${escapeHtml(roundLabel)}</span>
            </div>
            ${item.talent_type ? `<div class="detail-row">
                <span class="detail-label">ความสามารถพิเศษ</span>
                <span class="detail-value">${escapeHtml(item.talent_type)}</span>
            </div>` : ''}
            ${item.study_plan ? `<div class="detail-row">
                <span class="detail-label">แผนการเรียน</span>
                <span class="detail-value">${escapeHtml(item.study_plan)}</span>
            </div>` : ''}
            ${item.grade_level !== 'm4' ? `<div class="detail-row">
                <span class="detail-label">ประเภทการสมัคร</span>
                <span class="detail-value">${isInZone ? 'นักเรียนในเขตบริการ' : 'นักเรียนนอกเขตบริการ'}</span>
            </div>` : ''}
            <div class="detail-row">
                <span class="detail-label">วันที่สมัคร</span>
                <span class="detail-value">${item.created_at ? formatThaiDate(item.created_at) : '-'}</span>
            </div>
        `;

        document.getElementById('detailContent').innerHTML = html;
        const modal = new bootstrap.Modal(document.getElementById('detailModal'));
        modal.show();
    }

    // --- Excel Export ---
    exportBtn.addEventListener('click', function () {
        if (allApplicants.length === 0) {
            alert('ไม่มีข้อมูลให้ดาวน์โหลด');
            return;
        }

        const gradeLabel = currentGrade === 'm1' ? 'ม.1' : 'ม.4';
        const roundLabel = currentRound === 'ความสามารถพิเศษ' ? 'พิเศษ' : 'ปกติ';
        const isM4 = currentGrade === 'm4';

        const headers = [
            'ลำดับ', 'เลขที่สมัคร', 'คำนำหน้า', 'ชื่อ', 'นามสกุล',
            'เลขประจำตัวประชาชน', 'วันเกิด', 'ศาสนา', 'สัญชาติ',
            'บ้านเลขที่', 'หมู่ที่', 'ซอย', 'ถนน',
            'ตำบล', 'อำเภอ', 'จังหวัด', 'รหัสไปรษณีย์',
            ...(isM4 ? [] : ['วันที่ย้ายเข้า']),
            'เบอร์โทรศัพท์',
            ...(isM4 ? [] : ['ประเภทการสมัคร']),
            'รอบการสมัคร', 'ความสามารถพิเศษ', 'แผนการเรียน', 'วันที่สมัคร'
        ];

        const rows = allApplicants.map((item, idx) => [
            idx + 1,
            item.application_no,
            item.prefix,
            item.first_name,
            item.last_name,
            '\t' + item.national_id, // Prevent Excel from interpreting as number
            item.date_of_birth || '',
            item.religion || '',
            item.nationality || '',
            item.house_number || '',
            item.village_no || '',
            item.soi || '',
            item.road || '',
            item.sub_district || '',
            item.district || '',
            item.province || '',
            item.postal_code || '',
            ...(isM4 ? [] : [item.move_in_date || '']),
            item.phone || '',
            ...(isM4 ? [] : [item.admission_type || '']),
            item.admission_round || '',
            item.talent_type || '',
            item.study_plan || '',
            item.created_at || ''
        ]);

        const wsData = [headers, ...rows];
        const ws = XLSX.utils.aoa_to_sheet(wsData);

        // Set column widths
        const colWidths = [
            { wch: 6 }, { wch: 18 }, { wch: 12 }, { wch: 15 }, { wch: 18 },
            { wch: 18 }, { wch: 12 }, { wch: 10 }, { wch: 10 },
            { wch: 12 }, { wch: 8 }, { wch: 12 }, { wch: 15 },
            { wch: 15 }, { wch: 15 }, { wch: 18 }, { wch: 12 },
            ...(isM4 ? [] : [{ wch: 14 }]),
            { wch: 14 },
            ...(isM4 ? [] : [{ wch: 20 }]),
            { wch: 18 }, { wch: 18 }, { wch: 25 }, { wch: 18 }
        ];
        ws['!cols'] = colWidths;

        const wb = XLSX.utils.book_new();
        const sheetName = 'ผู้สมัคร ' + gradeLabel + ' ' + roundLabel;
        XLSX.utils.book_append_sheet(wb, ws, sheetName);
        XLSX.writeFile(wb, 'รายชื่อผู้สมัคร_' + gradeLabel + '_' + roundLabel + '_2569.xlsx');
    });

    // --- Edit Modal ---
    function showEditModal(id) {
        const item = allApplicants.find(a => a.id === id || a.id === String(id));
        if (!item) return;

        document.getElementById('editId').value = item.id;
        document.getElementById('editPrefix').value = item.prefix || '';
        document.getElementById('editFirstName').value = item.first_name || '';
        document.getElementById('editLastName').value = item.last_name || '';
        document.getElementById('editNationalId').value = item.national_id || '';
        document.getElementById('editDob').value = item.date_of_birth || '';
        document.getElementById('editReligion').value = item.religion || '';
        document.getElementById('editNationality').value = item.nationality || '';
        document.getElementById('editPhone').value = item.phone || '';
        document.getElementById('editHouseNumber').value = item.house_number || '';
        document.getElementById('editVillageNo').value = item.village_no || '';
        document.getElementById('editSoi').value = item.soi || '';
        document.getElementById('editRoad').value = item.road || '';
        document.getElementById('editSubDistrict').value = item.sub_district || '';
        document.getElementById('editDistrict').value = item.district || '';
        document.getElementById('editProvince').value = item.province || '';
        document.getElementById('editPostalCode').value = item.postal_code || '';
        // Hide move-in date and admission type for ม.4
        const isM4 = item.grade_level === 'm4';
        document.getElementById('editMoveInDateGroup').classList.toggle('hidden', isM4);
        document.getElementById('editAdmissionTypeGroup').classList.toggle('hidden', isM4);
        document.getElementById('editMoveInDate').value = item.move_in_date || '';
        document.getElementById('editAdmissionType').value = item.admission_type || '';

        // Talent type field
        const talentGroup = document.getElementById('editTalentGroup');
        if (item.admission_round === 'ความสามารถพิเศษ') {
            talentGroup.classList.remove('hidden');
            document.getElementById('editTalentType').value = item.talent_type || '';
        } else {
            talentGroup.classList.add('hidden');
        }

        // Study plan field
        const studyPlanGroup = document.getElementById('editStudyPlanGroup');
        if (item.grade_level === 'm4') {
            studyPlanGroup.classList.remove('hidden');
            document.getElementById('editStudyPlan').value = item.study_plan || '';
        } else {
            studyPlanGroup.classList.add('hidden');
        }

        const modal = new bootstrap.Modal(document.getElementById('editModal'));
        modal.show();
    }

    document.getElementById('saveEditBtn').addEventListener('click', async function () {
        const btn = this;
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> กำลังบันทึก...';

        const payload = {
            id: parseInt(document.getElementById('editId').value),
            prefix: document.getElementById('editPrefix').value,
            first_name: document.getElementById('editFirstName').value.trim(),
            last_name: document.getElementById('editLastName').value.trim(),
            national_id: document.getElementById('editNationalId').value.trim(),
            date_of_birth: document.getElementById('editDob').value,
            religion: document.getElementById('editReligion').value.trim(),
            nationality: document.getElementById('editNationality').value.trim(),
            phone: document.getElementById('editPhone').value.trim(),
            house_number: document.getElementById('editHouseNumber').value.trim(),
            village_no: document.getElementById('editVillageNo').value.trim(),
            soi: document.getElementById('editSoi').value.trim(),
            road: document.getElementById('editRoad').value.trim(),
            sub_district: document.getElementById('editSubDistrict').value.trim(),
            district: document.getElementById('editDistrict').value.trim(),
            province: document.getElementById('editProvince').value.trim(),
            postal_code: document.getElementById('editPostalCode').value.trim(),
            move_in_date: document.getElementById('editMoveInDate').value || null,
            talent_type: document.getElementById('editTalentType').value || null,
            study_plan: document.getElementById('editStudyPlan').value || null
        };

        if (!payload.first_name || !payload.last_name || !payload.national_id) {
            alert('กรุณากรอกชื่อ นามสกุล และเลขประจำตัวประชาชน');
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-save me-1"></i> บันทึกการแก้ไข';
            return;
        }

        try {
            const res = await fetch(API_BASE + 'update_applicant.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.success) {
                bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
                loadData(currentGrade, currentRound);
            } else {
                alert(result.error || 'ไม่สามารถบันทึกได้');
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-save me-1"></i> บันทึกการแก้ไข';
        }
    });

    // --- Delete Single Applicant ---
    async function deleteSingleApplicant(id) {
        try {
            const res = await fetch(API_BASE + 'delete_applicant.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ id })
            });
            const result = await res.json();
            if (result.success) {
                loadData(currentGrade, currentRound);
            } else {
                alert(result.error || 'ไม่สามารถลบได้');
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        }
    }

    // --- Delete Confirm Modal ---
    let pendingDeleteAction = null;
    let pendingDeleteRequiresInput = false;

    function showDeleteConfirm(message, requireInput, action) {
        document.getElementById('deleteConfirmText').innerHTML = message;
        const inputGroup = document.getElementById('deleteConfirmInputGroup');
        const input = document.getElementById('deleteConfirmInput');
        if (requireInput) {
            inputGroup.classList.remove('hidden');
            input.value = '';
        } else {
            inputGroup.classList.add('hidden');
        }
        pendingDeleteAction = action;
        pendingDeleteRequiresInput = requireInput;
        const modal = new bootstrap.Modal(document.getElementById('deleteConfirmModal'));
        modal.show();
    }

    document.getElementById('confirmDeleteBtn').addEventListener('click', function () {
        if (pendingDeleteRequiresInput) {
            const input = document.getElementById('deleteConfirmInput').value.trim();
            if (input !== 'ยืนยันลบ') {
                alert('กรุณาพิมพ์ "ยืนยันลบ" ให้ถูกต้อง');
                return;
            }
        }
        bootstrap.Modal.getInstance(document.getElementById('deleteConfirmModal')).hide();
        if (pendingDeleteAction) pendingDeleteAction();
        pendingDeleteAction = null;
    });

    // --- Delete All Buttons ---
    async function deleteAllApplicants(grade) {
        try {
            const payload = grade ? { grade } : {};
            const res = await fetch(API_BASE + 'delete_all.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.success) {
                alert(result.message);
                if (currentView === 'data') loadData(currentGrade, currentRound);
            } else {
                alert(result.error || 'ไม่สามารถลบได้');
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        }
    }

    document.getElementById('deleteAllM1Btn').addEventListener('click', function () {
        showDeleteConfirm('คุณต้องการ<strong class="text-danger">ลบข้อมูลผู้สมัคร ม.1 ทั้งหมด</strong>หรือไม่?<br>การดำเนินการนี้ไม่สามารถกู้คืนได้', true, () => deleteAllApplicants('m1'));
    });

    document.getElementById('deleteAllM4Btn').addEventListener('click', function () {
        showDeleteConfirm('คุณต้องการ<strong class="text-danger">ลบข้อมูลผู้สมัคร ม.4 ทั้งหมด</strong>หรือไม่?<br>การดำเนินการนี้ไม่สามารถกู้คืนได้', true, () => deleteAllApplicants('m4'));
    });

    document.getElementById('deleteAllBtn').addEventListener('click', function () {
        showDeleteConfirm('คุณต้องการ<strong class="text-danger">ลบข้อมูลผู้สมัครทั้งหมด (ทั้ง ม.1 และ ม.4)</strong>หรือไม่?<br>การดำเนินการนี้ไม่สามารถกู้คืนได้', true, () => deleteAllApplicants(null));
    });

    // --- Change Password ---
    document.getElementById('changePasswordBtn').addEventListener('click', async function () {
        const btn = this;
        const currentPw = document.getElementById('currentPassword').value;
        const newPw = document.getElementById('newPassword').value;
        const confirmPw = document.getElementById('confirmPassword').value;

        if (!currentPw || !newPw || !confirmPw) {
            alert('กรุณากรอกข้อมูลให้ครบทุกช่อง');
            return;
        }
        if (newPw.length < 4) {
            alert('รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร');
            return;
        }
        if (newPw !== confirmPw) {
            alert('รหัสผ่านใหม่ไม่ตรงกัน');
            return;
        }

        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> กำลังบันทึก...';

        try {
            const res = await fetch(API_BASE + 'change_password.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ current_password: currentPw, new_password: newPw })
            });
            const result = await res.json();
            if (result.success) {
                document.getElementById('currentPassword').value = '';
                document.getElementById('newPassword').value = '';
                document.getElementById('confirmPassword').value = '';
                const msg = document.getElementById('passwordSaveMsg');
                msg.classList.remove('hidden');
                setTimeout(() => msg.classList.add('hidden'), 3000);
            } else {
                alert(result.error || 'ไม่สามารถเปลี่ยนรหัสผ่านได้');
            }
        } catch (err) {
            alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-key me-2"></i> เปลี่ยนรหัสผ่าน';
        }
    });

    // --- Utility Functions ---
    function escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function formatPhone(phone) {
        if (!phone) return '-';
        const raw = phone.replace(/\D/g, '');
        if (raw.length === 10) {
            return raw.slice(0, 3) + '-' + raw.slice(3, 6) + '-' + raw.slice(6);
        }
        if (raw.length === 9) {
            return raw.slice(0, 2) + '-' + raw.slice(2, 5) + '-' + raw.slice(5);
        }
        return phone;
    }

    function formatThaiDate(dateStr) {
        if (!dateStr) return '-';
        try {
            const d = new Date(dateStr);
            if (isNaN(d.getTime())) return dateStr;
            const day = d.getDate();
            const months = [
                'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
                'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
            ];
            const month = months[d.getMonth()];
            const year = d.getFullYear() + 543; // Buddhist Era
            return day + ' ' + month + ' ' + year;
        } catch {
            return dateStr;
        }
    }

    function buildAddressString(item) {
        const parts = [];
        if (item.house_number) parts.push(escapeHtml(item.house_number));
        if (item.village_no) parts.push('หมู่ ' + escapeHtml(item.village_no));
        if (item.soi) parts.push('ซอย ' + escapeHtml(item.soi));
        if (item.road) parts.push('ถนน ' + escapeHtml(item.road));
        return parts.length > 0 ? parts.join(' ') : '-';
    }
})();
