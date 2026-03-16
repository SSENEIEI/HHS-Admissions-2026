/**
 * admin.js — Admin Panel Logic
 * Handles login, data fetching, table rendering, search, detail modal, Excel export
 */
(function () {
    'use strict';

    const API_BASE = 'api/';
    let currentGrade = 'm1';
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
                loadData(currentGrade);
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
        currentView = 'data';
        searchInput.value = '';
        dataPanel.classList.remove('hidden');
        settingsPanel.classList.add('hidden');
        loadData(currentGrade);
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
                document.getElementById('closeMsgM1').value = s.close_message_m1 || '';
                document.getElementById('closeMsgM4').value = s.close_message_m4 || '';
                document.getElementById('announcementText').value = s.announcement || '';
                updateToggleLabels();
            }
        } catch (err) {
            console.error('Failed to load settings', err);
        }
    }

    function updateToggleLabels() {
        const m1On = document.getElementById('toggleM1').checked;
        const m4On = document.getElementById('toggleM4').checked;
        document.getElementById('toggleM1Label').textContent = m1On ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร';
        document.getElementById('toggleM1Label').style.color = m1On ? 'var(--success, #2e7d32)' : 'var(--danger, #c62828)';
        document.getElementById('toggleM4Label').textContent = m4On ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร';
        document.getElementById('toggleM4Label').style.color = m4On ? 'var(--success, #2e7d32)' : 'var(--danger, #c62828)';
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
            close_message_m1: document.getElementById('closeMsgM1').value.trim(),
            close_message_m4: document.getElementById('closeMsgM4').value.trim(),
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
    async function loadData(grade) {
        try {
            const res = await fetch(API_BASE + 'applicants.php?grade=' + encodeURIComponent(grade), {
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
    }

    // --- Render Table ---
    function renderTable(data) {
        tableBody.innerHTML = '';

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

            tr.innerHTML = `
                <td>${idx + 1}</td>
                <td><strong>${escapeHtml(item.application_no)}</strong></td>
                <td>${escapeHtml(item.prefix)}${escapeHtml(item.first_name)} ${escapeHtml(item.last_name)}</td>
                <td style="font-family: monospace; font-size: 0.85rem;">${formattedNid}</td>
                <td>${escapeHtml(formatPhone(item.phone))}</td>
                <td><span class="badge-zone ${badgeClass}">${badgeText}</span></td>
                <td>${createdDate}</td>
                <td>
                    <button class="btn-view" title="ดูรายละเอียด" data-id="${item.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        // Attach view handlers
        tableBody.querySelectorAll('.btn-view').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = parseInt(this.dataset.id);
                showDetail(id);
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
            ? '<span class="badge-zone badge-in" style="font-size: 0.9rem; padding: 0.3rem 1rem;">นักเรียนในเขตบริการ</span>'
            : '<span class="badge-zone badge-out" style="font-size: 0.9rem; padding: 0.3rem 1rem;">นักเรียนนอกเขตบริการ</span>';

        const gradeName = item.grade_level === 'm1' ? 'มัธยมศึกษาปีที่ 1' : 'มัธยมศึกษาปีที่ 4';

        const nid = item.national_id;
        const formattedNid = nid
            ? nid[0] + '-' + nid.slice(1,5) + '-' + nid.slice(5,10) + '-' + nid.slice(10,12) + '-' + nid[12]
            : '-';

        const html = `
            <div class="text-center mb-3">
                <strong style="font-size: 1.1rem; color: var(--primary-dark);">
                    เลขที่สมัคร: ${escapeHtml(item.application_no)}
                </strong><br>
                <span class="text-muted">${gradeName}</span><br>
                <div class="mt-2">${badgeHtml}</div>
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
            <div class="detail-row">
                <span class="detail-label">วันที่ย้ายเข้า</span>
                <span class="detail-value">${item.move_in_date ? formatThaiDate(item.move_in_date) : '-'}</span>
            </div>

            <div class="detail-section-title">
                <i class="fas fa-clipboard-check me-1"></i> ข้อมูลการสมัคร
            </div>
            <div class="detail-row">
                <span class="detail-label">ประเภทการสมัคร</span>
                <span class="detail-value">${badgeHtml}</span>
            </div>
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
        const headers = [
            'ลำดับ', 'เลขที่สมัคร', 'คำนำหน้า', 'ชื่อ', 'นามสกุล',
            'เลขประจำตัวประชาชน', 'วันเกิด', 'ศาสนา', 'สัญชาติ',
            'บ้านเลขที่', 'หมู่ที่', 'ซอย', 'ถนน',
            'ตำบล', 'อำเภอ', 'จังหวัด', 'รหัสไปรษณีย์',
            'วันที่ย้ายเข้า', 'เบอร์โทรศัพท์', 'ประเภทการสมัคร', 'วันที่สมัคร'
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
            item.move_in_date || '',
            item.phone || '',
            item.admission_type || '',
            item.created_at || ''
        ]);

        const wsData = [headers, ...rows];
        const ws = XLSX.utils.aoa_to_sheet(wsData);

        // Set column widths
        ws['!cols'] = [
            { wch: 6 }, { wch: 18 }, { wch: 12 }, { wch: 15 }, { wch: 18 },
            { wch: 18 }, { wch: 12 }, { wch: 10 }, { wch: 10 },
            { wch: 12 }, { wch: 8 }, { wch: 12 }, { wch: 15 },
            { wch: 15 }, { wch: 15 }, { wch: 18 }, { wch: 12 },
            { wch: 14 }, { wch: 14 }, { wch: 20 }, { wch: 18 }
        ];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'ผู้สมัคร ' + gradeLabel);
        XLSX.writeFile(wb, 'รายชื่อผู้สมัคร_' + gradeLabel + '_2569.xlsx');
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
