// src/home.js

let allWorksGlobal = []; // Saari photos locally store karne ke liye

document.addEventListener('DOMContentLoaded', async () => {
    const filtersContainer = document.getElementById('dynamic-filters');
    const gridContainer = document.getElementById('work-grid');
    const HOME_CACHE_KEY = 'home_cache_v1';

    if (!filtersContainer || !gridContainer) return;
    const cachedData = readHomeCache();
    if (cachedData) renderHomeData(cachedData);

    try {
        const freshData = await fetchHomeData();
        if (!cachedData || JSON.stringify(freshData) !== JSON.stringify({
            categories: cachedData.categories,
            folders: cachedData.folders,
            works: cachedData.works
        })) renderHomeData(freshData);
        writeHomeCache(freshData);

    } catch (error) {
        console.error("Mainframe Sync Error:", error);
        if (!cachedData) gridContainer.innerHTML = '<p class="text-red-500 tracking-widest text-[10px] uppercase">CONNECTION FAILED.</p>';
    }

    function readHomeCache() {
        try {
            const cachedData = JSON.parse(localStorage.getItem(HOME_CACHE_KEY));
            if (!cachedData || !Number.isFinite(cachedData.timestamp) ||
                !Array.isArray(cachedData.categories) || !Array.isArray(cachedData.folders) || !Array.isArray(cachedData.works) ||
                !cachedData.categories.every(item => item && typeof item.id === 'string') ||
                !cachedData.folders.every(item => item && typeof item.id === 'string' && typeof item.catId === 'string') ||
                !cachedData.works.every(item => item && typeof item.catId === 'string' && Number.isFinite(item.timestamp))) return null;
            return cachedData;
        } catch (error) {
            return null;
        }
    }

    function writeHomeCache(data) {
        try {
            localStorage.setItem(HOME_CACHE_KEY, JSON.stringify({ timestamp: Date.now(), ...data }));
        } catch (error) {}
    }

    async function fetchHomeData() {
        const catSnap = await db.collection('categories').orderBy('order').get();
        const categories = catSnap.docs.map(doc => ({ id: doc.id, name: doc.data().name, order: doc.data().order }));
        const foldersByCategory = await Promise.all(categories.map(async category => {
            const foldersSnap = await db.collection('categories').doc(category.id).collection('folders').get();
            return foldersSnap.docs.map(doc => ({
                id: doc.id,
                catId: category.id,
                catName: category.name,
                name: doc.data().name
            }));
        }));
        const folders = foldersByCategory.flat();
        const worksByFolder = await Promise.all(folders.map(async folder => {
            const worksSnap = await db.collection('categories').doc(folder.catId).collection('folders').doc(folder.id)
                .collection('works').orderBy('timestamp', 'desc').limit(8).get();
            return worksSnap.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    catId: folder.catId,
                    catName: folder.catName,
                    folderName: folder.name,
                    timestamp: data.timestamp ? data.timestamp.toMillis() : 0,
                    title: data.title,
                    description: data.description,
                    imageUrl: data.imageUrl
                };
            });
        }));

        return { categories, folders, works: worksByFolder.flat() };
    }

    function renderHomeData(data) {
        const filtersContainer = document.getElementById('dynamic-filters');
        let filterHtml = `<button onclick="filterWorks('ALL')" class="category-btn active border border-white/20 text-white text-[10px] tracking-widest uppercase px-6 py-2 rounded-full transition-all hover:bg-white hover:text-black">ALL</button>`;
        data.categories.forEach(category => {
            filterHtml += `<button onclick="filterWorks('${category.id}')" id="btn-${category.id}" class="category-btn border border-white/20 text-gray-400 text-[10px] tracking-widest uppercase px-6 py-2 rounded-full transition-all hover:bg-white hover:text-black">${category.name}</button>`;
        });
        filtersContainer.innerHTML = filterHtml;
        allWorksGlobal = data.works.slice().sort((a, b) => b.timestamp - a.timestamp);
        renderWorks(allWorksGlobal.slice(0, 8));
    }
});

// ==========================================
// RENDER & FILTER LOGIC
// ==========================================
function renderWorks(worksArray) {
    const gridContainer = document.getElementById('work-grid');
    
    if (worksArray.length === 0) {
        gridContainer.innerHTML = '<p class="text-gray-600 italic tracking-widest text-[10px] uppercase col-span-full">No projects found in this sector.</p>';
        return;
    }

    let html = '';
    worksArray.forEach(work => {
        html += `
            <div class="work-card group relative cursor-pointer overflow-hidden rounded-[30px] bg-zinc-900/50 border border-white/5 h-[400px] md:h-[500px]" onclick="openImageViewer('${work.imageUrl}')">
                <img src="${work.imageUrl}" alt="${work.title}" loading="lazy" decoding="async" class="work-card-img w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700">
                
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="text-[8px] tracking-[0.3em] uppercase text-black bg-[#9A79FF] px-3 py-1 rounded-full font-bold">${work.catName}</span>
                        <span class="text-[9px] tracking-[0.2em] uppercase text-gray-400 border-b border-white/20">${work.folderName}</span>
                    </div>
                    <h3 class="text-3xl text-white luxury-title capitalize">${work.title}</h3>
                    ${work.description ? `<p class="text-xs text-gray-400 mt-3 line-clamp-2">${work.description}</p>` : ''}
                </div>
            </div>
        `;
    });
    gridContainer.innerHTML = html;
}

window.filterWorks = (catId) => {
    // 1. Update Button Styles
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active', 'text-white');
        btn.classList.add('text-gray-400');
    });
    
    if(catId === 'ALL') {
        event.currentTarget.classList.add('active', 'text-white');
        renderWorks(allWorksGlobal.slice(0, 8)); // Back to latest 8
    } else {
        const activeBtn = document.getElementById(`btn-${catId}`);
        if(activeBtn) activeBtn.classList.add('active', 'text-white');
        
        // Filter array based on category
        const filteredWorks = allWorksGlobal.filter(w => w.catId === catId);
        renderWorks(filteredWorks);
    }
}

// Simple Fullscreen Image Viewer logic (if user clicks on a photo in home)
window.openImageViewer = (url) => {
    // Agar tera project.html wala lightbox chahiye toh idhar uska link daal sakte hain,
    // Filhal mai ek simple full screen pop up de raha hu:
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 opacity-0 transition-opacity duration-300 cursor-pointer';
    overlay.innerHTML = `<img src="${url}" class="max-w-full max-h-full rounded-2xl shadow-2xl scale-95 transition-transform duration-300"><p class="absolute bottom-10 text-[10px] uppercase tracking-widest text-gray-500">Click anywhere to close</p>`;
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        overlay.querySelector('img').classList.remove('scale-95');
    }, 10);

    overlay.onclick = () => {
        overlay.classList.add('opacity-0');
        overlay.querySelector('img').classList.add('scale-95');
        setTimeout(() => overlay.remove(), 300);
    };
}