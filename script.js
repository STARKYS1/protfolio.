document.addEventListener("DOMContentLoaded", () => {
    
    // 1. الدالة الأساسية لإنشاء أي نافذة (Modal)
    function createModal(title, contentHtml) {
        const overlay = document.createElement('div');
        overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); backdrop-filter:blur(8px); display:flex; justify-content:center; align-items:center; z-index:9999;";
        overlay.innerHTML = `
            <div style="background:white; padding:30px; border-radius:20px; width:320px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
                <h3 style="color:#4c1d95;">${title}</h3>
                <div style="margin:20px 0;">${contentHtml}</div>
                <button id="close-modal" style="padding:8px 20px; border:none; background:#ccc; border-radius:10px; cursor:pointer;">إغلاق</button>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('#close-modal').onclick = () => overlay.remove();
        return overlay;
    }

    // 2. الاستماع لأي ضغطة زر في الموقع
    document.addEventListener('click', (e) => {
        const text = e.target.textContent.trim();
        if (!text) return;

        // وظيفة التسجيل (Sign Up)
        if (text === 'Sign Up') {
            e.preventDefault();
            const overlay = createModal("إنشاء حساب", `
                <input type="text" id="username" placeholder="اسم المستخدم" style="width:100%; padding:10px; margin-bottom:10px; border:1px solid #ccc; border-radius:8px;">
                <input type="email" id="useremail" placeholder="البريد الإلكتروني" style="width:100%; padding:10px; margin-bottom:15px; border:1px solid #ccc; border-radius:8px;">
                <button id="confirm-signup" style="width:100%; padding:10px; background:#6d28d9; color:white; border:none; border-radius:8px;">تأكيد</button>
            `);
            overlay.querySelector('#confirm-signup').onclick = () => alert("تم التسجيل بنجاح!");
        }

        // وظيفة المساعد الذكي (AI Assistant)
        else if (text === 'AI Assistant') {
            e.preventDefault();
            const overlay = createModal("AI Assistant", `
                <div id="chat-box" style="height:100px; overflow-y:auto; border:1px solid #eee; margin-bottom:10px; text-align:right; font-size:12px;">أهلاً، اسألني عن الموقع!</div>
                <input type="text" id="chat-input" placeholder="اكتب سؤالك..." style="width:100%; padding:8px; border:1px solid #ccc;">
                <button id="send-chat" style="width:100%; margin-top:5px; background:#6d28d9; color:white; border:none;">إرسال</button>
            `);
            overlay.querySelector('#send-chat').onclick = () => {
                const chatBox = overlay.querySelector('#chat-box');
                chatBox.innerHTML += `<p><strong>أنت:</strong> ${overlay.querySelector('#chat-input').value}</p>`;
                chatBox.innerHTML += `<p style="color:#6d28d9;"><strong>AI:</strong> هذا موقع لبناء المواقع بطريقة احترافية.</p>`;
            };
        }

        // وظيفة الشروحات للأزرار الأخرى
        else {
            const info = {
                'Features': 'مميزات الموقع: تصميم زجاجي وسرعة عالية.',
                'Templates': 'تصفح قوالب جاهزة واحترافية.',
                'How it Works': 'طريقة العمل: اسحب وأفلت العناصر لبناء موقعك.',
                'Drag-and-Drop': 'أداة سحب وإفلات العناصر في تصميمك.',
                'Start Designing': 'ابدأ الآن في واجهة التصميم الحر.'
            };
            
            for (let key in info) {
                if (text.includes(key)) {
                    e.preventDefault();
                    createModal(key, info[key]);
                }
            }
        }
    });
});