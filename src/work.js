// src/work.js

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('dynamic-categories-grid');
    if (!grid) return;

    try {
        // Fetch all categories ordered by the Admin Panel arrangement
        const catSnap = await db.collection('categories').orderBy('order').get();
        
        if (catSnap.empty) {
            grid.innerHTML = '<p class="text-gray-500 tracking-widest text-[10px] uppercase ml-2">No Disciplines Found in Database.</p>';
            return;
        }

        let index = 1;
        
        // Map through each category and build the PRO List Card
        const catPromises = catSnap.docs.map(async (doc, imageIndex) => {
            const catId = doc.id;
            const catData = doc.data();
            const catName = catData.name;
            const num = index < 10 ? `0${index}` : index; // 01, 02 formatting
            index++;

            // TERA PURANA LOGIC: Default Cover Image (Agar photo na mile)
            let coverImg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964"; 
            
            // Automatically Cover Image dhoondhne ka logic
            try {
                const foldersSnap = await db.collection('categories').doc(catId).collection('folders').limit(1).get();
                if (!foldersSnap.empty) {
                    const firstFolderId = foldersSnap.docs[0].id;
                    const worksSnap = await db.collection('categories').doc(catId).collection('folders').doc(firstFolderId).collection('works').orderBy('timestamp', 'desc').limit(1).get();
                    if (!worksSnap.empty) {
                        coverImg = worksSnap.docs[0].data().imageUrl;
                    }
                }
            } catch(e) { console.log("Cover fetch issue for: " + catName); }

            // Return The Sleek Interactive Row HTML
            return `
                <a href="category.html?id=${catId}" class="group relative block bg-zinc-900/30 p-8 md:p-12 rounded-[40px] border border-white/5 hover:border-[#9A79FF]/50 transition-all duration-700 overflow-hidden">
                    
                    <div class="absolute inset-0 z-0">
                        <img src="${coverImg}" loading="${imageIndex === 0 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover opacity-0 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700">
                    </div>
                    
                    <div class="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-0"></div>

                    <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div class="flex items-end gap-6 md:gap-10">
                            <span class="text-sm md:text-xl font-mono text-gray-600 group-hover:text-[#9A79FF] transition-colors">${num}</span>
                            <h2 class="text-4xl md:text-7xl luxury-title uppercase tracking-tighter text-white group-hover:translate-x-4 transition-transform duration-500 drop-shadow-2xl">${catName}</h2>
                        </div>
                        
                        <div class="flex items-center gap-4">
                            <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#9A79FF] group-hover:border-[#9A79FF] group-hover:text-black transition-all duration-300 backdrop-blur-md">
                                <svg class="w-5 h-5 transform group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>
                            </div>
                        </div>
                    </div>
                </a>
            `;
        });

        // Wait for all covers to load and inject into HTML
        const results = await Promise.all(catPromises);
        grid.innerHTML = results.join('');

    } catch (error) {
        console.error("Database Error: ", error);
        grid.innerHTML = '<p class="text-red-500 tracking-widest text-[10px] uppercase ml-2">DATABASE CONNECTION FAILED.</p>';
    }
});