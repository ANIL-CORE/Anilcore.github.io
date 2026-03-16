// admin.js

let isLoginCardOpen = false;
let isSystemUnlocked = false;
let selectedFilesArray = []; 
let manageCategoriesData = []; 

let isUnlocking = false;
let isLocking = false;

function showLoginCard() {
    const overlay = document.getElementById('login-overlay');
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    const card = document.getElementById('login-card');
    card.classList.remove('scale-95');
    isLoginCardOpen = true; 
}

// 🚀 BILLION DOLLAR UNLOCK PROTOCOL 🚀
function triggerGhostProtocol() {
    if (isUnlocking) return;
    isUnlocking = true; 
    
    // 1. Instant Smooth Blur
    const default404 = document.getElementById('default-404');
    default404.style.transform = 'scale(0.9)';
    default404.style.filter = 'blur(10px)';
    default404.style.opacity = '0';
    
    setTimeout(() => {
        default404.classList.add('hidden');
        
        // 2. Show Glass UI
        const ghostUI = document.getElementById('ghost-ui');
        const ghostCard = document.getElementById('ghost-card');
        const typingText = document.getElementById('typing-text');
        const ghostBtn = document.getElementById('ghost-btn');
        
        ghostUI.classList.remove('hidden');
        
        // Let display:block register before animating opacity
        setTimeout(() => {
            ghostUI.classList.remove('opacity-0', 'pointer-events-none');
            ghostCard.classList.remove('scale-90');
            
            // 3. Fast Typing Effect
            setTimeout(() => {
                const text = "SYSTEM SECURED";
                let i = 0;
                typingText.innerHTML = "";
                
                function type() {
                    if (i < text.length) {
                        typingText.innerHTML += text.charAt(i);
                        i++;
                        setTimeout(type, 40); // Fast and responsive typing
                    } else {
                        // 4. Slide button up
                        setTimeout(() => {
                            ghostBtn.classList.remove('opacity-0', 'translate-y-4');
                        }, 100);
                    }
                }
                type();
            }, 400); // Wait for card to pop out
        }, 50);
    }, 500); // Very fast 404 exit
}

function proceedToLogin() {
    const ghostUI = document.getElementById('ghost-ui');
    const ghostCard = document.getElementById('ghost-card');
    
    ghostCard.style.transform = 'scale(0.95)';
    ghostUI.style.filter = 'blur(10px)';
    ghostUI.style.opacity = '0';
    
    setTimeout(() => {
        ghostUI.classList.add('hidden');
        showLoginCard();
    }, 500);
}

// 🛑 FAST LOCKDOWN PROTOCOL 🛑
function triggerLockdownProtocol() {
    if (isLocking) return;
    isLocking = true; 

    const adminUI = document.getElementById('admin-core-ui');
    adminUI.style.transition = 'all 0.6s ease';
    adminUI.style.filter = 'blur(20px)';
    adminUI.style.transform = 'scale(0.95)';
    adminUI.style.opacity = '0';
    
    const lockScreen = document.getElementById('lockdown-screen');
    const lockText = document.getElementById('lockdown-text');
    
    lockScreen.classList.remove('opacity-0', 'pointer-events-none');
    
    setTimeout(() => {
        const text = "INITIATING PURGE...";
        let i = 0;
        lockText.innerHTML = "";
        
        function type() {
            if (i < text.length) {
                lockText.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 30);
            } else {
                setTimeout(() => {
                    firebase.auth().signOut().then(() => { window.location.href = 'index.html'; });
                }, 500);
            }
        }
        type();
    }, 300);
}

function lockSystem() { 
    triggerLockdownProtocol(); 
}

window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('open') === 'true') setTimeout(() => { showLoginCard(); }, 300);
});

// STEALTH KEYLOGGER
let keyBuffer = "";
document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    keyBuffer += e.key.toLowerCase();
    if (keyBuffer.length > 10) keyBuffer = keyBuffer.slice(-10);
    
    if (!isLoginCardOpen && !isSystemUnlocked && !isUnlocking && keyBuffer.endsWith('admin')) { 
        triggerGhostProtocol(); 
        keyBuffer = ""; 
    }
    
    if (isSystemUnlocked && !isLocking && keyBuffer.endsWith('lock')) { 
        triggerLockdownProtocol(); 
        keyBuffer = ""; 
    }
});

firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        isSystemUnlocked = true;
        isLoginCardOpen = false; 
        document.getElementById('stealth-screen').style.display = 'none';
        document.getElementById('login-overlay').classList.add('opacity-0', 'pointer-events-none');
        const adminUI = document.getElementById('admin-core-ui');
        adminUI.classList.remove('hidden');
        document.title = "Core | Secure"; 
        setTimeout(() => adminUI.classList.remove('opacity-0', 'pointer-events-none'), 50);
        fetchCategoriesFromDB(); 
    } else {
        isSystemUnlocked = false;
        document.getElementById('admin-core-ui').classList.add('opacity-0', 'pointer-events-none', 'hidden');
        document.getElementById('stealth-screen').style.display = 'flex'; 
    }
});

function triggerIntruderAlert() {
    const card = document.getElementById('login-card');
    const form = document.getElementById('login-form');
    const header = document.getElementById('normal-header');
    const errorScreen = document.getElementById('elegant-error');
    
    form.classList.add('opacity-0', 'scale-95', 'blur-sm');
    header.classList.add('opacity-0', 'scale-95', 'blur-sm');
    
    setTimeout(() => {
        form.classList.add('hidden'); header.classList.add('hidden');
        errorScreen.classList.remove('hidden'); errorScreen.classList.add('flex'); 
        setTimeout(() => { errorScreen.classList.remove('opacity-0', 'scale-95', 'blur-md'); }, 50);
    }, 500);
    
    setTimeout(() => {
        errorScreen.classList.add('opacity-0', 'scale-95', 'blur-md');
        setTimeout(() => {
            errorScreen.classList.add('hidden'); errorScreen.classList.remove('flex');
            form.classList.remove('hidden'); header.classList.remove('hidden');
            setTimeout(() => { form.classList.remove('opacity-0', 'scale-95', 'blur-sm'); header.classList.remove('opacity-0', 'scale-95', 'blur-sm'); }, 50);
            document.getElementById('admin-pass').value = ''; 
        }, 500); 
    }, 2500); 
}

function loginWithEmail() {
    const email = document.getElementById('admin-email').value.trim();
    const pass = document.getElementById('admin-pass').value.trim();
    const btn = document.getElementById('btn-login');
    if(!email || !pass) return;
    btn.innerText = "AUTHENTICATING..."; btn.disabled = true;
    firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION)
        .then(() => firebase.auth().signInWithEmailAndPassword(email, pass))
        .then(() => { btn.innerText = "Authenticate"; btn.disabled = false; })
        .catch((error) => { triggerIntruderAlert(); btn.innerText = "Authenticate"; btn.disabled = false; });
}
document.getElementById('admin-pass').addEventListener('keypress', function (e) { if (e.key === 'Enter') loginWithEmail(); });

function showModule(moduleName) {
    document.querySelectorAll('.module').forEach(el => { 
        el.style.opacity = '0';
        el.style.transform = 'scale(0.98)';
        setTimeout(() => el.style.display = 'none', 300); 
    });
    setTimeout(() => {
        const activeMod = document.getElementById(moduleName + '-module');
        activeMod.style.display = 'block'; 
        setTimeout(() => {
            activeMod.style.opacity = '1';
            activeMod.style.transform = 'scale(1)';
            activeMod.classList.add('active');
        }, 50);
        const backBtn = document.getElementById('back-btn');
        moduleName === 'dashboard' ? backBtn.classList.add('hidden') : backBtn.classList.remove('hidden');
    }, 300);
}

// ---- ALL YOUR UPLOAD / MANAGE / PROFILE LOGIC BELOW THIS REMAINS SAFE ----

