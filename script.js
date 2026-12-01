/* ================================================================
   DATA PROYEK
   - Setiap proyek memiliki 3 gambar di array `images` yang bisa di-slide
     langsung di kartu maupun di modal pratinjau.
   - Isi `demoUrl` dengan URL live demo proyek Anda.
   - Jika `demoUrl` dikosongkan (''), tombol "Lihat Demo" otomatis disembunyikan.
================================================================ */
const DEFAULT_FALLBACK_IMAGE = 'project-thumb-default.png';

const projects = [
    {
        id: 'sistem-perpustakaan',
        title: 'Sistem Perpustakaan',
        shortDescription:
            'Aplikasi manajemen sirkulasi buku dengan Role-Based Access Control (RBAC) yang memisahkan hak akses administrator dan pustakawan.',
        description:
            'Aplikasi manajemen sirkulasi buku berbasis web dengan Role-Based Access Control (RBAC) yang memisahkan hak akses administrator dan pustakawan. Dilengkapi pengelolaan katalog, pencatatan peminjaman/pengembalian, serta laporan sirkulasi berbasis relasi database MySQL.',
        tags: ['PHP', 'MySQL', 'OOP', 'RBAC'],
        icon: 'fa-solid fa-book',
        iconBg: 'bg-sky-500/10 border-sky-400/15',
        iconColor: 'text-sky-400',
        images: ['login.png', 'dashboard.png', 'laporan.png'],
        // Ganti dengan URL Live Demo proyek Anda (kosongkan '' jika belum ada)
        demoUrl: 'https://demo-perpustakaan.example.com',
    },
    {
        id: 'sistem-penggajian',
        title: 'Sistem Penggajian',
        shortDescription:
            'Aplikasi penggajian karyawan dengan autentikasi password hashing, perhitungan otomatis, dan cetak slip gaji yang presisi.',
        description:
            'Sistem penggajian karyawan berbasis web dengan autentikasi aman menggunakan password hashing, perhitungan tunjangan/potongan terstruktur, serta fitur cetak slip gaji presisi. Dibangun menggunakan PHP OOP dengan pemisahan logika dan struktur database yang rapi.',
        tags: ['PHP OOP', 'MySQL', 'HTML/CSS'],
        icon: 'fa-solid fa-money-check-dollar',
        iconBg: 'bg-emerald-500/10 border-emerald-400/15',
        iconColor: 'text-emerald-400',
        images: ['penggajian-login.png', 'penggajian-dashboard.png', 'penggajian-slip.png'],
        // Ganti dengan URL Live Demo proyek Anda (kosongkan '' jika belum ada)
        demoUrl: 'https://bsu-app-inventory.vercel.app/',
    },
    {
        id: 'circular-playlist-manager',
        title: 'Circular Playlist Manager',
        shortDescription:
            'Implementasi struktur data Circular Linked List dengan Python untuk simulasi pemutar musik—tambah, hapus, dan putar lagu secara melingkar.',
        description:
            'Implementasi struktur data Circular Linked List menggunakan Python untuk mensimulasikan pemutar musik—menambah, menghapus, dan memutar lagu secara melingkar. Proyek ini berfokus pada pengelolaan pointer, efisiensi traversal node, dan desain kelas berorientasi objek.',
        tags: ['Python', 'Struktur Data', 'OOP'],
        icon: 'fa-brands fa-python',
        iconBg: 'bg-amber-500/10 border-amber-400/15',
        iconColor: 'text-amber-400',
        images: ['playlist-1.png', 'playlist-2.png', 'playlist-3.png'],
        // Ganti dengan URL Live Demo proyek Anda (kosongkan '' jika belum ada)
        demoUrl: 'https://demo-playlist.example.com',
    },
];

/* ================================================================
   1. RESET HASH ON LOAD
================================================================ */
if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname);
}
window.addEventListener('beforeunload', () => window.scrollTo(0, 0));

/* ================================================================
   2. NAVBAR GLASSMORPHISM ON SCROLL
================================================================ */
const navbar = document.getElementById('navbar');
window.addEventListener(
    'scroll',
    () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    },
    { passive: true }
);

/* ================================================================
   3. HAMBURGER MOBILE MENU
================================================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const hb1 = document.getElementById('hb1');
const hb2 = document.getElementById('hb2');
const hb3 = document.getElementById('hb3');
let menuOpen = false;

const closeMenu = () => {
    menuOpen = false;
    mobileMenu.classList.add('hidden');
    hamburger.setAttribute('aria-expanded', 'false');
    hb1.style.transform = '';
    hb2.style.opacity = '';
    hb3.style.transform = '';
};

hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('hidden', !menuOpen);
    hamburger.setAttribute('aria-expanded', String(menuOpen));
    hb1.style.transform = menuOpen ? 'translateY(8px) rotate(45deg)' : '';
    hb2.style.opacity = menuOpen ? '0' : '';
    hb3.style.transform = menuOpen ? 'translateY(-8px) rotate(-45deg)' : '';
});

document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
});

/* ================================================================
   4. RENDER PROJECT CARDS (3-IMAGE SLIDER + LIHAT DEMO)
================================================================ */
const projectGrid = document.getElementById('projectGrid');

