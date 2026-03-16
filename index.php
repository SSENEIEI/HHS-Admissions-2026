<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ระบบรับสมัครนักเรียน — โรงเรียนหัวหิน ปีการศึกษา 2569</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="css/style.css" rel="stylesheet">
</head>
<body>

    <!-- Header -->
    <header class="hero-header">
        <div class="container text-center">
            <div class="school-emblem">
                <img src="logo.png" alt="Logo" onerror="this.style.display='none';this.parentElement.innerHTML='<i class=\'fas fa-graduation-cap\'></i>';">
            </div>
            <h1>โรงเรียนหัวหิน</h1>
            <h2>ระบบรับสมัครนักเรียน ปีการศึกษา 2569</h2>
            <p class="subtitle">Hua Hin School — Student Admission System Academic Year 2026</p>
        </div>
    </header>

    <!-- Grade Selection -->
    <main class="container py-5">
        <!-- Announcement Marquee -->
        <div class="announcement-bar hidden mb-4" id="announcementBar">
            <div class="announcement-inner">
                <span class="announcement-badge"><i class="fas fa-circle"></i> ประกาศ</span>
                <div class="marquee-wrapper">
                    <span class="marquee-text" id="announcementText"></span>
                </div>
            </div>
        </div>

        <div class="text-center mb-5">
            <h3 class="fw-bold" style="color: var(--primary-dark);">เลือกระดับชั้นที่ต้องการสมัคร</h3>
            <p class="text-muted">กรุณาเลือกระดับชั้นและรอบการสมัครเพื่อเริ่มกรอกใบสมัคร</p>
        </div>

        <!-- ม.1 -->
        <div class="text-center mb-3">
            <h5 class="fw-bold" style="color: var(--primary);"><i class="fas fa-graduation-cap me-2"></i>มัธยมศึกษาปีที่ 1</h5>
        </div>
        <div class="row justify-content-center g-4 mb-5">
            <div class="col-md-5 col-lg-4">
                <a href="form.php?grade=m1&round=normal" class="grade-card">
                    <div class="card h-100">
                        <div class="card-body text-center p-4">
                            <div class="grade-icon">
                                <i class="fas fa-user-graduate"></i>
                            </div>
                            <h4>ม.1 รอบปกติ</h4>
                            <p>รับสมัครนักเรียนรอบทั่วไป</p>
                            <span class="btn btn-primary btn-lg mt-2">
                                <i class="fas fa-arrow-right me-2"></i>สมัครเรียน
                            </span>
                        </div>
                    </div>
                </a>
            </div>
            <div class="col-md-5 col-lg-4">
                <a href="form.php?grade=m1&round=talent" class="grade-card">
                    <div class="card h-100">
                        <div class="card-body text-center p-4">
                            <div class="grade-icon" style="background: linear-gradient(135deg, #ff9800, #f57c00);">
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>ม.1 ความสามารถพิเศษ</h4>
                            <p>ดนตรีไทย / ดนตรีสากล / ทัศนศิลป์</p>
                            <span class="btn btn-warning btn-lg mt-2 text-white">
                                <i class="fas fa-arrow-right me-2"></i>สมัครเรียน
                            </span>
                        </div>
                    </div>
                </a>
            </div>
        </div>

        <!-- ม.4 -->
        <div class="text-center mb-3">
            <h5 class="fw-bold" style="color: var(--primary);"><i class="fas fa-graduation-cap me-2"></i>มัธยมศึกษาปีที่ 4</h5>
        </div>
        <div class="row justify-content-center g-4">
            <div class="col-md-5 col-lg-4">
                <a href="form.php?grade=m4&round=normal" class="grade-card">
                    <div class="card h-100">
                        <div class="card-body text-center p-4">
                            <div class="grade-icon">
                                <i class="fas fa-user-graduate"></i>
                            </div>
                            <h4>ม.4 รอบปกติ</h4>
                            <p>รับสมัครนักเรียนรอบทั่วไป</p>
                            <span class="btn btn-primary btn-lg mt-2">
                                <i class="fas fa-arrow-right me-2"></i>สมัครเรียน
                            </span>
                        </div>
                    </div>
                </a>
            </div>
            <div class="col-md-5 col-lg-4">
                <a href="form.php?grade=m4&round=talent" class="grade-card">
                    <div class="card h-100">
                        <div class="card-body text-center p-4">
                            <div class="grade-icon" style="background: linear-gradient(135deg, #ff9800, #f57c00);">
                                <i class="fas fa-star"></i>
                            </div>
                            <h4>ม.4 ความสามารถพิเศษ</h4>
                            <p>ดนตรีไทย / ดนตรีสากล / ทัศนศิลป์</p>
                            <span class="btn btn-warning btn-lg mt-2 text-white">
                                <i class="fas fa-arrow-right me-2"></i>สมัครเรียน
                            </span>
                        </div>
                    </div>
                </a>
            </div>
        </div>

        <div class="text-center mt-5">
            <a href="admin.php" class="text-muted" style="font-size: 0.85rem;">
                <i class="fas fa-lock me-1"></i> เข้าสู่ระบบผู้ดูแล (Admin)
            </a>
        </div>
    </main>

    <!-- Footer -->
    <footer class="main-footer">
        <div class="container text-center">
            <p class="mb-0">&copy; 2569 โรงเรียนหัวหิน — ระบบรับสมัครนักเรียน</p>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script>
    (function() {
        fetch('api/settings.php')
            .then(r => r.json())
            .then(result => {
                if (result.success && result.settings.announcement && result.settings.announcement.trim()) {
                    const bar = document.getElementById('announcementBar');
                    const txt = document.getElementById('announcementText');
                    txt.textContent = result.settings.announcement;
                    bar.classList.remove('hidden');
                }
            })
            .catch(() => {});
    })();
    </script>
</body>
</html>