async function fetchCategoriesFromDB() {
    const catSelect = document.getElementById('category-select');
    catSelect.innerHTML = '<option value="" disabled selected>Loading DB...</option>';
    try {
        const snapshot = await db.collection('categories').orderBy('order').get();
        let optionsHtml = `<option value="" disabled selected>Select an existing category...</option><option value="NEW" class="text-[#C8B6FF] font-bold">➕ CREATE NEW CATEGORY</option>`;
        snapshot.forEach(doc => { optionsHtml += `<option value="${doc.id}">${doc.data().name}</option>`; });
        catSelect.innerHTML = optionsHtml;
    } catch (error) { catSelect.innerHTML = `<option value="NEW" class="text-[#C8B6FF] font-bold">➕ CREATE NEW CATEGORY</option>`; }
}
async function handleCategoryChange() {  
    const catVal = document.getElementById('category-select').value;
    const newCatInput = document.getElementById('new-category-input');
    const folderSelect = document.getElementById('folder-select');
    if (catVal === 'NEW') {
        newCatInput.classList.remove('hidden'); newCatInput.classList.add('flex');
        folderSelect.innerHTML = `<option value="NEW" selected>➕ CREATE NEW FOLDER</option>`; handleFolderChange(); 
    } else {
        newCatInput.classList.add('hidden'); newCatInput.classList.remove('flex');
        document.getElementById('new-folder-input').classList.add('hidden');
        folderSelect.innerHTML = '<option value="" disabled selected>Loading folders...</option>';
        try {
            const snap = await db.collection('categories').doc(catVal).collection('folders').get();
            let folderHtml = `<option value="" disabled selected>Select an existing folder...</option><option value="NEW" class="text-[#C8B6FF] font-bold">➕ CREATE NEW FOLDER</option>`;
            snap.forEach(doc => { folderHtml += `<option value="${doc.id}">${doc.data().name}</option>`; });
            folderSelect.innerHTML = folderHtml;
        } catch (e) { folderSelect.innerHTML = `<option value="NEW">➕ CREATE NEW FOLDER</option>`; }
    }
}
function handleFolderChange() {  
    const isNew = document.getElementById('folder-select').value === 'NEW';
    const input = document.getElementById('new-folder-input');
    isNew ? (input.classList.remove('hidden'), input.classList.add('flex')) : (input.classList.add('hidden'), input.classList.remove('flex'));
}
function toggleUploadMode() {  
    const isDevice = document.getElementById('upload-toggle').checked;
    document.getElementById('work-url').classList.toggle('hidden', isDevice);
    document.getElementById('work-file').classList.toggle('hidden', !isDevice);
    document.getElementById('lbl-link').className = isDevice ? "text-[10px] uppercase text-white font-bold px-2" : "text-[10px] uppercase text-gray-500 px-2";
    document.getElementById('lbl-device').className = isDevice ? "text-[10px] uppercase text-white font-bold px-2" : "text-[10px] uppercase text-gray-500 px-2";
    document.getElementById('dynamic-cards-container').innerHTML = ''; selectedFilesArray = [];
}
function generateCards() {
    const fileInput = document.getElementById('work-file');
    const container = document.getElementById('dynamic-cards-container');
    container.innerHTML = ''; selectedFilesArray = Array.from(fileInput.files);
    if (selectedFilesArray.length === 0) return;
    selectedFilesArray.forEach((file, index) => {
        const previewUrl = URL.createObjectURL(file); 
        const cardHTML = `
            <div class="bg-black/50 p-5 rounded-3xl border border-white/5 flex flex-col md:flex-row gap-5 items-start transition-all hover:border-white/20">
                <div class="w-full md:w-40 h-32 flex-shrink-0 bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden">
                    <img src="${previewUrl}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 flex flex-col gap-3 w-full">
                    <input type="text" id="card-title-${index}" placeholder="Project Title for Item ${index + 1}" class="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-[#9A79FF]">
                    <textarea id="card-desc-${index}" placeholder="Description for Item ${index + 1}" rows="2" class="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-[#9A79FF] resize-none"></textarea>
                </div>
            </div>`;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}
function generateWebLinkCard() {
    const urlInput = document.getElementById('work-url').value;
    const container = document.getElementById('dynamic-cards-container');
    if(!urlInput) { container.innerHTML = ''; return; }
    container.innerHTML = `
        <div class="bg-black/50 p-5 rounded-3xl border border-white/5 flex flex-col gap-3 w-full">
            <span class="text-[9px] tracking-[0.2em] text-gray-500 uppercase ml-2">Web Link Entry</span>
            <input type="text" id="card-title-web" placeholder="Project Title" class="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-[#9A79FF]">
            <textarea id="card-desc-web" placeholder="Description" rows="2" class="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-[#9A79FF] resize-none"></textarea>
        </div>`;
}

let finalCatName = ""; let finalFolderName = "";
function openVerifyModal() {  
    const catSelect = document.getElementById('category-select');
    finalCatName = catSelect.value === 'NEW' ? document.getElementById('new-category-name').value.trim() : catSelect.options[catSelect.selectedIndex]?.text;
    const folderSelect = document.getElementById('folder-select');
    finalFolderName = folderSelect.value === 'NEW' ? document.getElementById('new-folder-name').value.trim() : folderSelect.options[folderSelect.selectedIndex]?.text;
    const isDevice = document.getElementById('upload-toggle').checked;
    if (!finalCatName || !finalFolderName) return alert("[ ERROR ] : Target Path Missing");
    let totalItems = 0;
    if (isDevice) { if(selectedFilesArray.length === 0) return alert("[ ERROR ] : No files selected"); totalItems = selectedFilesArray.length; } 
    else { if(!document.getElementById('work-url').value) return alert("[ ERROR ] : Web link empty"); totalItems = 1; }
    document.getElementById('mod-count').innerText = `${totalItems} Node(s)`;
    document.getElementById('mod-path').innerText = `Root / ${finalCatName} / ${finalFolderName}`;
    const modal = document.getElementById('verify-modal'); const content = document.getElementById('verify-modal-content');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    setTimeout(() => { modal.classList.remove('opacity-0'); content.classList.remove('scale-95'); }, 10);
}
function closeVerifyModal() {  
    const modal = document.getElementById('verify-modal'); const content = document.getElementById('verify-modal-content');
    modal.classList.add('opacity-0'); content.classList.add('scale-95');
    setTimeout(() => { modal.classList.add('hidden'); modal.classList.remove('flex'); }, 300);
}

async function uploadDataToFirebase() {  
    const btn = document.getElementById('final-upload-btn'); btn.innerText = "INJECTING..."; btn.disabled = true;
    const isDevice = document.getElementById('upload-toggle').checked;
    if (!finalCatName || !finalFolderName) { btn.innerText = "Inject All ➔"; btn.disabled = false; return; }
    const catId = finalCatName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const folderId = finalFolderName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const CLOUD_NAME = "ddxkr225l"; const UPLOAD_PRESET = "anil_portfolio_preset"; const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`;

    try {
        const catRef = db.collection('categories').doc(catId);
        const catSnap = await catRef.get();
        if(!catSnap.exists) await catRef.set({ name: finalCatName, order: 999 }, { merge: true });
        else await catRef.set({ name: finalCatName }, { merge: true });
        const folderRef = catRef.collection('folders').doc(folderId);
        await folderRef.set({ name: finalFolderName }, { merge: true });

        const uploadPromises = []; 
        if (isDevice) {
            selectedFilesArray.forEach((file, index) => {
                const titleInput = document.getElementById(`card-title-${index}`).value || file.name;
                const descInput = document.getElementById(`card-desc-${index}`).value || "";
                const formData = new FormData(); formData.append('file', file); formData.append('upload_preset', UPLOAD_PRESET); formData.append('folder', `portfolio/${catId}/${folderId}`); 
                const uploadTask = fetch(CLOUDINARY_URL, { method: 'POST', body: formData }).then(r => r.json()).then(data => {
                    if (data.secure_url) return folderRef.collection('works').add({ title: titleInput, description: descInput, imageUrl: data.secure_url, timestamp: firebase.firestore.FieldValue.serverTimestamp() });
                    else throw new Error("Cloudinary error");
                });
                uploadPromises.push(uploadTask);
            });
        } else {
            const titleInput = document.getElementById('card-title-web').value || "Web Link Item";
            const descInput = document.getElementById('card-desc-web').value || "";
            const finalUrl = document.getElementById('work-url').value;
            const uploadTask = folderRef.collection('works').add({ title: titleInput, description: descInput, imageUrl: finalUrl, timestamp: firebase.firestore.FieldValue.serverTimestamp() });
            uploadPromises.push(uploadTask);
        }
        await Promise.all(uploadPromises); alert(`[ SUCCESS ]: Injected to Mainframe.`); location.reload(); 
    } catch (error) { console.error(error); alert("UPLOAD FAILED!"); btn.innerText = "Inject All ➔"; btn.disabled = false; }
}

async function loadManageCategoriesList() {
    const listEl = document.getElementById('category-list-manager');
    try {
        const snap = await db.collection('categories').get();
        manageCategoriesData = [];
        snap.forEach(doc => manageCategoriesData.push({ id: doc.id, ...doc.data() }));
        manageCategoriesData.sort((a, b) => (a.order || 999) - (b.order || 999));
        renderCategoryList();
        
        const catSelect = document.getElementById('manage-cat');
        let options = '<option value="" disabled selected>-- Select a Category --</option>';
        manageCategoriesData.forEach(cat => options += `<option value="${cat.id}">${cat.name}</option>`);
        catSelect.innerHTML = options;
        document.getElementById('manage-folder').innerHTML = '<option value="" disabled selected>Select category first...</option>';
        document.getElementById('manage-grid').innerHTML = ''; 
        document.getElementById('btn-rename-folder').classList.add('hidden');
    } catch (e) { console.error(e); }
}

function renderCategoryList() {
    const listEl = document.getElementById('category-list-manager'); let html = '';
    manageCategoriesData.forEach((cat, index) => {
        html += `
        <div class="flex items-center justify-between bg-black/40 p-4 rounded-2xl border border-white/5 mb-2 hover:border-[#3B82F6]/50 transition-colors">
            <span class="text-white text-sm luxury-title uppercase ml-2">${cat.name}</span>
            <div class="flex items-center gap-2">
                <button onclick="renameCategory('${cat.id}', '${cat.name}')" class="p-2 bg-blue-500/10 hover:bg-[#3B82F6] text-blue-400 hover:text-white rounded-lg transition-colors" title="Rename">✏️</button>
                <button onclick="moveCategory(${index}, -1)" class="p-2 bg-zinc-800/80 hover:bg-[#3B82F6] hover:text-black rounded-lg transition-colors" ${index === 0 ? 'disabled style="opacity:0.3"' : ''}>↑</button>
                <button onclick="moveCategory(${index}, 1)" class="p-2 bg-zinc-800/80 hover:bg-[#3B82F6] hover:text-black rounded-lg transition-colors" ${index === manageCategoriesData.length - 1 ? 'disabled style="opacity:0.3"' : ''}>↓</button>
                <button onclick="deleteCategoryFull('${cat.id}')" class="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded-lg text-[9px] uppercase tracking-widest font-bold ml-2">X</button>
            </div>
        </div>`;
    });
    listEl.innerHTML = html || '<p class="text-[10px] text-gray-500 ml-2">No data</p>';
}

function moveCategory(index, direction) {
    if (index + direction < 0 || index + direction >= manageCategoriesData.length) return;
    const temp = manageCategoriesData[index]; manageCategoriesData[index] = manageCategoriesData[index + direction]; manageCategoriesData[index + direction] = temp;
    document.getElementById('save-order-btn').classList.remove('hidden'); renderCategoryList();
}
async function saveCategoryOrder() {
    const btn = document.getElementById('save-order-btn'); btn.innerText = "SAVING...";
    try {
        const batch = db.batch(); manageCategoriesData.forEach((cat, index) => batch.update(db.collection('categories').doc(cat.id), { order: index }));
        await batch.commit(); btn.classList.add('hidden'); alert("Order synchronized."); btn.innerText = "Save Order";
    } catch (e) { alert("Failed."); btn.innerText = "Save Order"; }
}
async function deleteCategoryFull(catId) {
    if(prompt("Type 'DELETE' to wipe category from mainframe:") !== 'DELETE') return;
    try { await db.collection('categories').doc(catId).delete(); loadManageCategoriesList(); } catch (e) { alert("Failed to delete."); }
}

async function renameCategory(catId, oldName) {
    const newName = prompt("Enter new name for category:", oldName);
    if (!newName || newName.trim() === "" || newName === oldName) return;
    try {
        await db.collection('categories').doc(catId).update({ name: newName.trim() });
        loadManageCategoriesList(); 
        fetchCategoriesFromDB(); 
    } catch(e) { alert("Failed to rename category."); }
}

async function loadManageFolders() {
    const catId = document.getElementById('manage-cat').value; const folderSelect = document.getElementById('manage-folder');
    document.getElementById('manage-grid').innerHTML = ''; 
    document.getElementById('btn-rename-folder').classList.add('hidden'); 
    try {
        const snapshot = await db.collection('categories').doc(catId).collection('folders').get();
        let options = '<option value="" disabled selected>-- Select Folder --</option>';
        snapshot.forEach(doc => options += `<option value="${doc.id}">${doc.data().name}</option>`);
        folderSelect.innerHTML = options;
    } catch (e) {}
}

async function renameFolder() {
    const catId = document.getElementById('manage-cat').value;
    const folderSelect = document.getElementById('manage-folder');
    const folderId = folderSelect.value;
    if(!catId || !folderId) return;

    const oldName = folderSelect.options[folderSelect.selectedIndex].text;
    const newName = prompt("Enter new name for folder:", oldName);
    if (!newName || newName.trim() === "" || newName === oldName) return;

    try {
        await db.collection('categories').doc(catId).collection('folders').doc(folderId).update({ name: newName.trim() });
        loadManageFolders(); 
    } catch(e) { alert("Failed to rename folder."); }
}

async function fetchManageItems() {
    const catId = document.getElementById('manage-cat').value; 
    const folderId = document.getElementById('manage-folder').value; 
    const grid = document.getElementById('manage-grid');
    
    if(folderId) document.getElementById('btn-rename-folder').classList.remove('hidden'); 

    try {
        const worksSnap = await db.collection('categories').doc(catId).collection('folders').doc(folderId).collection('works').orderBy('timestamp', 'desc').get();
        let html = ''; 
        worksSnap.forEach(doc => { 
            const work = doc.data(); 
            const safeTitle = encodeURIComponent(work.title || "");
            const safeDesc = encodeURIComponent(work.description || "");

            html += `
            <div class="bg-black/50 border border-white/5 rounded-3xl p-3 hover:border-[#3B82F6]/30 transition-all group flex flex-col justify-between">
                <div>
                    <div class="w-full h-32 rounded-2xl overflow-hidden mb-3"><img src="${work.imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"></div>
                    <h4 class="text-white text-xs truncate px-1 mb-3 luxury-title">${work.title}</h4>
                </div>
                <div class="flex gap-2 mt-auto">
                    <button onclick="openEditItemModal('${catId}', '${folderId}', '${doc.id}', '${safeTitle}', '${safeDesc}')" class="w-1/2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white border border-blue-500/30 text-[9px] uppercase tracking-widest py-3 rounded-xl font-bold transition-colors">
                        ✏️ Edit
                    </button>
                    <button onclick="deleteWork('${catId}', '${folderId}', '${doc.id}')" class="w-1/2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/30 text-[9px] uppercase tracking-widest py-3 rounded-xl font-bold transition-colors">
                        X Delete
                    </button>
                </div>
            </div>`; 
        });
        grid.innerHTML = html;
    } catch (e) {}
}

async function deleteWork(catId, folderId, workId) {
    if(!confirm("Erase item from mainframe?")) return;
    try { await db.collection('categories').doc(catId).collection('folders').doc(folderId).collection('works').doc(workId).delete(); fetchManageItems(); } catch (e) {}
}

function openEditItemModal(catId, folderId, workId, encTitle, encDesc) {
    document.getElementById('edit-cat-id').value = catId;
    document.getElementById('edit-folder-id').value = folderId;
    document.getElementById('edit-work-id').value = workId;
    
    document.getElementById('edit-item-title').value = decodeURIComponent(encTitle);
    document.getElementById('edit-item-desc').value = decodeURIComponent(encDesc);

    const modal = document.getElementById('edit-item-modal');
    const content = document.getElementById('edit-item-content');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    setTimeout(() => { modal.classList.remove('opacity-0'); content.classList.remove('scale-95'); }, 10);
}

function closeEditItemModal() {
    const modal = document.getElementById('edit-item-modal');
    const content = document.getElementById('edit-item-content');
    modal.classList.add('opacity-0'); content.classList.add('scale-95');
    setTimeout(() => { modal.classList.add('hidden'); modal.classList.remove('flex'); }, 300);
}

async function saveItemEdits() {
    const btn = document.getElementById('save-edit-btn');
    btn.innerText = "SAVING..."; btn.disabled = true;

    const catId = document.getElementById('edit-cat-id').value;
    const folderId = document.getElementById('edit-folder-id').value;
    const workId = document.getElementById('edit-work-id').value;
    const newTitle = document.getElementById('edit-item-title').value.trim();
    const newDesc = document.getElementById('edit-item-desc').value.trim();

    try {
        await db.collection('categories').doc(catId).collection('folders').doc(folderId).collection('works').doc(workId).update({
            title: newTitle,
            description: newDesc
        });
        closeEditItemModal();
        fetchManageItems(); 
    } catch (e) {
        console.error(e);
        alert("Failed to update item.");
    } finally {
        btn.innerText = "Save Changes ➔"; btn.disabled = false;
    }
}

let profileImagesLocal = []; 

function renderProfileImages() {
    const grid = document.getElementById('prof-img-grid');
    let html = '';
    profileImagesLocal.forEach((img, index) => {
        const isMain = img.isMain;
        html += `
            <div class="relative w-full h-36 rounded-2xl overflow-hidden ${isMain ? 'ring-2 ring-[#9A79FF] ring-offset-2 ring-offset-[#050505]' : 'border border-white/10'} group bg-zinc-900 transition-all duration-500">
                <img src="${img.url}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100">
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-3 backdrop-blur-sm">
                    <div class="flex justify-between items-start">
                        <button type="button" onclick="setMainProfileImage(${index})" class="${isMain ? 'text-[#9A79FF]' : 'text-white hover:text-[#9A79FF]'} bg-white/10 p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110" title="Set as Main">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                        </button>
                        <button type="button" onclick="removeProfileImage(${index})" class="text-gray-300 hover:text-white bg-red-500/20 hover:bg-red-500 p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    <div class="flex justify-center gap-3">
                        <button type="button" onclick="moveProfileImage(${index}, -1)" class="text-white bg-black/60 hover:bg-white hover:text-black rounded-full w-8 h-8 flex items-center justify-center transition-transform hover:scale-110" ${index === 0 ? 'disabled style="opacity:0.3; cursor:not-allowed;"' : ''}>←</button>
                        <button type="button" onclick="moveProfileImage(${index}, 1)" class="text-white bg-black/60 hover:bg-white hover:text-black rounded-full w-8 h-8 flex items-center justify-center transition-transform hover:scale-110" ${index === profileImagesLocal.length - 1 ? 'disabled style="opacity:0.3; cursor:not-allowed;"' : ''}>→</button>
                    </div>
                </div>
                ${isMain ? '<div class="absolute bottom-0 left-0 w-full bg-gradient-to-r from-[#9A79FF] to-[#C8B6FF] text-center text-[8px] text-black uppercase tracking-widest font-bold py-1.5 shadow-[0_0_10px_#9A79FF]">Main Cover</div>' : ''}
            </div>
        `;
    });
    grid.innerHTML = html || '<div class="col-span-full flex flex-col items-center justify-center p-8 bg-black/30 border border-dashed border-white/10 rounded-2xl"><span class="text-2xl mb-2 opacity-50">🖼️</span><p class="text-gray-500 text-[10px] uppercase tracking-widest">Gallery Empty</p></div>';
}

function addProfileImageLink() {
    const input = document.getElementById('new-prof-img-url');
    const url = input.value.trim();
    if(!url) return;
    const isFirst = profileImagesLocal.length === 0;
    profileImagesLocal.push({ url: url, isMain: isFirst });
    input.value = '';
    renderProfileImages();
}

async function uploadProfileImageToCloudinary() {
    const fileInput = document.getElementById('prof-device-upload');
    if(!fileInput.files.length) return;
    
    const files = Array.from(fileInput.files);
    const btn = document.getElementById('save-profile-btn');
    const oldText = btn.innerText;
    btn.innerText = `UPLOADING ${files.length} ASSET(S)...`; 
    btn.disabled = true;

    const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'anil_portfolio_preset'); 
        formData.append('folder', 'portfolio/profile');

        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/ddxkr225l/auto/upload`, { method: 'POST', body: formData });
            const data = await res.json();
            return data.secure_url ? data.secure_url : null;
        } catch(e) { return null; }
    });

    const results = await Promise.all(uploadPromises);
    
    let added = 0;
    results.forEach(url => {
        if(url) {
            const isFirst = profileImagesLocal.length === 0;
            profileImagesLocal.push({ url: url, isMain: isFirst });
            added++;
        }
    });

    if(added > 0) renderProfileImages();
    btn.innerText = oldText; btn.disabled = false; fileInput.value = '';
}