function renderProjectCards() {
    if (!projectGrid) return;

    const delayClasses = ['', 'reveal-d1', 'reveal-d2'];

    projectGrid.innerHTML = '';

    projects.forEach((project, index) => {
        const hasLiveDemo = Boolean(project.demoUrl && project.demoUrl.trim() !== '');
        const images =
            project.images && project.images.length > 0
                ? project.images
                : [DEFAULT_FALLBACK_IMAGE];

        let cardSlideIndex = 0;

        const article = document.createElement('article');
        article.className = `project-card bg-surface rounded-xl overflow-hidden border border-white/[0.07] hover:border-accent/40 reveal ${delayClasses[index % delayClasses.length]} group flex flex-col`;

        const slidesMarkup = images
            .map(
                (imgSrc, imgIdx) => `
                    <div class="project-slide-item">
                        <img
                            src="${imgSrc}"
                            alt="${project.title} - Tampilan ${imgIdx + 1}"
                            loading="lazy"
                            class="project-thumb-img"
                        >
                    </div>
                `
            )
            .join('');

        const dotsMarkup = images
            .map(
                (_, dotIdx) => `
                    <button
                        type="button"
                        class="card-dot h-1.5 rounded-full transition-all duration-200 ${dotIdx === 0 ? 'w-4 bg-accent' : 'w-1.5 bg-white/40 hover:bg-white/75'}"
                        data-slide="${dotIdx}"
                        aria-label="Gambar ${dotIdx + 1} dari ${images.length}"
                    ></button>
                `
            )
            .join('');

        const tagsMarkup = project.tags
            .slice(0, 3)
            .map(
                (tag) =>
                    `<span class="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-400 text-[11px] font-medium">${tag}</span>`
            )
            .join('');

        const demoButtonMarkup = hasLiveDemo
            ? `
                <a
                    href="${project.demoUrl.trim()}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="card-demo-btn mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-accent hover:bg-accentHover transition-colors duration-200"
                >
                    <i class="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                    <span>Lihat Demo</span>
                </a>
              `
            : '';

        article.innerHTML = `
            <div class="project-thumb-wrap relative w-full overflow-hidden bg-base cursor-pointer">
                <div class="project-slider-track">
                    ${slidesMarkup}
                </div>

                <!-- Card Slider Controls -->
                <button
                    type="button"
                    class="card-prev card-slider-btn absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label="Gambar sebelumnya"
                >
                    <i class="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button
                    type="button"
                    class="card-next card-slider-btn absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label="Gambar berikutnya"
                >
                    <i class="fa-solid fa-chevron-right text-xs"></i>
                </button>

                <!-- Card Slide Dots -->
                <div class="card-slider-dots absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1.5 rounded-full flex items-center gap-1.5">
                    ${dotsMarkup}
                </div>
            </div>

            <div class="p-6 flex flex-col flex-1">
                <div class="flex items-center gap-3 mb-3 cursor-pointer card-open-modal">
                    <div class="w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${project.iconBg}">
                        <i class="${project.icon} text-base ${project.iconColor}"></i>
                    </div>
                    <h3 class="text-white font-bold text-lg group-hover:text-accent transition-colors leading-snug">
                        ${project.title}
                    </h3>
                </div>

                <p class="text-slate-400 text-sm leading-relaxed line-clamp-2 mb-4">
                    ${project.shortDescription}
                </p>

                <div class="flex flex-wrap gap-1.5 mb-5">
                    ${tagsMarkup}
                </div>

                ${demoButtonMarkup}
            </div>
        `;

        // Fallback otomatis jika file screenshot belum tersedia di folder lokal
        article.querySelectorAll('.project-thumb-img').forEach((imgEl) => {
            imgEl.addEventListener('error', function handleImgError() {
                if (this.dataset.fallbackApplied) return;
                this.dataset.fallbackApplied = 'true';
                this.src = DEFAULT_FALLBACK_IMAGE;
            });
        });

        const sliderTrack = article.querySelector('.project-slider-track');
        const thumbWrap = article.querySelector('.project-thumb-wrap');
        const prevBtnEl = article.querySelector('.card-prev');
        const nextBtnEl = article.querySelector('.card-next');
        const dotBtns = article.querySelectorAll('.card-dot');
        const titleTrigger = article.querySelector('.card-open-modal');

        function updateCardSlider(newIdx) {
            cardSlideIndex = (newIdx + images.length) % images.length;
            sliderTrack.style.transform = `translateX(-${cardSlideIndex * 100}%)`;

            dotBtns.forEach((dot, idx) => {
                if (idx === cardSlideIndex) {
                    dot.classList.remove('w-1.5', 'bg-white/40');
                    dot.classList.add('w-4', 'bg-accent');
                } else {
                    dot.classList.remove('w-4', 'bg-accent');
                    dot.classList.add('w-1.5', 'bg-white/40');
                }
            });
        }

        prevBtnEl.addEventListener('click', (e) => {
            e.stopPropagation();
            updateCardSlider(cardSlideIndex - 1);
        });

        nextBtnEl.addEventListener('click', (e) => {
            e.stopPropagation();
            updateCardSlider(cardSlideIndex + 1);
        });

        dotBtns.forEach((dot) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                updateCardSlider(Number(dot.dataset.slide));
            });
        });

        // Dukungan geser sentuh (swipe) pada layar mobile
        let touchStartX = 0;
        let didSwipe = false;

        thumbWrap.addEventListener(
            'touchstart',
            (e) => {
                touchStartX = e.changedTouches[0].clientX;
                didSwipe = false;
            },
            { passive: true }
        );

        thumbWrap.addEventListener(
            'touchend',
            (e) => {
                const diffX = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(diffX) > 35) {
                    didSwipe = true;
                    updateCardSlider(diffX < 0 ? cardSlideIndex + 1 : cardSlideIndex - 1);
                }
            },
            { passive: true }
        );

        // Klik gambar atau judul untuk membuka modal pratinjau lebih besar
        thumbWrap.addEventListener('click', () => {
            if (didSwipe) {
                didSwipe = false;
                return;
            }
            openProjectModal(project, cardSlideIndex);
        });

        titleTrigger.addEventListener('click', () => {
            openProjectModal(project, cardSlideIndex);
        });

        projectGrid.appendChild(article);
    });
}

