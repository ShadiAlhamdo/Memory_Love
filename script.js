const startBtn = document.getElementById('startBtn');
        const overlay = document.getElementById('startOverlay');
        const scene = document.getElementById('scene');
        const music = document.getElementById('bgMusic');

        startBtn.addEventListener('click', () => {
            // تشغيل الموسيقى
            music.play().catch(e => console.log("خطأ في تشغيل الصوت"));

            // إخفاء الشاشة الافتتاحية وإظهار الصور
            overlay.style.display = 'none';
            scene.style.display = 'flex';

            // ضبط المسافات للجوال برمجياً
            if (window.innerWidth < 600) {
                const steps = document.querySelectorAll('.step');
                steps.forEach((step, index) => {
                    const angle = index * 60;
                    step.style.transform = `rotateY(${angle}deg) translateZ(160px)`;
                });
            }
        });