function removeProfileImage(index) {
    const wasMain = profileImagesLocal[index].isMain;
    profileImagesLocal.splice(index, 1);
    if(wasMain && profileImagesLocal.length > 0) profileImagesLocal[0].isMain = true;
    renderProfileImages();
}

function setMainProfileImage(index) {
    profileImagesLocal.forEach(img => img.isMain = false);
    profileImagesLocal[index].isMain = true;
    renderProfileImages();
}

function moveProfileImage(index, dir) {
    if(index + dir < 0 || index + dir >= profileImagesLocal.length) return;
    const temp = profileImagesLocal[index];
    profileImagesLocal[index] = profileImagesLocal[index + dir];
    profileImagesLocal[index + dir] = temp;
    renderProfileImages();
}

async function loadProfileData() {
    try {
        const docSnap = await db.collection('system').doc('profile').get();
        if (docSnap.exists) {
            const data = docSnap.data();
            
            if(data.images && Array.isArray(data.images)) {
                profileImagesLocal = data.images;
            } else if (data.imageUrl) {
                profileImagesLocal = [{ url: data.imageUrl, isMain: true }];
            } else { profileImagesLocal = []; }
            renderProfileImages();

            if(data.name) document.getElementById('prof-name').value = data.name;
            if(data.bio) document.getElementById('prof-bio').value = data.bio;
            if(data.hobbies) document.getElementById('prof-hobbies').value = data.hobbies;
            if(data.vibe) document.getElementById('prof-vibe').value = data.vibe;
            
            if(data.socials) {
                document.getElementById('link-facebook').value = data.socials.facebook || '';
                document.getElementById('link-twitter').value = data.socials.twitter || '';
                document.getElementById('link-instagram').value = data.socials.instagram || '';
                document.getElementById('link-whatsapp').value = data.socials.whatsapp || '';
                document.getElementById('link-linkedin').value = data.socials.linkedin || '';
                document.getElementById('link-pinterest').value = data.socials.pinterest || '';
            }
        }
    } catch (error) { console.error("Error loading profile:", error); }
}