renderProjectCards();

/* ================================================================
   5. SCROLL REVEAL & ACTIVE NAV LINK
================================================================ */
const revealObs = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

const navLinks = document.querySelectorAll('.nav-link');
const secObs = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    },
    { threshold: 0.35 }
);
document.querySelectorAll('section[id]').forEach((sec) => secObs.observe(sec));

/* ================================================================
   6. PROJECT GALLERY MODAL & CAROUSEL
================================================================ */
const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');
const modalDemo = document.getElementById('modalDemo');
const closeBtn = document.getElementById('closeModal');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotContainer = document.getElementById('dotContainer');
const imgLoader = document.getElementById('imgLoader');

let currentImages = [];
let currentIndex = 0;

function openProjectModal(project, startIndex = 0) {
    currentImages =
        project.images && project.images.length > 0
            ? project.images
            : [DEFAULT_FALLBACK_IMAGE];
    currentIndex = Math.max(0, Math.min(startIndex, currentImages.length - 1));

    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    // Tombol Lihat Demo (otomatis disembunyikan jika demoUrl kosong)
    if (project.demoUrl && project.demoUrl.trim() !== '') {
        modalDemo.href = project.demoUrl.trim();
        modalDemo.style.display = 'inline-flex';
    } else {
        modalDemo.removeAttribute('href');
        modalDemo.style.display = 'none';
    }

    // Render tech tags
    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className =
            'px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.08] text-slate-300 text-xs font-medium';
        span.textContent = tag.trim();
        modalTags.appendChild(span);
    });

    // Show modal with fade transition
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    void modal.offsetWidth;
    modal.classList.remove('opacity-0');
    document.body.style.overflow = 'hidden';

    renderCarousel();
}

