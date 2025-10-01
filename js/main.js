/**
 * HPU Hub - main.js (Phiên bản nâng cấp với Hash Routing)
 * Nhiệm vụ:
 * 1. Sử dụng URL Hash (#) để quản lý trạng thái của ứng dụng (giống như các trang riêng biệt).
 * 2. Cập nhật URL khi người dùng điều hướng.
 * 3. Đọc URL khi tải trang để hiển thị đúng nội dung (cho phép bookmark).
 * 4. Xử lý nút Back/Forward của trình duyệt.
 */

// --- BƯỚC 1: IMPORT (sẽ dùng sau) ---
// import { initAuth } from './auth.js';
// import { renderForum, renderMarket } from './module-commons.js';
// import { renderGroups } from './module-groups.js';
// import { renderMessages } from './module-chat.js';

// --- BƯỚC 2: LẤY CÁC THÀNH PHẦN GIAO DIỆN ---
const mainContent = document.getElementById('app-content');
const mainNav = document.getElementById('main-nav');
const navLinks = mainNav.querySelectorAll('.nav-link');

// --- BƯỚC 3: ĐỊNH NGHĨA ROUTER ---
const routes = {
    'home': () => {
        mainContent.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-sm animate-fade-in">
                <h1 class="text-2xl font-bold text-gray-800">Chào mừng đến với HPU Hub</h1>
                <p class="mt-2 text-gray-600">Đây là trang chủ. Các thông báo và tin tức mới nhất sẽ được hiển thị ở đây.</p>
            </div>
        `;
    },
    'forum': () => {
        // Sau này sẽ thay bằng hàm: renderForum();
        mainContent.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-sm animate-fade-in">
                <h1 class="text-2xl font-bold text-gray-800">Diễn đàn Tri thức</h1>
                <p class="mt-2 text-gray-600">Nội dung của Diễn đàn Tri thức sẽ được tải và hiển thị ở đây.</p>
            </div>
        `;
    },
    'market': () => {
        // Sau này sẽ thay bằng hàm: renderMarket();
        mainContent.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-sm animate-fade-in">
                <h1 class="text-2xl font-bold text-gray-800">Chợ Sinh viên</h1>
                <p class="mt-2 text-gray-600">Nội dung của Chợ Sinh viên sẽ được tải và hiển thị ở đây.</p>
            </div>
        `;
    },
    'groups': () => {
        // Sau này sẽ thay bằng hàm: renderGroups();
        mainContent.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-sm animate-fade-in">
                <h1 class="text-2xl font-bold text-gray-800">Câu lạc bộ & Nhóm</h1>
                <p class="mt-2 text-gray-600">Nội dung của trang CLB & Nhóm sẽ được tải và hiển thị ở đây.</p>
            </div>
        `;
    },
    'messages': () => {
        // Sau này sẽ thay bằng hàm: renderMessages();
        mainContent.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-sm animate-fade-in">
                <h1 class="text-2xl font-bold text-gray-800">Tin nhắn</h1>
                <p class="mt-2 text-gray-600">Giao diện chat sẽ được tải và hiển thị ở đây.</p>
            </div>
        `;
    }
};

// --- BƯỚC 4: HÀM ĐIỀU HƯỚNG CHÍNH ---
// Hàm này giờ chỉ chịu trách nhiệm render nội dung dựa trên view
function renderContent(view) {
    // Cập nhật giao diện cho thanh điều hướng
    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.view === view);
    });

    // Gọi hàm hiển thị nội dung tương ứng từ `routes`
    const renderFunction = routes[view] || (() => {
        mainContent.innerHTML = '<h1>404 - Không tìm thấy trang</h1>';
    });
    renderFunction();
}

// --- BƯỚC 5: HÀM XỬ LÝ ĐIỀU HƯỚNG ---
function handleNavigation() {
    // Lấy "view" từ hash trên URL (ví dụ: #forum -> "forum")
    // Nếu không có hash, mặc định là "home"
    const view = window.location.hash.substring(1) || 'home';
    renderContent(view);
}

// --- BƯỚC 6: LẮNG NGHE SỰ KIỆN CLICK ---
// Khi người dùng click vào link, ta chỉ cần thay đổi hash trên URL
mainNav.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (link) {
        event.preventDefault();
        const view = link.dataset.view;
        window.location.hash = view; // Đây là thay đổi quan trọng!
    }
});

// --- BƯỚC 7: KHỞI TẠO ỨNG DỤNG ---
function initializeApp() {
    console.log("HPU Hub App is initializing with Hash Routing...");
    
    // Lắng nghe sự kiện hash thay đổi (khi người dùng click link, hoặc bấm nút Back/Forward)
    window.addEventListener('hashchange', handleNavigation);

    // Xử lý lần tải trang đầu tiên
    handleNavigation();
    
    // Sau này, chúng ta sẽ gọi hàm kiểm tra đăng nhập ở đây
    // initAuth(); 
}

// Bắt đầu chạy ứng dụng
document.addEventListener('DOMContentLoaded', initializeApp);