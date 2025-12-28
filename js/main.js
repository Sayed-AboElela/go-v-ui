/**
 * Main JavaScript for WordPress Theme
 * Bilingual Support (English/Arabic)
 */

(function () {
    'use strict';

    // ==========================================
    // DOM Ready
    // ==========================================
    function ready(fn) {
        if (document.readyState !== 'loading') {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }

    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    function initMobileMenu() {
        const menuToggle = document.querySelector('[data-menu-toggle]');
        const mobileMenu = document.querySelector('[data-mobile-menu]');

        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener('click', function () {
                const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';

                menuToggle.setAttribute('aria-expanded', !isExpanded);
                mobileMenu.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });

            // Close menu when clicking outside
            document.addEventListener('click', function (e) {
                if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    mobileMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    mobileMenu.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });
        }
    }

    // ==========================================
    // Language Dropdown Toggle
    // ==========================================
    function initLanguageDropdown() {
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        const dropdownLinks = document.querySelectorAll('.dropdown-menu a');

        // Prevent clicks on dropdown links from propagating to the document click listener
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.stopPropagation();
            });
        });

        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                const parent = this.closest('.menu-item-dropdown');
                if (!parent) return;

                const isExpanded = this.getAttribute('aria-expanded') === 'true';

                // Close others
                document.querySelectorAll('.menu-item-dropdown.active').forEach(item => {
                    if (item !== parent) {
                        item.classList.remove('active');
                        const btn = item.querySelector('.dropdown-toggle');
                        if (btn) btn.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle current
                parent.classList.toggle('active');
                this.setAttribute('aria-expanded', !isExpanded);
            });
        });

        // Close on click outside
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.menu-item-dropdown')) {
                document.querySelectorAll('.menu-item-dropdown.active').forEach(item => {
                    item.classList.remove('active');
                    const btn = item.querySelector('.dropdown-toggle');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
            }
        });

        // Close on Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                document.querySelectorAll('.menu-item-dropdown.active').forEach(item => {
                    item.classList.remove('active');
                    const btn = item.querySelector('.dropdown-toggle');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
            }
        });
    }

    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                if (href === '#') return;

                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();

                    const offsetTop = target.offsetTop - 80; // Account for fixed header

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    }
                }
            });
        });
    }

    // ==========================================
    // Language Detection (WordPress handles switching)
    // ==========================================
    function detectLanguage() {
        const html = document.documentElement;
        const currentLang = html.getAttribute('lang') || 'en';
        const isArabic = currentLang.startsWith('ar');

        // Ensure proper RTL/LTR classes are set
        if (isArabic) {
            html.setAttribute('dir', 'rtl');
            document.body.classList.add('rtl');
            document.body.classList.remove('ltr');
        } else {
            html.setAttribute('dir', 'ltr');
            document.body.classList.add('ltr');
            document.body.classList.remove('rtl');
        }

        return currentLang;
    }

    // ==========================================
    // Scroll to Top Button
    // ==========================================
    function initScrollToTop() {
        const scrollBtn = document.querySelector('[data-scroll-top]');

        if (!scrollBtn) return;

        // Show/hide button based on scroll position
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 300) {
                scrollBtn.classList.remove('hidden');
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.add('hidden');
                scrollBtn.classList.remove('visible');
            }
        });

        // Scroll to top on click
        scrollBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // Sticky Header on Scroll
    // ==========================================
    function initStickyHeader() {
        const header = document.querySelector('[data-header]');

        if (header) {
            let lastScroll = 0;

            window.addEventListener('scroll', function () {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 100) {
                    header.classList.add('scrolled');

                    // Hide on scroll down, show on scroll up
                    if (currentScroll > lastScroll) {
                        header.classList.add('hide');
                    } else {
                        header.classList.remove('hide');
                    }
                } else {
                    header.classList.remove('scrolled');
                    header.classList.remove('hide');
                }

                lastScroll = currentScroll;
            });
        }
    }

    // ==========================================
    // Lazy Load Images
    // ==========================================
    function initLazyLoad() {
        const images = document.querySelectorAll('img[data-src]');

        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(function (img) {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for browsers without IntersectionObserver
            images.forEach(function (img) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }

    // ==========================================
    // Form Validation Helper
    // ==========================================
    function validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(function (input) {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }

            // Email validation
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    input.classList.add('error');
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    // ==========================================
    // Modal/Popup Handler
    // ==========================================
    function initModals() {
        const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
        const modals = document.querySelectorAll('[data-modal]');
        const closeButtons = document.querySelectorAll('[data-modal-close]');

        // Open modal
        modalTriggers.forEach(function (trigger) {
            trigger.addEventListener('click', function (e) {
                e.preventDefault();
                const modalId = this.getAttribute('data-modal-trigger');
                const modal = document.querySelector(`[data-modal="${modalId}"]`);

                if (modal) {
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Close modal
        closeButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const modal = this.closest('[data-modal]');
                if (modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close on backdrop click
        modals.forEach(function (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close on escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                modals.forEach(function (modal) {
                    modal.classList.remove('active');
                });
                document.body.style.overflow = '';
            }
        });
    }

    // ==========================================
    // Accordion/Collapse
    // ==========================================
    function initAccordions() {
        const accordionTriggers = document.querySelectorAll('[data-accordion-trigger]');

        accordionTriggers.forEach(function (trigger) {
            trigger.addEventListener('click', function () {
                const content = this.nextElementSibling;
                const isExpanded = this.getAttribute('aria-expanded') === 'true';

                this.setAttribute('aria-expanded', !isExpanded);

                if (content) {
                    content.classList.toggle('active');
                }
            });
        });
    }

    // ==========================================
    // Hero Slider
    // ==========================================
    function initHeroSlider() {
        const slider = document.getElementById('hero-slider');
        const prevBtn = document.getElementById('slider-prev');
        const nextBtn = document.getElementById('slider-next');

        if (!slider || !prevBtn || !nextBtn) return;

        const slides = slider.children;
        const totalSlides = slides.length;
        let currentSlide = 0;
        let autoPlayInterval;

        // Ensure first slide is visible
        updateSliderPosition();

        // Next Slide Function
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSliderPosition();
        }

        // Prev Slide Function
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSliderPosition();
        }

        // Update Slider UI
        function updateSliderPosition() {
            const offset = currentSlide * 100;
            slider.style.transform = `translateX(-${offset}%)`;
        }

        // Event Listeners
        nextBtn.addEventListener('click', function () {
            nextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', function () {
            prevSlide();
            resetAutoPlay();
        });

        // Auto Play
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }

        startAutoPlay();
    }

    // ==========================================
    // Partners Slider (Swipeable + Autoplay)
    // ==========================================
    function initPartnersSlider() {
        const slider = document.getElementById('partners-slider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.partners-slide');
        const slideCount = slides.length;
        if (slideCount === 0) return;

        // Configuration
        const slidesToShow = window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 3 : 5;
        const slideWidth = 100 / slidesToShow;
        let currentIndex = 0;
        let autoPlayInterval;
        const autoPlayDelay = 3000;

        // Set slide widths
        slides.forEach(slide => {
            slide.style.width = `${slideWidth}%`;
        });

        // Touch/Drag variables
        let isDragging = false;
        let startX = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        let animationID = 0;

        // Update slider position
        function updateSliderPosition(smooth = true) {
            if (smooth) {
                slider.style.transition = 'transform 0.5s ease-out';
            } else {
                slider.style.transition = 'none';
            }
            currentTranslate = -(currentIndex * slideWidth);
            slider.style.transform = `translateX(${currentTranslate}%)`;
            prevTranslate = currentTranslate;
        }

        // Next slide
        function nextSlide() {
            const maxIndex = slideCount - slidesToShow;
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateSliderPosition();
        }

        // Previous slide
        function prevSlide() {
            const maxIndex = slideCount - slidesToShow;
            currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
            updateSliderPosition();
        }

        // Autoplay functions
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        }

        // Touch events
        function touchStart(e) {
            isDragging = true;
            startX = getPositionX(e);
            slider.style.transition = 'none';
            stopAutoPlay();
        }

        function touchMove(e) {
            if (!isDragging) return;
            const currentX = getPositionX(e);
            const diff = currentX - startX;
            const containerWidth = slider.parentElement.offsetWidth;
            const diffPercent = (diff / containerWidth) * 100;
            currentTranslate = prevTranslate + diffPercent;
            slider.style.transform = `translateX(${currentTranslate}%)`;
        }

        function touchEnd() {
            if (!isDragging) return;
            isDragging = false;

            const movedBy = currentTranslate - prevTranslate;
            const threshold = slideWidth / 3;

            if (movedBy < -threshold) {
                nextSlide();
            } else if (movedBy > threshold) {
                prevSlide();
            } else {
                updateSliderPosition();
            }

            startAutoPlay();
        }

        function getPositionX(e) {
            return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        }

        // Mouse events for drag support
        slider.addEventListener('mousedown', touchStart);
        slider.addEventListener('mousemove', touchMove);
        slider.addEventListener('mouseup', touchEnd);
        slider.addEventListener('mouseleave', () => {
            if (isDragging) touchEnd();
        });

        // Touch events for mobile
        slider.addEventListener('touchstart', touchStart, { passive: true });
        slider.addEventListener('touchmove', touchMove, { passive: true });
        slider.addEventListener('touchend', touchEnd);

        // Prevent image dragging
        slider.querySelectorAll('img').forEach(img => {
            img.addEventListener('dragstart', e => e.preventDefault());
        });

        // Pause on hover
        slider.parentElement.addEventListener('mouseenter', stopAutoPlay);
        slider.parentElement.addEventListener('mouseleave', startAutoPlay);

        // Handle window resize
        let resizeTimeout;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function () {
                const newSlidesToShow = window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 3 : 5;
                const newSlideWidth = 100 / newSlidesToShow;
                slides.forEach(slide => {
                    slide.style.width = `${newSlideWidth}%`;
                });
                currentIndex = 0;
                updateSliderPosition();
            }, 250);
        });

        // Initial setup
        updateSliderPosition();
        startAutoPlay();
    }

    // ==========================================
    // Services Accordion
    // ==========================================
    function initServicesAccordion() {
        const accordion = document.getElementById('services-accordion');
        if (!accordion) return;

        const serviceItems = accordion.querySelectorAll('.service-item');
        const serviceHeaders = accordion.querySelectorAll('.service-header');

        // Toggle function
        function toggleService(item, forceState = null) {
            const isActive = forceState !== null ? !forceState : item.classList.contains('active');
            const header = item.querySelector('.service-header');

            if (isActive) {
                // Close this item
                item.classList.remove('active');
                header.setAttribute('aria-expanded', 'false');
            } else {
                // Close all other items first (accordion behavior)
                serviceItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        const otherHeader = otherItem.querySelector('.service-header');
                        otherItem.classList.remove('active');
                        otherHeader.setAttribute('aria-expanded', 'false');
                    }
                });

                // Open this item
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
            }
        }

        // Click handler for headers
        serviceHeaders.forEach(header => {
            header.addEventListener('click', function (e) {
                // Prevent button clicks from double-triggering
                if (e.target.closest('.service-toggle')) {
                    e.stopPropagation();
                }
                const item = this.closest('.service-item');
                toggleService(item);
            });
        });

        // Click handler for toggle buttons
        const toggleButtons = accordion.querySelectorAll('.service-toggle');
        toggleButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                const item = this.closest('.service-item');
                toggleService(item);
            });
        });

        // Keyboard support
        serviceHeaders.forEach(header => {
            header.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const item = this.closest('.service-item');
                    toggleService(item);
                }
            });
        });

        // Keyboard navigation (arrow keys)
        serviceHeaders.forEach((header, index) => {
            header.addEventListener('keydown', function (e) {
                let targetIndex;

                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    targetIndex = (index + 1) % serviceHeaders.length;
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    targetIndex = (index - 1 + serviceHeaders.length) % serviceHeaders.length;
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    targetIndex = 0;
                } else if (e.key === 'End') {
                    e.preventDefault();
                    targetIndex = serviceHeaders.length - 1;
                }

                if (targetIndex !== undefined) {
                    serviceHeaders[targetIndex].focus();
                }
            });
        });

        // URL Hash Navigation for Services
        const hash = window.location.hash;
        if (hash) {
            const serviceId = hash.replace('#', '');
            const targetItem = document.querySelector(`.service-item[data-service="${serviceId}"]`);
            if (targetItem) {
                // Close default open item
                const activeItem = document.querySelector('.service-item.active');
                if (activeItem && activeItem !== targetItem) {
                    activeItem.classList.remove('active');
                    const activeHeader = activeItem.querySelector('.service-header');
                    activeHeader.setAttribute('aria-expanded', 'false');
                }

                // Open target item
                targetItem.classList.add('active');
                const targetHeader = targetItem.querySelector('.service-header');
                targetHeader.setAttribute('aria-expanded', 'true');

                // Scroll to item after a brief delay for animation
                setTimeout(() => {
                    targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
            }
        }
    }

    // ==========================================
    // Projects Video Player
    // ==========================================
    function initProjectsVideoPlayer() {
        const video = document.getElementById('projects-video');
        const playBtn = document.getElementById('play-btn');
        const rewindBtn = document.getElementById('rewind-btn');
        const forwardBtn = document.getElementById('forward-btn');
        const volumeBtn = document.getElementById('volume-btn');
        const volumeSlider = document.getElementById('volume-slider');
        const progressBarWrapper = document.getElementById('progress-bar-wrapper');
        const progressFilled = document.getElementById('progress-filled');
        const progressHandle = document.getElementById('progress-handle');
        const currentTimeEl = document.getElementById('current-time');
        const durationEl = document.getElementById('duration');

        if (!video || !playBtn) return;

        const playIcon = playBtn.querySelector('.play-icon');
        const pauseIcon = playBtn.querySelector('.pause-icon');
        const volumeOnIcon = volumeBtn?.querySelector('.volume-on');
        const volumeOffIcon = volumeBtn?.querySelector('.volume-off');

        // Format time helper
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        // Update progress bar
        function updateProgress() {
            if (video.duration) {
                const percent = (video.currentTime / video.duration) * 100;
                const isRTL = document.documentElement.dir === 'rtl';

                progressFilled.style.width = `${percent}%`;

                if (isRTL) {
                    progressHandle.style.right = `${percent}%`;
                    progressHandle.style.left = 'auto';
                } else {
                    progressHandle.style.left = `${percent}%`;
                    progressHandle.style.right = 'auto';
                }

                currentTimeEl.textContent = formatTime(video.currentTime);
            }
        }

        // Set video duration when loaded
        video.addEventListener('loadedmetadata', function () {
            durationEl.textContent = formatTime(video.duration);
        });

        // Update progress as video plays
        video.addEventListener('timeupdate', updateProgress);

        // Play/Pause toggle
        playBtn.addEventListener('click', function () {
            if (video.paused) {
                video.play();
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
            } else {
                video.pause();
                playIcon.classList.remove('hidden');
                pauseIcon.classList.add('hidden');
            }
        });

        // Sync play state with video
        video.addEventListener('play', function () {
            playIcon.classList.add('hidden');
            pauseIcon.classList.remove('hidden');
        });

        video.addEventListener('pause', function () {
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
        });

        // Rewind 10 seconds
        if (rewindBtn) {
            rewindBtn.addEventListener('click', function () {
                video.currentTime = Math.max(0, video.currentTime - 10);
            });
        }

        // Forward 10 seconds
        if (forwardBtn) {
            forwardBtn.addEventListener('click', function () {
                video.currentTime = Math.min(video.duration, video.currentTime + 10);
            });
        }

        // Volume slider
        if (volumeSlider) {
            volumeSlider.addEventListener('input', function () {
                video.volume = this.value;
                video.muted = this.value === '0';
                updateVolumeIcon();
            });
        }

        // Mute toggle
        if (volumeBtn) {
            volumeBtn.addEventListener('click', function () {
                video.muted = !video.muted;
                if (volumeSlider) {
                    volumeSlider.value = video.muted ? 0 : video.volume;
                }
                updateVolumeIcon();
            });
        }

        function updateVolumeIcon() {
            if (volumeOnIcon && volumeOffIcon) {
                if (video.muted || video.volume === 0) {
                    volumeOnIcon.classList.add('hidden');
                    volumeOffIcon.classList.remove('hidden');
                } else {
                    volumeOnIcon.classList.remove('hidden');
                    volumeOffIcon.classList.add('hidden');
                }
            }
        }

        // Click on progress bar to seek
        if (progressBarWrapper) {
            let isDragging = false;

            function seekToPosition(e) {
                const rect = progressBarWrapper.getBoundingClientRect();
                const isRTL = document.documentElement.dir === 'rtl';
                let percent;

                if (isRTL) {
                    percent = (rect.right - e.clientX) / rect.width;
                } else {
                    percent = (e.clientX - rect.left) / rect.width;
                }

                percent = Math.max(0, Math.min(1, percent));
                video.currentTime = percent * video.duration;
            }

            progressBarWrapper.addEventListener('click', seekToPosition);

            progressBarWrapper.addEventListener('mousedown', function (e) {
                isDragging = true;
                seekToPosition(e);
            });

            document.addEventListener('mousemove', function (e) {
                if (isDragging) {
                    seekToPosition(e);
                }
            });

            document.addEventListener('mouseup', function () {
                isDragging = false;
            });
        }

        // Click on video to play/pause
        video.addEventListener('click', function () {
            playBtn.click();
        });
    }

    // ==========================================
    // Projects Filter (AJAX-Ready)
    // ==========================================
    function initProjectsFilter() {
        const filterButtons = document.querySelectorAll('#projects-filters .filter-btn');
        const projectsGrid = document.getElementById('projects-grid');
        const projectCards = document.querySelectorAll('#projects-grid .project-card');

        if (!filterButtons.length || !projectsGrid) return;

        // Get initial filter from URL
        const urlParams = new URLSearchParams(window.location.search);
        const initialFilter = urlParams.get('category') || 'all';

        // Set initial active state
        filterButtons.forEach(btn => {
            if (btn.dataset.filter === initialFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Apply initial filter
        filterProjects(initialFilter);

        // Filter button click handler
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                const filter = this.dataset.filter;

                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Update URL (for WordPress integration / bookmarking)
                const url = new URL(window.location.href);
                if (filter === 'all') {
                    url.searchParams.delete('category');
                } else {
                    url.searchParams.set('category', filter);
                }
                window.history.pushState({}, '', url);

                // Filter projects with animation
                filterProjects(filter);

                // AJAX placeholder for WordPress integration
                // In WordPress, you would replace filterProjects() with:
                // fetchProjects(filter);
            });
        });

        function filterProjects(filter) {
            projectCards.forEach(card => {
                const category = card.dataset.category;
                const shouldShow = filter === 'all' || category === filter;

                if (shouldShow) {
                    card.classList.remove('hidden', 'fade-out');
                } else {
                    card.classList.add('fade-out');
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        }

        // AJAX function placeholder for WordPress
        // function fetchProjects(filter) {
        //     const formData = new FormData();
        //     formData.append('action', 'filter_projects');
        //     formData.append('category', filter);
        //     formData.append('nonce', projectsData.nonce); // WordPress nonce
        //
        //     fetch(projectsData.ajaxUrl, {
        //         method: 'POST',
        //         body: formData
        //     })
        //     .then(response => response.json())
        //     .then(data => {
        //         if (data.success) {
        //             projectsGrid.innerHTML = data.html;
        //         }
        //     })
        //     .catch(error => console.error('Error:', error));
        // }
    }

    // ==========================================
    // Project Details Carousel
    // ==========================================
    function initProjectCarousel() {
        const carousel = document.getElementById('project-carousel');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        const dots = document.querySelectorAll('.carousel-dot');

        if (!carousel || !prevBtn || !nextBtn) return;

        const slides = carousel.children;
        const totalSlides = slides.length;
        let currentSlide = 0;
        let autoPlayInterval;
        const autoPlayDelay = 5000; // 5 seconds

        // Update carousel position and dots
        function updateCarousel() {
            const isRTL = document.documentElement.dir === 'rtl';
            const offset = currentSlide * 100;

            if (isRTL) {
                carousel.style.transform = `translateX(${offset}%)`;
            } else {
                carousel.style.transform = `translateX(-${offset}%)`;
            }

            // Update dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }

        // Next slide
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }

        // Previous slide
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }

        // Autoplay functions
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
        }

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }

        // Event listeners
        nextBtn.addEventListener('click', function () {
            nextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', function () {
            prevSlide();
            resetAutoPlay();
        });

        // Keyboard navigation (only when carousel is in viewport)
        document.addEventListener('keydown', function (e) {
            const heroSection = document.getElementById('project-details-hero');
            if (!heroSection) return;

            const rect = heroSection.getBoundingClientRect();
            const isInView = rect.top < window.innerHeight && rect.bottom > 0;

            if (isInView) {
                if (e.key === 'ArrowRight') {
                    const isRTL = document.documentElement.dir === 'rtl';
                    isRTL ? prevSlide() : nextSlide();
                    resetAutoPlay();
                } else if (e.key === 'ArrowLeft') {
                    const isRTL = document.documentElement.dir === 'rtl';
                    isRTL ? nextSlide() : prevSlide();
                    resetAutoPlay();
                }
            }
        });

        // Initialize
        updateCarousel();
        startAutoPlay();
    }

    // ==========================================
    // Process Video Player
    // ==========================================
    function initProcessVideoPlayer() {
        const video = document.getElementById('process-video');
        const playBtn = document.getElementById('process-play-btn');
        const fullscreenBtn = document.getElementById('process-fullscreen-btn');
        const progressWrapper = document.getElementById('process-progress-wrapper');
        const progressFilled = document.getElementById('process-progress-filled');
        const progressHandle = document.getElementById('process-progress-handle');
        const currentTimeEl = document.getElementById('process-current-time');
        const durationEl = document.getElementById('process-duration');

        if (!video || !playBtn) return;

        const playIcon = playBtn.querySelector('.play-icon');
        const pauseIcon = playBtn.querySelector('.pause-icon');
        const fullscreenIcon = fullscreenBtn?.querySelector('.fullscreen-icon');
        const exitFullscreenIcon = fullscreenBtn?.querySelector('.exit-fullscreen-icon');

        // Format time helper
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        // Update progress bar
        function updateProgress() {
            if (video.duration) {
                const percent = (video.currentTime / video.duration) * 100;
                const isRTL = document.documentElement.dir === 'rtl';

                progressFilled.style.width = `${percent}%`;

                if (progressHandle) {
                    if (isRTL) {
                        progressHandle.style.right = `${percent}%`;
                        progressHandle.style.left = 'auto';
                    } else {
                        progressHandle.style.left = `${percent}%`;
                        progressHandle.style.right = 'auto';
                    }
                }

                if (currentTimeEl) {
                    currentTimeEl.textContent = formatTime(video.currentTime);
                }
            }
        }

        // Set video duration when loaded
        video.addEventListener('loadedmetadata', function () {
            if (durationEl) {
                durationEl.textContent = formatTime(video.duration);
            }
        });

        // Update progress as video plays
        video.addEventListener('timeupdate', updateProgress);

        // Play/Pause toggle
        playBtn.addEventListener('click', function () {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });

        // Sync play state with video
        video.addEventListener('play', function () {
            if (playIcon) playIcon.classList.add('hidden');
            if (pauseIcon) pauseIcon.classList.remove('hidden');
        });

        video.addEventListener('pause', function () {
            if (playIcon) playIcon.classList.remove('hidden');
            if (pauseIcon) pauseIcon.classList.add('hidden');
        });

        // Progress bar seeking
        if (progressWrapper) {
            let isDragging = false;

            function seekToPosition(e) {
                const rect = progressWrapper.getBoundingClientRect();
                const isRTL = document.documentElement.dir === 'rtl';
                let percent;

                if (isRTL) {
                    percent = (rect.right - e.clientX) / rect.width;
                } else {
                    percent = (e.clientX - rect.left) / rect.width;
                }

                percent = Math.max(0, Math.min(1, percent));
                video.currentTime = percent * video.duration;
            }

            progressWrapper.addEventListener('click', seekToPosition);

            progressWrapper.addEventListener('mousedown', function (e) {
                isDragging = true;
                seekToPosition(e);
            });

            document.addEventListener('mousemove', function (e) {
                if (isDragging) seekToPosition(e);
            });

            document.addEventListener('mouseup', function () {
                isDragging = false;
            });
        }

        // Fullscreen toggle
        if (fullscreenBtn) {
            const wrapper = video.closest('.process-video-wrapper');

            fullscreenBtn.addEventListener('click', function () {
                if (!document.fullscreenElement) {
                    wrapper.requestFullscreen().catch(err => {
                        console.log('Fullscreen error:', err);
                    });
                } else {
                    document.exitFullscreen();
                }
            });

            document.addEventListener('fullscreenchange', function () {
                if (document.fullscreenElement) {
                    if (fullscreenIcon) fullscreenIcon.classList.add('hidden');
                    if (exitFullscreenIcon) exitFullscreenIcon.classList.remove('hidden');
                } else {
                    if (fullscreenIcon) fullscreenIcon.classList.remove('hidden');
                    if (exitFullscreenIcon) exitFullscreenIcon.classList.add('hidden');
                }
            });
        }

        // Click on video to play/pause
        video.addEventListener('click', function () {
            playBtn.click();
        });
    }

    // ==========================================
    // Utility Functions
    // ==========================================

    // Debounce function for scroll/resize events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Get current language
    function getCurrentLanguage() {
        return document.documentElement.lang || 'en';
    }

    // Check if RTL
    function isRTL() {
        return document.documentElement.dir === 'rtl' || getCurrentLanguage() === 'ar';
    }

    // ==========================================
    // Initialize Everything
    // ==========================================
    ready(function () {
        // Detect and set language/direction
        const lang = detectLanguage();

        // Initialize components
        initMobileMenu();
        initLanguageDropdown();
        initSmoothScroll();
        initScrollToTop();
        initStickyHeader();
        initLazyLoad();
        initModals();
        initAccordions();
        initHeroSlider();
        initPartnersSlider();
        initServicesAccordion();
        initProjectsVideoPlayer();
        initProjectsFilter();
        initProjectCarousel();
        initProcessVideoPlayer();

        // Add any custom initialization here
    });

    // ==========================================
    // Export utilities for global use
    // ==========================================
    window.ThemeUtils = {
        validateForm: validateForm,
        debounce: debounce,
        getCurrentLanguage: getCurrentLanguage,
        isRTL: isRTL
    };

})();

