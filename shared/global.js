// shared/global.js

function initCustomLoader() {
    if(document.getElementById('loader-wrapper')) return;
    const loaderHTML = `<div id="loader-wrapper"><div class="loader"><span class="loader-text">loading</span><span class="load"></span></div></div>`;
    document.body.insertAdjacentHTML('afterbegin', loaderHTML);
    window.addEventListener('load', () => {
        setTimeout(() => {
            const wrapper = document.getElementById('loader-wrapper');
            if(wrapper) { wrapper.style.opacity = '0'; setTimeout(() => wrapper.remove(), 800); }
        }, 1000); 
    });
}

function initGlobalCore() {
    const meshHtml = `<div class="bg-mesh"><div class="mesh-orb orb-1"></div><div class="mesh-orb orb-2"></div></div>`;
    document.body.insertAdjacentHTML('afterbegin', meshHtml);
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 🎵 EASTER EGG FOR DEVELOPERS WHO CHECK THE CONSOLE
    console.log("%c🔥 Oo vairi saare sher vicho saaf krte taahi chita kurta ni libad gya!", "color: #9A79FF; font-weight: bold; font-size: 14px; padding: 10px; border: 1px solid #9A79FF; border-radius: 10px; background: #000;");
}

// =========================================
// PREMIUM NAVBAR & SMOOTH BUTTON INJECTION
// =========================================
function loadNavbar() {
    const navContainer = document.getElementById('navbar-container');
    if (!navContainer) return;

    // Inject CSS for smooth button slide-in if it doesn't exist
    if (!document.getElementById('nav-animations')) {
        const style = document.createElement('style');
        style.id = 'nav-animations';
        style.innerHTML = `
            @keyframes slideFadeIn {
                0% { opacity: 0; transform: translateX(15px); }
                100% { opacity: 1; transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Initial UI (Without button)
    navContainer.innerHTML = `
        <div class="fixed top-8 left-0 w-full z-50 flex justify-center reveal active">
            <nav class="w-[90%] max-w-4xl glass rounded-full px-8 py-4 flex justify-between items-center transition-all duration-700">
                <a href="index.html" class="luxury-title text-[12px] tracking-[0.3em] hover:text-white text-gray-300 transition-colors uppercase">ANIL.CORE</a>
                <div id="nav-links-container" class="flex gap-6 md:gap-8 text-[10px] uppercase tracking-widest text-gray-400 items-center">
                    <a href="index.html" class="hover:text-white transition-colors">Home</a>
                    <a href="work.html" class="hover:text-white transition-colors">Work</a>
                    <a href="about.html" class="hover:text-white transition-colors">About</a>
                    </div>
            </nav>
        </div>
    `;

    // 🛑 REAL-TIME FIREBASE AUTH CHECK 🛑
    // Yeh check karega agar user completely login hai, tabhi button dikhayega.
    if(typeof firebase !== 'undefined') {
        firebase.auth().onAuthStateChanged((user) => {
            const linksContainer = document.getElementById('nav-links-container');
            const existingBtn = document.getElementById('admin-nav-btn');
            
            if (user) {
                // If logged in AND button doesn't exist yet -> Inject it!
                if(linksContainer && !existingBtn) {
                    linksContainer.insertAdjacentHTML('beforeend', `
                        <a href="admin.html" id="admin-nav-btn" 
                           class="hover:text-white transition-all duration-500 border border-white/20 hover:border-white/60 px-5 py-2 rounded-full bg-white/5 text-white tracking-widest text-[10px] uppercase font-medium backdrop-blur-md"
                           style="opacity: 0; animation: slideFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.3s;">
                            System Core
                        </a>
                    `);
                }
            } else {
                // If logged out AND button is there -> Remove it immediately
                if(existingBtn) {
                    existingBtn.remove();
                }
            }
        });
    }
}

// Initialize Everything
initCustomLoader(); 
window.addEventListener('DOMContentLoaded', () => {
    initGlobalCore();
    loadNavbar();
});