function renderCarousel() {
    imgLoader.classList.remove('hidden');
    modalImage.classList.add('opacity-0');
    delete modalImage.dataset.fallbackApplied;

    modalImage.onload = () => {
        imgLoader.classList.add('hidden');
        modalImage.classList.remove('opacity-0');
    };

    modalImage.onerror = () => {
        if (modalImage.dataset.fallbackApplied) {
            imgLoader.classList.add('hidden');
            modalImage.classList.remove('opacity-0');
            return;
        }
        modalImage.dataset.fallbackApplied = 'true';
        modalImage.src = DEFAULT_FALLBACK_IMAGE;
    };

    modalImage.src = currentImages[currentIndex];
    modalImage.alt = `${modalTitle.textContent} - Gambar ${currentIndex + 1}`;

    if (modalImage.complete && modalImage.naturalWidth > 0) {
        imgLoader.classList.add('hidden');
        modalImage.classList.remove('opacity-0');
    }

    // Dot indicators
    dotContainer.innerHTML = '';
    currentImages.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Tampilkan gambar ${idx + 1}`);

        const activeClass = 'bg-accent w-6';
        const inactiveClass = 'bg-slate-600 hover:bg-slate-400 w-2';
        dot.className = `h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? activeClass : inactiveClass}`;

        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = idx;
            renderCarousel();
        });
        dotContainer.appendChild(dot);
    });

    // Hide navigation controls if only 1 image
    const hasMultiple = currentImages.length > 1;
    prevBtn.style.display = hasMultiple ? 'flex' : 'none';
    nextBtn.style.display = hasMultiple ? 'flex' : 'none';
    dotContainer.style.display = hasMultiple ? 'flex' : 'none';
}

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = currentIndex === 0 ? currentImages.length - 1 : currentIndex - 1;
    renderCarousel();
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = currentIndex === currentImages.length - 1 ? 0 : currentIndex + 1;
    renderCarousel();
});

const hideModal = () => {
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        modalImage.src = '';
    }, 280);
};

closeBtn.addEventListener('click', hideModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        hideModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('hidden')) {
        if (e.key === 'Escape') hideModal();
        if (e.key === 'ArrowLeft' && currentImages.length > 1) prevBtn.click();
        if (e.key === 'ArrowRight' && currentImages.length > 1) nextBtn.click();
    }
});

/* ================================================================
   7. CONTACT FORM (FORMSPREE AJAX SUBMISSION)
================================================================ */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
const submitIcon = document.getElementById('submitIcon');
const submitText = document.getElementById('submitText');

function showFormStatus(type, iconClass, message) {
    if (!formStatus) return;

    formStatus.classList.remove(
        'hidden',
        'bg-emerald-500/10',
        'border-emerald-500/25',
        'text-emerald-300',
        'bg-rose-500/10',
        'border-rose-500/25',
        'text-rose-300',
        'bg-amber-500/10',
        'border-amber-500/25',
        'text-amber-300'
    );
    formStatus.classList.add('border', 'flex', 'items-start', 'gap-2.5');

    if (type === 'success') {
        formStatus.classList.add('bg-emerald-500/10', 'border-emerald-500/25', 'text-emerald-300');
    } else if (type === 'warning') {
        formStatus.classList.add('bg-amber-500/10', 'border-amber-500/25', 'text-amber-300');
    } else {
        formStatus.classList.add('bg-rose-500/10', 'border-rose-500/25', 'text-rose-300');
    }

    formStatus.innerHTML = '';
    const icon = document.createElement('i');
    icon.className = `${iconClass} mt-0.5 flex-shrink-0`;
    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    formStatus.appendChild(icon);
    formStatus.appendChild(textSpan);
}

function setSubmittingState(isSubmitting) {
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;

    if (isSubmitting) {
        submitIcon.className = 'fa-solid fa-circle-notch fa-spin text-xs';
        submitText.textContent = 'Mengirim...';
    } else {
        submitIcon.className = 'fa-solid fa-paper-plane text-xs';
        submitText.textContent = 'Kirim Pesan';
    }
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Trigger validasi HTML5 bawaan browser
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const endpoint = contactForm.getAttribute('action') || '';
        if (endpoint.includes('GANTI_ID_FORMSPREE')) {
            showFormStatus(
                'warning',
                'fa-solid fa-circle-info',
                'Endpoint Formspree belum diatur. Ganti GANTI_ID_FORMSPREE pada atribut action di index.html dengan ID Formspree Anda.'
            );
            return;
        }

        setSubmittingState(true);
        formStatus.classList.add('hidden');

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json',
                },
            });

            if (response.ok) {
                contactForm.reset();
                showFormStatus(
                    'success',
                    'fa-solid fa-circle-check',
                    'Terima kasih! Pesan Anda berhasil terkirim.'
                );
            } else {
                const data = await response.json().catch(() => null);
                const errorDetail =
                    data && Array.isArray(data.errors) && data.errors.length > 0
                        ? data.errors.map((err) => err.message).join(', ')
                        : 'Terjadi kendala saat mengirim pesan. Silakan coba lagi.';
                showFormStatus('error', 'fa-solid fa-triangle-exclamation', errorDetail);
            }
        } catch (error) {
            showFormStatus(
                'error',
                'fa-solid fa-triangle-exclamation',
                'Koneksi gagal. Periksa jaringan Anda lalu coba kirim ulang.'
            );
        } finally {
            setSubmittingState(false);
        }
    });
}