async function saveProfileData() {
    const btn = document.getElementById('save-profile-btn');
    btn.innerText = "SYNCING TO MAINFRAME..."; btn.disabled = true;

    const profileData = {
        images: profileImagesLocal, 
        name: document.getElementById('prof-name').value.trim(),
        bio: document.getElementById('prof-bio').value.trim(),
        hobbies: document.getElementById('prof-hobbies').value.trim(),
        vibe: document.getElementById('prof-vibe').value.trim(),
        socials: {
            facebook: document.getElementById('link-facebook').value.trim(),
            twitter: document.getElementById('link-twitter').value.trim(),
            instagram: document.getElementById('link-instagram').value.trim(),
            whatsapp: document.getElementById('link-whatsapp').value.trim(),
            linkedin: document.getElementById('link-linkedin').value.trim(),
            pinterest: document.getElementById('link-pinterest').value.trim()
        },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
        await db.collection('system').doc('profile').set(profileData, { merge: true });
        btn.innerText = "Save & Update Mainframe ➔"; btn.disabled = false;
        alert("[ SUCCESS ] Profile updated successfully!");
    } catch (error) {
        btn.innerText = "Save & Update Mainframe ➔"; btn.disabled = false;
        alert("[ ERROR ] Failed to update profile.");
    }
}