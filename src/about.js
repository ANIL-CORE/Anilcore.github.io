// src/about.js

document.addEventListener('DOMContentLoaded', async () => {
    
    // Animation Logic
    const revealElements = document.querySelectorAll('.reveal');
    setTimeout(() => {
        revealElements.forEach((el, index) => {
            setTimeout(() => { el.classList.add('active'); }, index * 100);
        });
    }, 300);

    // Optional 3D tilt effect on container
    const photoContainer = document.querySelector('.about-photo-container');
    if (photoContainer) {
        photoContainer.addEventListener('mousemove', (e) => {
            const rect = photoContainer.getBoundingClientRect();
            const x = e.clientX - rect.left; const y = e.clientY - rect.top;
            const centerX = rect.width / 2; const centerY = rect.height / 2;
            photoContainer.style.transform = `perspective(1000px) rotateX(${((y - centerY) / centerY) * -5}deg) rotateY(${((x - centerX) / centerX) * 5}deg)`;
        });
        photoContainer.addEventListener('mouseleave', () => {
            photoContainer.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
            photoContainer.style.transition = 'transform 0.5s ease';
        });
        photoContainer.addEventListener('mouseenter', () => { photoContainer.style.transition = 'none'; });
    }

    // ==========================================
    // FETCH DATA FROM FIREBASE
    // ==========================================
    let currentSlide = 0;
    let totalSlides = 0;
    const carousel = document.getElementById('about-carousel');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const indicators = document.getElementById('carousel-indicators');

    try {
        const docSnap = await db.collection('system').doc('profile').get();
        if (docSnap.exists) {
            const data = docSnap.data();

            // 1. CAROUSEL IMAGE SETUP
            if (data.images && data.images.length > 0) {
                totalSlides = data.images.length;
                
                // Sort array: 'Main' image should be at index 0
                const sortedImages = [...data.images].sort((a, b) => (b.isMain ? 1 : 0) - (a.isMain ? 1 : 0));
                
                let slidesHtml = '';
                let indicatorsHtml = '';
                sortedImages.forEach((img, i) => {
                    slidesHtml += `<img src="${img.url}" class="w-full h-full object-cover shrink-0 about-photo">`;
                    indicatorsHtml += `<button class="w-2 h-2 rounded-full transition-all ${i === 0 ? 'bg-[#9A79FF] w-6' : 'bg-white/30 hover:bg-white/60'}" onclick="goToSlide(${i})"></button>`;
                });
                
                carousel.innerHTML = slidesHtml;
                indicators.innerHTML = indicatorsHtml;

                // Show arrows only if more than 1 image
                if (totalSlides > 1) {
                    prevBtn.classList.remove('hidden');
                    nextBtn.classList.remove('hidden');
                }
            } else if (data.imageUrl) {
                carousel.innerHTML = `<img src="${data.imageUrl}" class="w-full h-full object-cover shrink-0 about-photo">`;
            }

            // Carousel Functions
            window.goToSlide = (index) => {
                currentSlide = index;
                carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
                Array.from(indicators.children).forEach((btn, i) => {
                    btn.className = i === currentSlide ? 'w-6 h-2 rounded-full transition-all bg-[#9A79FF]' : 'w-2 h-2 rounded-full transition-all bg-white/30 hover:bg-white/60';
                });
            };

            if(prevBtn) prevBtn.onclick = () => goToSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
            if(nextBtn) nextBtn.onclick = () => goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);

            // 2. Set Texts
            if (data.name) document.getElementById('about-name').innerText = data.name;
            if (data.bio) document.getElementById('about-bio').innerText = data.bio;

            // 3. Set Lists (Split by comma)
            const mapList = (text, elementId) => {
                if (!text) return;
                const arr = text.split(',').map(item => item.trim()).filter(i => i);
                let html = '';
                arr.forEach(item => { html += `<li>• ${item}</li>`; });
                document.getElementById(elementId).innerHTML = html;
            };
            mapList(data.hobbies, 'about-hobbies');
            mapList(data.vibe, 'about-vibe');

            // 4. Render Social Icons
            const wrapper = document.getElementById('social-links-wrapper');
            let socialHtml = '';
            const svgs = {
                facebook: '<svg viewBox="0 0 320 512" height="1.2em" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path></svg>',
                twitter: '<svg height="1.2em" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M42,12.429c-1.323,0.586-2.746,0.977-4.247,1.162c1.526-0.906,2.7-2.351,3.251-4.058c-1.428,0.837-3.01,1.452-4.693,1.776C34.967,9.884,33.05,9,30.926,9c-4.08,0-7.387,3.278-7.387,7.32c0,0.572,0.067,1.129,0.193,1.67c-6.138-0.308-11.582-3.226-15.224-7.654c-0.64,1.082-1,2.349-1,3.686c0,2.541,1.301,4.778,3.285,6.096c-1.211-0.037-2.351-0.374-3.349-0.914c0,0.022,0,0.055,0,0.086c0,3.551,2.547,6.508,5.923,7.181c-0.617,0.169-1.269,0.263-1.941,0.263c-0.477,0-0.942-0.054-1.392-0.135c0.94,2.902,3.667,5.023,6.898,5.086c-2.528,1.96-5.712,3.134-9.174,3.134c-0.598,0-1.183-0.034-1.761-0.104C9.268,36.786,13.152,38,17.321,38c13.585,0,21.017-11.156,21.017-20.834c0-0.317-0.01-0.633-0.025-0.945C39.763,15.197,41.013,13.905,42,12.429"></path></svg>',
                instagram: '<svg xmlns="http://www.w3.org/2000/svg" height="1.2em" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"></path></svg>',
                whatsapp: '<svg xmlns="http://www.w3.org/2000/svg" height="1.2em" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>',
                linkedin: '<svg xmlns="http://www.w3.org/2000/svg" height="1.2em" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>',
                pinterest: '<svg xmlns="http://www.w3.org/2000/svg" height="1.2em" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 0 0-2.915 15.452c-.086-.633-.163-1.593.034-2.288.18-.641 1.16-4.904 1.16-4.904s-.295-.591-.295-1.464c0-1.376.8-2.404 1.794-2.404.846 0 1.253.635 1.253 1.396 0 .85-.54 2.122-.822 3.3-.236.985.491 1.79 1.458 1.79 1.75 0 3.096-1.847 3.096-4.512 0-2.355-1.693-4.001-4.113-4.001-2.793 0-4.428 2.095-4.428 4.256 0 .856.328 1.776.738 2.274.081.099.092.185.068.286-.073.308-.236.953-.268 1.085-.043.18-.146.22-.335.13-1.246-.587-2.023-2.417-2.023-3.896 0-3.167 2.298-6.074 6.643-6.074 3.488 0 6.195 2.483 6.195 5.79 0 3.468-2.193 6.26-5.242 6.26-1.018 0-1.973-.529-2.3-1.152l-.624 2.373c-.225.864-.836 1.942-1.247 2.6A8 8 0 1 0 8 0z"/></svg>'
            };

            if(data.socials) {
                for (const [platform, link] of Object.entries(data.socials)) {
                    if(link) {
                        socialHtml += `
                            <a href="${link}" target="_blank">
                                <li class="icon ${platform}">
                                    <span class="tooltip">${platform.charAt(0).toUpperCase() + platform.slice(1)}</span>
                                    ${svgs[platform]}
                                </li>
                            </a>
                        `;
                    }
                }
            }
            wrapper.innerHTML = socialHtml;

        }
    } catch (error) {
        console.error("Error loading from Mainframe:", error);
    }
});