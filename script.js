document.addEventListener("DOMContentLoaded", () => {
    console.log("✓ Portafolio cargado correctamente");

    // MENÚ MÓVIL
    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");

    const mobileOverlay = document.getElementById("mobileOverlay");
    const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;

    const closeMobileMenu = () => {
        navbar.classList.remove("active");
        menuBtn.classList.remove("active");
        document.body.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
        if (mobileOverlay) {
            mobileOverlay.classList.remove("active");
            mobileOverlay.setAttribute("aria-hidden", "true");
        }
    };

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            const expanded = menuBtn.getAttribute("aria-expanded") === "true";
            navbar.classList.toggle("active");
            // apply opening animation when showing
            if (navbar.classList.contains('active')) {
                navbar.classList.add('opening');
                navbar.addEventListener('animationend', function _navAnim(){ navbar.classList.remove('opening'); navbar.removeEventListener('animationend', _navAnim); });
            }
            menuBtn.classList.toggle("active");
            document.body.classList.toggle("menu-open");
            menuBtn.setAttribute("aria-expanded", String(!expanded));

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars");
                menuIcon.classList.toggle("fa-xmark");
            }
            if (mobileOverlay) {
                mobileOverlay.classList.toggle("active");
                mobileOverlay.setAttribute("aria-hidden", String(expanded));
            }
        });
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener("click", closeMobileMenu);
    }

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll(".navbar a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            closeMobileMenu();
        });
    });

    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;
    const setTheme = (theme) => {
        if (theme === "light") {
            document.body.classList.add("light-theme");
            if (themeToggle) themeToggle.setAttribute("aria-label", "Cambiar a modo oscuro");
            if (themeIcon) {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
            }
        } else {
            document.body.classList.remove("light-theme");
            if (themeToggle) themeToggle.setAttribute("aria-label", "Cambiar a modo claro");
            if (themeIcon) {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
            }
        }
        localStorage.setItem("theme", theme);
    };

    const savedTheme = localStorage.getItem("theme");
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            setTheme(document.body.classList.contains("light-theme") ? "dark" : "light");
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navbar.classList.contains("active")) {
            closeMobileMenu();
        }
    });

    // FILTROS DEL PORTAFOLIO
    const filterButtons = document.querySelectorAll(".portfolio-filter button");
    const portfolioItems = document.querySelectorAll(".portfolio-card");

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                // Remover clase activa
                filterButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                // Obtener categoría seleccionada
                const filterValue = button.getAttribute("data-filter");

                // Filtrar proyectos
                portfolioItems.forEach(item => {
                    const category = item.getAttribute("data-category");
                    
                    if (filterValue === "all" || category === filterValue) {
                        item.style.display = "block";
                        setTimeout(() => {
                            item.style.opacity = "1";
                        }, 50);
                    } else {
                        item.style.opacity = "0";
                        setTimeout(() => {
                            item.style.display = "none";
                        }, 300);
                    }
                });
            });
        });
    }

    // ANIMACIONES AL HACER SCROLL
    const revealElements = document.querySelectorAll(
        ".section, .skill-card, .service-card, .portfolio-card, .education-card, .contact-box, .stat-box, .software-card, .about-image img"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("show");
                }, index * 120);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(item => {
        observer.observe(item);
    });

    // EFECTO DE ESCRITURA (TYPING)
    const defaultTextList = [
        "Isaac Mendoza",
        "Diseñador Gráfico",
        "Branding",
        "Diseño Editorial",
        "Diseño Web",
        "Contenido Digital"
    ];

    const typingSections = document.querySelectorAll(".typing-text");

    typingSections.forEach((section) => {
        const typingContent = section.querySelector(".typing-content");
        if (!typingContent) return;

        const dataTyping = section.dataset.typing;
        let textList = defaultTextList;

        if (dataTyping) {
            try {
                textList = JSON.parse(dataTyping);
            } catch (error) {
                textList = dataTyping.split("|").map(text => text.trim()).filter(Boolean);
            }

            if (textList.length === 0) {
                textList = defaultTextList;
            }
        }

        const state = {
            textIndex: 0,
            letterIndex: 0,
            isDeleting: false
        };

        function typingEffect() {
            const currentText = textList[state.textIndex];

            if (state.isDeleting) {
                typingContent.textContent = currentText.substring(0, state.letterIndex--);
            } else {
                typingContent.textContent = currentText.substring(0, state.letterIndex++);
            }

            let speed = state.isDeleting ? 60 : 120;

            if (!state.isDeleting && state.letterIndex === currentText.length + 1) {
                speed = 1500;
                state.isDeleting = true;
            }

            if (state.isDeleting && state.letterIndex === -1) {
                state.isDeleting = false;
                state.textIndex = (state.textIndex + 1) % textList.length;
            }

            setTimeout(typingEffect, speed);
        }

        typingEffect();
    });

    // LIGHTBOX DE IMÁGENES
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxHow = document.getElementById("lightboxHow");
    const lightboxToggleHow = document.getElementById("lightboxToggleHow");
    const lightboxClose = document.querySelector(".lightbox-close");
    const lightboxPrev = document.querySelector(".lightbox-prev");
    const lightboxNext = document.querySelector(".lightbox-next");
    const portfolioImages = document.querySelectorAll(".portfolio-gallery img, .portfolio-card > img");

    if (lightbox && lightboxImage) {
        let currentImages = [];
        let currentIndex = 0;
        let lastFocusedElement = null;

        const openLightbox = (src, alt, images = [], index = 0, caption = "Proyecto") => {
            // guardar foco previo para restaurarlo al cerrar
            lastFocusedElement = document.activeElement;

            currentImages = images;
            currentIndex = index;
            lightboxImage.src = src;
            lightboxImage.alt = alt;
            if (lightboxCaption) {
                lightboxCaption.textContent = caption;
            }
            // Mostrar explicación ampliada si existe
            const current = images[index];
            const howText = current?.how || "";
            if (lightboxHow) {
                lightboxHow.textContent = howText;
                if (howText) {
                    lightboxHow.hidden = true;
                    if (lightboxToggleHow) {
                        lightboxToggleHow.style.display = "inline-block";
                        lightboxToggleHow.setAttribute("aria-expanded", "false");
                    }
                } else {
                    if (lightboxToggleHow) lightboxToggleHow.style.display = "none";
                    lightboxHow.hidden = true;
                }
            }
            lightbox.classList.add("active");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";

            // foco inicial dentro del lightbox
            setTimeout(() => {
                if (lightboxClose) lightboxClose.focus();
            }, 50);
            // activar focus trap
            document.addEventListener('keydown', trapFocus);
        };

        const getImageCaption = (image, defaultCaption) => {
            return image.getAttribute("data-caption") || image.closest("figure")?.querySelector("figcaption")?.textContent?.trim() || defaultCaption;
        };

        const getImageHow = (image) => {
            // Buscar data-how en la imagen, en la figura o en elementos <source> dentro de <picture>
            if (!image) return "";
            const direct = image.getAttribute("data-how");
            if (direct) return direct;
            const fig = image.closest("figure");
            if (fig && fig.querySelector('[data-how]')) return fig.querySelector('[data-how]').getAttribute('data-how');
            // Si la imagen viene de un <picture>, probar buscar <source> con data-how
            const picture = image.closest('picture');
            if (picture) {
                const srcWithHow = Array.from(picture.querySelectorAll('source')).find(s => s.getAttribute('data-how'));
                if (srcWithHow) return srcWithHow.getAttribute('data-how');
            }
            return "";
        };

        const openLightboxFromCard = (card) => {
            const cardImages = Array.from(card.querySelectorAll(".portfolio-gallery img, .portfolio-card > img"));
            if (!cardImages.length) return;

            const cardTitle = card.querySelector(".portfolio-content h3")?.textContent?.trim() || "Proyecto";
            const imageList = cardImages.map((image) => ({
                src: image.src,
                alt: image.alt || "Imagen del portafolio",
                caption: getImageCaption(image, cardTitle),
                how: getImageHow(image)
            }));

            const firstImage = imageList[0];
            openLightbox(firstImage.src, firstImage.alt, imageList, 0, firstImage.caption);
        };

        window.openPortfolioLightbox = function (button) {
            const card = button && button.closest(".portfolio-card");
            if (!card) return;
            openLightboxFromCard(card);
        };

        const closeLightbox = () => {
            lightbox.classList.remove("active");
            lightbox.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
            // restaurar foco al elemento previo
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
            lastFocusedElement = null;
            // desactivar focus trap
            document.removeEventListener('keydown', trapFocus);
        };

        // Add opening animation class when showing lightbox content
        const originalShowImageAtIndex = showImageAtIndex;
        showImageAtIndex = (index) => {
            originalShowImageAtIndex(index);
            if (lightbox.classList.contains('active')) {
                const content = document.querySelector('.lightbox-content');
                if (content) {
                    content.classList.add('opening');
                    content.addEventListener('animationend', function _lbAnim(){ content.classList.remove('opening'); content.removeEventListener('animationend', _lbAnim); });
                }
            }
        };

        const showImageAtIndex = (index) => {
            if (!currentImages.length) return;
            currentIndex = (index + currentImages.length) % currentImages.length;
            const image = currentImages[currentIndex];
            if (image) {
                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt || "Imagen del portafolio";
                if (lightboxCaption) {
                    lightboxCaption.textContent = image.caption || "Proyecto";
                }
                if (lightboxHow) {
                    const howText = image.how || "";
                    lightboxHow.textContent = howText;
                    if (howText) {
                        lightboxHow.hidden = true;
                        if (lightboxToggleHow) {
                            lightboxToggleHow.style.display = "inline-block";
                            lightboxToggleHow.setAttribute("aria-expanded", "false");
                        }
                    } else {
                        if (lightboxToggleHow) lightboxToggleHow.style.display = "none";
                        lightboxHow.hidden = true;
                    }
                }
            }
        };

        portfolioImages.forEach((img) => {
            img.style.cursor = "zoom-in";
            img.addEventListener("click", () => {
                const card = img.closest(".portfolio-card");
                if (!card) return;

                const cardImages = Array.from(card.querySelectorAll(".portfolio-gallery img, .portfolio-card > img"));
                const cardTitle = card.querySelector(".portfolio-content h3")?.textContent?.trim() || "Proyecto";
                const imageList = cardImages.map((image) => ({
                    src: image.src,
                    alt: image.alt || "Imagen del portafolio",
                    caption: getImageCaption(image, cardTitle),
                    how: getImageHow(image)
                }));
                const clickedIndex = imageList.findIndex((image) => image.src === img.src);
                openLightbox(img.src, img.alt || "Imagen del portafolio", imageList, clickedIndex >= 0 ? clickedIndex : 0, imageList[clickedIndex >= 0 ? clickedIndex : 0]?.caption || "Proyecto");
            });
        });

        // Gestión accesible del panel "Cómo lo hice"
        if (lightboxToggleHow && lightboxHow) {
            lightboxToggleHow.addEventListener("click", (e) => {
                e.stopPropagation();
                const expanded = lightboxToggleHow.getAttribute("aria-expanded") === "true";
                lightboxToggleHow.setAttribute("aria-expanded", String(!expanded));
                if (expanded) {
                    // cerrar
                    lightboxHow.hidden = true;
                    // devolver foco al botón
                    lightboxToggleHow.focus();
                } else {
                    // abrir
                    lightboxHow.hidden = false;
                    // mover scroll interno al inicio y enfocar el contenido para lectura
                    lightboxHow.scrollTop = 0;
                    lightboxHow.setAttribute('tabindex','0');
                    lightboxHow.focus();
                }
            });
        }

        const projectButtons = document.querySelectorAll(".btn-project");
        projectButtons.forEach((button) => {
            button.onclick = function (event) {
                event.preventDefault();
                event.stopPropagation();
                window.openPortfolioLightbox(this);
            };
        });

        if (lightboxClose) {
            lightboxClose.addEventListener("click", (event) => {
                event.stopPropagation();
                closeLightbox();
            });
        }

        // focus restoration handled inside openLightbox/closeLightbox implementations

        if (lightboxPrev) {
            lightboxPrev.addEventListener("click", (event) => {
                event.stopPropagation();
                event.preventDefault();
                showImageAtIndex(currentIndex - 1);
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener("click", (event) => {
                event.stopPropagation();
                event.preventDefault();
                showImageAtIndex(currentIndex + 1);
            });
        }

        lightbox.addEventListener("click", (event) => {
            if (event.target.classList.contains("lightbox-backdrop") || event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (!lightbox.classList.contains("active")) return;

            if (event.key === "Escape") {
                closeLightbox();
            } else if (event.key === "ArrowRight") {
                showImageAtIndex(currentIndex + 1);
            } else if (event.key === "ArrowLeft") {
                showImageAtIndex(currentIndex - 1);
            }
        });

        // Focus trap dentro del lightbox: previene que el tab salga del modal
        const focusableSelectors = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';
        function trapFocus(e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key !== 'Tab') return;
            const focusable = Array.from(lightbox.querySelectorAll(focusableSelectors)).filter(el => el.offsetParent !== null);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey) {
                if (document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
            } else {
                if (document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }
    }

    // FORMULARIO DE CONTACTO
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", () => {
            const submitButton = contactForm.querySelector("button[type='submit']");

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Enviando...";
            }
        });
    }
});
const heroImage = document.getElementById("heroImage");
const heroContainer = document.querySelector(".hero-image");

window.addEventListener("load",()=>{

    setTimeout(()=>{

        heroImage.classList.add("show");

        heroContainer.classList.add("show");

    },400);

});