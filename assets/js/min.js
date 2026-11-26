
const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    lightIcon.classList.remove('hidden');
} else {
    document.documentElement.classList.remove('dark');
    darkIcon.classList.remove('hidden');
}

themeToggleBtn.addEventListener('click', function() {
    darkIcon.classList.toggle('hidden');
    lightIcon.classList.toggle('hidden');

    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
    }
});

// كود تشغيل وإغلاق قائمة التنقل (Navbar)
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('custom-nav-toggle');
    const navMenu = document.getElementById('custom-nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            if (navMenu.classList.contains('hidden')) {
                navMenu.classList.remove('hidden');
                navMenu.classList.add('flex');
            } else {
                navMenu.classList.remove('flex');
                navMenu.classList.add('hidden');
            }
        });
    }
});


// تفعيل سلايدر الأطباء في مركز زايبا
const swiper = new Swiper('.swiper', {
  // إعدادات العرض
  slidesPerView: 1,       // يعرض كرت واحد على الموبايل
  spaceBetween: 20,       // المسافة بين الكروت
  loop: true,             // يجعل السلايدر يدور بشكل نهائي
  
  // لجعل السلايدر متجاوباً مع الشاشات (Responsive)
  breakpoints: {
    640: {
      slidesPerView: 2,   // كرتين في الشاشات المتوسطة
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,   // 3 كروت في شاشات الكمبيوتر الكبيرة
      spaceBetween: 30,
    },
  },

  // تفعيل نقاط التنقل (البوليتس) في الأسفل
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // تفعيل أسهم التنقل (يمين ويسار)
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

//  سكريبت الجافا سكريبت للتبديل بين الأقسام (يمكن نقله لملف secript.js)
function switchTab(tabName) {
    // إخفاء جميع محتويات التبويبات
    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
    
    // إزالة كلاسات التفعيل من جميع الأزرار
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-[#9E5B6E]', 'text-white');
        btn.classList.add('text-[var(--text-primary-light)]', 'dark:text-[var(--bg-main-light)]');
    });

    // إظهار القسم المطلوب وتفعيل زره
    document.getElementById('content-' + tabName).classList.remove('hidden');
    const activeBtn = document.getElementById('tab-' + tabName);
    activeBtn.classList.add('bg-[#9E5B6E]', 'text-white');
    activeBtn.classList.remove('text-[var(--text-primary-light)]', 'dark:text-[var(--bg-main-light)]');
};
