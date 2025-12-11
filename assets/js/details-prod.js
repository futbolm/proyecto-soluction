document.addEventListener('DOMContentLoaded', function() {
            const mainImage = document.getElementById('mainImage');
            const mainImageContainer = document.getElementById('mainImageContainer');
            const thumbnails = document.querySelectorAll('.thumbnail');
            const thumbnailsContainer = document.getElementById('thumbnails');
            const thumbPrev = document.getElementById('thumbPrev');
            const thumbNext = document.getElementById('thumbNext');
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightboxImg');
            const lightboxClose = document.getElementById('lightboxClose');
            const lightboxPrev = document.getElementById('lightboxPrev');
            const lightboxNext = document.getElementById('lightboxNext');

            let currentImageIndex = 0;
            
            const productImages = Array.from(thumbnails).map(thumb => ({
                url: thumb.src,
                alt: thumb.alt
            }));

            function initGallery() {
                thumbnails[0].classList.add('active');
                
                thumbnails.forEach((thumbnail, index) => {
                    thumbnail.addEventListener('click', function() {
                        changeMainImage(index);
                    });
                });

                updateThumbnailNavigation();
            }

            function changeMainImage(index) {
                currentImageIndex = index;
                mainImage.src = productImages[index].url;
                mainImage.alt = productImages[index].alt;

                thumbnails.forEach((thumb, i) => {
                    thumb.classList.toggle('active', i === index);
                });

                if (thumbnails[index]) {
                    thumbnails[index].scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                }
            }

            function updateThumbnailNavigation() {
                const containerWidth = thumbnailsContainer.offsetWidth;
                const scrollWidth = thumbnailsContainer.scrollWidth;
                const scrollLeft = thumbnailsContainer.scrollLeft;

                thumbPrev.style.display = scrollLeft > 0 ? 'flex' : 'none';
                thumbNext.style.display = scrollLeft < (scrollWidth - containerWidth) ? 'flex' : 'none';
            }

            thumbPrev.addEventListener('click', function() {
                thumbnailsContainer.scrollBy({
                    left: -150,
                    behavior: 'smooth'
                });
            });

            thumbNext.addEventListener('click', function() {
                thumbnailsContainer.scrollBy({
                    left: 150,
                    behavior: 'smooth'
                });
            });

            thumbnailsContainer.addEventListener('scroll', updateThumbnailNavigation);
            window.addEventListener('resize', updateThumbnailNavigation);

            function openLightbox(index) {
                currentImageIndex = index;
                lightboxImg.src = productImages[index].url;
                lightboxImg.alt = productImages[index].alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            mainImageContainer.addEventListener('click', function() {
                openLightbox(currentImageIndex);
            });

            lightboxClose.addEventListener('click', function() {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            });

            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });

            lightboxPrev.addEventListener('click', function(e) {
                e.stopPropagation();
                currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
                lightboxImg.src = productImages[currentImageIndex].url;
                lightboxImg.alt = productImages[currentImageIndex].alt;
            });

            lightboxNext.addEventListener('click', function(e) {
                e.stopPropagation();
                currentImageIndex = (currentImageIndex + 1) % productImages.length;
                lightboxImg.src = productImages[currentImageIndex].url;
                lightboxImg.alt = productImages[currentImageIndex].alt;
            });

            document.addEventListener('keydown', function(e) {
                if (!lightbox.classList.contains('active')) return;

                if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                    document.body.style.overflow = '';
                } else if (e.key === 'ArrowLeft') {
                    currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
                    lightboxImg.src = productImages[currentImageIndex].url;
                    lightboxImg.alt = productImages[currentImageIndex].alt;
                } else if (e.key === 'ArrowRight') {
                    currentImageIndex = (currentImageIndex + 1) % productImages.length;
                    lightboxImg.src = productImages[currentImageIndex].url;
                    lightboxImg.alt = productImages[currentImageIndex].alt;
                }
            });

            initGallery();
        });