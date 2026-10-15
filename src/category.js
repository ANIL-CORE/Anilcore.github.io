// src/category.js

document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const categoryId = params.get('id');

    const titleEl = document.getElementById('category-title');
    const countEl = document.getElementById('category-count');
    const grid = document.getElementById('category-grid');

    if (!categoryId) {
        titleEl.innerText = "NOT FOUND";
        countEl.innerText = "0 PROJECTS";
        grid.innerHTML = `<p class="text-red-500 tracking-widest text-[10px] uppercase">No Category ID provided in URL.</p>`;
        return;
    }

    try {
        // 1. Get exact category name from DB for perfection
        const catDoc = await db.collection('categories').doc(categoryId).get();
        if(catDoc.exists && catDoc.data().name) {
            titleEl.innerText = catDoc.data().name;
        } else {
            // Fallback
            titleEl.innerText = categoryId.replace('-', ' ').toUpperCase();
        }

        // 2. Fetch Folders
        const foldersSnap = await db.collection('categories').doc(categoryId).collection('folders').get();
        
        if (foldersSnap.empty) {
            countEl.innerText = "0 PROJECTS FOUND";
            grid.innerHTML = `
                <div class="col-span-full py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-[40px] bg-black/20 backdrop-blur-sm">
                    <span class="text-4xl mb-4 opacity-50">📂</span>
                    <p class="text-gray-500 italic tracking-widest text-[10px] uppercase">No projects injected in this sector yet.</p>
                </div>`;
            return;
        }

        // 3. Build Cards with Cover Image Logic
        const folderPromises = foldersSnap.docs.map(async (doc, imageIndex) => {
            const folderData = doc.data();
            const folderId = doc.id;

            // Fetch Cover Image (latest image in folder)
            const worksSnap = await db.collection('categories').doc(categoryId)
                                      .collection('folders').doc(folderId)
                                      .collection('works').orderBy('timestamp', 'desc').limit(1).get();
            
            let coverImg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800"; 
            if (!worksSnap.empty) {
                coverImg = worksSnap.docs[0].data().imageUrl;
            }

            // The Luxury Card HTML
            return `
                <a href="project.html?cat=${categoryId}&folder=${folderId}" class="group relative block bg-zinc-900/30 p-4 rounded-[40px] border border-white/5 hover:border-[#9A79FF]/50 transition-all duration-500 overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(154,121,255,0.15)]">
                    
                    <div class="relative h-[350px] sm:h-[400px] rounded-[30px] overflow-hidden bg-black">
                        <img src="${coverImg}" loading="${imageIndex === 0 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-all duration-500"></div>
                    </div>
                    
                    <div class="mt-6 px-4 flex justify-between items-end pb-2">
                        <div>
                            <h3 class="luxury-title text-2xl tracking-tighter uppercase text-white group-hover:text-[#9A79FF] transition-colors">${folderData.name}</h3>
                            <p class="text-[9px] text-gray-500 mt-2 tracking-[0.2em] uppercase">Project Folder</p>
                        </div>
                        <div class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#9A79FF] group-hover:border-[#9A79FF] group-hover:text-black transition-all duration-300">
                            <svg class="w-4 h-4 transform group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>
                        </div>
                    </div>
                </a>
            `;
        });

        // 4. Inject when all images are found
        const results = await Promise.all(folderPromises);
        grid.innerHTML = results.join('');
        countEl.innerText = `${results.length} PROJECTS FOUND`;
        
        // Trigger reveal animation for grid
        setTimeout(() => grid.classList.add('active'), 50);

    } catch (error) {
        console.error("Database Error:", error);
        countEl.innerText = "SYSTEM ERROR";
        grid.innerHTML = '<p class="text-red-500 tracking-widest text-[10px] uppercase">Mainframe connection lost.</p>';
    }
});