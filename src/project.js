// =========================================
// FIREBASE DATA FETCHING ENGINE
// =========================================

async function loadProjectGallery() {
    const params = new URLSearchParams(window.location.search);
    const catId = params.get('cat');
    const folderId = params.get('folder');

    const titleEl = document.getElementById('proj-title');
    const metaEl = document.getElementById('proj-meta');
    const descEl = document.getElementById('proj-desc');
    const gallery = document.getElementById('media-gallery');

    if (!catId || !folderId) return;

    try {
        // 1. Fetch Folder Details (Title & Description)
        const folderRef = db.collection('categories').doc(catId).collection('folders').doc(folderId);
        const folderSnap = await folderRef.get();
        
        if (folderSnap.exists) {
            const fData = folderSnap.data();
            titleEl.innerText = fData.name.toUpperCase();
            metaEl.innerText = `SYSTEM // ${catId.replace('-', ' ').toUpperCase()}`;
            // Agar folder description hai toh wo dikhao
            descEl.innerText = fData.description || "Injected media assets from the mainframe.";
        }

        // 2. Fetch All Works (Images) inside this folder
        const worksSnap = await folderRef.collection('works').orderBy('timestamp', 'desc').get();

        if (worksSnap.empty) {
            gallery.innerHTML = `<p class="text-gray-500 uppercase tracking-widest text-[10px]">No assets found in this directory.</p>`;
            return;
        }

        // 3. Render 5-Column Grid
        gallery.className = "columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4";
        
        gallery.innerHTML = worksSnap.docs.map((doc, imageIndex) => {
            const data = doc.data();
            return `
                <div class="break-inside-avoid reveal active mb-4">
                    <div class="glass p-2 rounded-2xl border border-white/5 hover:border-[#9A79FF]/30 transition-all duration-500 group overflow-hidden cursor-pointer" 
                         onclick="openLightbox('${data.imageUrl}')">
                        <img src="${data.imageUrl}" loading="${imageIndex === 0 ? 'eager' : 'lazy'}" decoding="async"
                             class="w-full h-auto rounded-xl object-cover opacity-80 group-hover:opacity-100 transition-all duration-700">
                    </div>
                </div>
            `;
        }).join('');

    } catch (error) {
        console.error("Critical Error:", error);
        gallery.innerHTML = `<p class="text-red-500 text-[10px]">DATA ACCESS DENIED.</p>`;
    }
}

// =========================================
// IMAGE PLAYER / LIGHTBOX ENGINE (ZOOM & ROTATE)
// =========================================
let currentZoom = 1;
let currentRotation = 0;

function openLightbox(imageSrc) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    
    img.src = imageSrc;
    currentZoom = 1;
    currentRotation = 0;
    applyTransform();
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function zoomIn() {
    currentZoom += 0.3;
    applyTransform();
}

function zoomOut() {
    if (currentZoom > 0.4) {
        currentZoom -= 0.3;
        applyTransform();
    }
}

function rotateImage() {
    currentRotation += 90;
    applyTransform();
}

function applyTransform() {
    const img = document.getElementById('lightbox-img');
    img.style.transform = `scale(${currentZoom}) rotate(${currentRotation}deg)`;
}

function shareProject() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert("[ ENCRYPTED LINK COPIED ]");
    });
}

// Initialize
window.addEventListener('DOMContentLoaded', loadProjectGallery);    