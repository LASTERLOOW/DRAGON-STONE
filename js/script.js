(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
        document.documentElement.classList.add("js-motion");
    }

    // PRODUCTOS (imágenes WebP optimizadas para Google PageSpeed Insights)
    const PRODUCTS = [
        { id: 1, name: "Figura Guerrero Dorado", category: "figuras", price: 189, image: "https://m.media-amazon.com/images/I/81-jr3L2qXL.jpg", tag: "NUEVO", description: "Figura coleccionable de edición especial." },

        { id: 2, name: "Trandformers Devastador", category: "cartas", price: 420, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0idbmbMcIFwuy5JpQ7anM_9EFgZ14Y29XsUOLHP-KuspOBvPDg-op-DI&s=10", tag: "TOP VENTAS", description: "Display sellado para ampliar tu colección." },

        { id: 3, name: "paquete de cartas Yu-gi-oh", category: "accesorios", price: 35, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbB9xDCZ9LG0Tx204hhbn1vDerogvtVNcGBju4k-kGHw&s=10", tag: "", description: "Fundas protectoras para cartas." },

        { id: 4, name: "Combo iniciador: mazo + fundas + deck box", category: "premium", price: 159, image: "https://www.yugioh-card.com/lat-am/wp-content/uploads/2023/07/2-Player_Starter_550.png", tag: "-15%", description: "Todo lo necesario para comenzar a jugar." },

        { id: 5, name: "Sobre Yu-Gi-Oh! edición especial", category: "cartas", price: 28, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT81BhJckpic9SDZEeUL6DZoNSqaBzwlk8QlDLFmKLkCA&s=10", tag: "DUELISTA", description: "Sobre individual de cartas coleccionables." },

        { id: 6, name: "Deck box rígido negro", category: "accesorios", price: 49, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2dKT0YYJxv_ZN01UlMQQva_Q_Mk9MLcQe7XopvZK3yg&s=10", tag: "", description: "Caja resistente para transportar tu deck." },

        { id: 7, name: "Figura de colección edición limitada de goku fase 2", category: "figuras", price: 265, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiwa0zUIux-If2pPz7gaoWdB7OUuSIjD6VSxJWAWmw9clfvquccVEEXmg&s=10", tag: "LIMITADO", description: "Pieza especial para coleccionistas." },

        { id: 8, name: "edición coleccionista para Gears of War: E-Day", category: "premium", price: 299, image: "https://areajugones.sport.es/wp-content/uploads/2026/06/gears-of-war-collectors-edition-005.webp", tag: "PREMIUM", description: "Selección de productos para regalar o coleccionar." },

        { id: 9, name: "Cartas individuales seleccionadas", category: "cartas", price: 65, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp3SkBQ0iSrQL7mQkdXgL7qqHF5clibT08TT92fKhT7tB93RHvxkyskdA&s=10", tag: "", description: "Cartas individuales para completar tu estrategia." },

        { id: 10, name: "Tapete de duelo edición arena", category: "accesorios", price: 95, image: "https://i.etsystatic.com/54898509/r/il/fee410/6552799485/il_300x300.6552799485_po97.jpg", tag: "NUEVO", description: "Tapete para tus partidas y duelos." }
    ];

    const CATEGORY_LABELS = {
        figuras: "FIGURAS",
        cartas: "CARTAS TCG",
        accesorios: "ACCESORIOS",
        premium: "EDICIÓN PREMIUM"
    };


    // TORNEOS - PRECIOS EN BOLIVIANOS
    const EVENTS = [
        {
            day: "14",
            month: "MAR",
            type: "POKÉMON TCG",
            title: "LIGA DRAGON STONE · FECHA 4",
            time: "15:00",
            level: "Estándar · Suizo",
            seats: "32 cupos",
            fee: 20
        },

        {
            day: "18",
            month: "MAR",
            type: "YU-GI-OH!",
            title: "TORNEO SEMANAL",
            time: "18:00",
            level: "Avanzado",
            seats: "24 cupos",
            fee: 15
        },

        {
            day: "21",
            month: "MAR",
            type: "MAGIC: THE GATHERING",
            title: "COMMANDER NIGHT",
            time: "17:00",
            level: "Commander · Casual",
            seats: "20 cupos",
            fee: 10
        }
    ];


    // CARRITO
    let cart = [];

    try {
        cart = JSON.parse(
            localStorage.getItem("dragonStoneCart") || "[]"
        );

        if (!Array.isArray(cart)) {
            cart = [];
        }

    } catch (error) {
        cart = [];
    }


    // FORMATO DE MONEDA BOLIVIANA
    const money = n => `Bs ${Number(n).toFixed(2)}`;


    // NOTIFICACIONES
    const toast = message => {

        const el = document.querySelector(".toast");

        if (!el) return;

        el.textContent = message;
        el.classList.remove("show");
        void el.offsetWidth;
        el.classList.add("show");

        clearTimeout(toast.timer);

        toast.timer = setTimeout(() => {
            el.classList.remove("show");
        }, 2600);
    };


    // GUARDAR CARRITO
    const saveCart = () => {

        try {
            localStorage.setItem(
                "dragonStoneCart",
                JSON.stringify(cart)
            );

        } catch (error) { }

        renderCart();
    };


    // ANIMACIÓN DE ORBE HACIA EL CARRITO
    function animateAddToCart(sourceEl) {
        const cartBtn = document.querySelector(".cart-button");
        if (!cartBtn) return;

        if (!prefersReducedMotion && sourceEl) {
            const startRect = sourceEl.getBoundingClientRect();
            const endRect = cartBtn.getBoundingClientRect();
            const orb = document.createElement("span");
            orb.className = "fly-orb";
            const startX = startRect.left + startRect.width / 2;
            const startY = startRect.top + startRect.height / 2;
            const endX = endRect.left + endRect.width / 2;
            const endY = endRect.top + endRect.height / 2;
            const midX = (startX + endX) / 2;
            const midY = Math.min(startY, endY) - 65;

            orb.style.left = `${startX - 6}px`;
            orb.style.top = `${startY - 6}px`;
            document.body.appendChild(orb);

            const duration = 560;
            const startTime = performance.now();

            const step = now => {
                const t = Math.min((now - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - t, 3);
                const x = Math.pow(1 - ease, 2) * startX + 2 * (1 - ease) * ease * midX + Math.pow(ease, 2) * endX;
                const y = Math.pow(1 - ease, 2) * startY + 2 * (1 - ease) * ease * midY + Math.pow(ease, 2) * endY;
                const scale = 1 - 0.55 * ease;

                orb.style.transform = `translate3d(${x - startX}px, ${y - startY}px, 0) scale(${scale})`;
                orb.style.opacity = String(1 - Math.pow(t, 3));

                if (t < 1) {
                    requestAnimationFrame(step);
                } else {
                    orb.remove();
                    bumpCartButton();
                }
            };

            requestAnimationFrame(step);
        } else {
            bumpCartButton();
        }
    }

    function bumpCartButton() {
        document.querySelectorAll(".cart-button").forEach(btn => {
            btn.classList.remove("bump");
            void btn.offsetWidth;
            btn.classList.add("bump");
        });
    }

    function addProductToCart(productId, quantity = 1, sourceEl = null) {
        const product = PRODUCTS.find(p => p.id === Number(productId));
        if (!product) return null;

        const existing = cart.find(p => p.id === product.id);
        if (existing) {
            existing.qty += quantity;
        } else {
            cart.push({
                ...product,
                qty: quantity
            });
        }

        saveCart();
        animateAddToCart(sourceEl);
        toast(
            quantity > 1
                ? `${quantity}× ${product.name} añadidos a tu colección.`
                : `${product.name} añadido a tu colección.`
        );
        return product;
    }


    // TARJETAS DE PRODUCTOS
    const productCard = (p, index = 0) => `

        <article class="product-card card-enter" data-product-id="${p.id}" style="--stagger: ${Math.min(index * 55, 380)}ms">

            <div class="card-glare" aria-hidden="true"></div>

            <div class="product-image" data-quick-view="${p.id}">

                <img
                    src="${p.image}"
                    alt="${p.name}"
                    width="640"
                    height="440"
                    loading="lazy"
                    decoding="async">

                <span class="product-tag" ${p.tag ? "" : "hidden"}>
                    ${p.tag}
                </span>

                <button
                    type="button"
                    class="quick-view-trigger"
                    data-quick-view="${p.id}"
                    aria-label="Vista rápida de ${p.name}">
                    Vista rápida
                </button>

            </div>

            <div class="product-info">

                <h3 data-quick-view="${p.id}">${p.name}</h3>

                <div class="product-meta">

                    <span class="product-price">
                        ${money(p.price)}
                    </span>

                    <button class="small-btn" data-add="${p.id}">
                        ＋ Pedir
                    </button>

                </div>

            </div>

        </article>

    `;


    // MOSTRAR PRODUCTOS
    function renderProducts() {

        document.querySelectorAll("[data-product-grid]").forEach(grid => {

            let list = [...PRODUCTS];

            const pageCategory = grid.dataset.category;

            if (pageCategory) {
                list = list.filter(p => p.category === pageCategory);
            }

            const isHomeCarousel = grid.classList.contains("product-grid-home");
            const homeLimit = Number(grid.dataset.limit || 0);
            const isShop = !!document.querySelector("#product-search");

            if (isShop) {

                const q = (
                    document.querySelector("#product-search").value || ""
                ).trim().toLowerCase();

                const category =
                    document.querySelector('input[name="category"]:checked')?.value ||
                    new URLSearchParams(location.search).get("categoria") ||
                    "all";

                const max = Number(
                    document.querySelector("#price-range")?.value || 600
                );

                // BUSCADOR
                if (q) {

                    list = list.filter(p =>
                        `${p.name} ${p.description} ${p.category}`
                            .toLowerCase()
                            .includes(q)
                    );
                }

                // CATEGORÍAS
                if (category !== "all") {

                    list = list.filter(
                        p => p.category === category
                    );
                }

                // FILTRO DE PRECIO EN BS
                list = list.filter(p => p.price <= max);

                // ORDENAR PRODUCTOS
                const sort =
                    document.querySelector("#sort-products")?.value || "featured";

                if (sort === "low") {
                    list.sort((a, b) => a.price - b.price);
                }

                if (sort === "high") {
                    list.sort((a, b) => b.price - a.price);
                }

                if (sort === "name") {
                    list.sort((a, b) =>
                        a.name.localeCompare(b.name, "es")
                    );
                }

                // CONTADOR
                const count = document.querySelector("[data-results-count]");

                if (count) {

                    count.textContent =
                        `${list.length} producto${list.length === 1 ? "" : "s"} encontrado${list.length === 1 ? "" : "s"}`;
                }
            }

            // En el carrusel de Inicio mostramos todo el catálogo empezando por los 4 destacados
            if (homeLimit && !isHomeCarousel) {
                list = list.slice(0, homeLimit);
            }

            const nextIds = list.map(p => p.id).join(",");
            if (grid.dataset.lastIds === nextIds && grid.children.length > 0) {
                return;
            }
            grid.dataset.lastIds = nextIds;

            grid.innerHTML = list.length
                ? list.map((p, idx) => productCard(p, idx)).join("")
                : `
                    <div class="empty-state">
                        No encontramos productos con esos filtros.
                        Prueba otra búsqueda.
                    </div>
                `;
        });

        initProductCarousels();
        bindTiltCards();
    }


    // MOSTRAR TORNEOS
    function renderEvents() {

        document.querySelectorAll("[data-event-list]").forEach(list => {

            const limit = Number(list.dataset.limit || EVENTS.length);

            list.innerHTML = EVENTS.slice(0, limit).map((e, i) => `

                <article class="event-card" data-reveal="up" style="--reveal-delay: ${i * 110}ms">

                    <div class="event-date">
                        ${e.day}
                        <span>${e.month}</span>
                    </div>

                    <div class="event-details">

                        <span class="event-type">
                            ${e.type}
                        </span>

                        <h3>${e.title}</h3>

                        <div class="event-meta">
                            <span>◷ ${e.time}</span>
                            <span>♙ ${e.level}</span>
                            <span>♧ ${e.seats}</span>
                        </div>

                        <div class="event-bottom">

                            <span>
                                Inscripción:
                                <strong>${money(e.fee)}</strong>
                            </span>

                            <a
                                class="btn btn-gold"
                                href="torneos.html#inscripcion"
                                data-event-link="${i}">

                                Inscribirme

                            </a>

                        </div>

                    </div>

                </article>

            `).join("");
        });
    }


    // ACTUALIZAR CARRITO
    function renderCart() {

        const count = cart.reduce(
            (s, i) => s + i.qty,
            0
        );

        document.querySelectorAll(".cart-count").forEach(el => {
            el.textContent = count;
        });

        document.querySelectorAll(".cart-items").forEach(el => {

            el.innerHTML = cart.length

                ? cart.map(item => `

                    <div class="cart-line">

                        <div>

                            <h4>${item.name}</h4>

                            <p>
                                ${money(item.price)}
                                · Cantidad: ${item.qty}
                            </p>

                        </div>

                        <div class="cart-qty">

                            <button
                                data-qty="${item.id}"
                                data-change="-1"
                                aria-label="Reducir cantidad">
                                −
                            </button>

                            <span>${item.qty}</span>

                            <button
                                data-qty="${item.id}"
                                data-change="1"
                                aria-label="Aumentar cantidad">
                                +
                            </button>

                        </div>

                    </div>

                `).join("")

                : `
                    <p class="muted">
                        Tu carrito está vacío.
                        Explora la tienda y encuentra tu próxima pieza.
                    </p>
                `;
        });

        // TOTAL EN BOLIVIANOS
        const total = cart.reduce(
            (s, i) => s + i.price * i.qty,
            0
        );

        document.querySelectorAll(".cart-total strong").forEach(el => {
            el.textContent = money(total);
        });
    }


    // ABRIR Y CERRAR CARRITO
    function openCart(open) {

        document.querySelectorAll(".cart-drawer").forEach(drawer => {

            drawer.classList.toggle("open", open);

            drawer.setAttribute(
                "aria-hidden",
                String(!open)
            );
        });

        document.body.style.overflow = open ? "hidden" : "";
    }


    // MODAL DE VISTA RÁPIDA
    let quickViewProduct = null;
    let quickViewQty = 1;

    function ensureQuickViewModal() {
        let modal = document.querySelector(".qv-modal");
        if (modal) return modal;

        modal = document.createElement("div");
        modal.className = "qv-modal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-hidden", "true");
        modal.innerHTML = `
            <div class="qv-dialog">
                <button type="button" class="qv-close" aria-label="Cerrar vista rápida">×</button>
                <div class="qv-media">
                    <img src="" alt="">
                    <span class="product-tag" hidden></span>
                </div>
                <div class="qv-body">
                    <p class="eyebrow"><span></span> <strong class="qv-cat"></strong></p>
                    <h2 class="qv-title"></h2>
                    <p class="qv-desc"></p>
                    <div class="qv-price"></div>
                    <div class="qv-actions">
                        <div class="qv-qty">
                            <button type="button" data-qv-step="-1" aria-label="Reducir cantidad">−</button>
                            <span class="qv-qty-val">1</span>
                            <button type="button" data-qv-step="1" aria-label="Aumentar cantidad">+</button>
                        </div>
                        <button type="button" class="btn btn-gold" data-qv-add>＋ Añadir a tu colección</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        return modal;
    }

    function openQuickView(productId) {
        const product = PRODUCTS.find(p => p.id === Number(productId));
        if (!product) return;

        const modal = ensureQuickViewModal();
        quickViewProduct = product;
        quickViewQty = 1;

        const img = modal.querySelector(".qv-media img");
        const tag = modal.querySelector(".qv-media .product-tag");
        const cat = modal.querySelector(".qv-cat");
        const title = modal.querySelector(".qv-title");
        const desc = modal.querySelector(".qv-desc");
        const price = modal.querySelector(".qv-price");
        const qtyVal = modal.querySelector(".qv-qty-val");

        img.src = product.image;
        img.alt = product.name;
        tag.textContent = product.tag || "";
        tag.hidden = !product.tag;
        cat.textContent = CATEGORY_LABELS[product.category] || product.category.toUpperCase();
        title.textContent = product.name;
        desc.textContent = product.description;
        price.textContent = money(product.price);
        qtyVal.textContent = "1";

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeQuickView() {
        const modal = document.querySelector(".qv-modal");
        if (!modal || !modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }


    // CARRUSEL DE PRODUCTOS DESTACADOS
    function initProductCarousels() {
        document.querySelectorAll(".product-grid-home").forEach(track => {
            if (track.dataset.carouselReady === "true") return;
            track.dataset.carouselReady = "true";

            const shell = document.createElement("div");
            shell.className = "carousel-shell";
            shell.style.setProperty("--autoplay-ms", "4800ms");
            track.parentNode.insertBefore(shell, track);
            shell.appendChild(track);
            track.classList.add("carousel-track");

            const controls = document.createElement("div");
            controls.className = "carousel-controls";
            controls.innerHTML = `
                <div class="carousel-arrows">
                    <button type="button" class="carousel-btn" data-carousel-prev aria-label="Productos anteriores">←</button>
                    <button type="button" class="carousel-btn" data-carousel-next aria-label="Siguientes productos">→</button>
                </div>
                <div class="carousel-dots" role="tablist" aria-label="Navegación de productos"></div>
                <div class="carousel-progress" aria-hidden="true"><span class="carousel-progress-bar"></span></div>
            `;
            shell.appendChild(controls);

            const dotsWrap = controls.querySelector(".carousel-dots");
            const prevBtn = controls.querySelector("[data-carousel-prev]");
            const nextBtn = controls.querySelector("[data-carousel-next]");
            const progressBar = controls.querySelector(".carousel-progress-bar");

            let autoplayTimer = null;
            let isPaused = false;
            let isDragging = false;
            let didDrag = false;
            let startX = 0;
            let startScrollLeft = 0;

            const getStep = () => {
                const firstCard = track.querySelector(".product-card");
                if (!firstCard) return 300;
                const gap = parseFloat(getComputedStyle(track).gap) || 14;
                return firstCard.getBoundingClientRect().width + gap;
            };

            const getVisibleCols = () => {
                if (window.innerWidth <= 680) return 1;
                if (window.innerWidth <= 960) return 2;
                return 4;
            };

            const getPageCount = () => {
                const total = track.querySelectorAll(".product-card").length;
                const cols = getVisibleCols();
                return Math.max(1, total - cols + 1);
            };

            const getCurrentIndex = () => {
                const step = getStep();
                if (step <= 0) return 0;
                return Math.round(track.scrollLeft / step);
            };

            const buildDots = () => {
                const count = getPageCount();
                dotsWrap.innerHTML = "";
                for (let i = 0; i < count; i++) {
                    const dot = document.createElement("button");
                    dot.type = "button";
                    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
                    dot.setAttribute("aria-label", `Ir a la posición ${i + 1}`);
                    dot.addEventListener("click", () => {
                        scrollToIndex(i);
                        resetAutoplay();
                    });
                    dotsWrap.appendChild(dot);
                }
                syncActiveDot();
            };

            const syncActiveDot = () => {
                const idx = Math.min(getCurrentIndex(), dotsWrap.children.length - 1);
                Array.from(dotsWrap.children).forEach((dot, i) => {
                    dot.classList.toggle("active", i === idx);
                });
            };

            const scrollToIndex = idx => {
                const maxIdx = Math.max(0, getPageCount() - 1);
                const target = idx < 0 ? maxIdx : idx > maxIdx ? 0 : idx;
                track.scrollTo({
                    left: target * getStep(),
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
            };

            const restartBar = () => {
                if (!progressBar) return;
                shell.classList.remove("is-autoplaying");
                void progressBar.offsetWidth;
                if (!prefersReducedMotion) {
                    shell.classList.add("is-autoplaying");
                }
            };

            const startAutoplay = () => {
                if (prefersReducedMotion) return;
                clearInterval(autoplayTimer);
                restartBar();
                autoplayTimer = setInterval(() => {
                    if (isPaused || document.hidden) return;
                    scrollToIndex(getCurrentIndex() + 1);
                    restartBar();
                }, 4800);
            };

            const resetAutoplay = () => {
                if (prefersReducedMotion) return;
                startAutoplay();
            };

            prevBtn.addEventListener("click", () => {
                scrollToIndex(getCurrentIndex() - 1);
                resetAutoplay();
            });

            nextBtn.addEventListener("click", () => {
                scrollToIndex(getCurrentIndex() + 1);
                resetAutoplay();
            });

            // Arrastre táctil / mouse fluido en escritorio
            track.addEventListener("pointerdown", e => {
                if (e.pointerType !== "mouse" || e.button !== 0) return;
                if (e.target.closest("button")) return;
                isDragging = true;
                didDrag = false;
                startX = e.clientX;
                startScrollLeft = track.scrollLeft;
                track.classList.add("dragging");
            });

            window.addEventListener("pointermove", e => {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                if (Math.abs(dx) > 6) didDrag = true;
                track.scrollLeft = startScrollLeft - dx;
            });

            window.addEventListener("pointerup", () => {
                if (!isDragging) return;
                isDragging = false;
                track.classList.remove("dragging");
                if (didDrag) {
                    setTimeout(() => { didDrag = false; }, 60);
                }
            });

            track.addEventListener("click", e => {
                if (didDrag) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);

            let scrollDebounce = null;
            track.addEventListener("scroll", () => {
                clearTimeout(scrollDebounce);
                scrollDebounce = setTimeout(syncActiveDot, 60);
            }, { passive: true });

            shell.addEventListener("mouseenter", () => {
                isPaused = true;
                shell.classList.add("is-paused");
            });

            shell.addEventListener("mouseleave", () => {
                isPaused = false;
                shell.classList.remove("is-paused");
            });

            shell.addEventListener("focusin", () => {
                isPaused = true;
                shell.classList.add("is-paused");
            });

            shell.addEventListener("focusout", () => {
                isPaused = false;
                shell.classList.remove("is-paused");
            });

            window.addEventListener("resize", () => {
                buildDots();
            });

            buildDots();
            startAutoplay();
        });
    }


    // SLIDESHOW ATMOSFÉRICO DEL PÓSTER DE LA ARENA
    function initArenaSlideshow() {
        const poster = document.querySelector(".arena-poster");
        if (!poster || poster.dataset.slideshowReady === "true") return;
        poster.dataset.slideshowReady = "true";

        const baseImg = poster.querySelector("img");
        if (!baseImg) return;

        const slidesData = [
            { src: baseImg.src, alt: baseImg.alt },
            { src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&fm=webp&w=900&q=80", alt: "Competencia en la arena Dragon Stone Bolivia" },
            { src: "https://images.unsplash.com/photo-1606503153255-59d8b8b821b5?auto=format&fit=crop&fm=webp&w=900&q=80", alt: "Cartas coleccionables Yu-Gi-Oh! y Pokémon en torneo Dragon Stone" }
        ];

        baseImg.classList.add("arena-slide-img", "active");

        const slideImgs = [baseImg];
        slidesData.slice(1).forEach(data => {
            const img = document.createElement("img");
            img.src = data.src;
            img.alt = data.alt;
            img.width = 900;
            img.height = 600;
            img.loading = "lazy";
            img.decoding = "async";
            img.className = "arena-slide-img";
            poster.insertBefore(img, poster.querySelector(".poster-overlay"));
            slideImgs.push(img);
        });

        const controls = document.createElement("div");
        controls.className = "arena-poster-controls";
        controls.innerHTML = `
            <button type="button" class="poster-arrow" data-poster-prev aria-label="Imagen anterior">‹</button>
            ${slidesData.map((_, i) => `<button type="button" class="poster-dot ${i === 0 ? "active" : ""}" data-poster-dot="${i}" aria-label="Ver imagen ${i + 1}"></button>`).join("")}
            <button type="button" class="poster-arrow" data-poster-next aria-label="Siguiente imagen">›</button>
        `;
        poster.appendChild(controls);

        let current = 0;
        let paused = false;

        const goTo = idx => {
            current = (idx + slideImgs.length) % slideImgs.length;
            slideImgs.forEach((img, i) => img.classList.toggle("active", i === current));
            controls.querySelectorAll(".poster-dot").forEach((dot, i) => dot.classList.toggle("active", i === current));
        };

        controls.addEventListener("click", e => {
            const dot = e.target.closest("[data-poster-dot]");
            if (dot) goTo(Number(dot.dataset.posterDot));
            if (e.target.closest("[data-poster-prev]")) goTo(current - 1);
            if (e.target.closest("[data-poster-next]")) goTo(current + 1);
        });

        poster.addEventListener("mouseenter", () => { paused = true; });
        poster.addEventListener("mouseleave", () => { paused = false; });

        if (!prefersReducedMotion) {
            setInterval(() => {
                if (!paused && !document.hidden) {
                    goTo(current + 1);
                }
            }, 5200);
        }
    }


    // EFECTO 3D HOLOGRÁFICO Y FOCO DORADO EN TARJETAS
    function bindTiltCards() {
        if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            return;
        }

        document.querySelectorAll(".category-card, .product-card").forEach(card => {
            if (card.dataset.tiltReady === "true") return;
            card.dataset.tiltReady = "true";

            const maxTilt = card.classList.contains("category-card") ? 6 : 4.5;

            card.addEventListener("pointermove", e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const px = x / rect.width;
                const py = y / rect.height;
                const rotY = (px - 0.5) * maxTilt * 2;
                const rotX = (0.5 - py) * maxTilt * 2;

                card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
                card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
                card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
            });

            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });
        });
    }


    // PARTÍCULAS DORADAS AMBIENTALES EN EL HERO
    function initHeroParticles() {
        if (prefersReducedMotion) return;

        const hero = document.querySelector(".hero, .page-hero");
        if (!hero) return;

        const canvas = document.createElement("canvas");
        canvas.className = "hero-particles";
        canvas.setAttribute("aria-hidden", "true");
        hero.insertBefore(canvas, hero.firstChild);

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let visible = true;
        let rafId = null;
        const mouse = { x: -999, y: -999 };
        const count = window.innerWidth < 680 ? 18 : 34;

        const particles = Array.from({ length: count }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 1 + Math.random() * 2.1,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -(0.18 + Math.random() * 0.42),
            alpha: 0.2 + Math.random() * 0.55,
            phase: Math.random() * Math.PI * 2,
            gold: Math.random() > 0.22
        }));

        const resize = () => {
            const rect = hero.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            particles.forEach(p => {
                if (p.x <= 1) p.x *= width;
                if (p.y <= 1) p.y *= height;
            });
        };

        hero.addEventListener("pointermove", e => {
            const rect = hero.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        hero.addEventListener("pointerleave", () => {
            mouse.x = -999;
            mouse.y = -999;
        });

        const draw = time => {
            if (!visible || document.hidden) {
                rafId = null;
                return;
            }

            ctx.clearRect(0, 0, width, height);

            for (const p of particles) {
                p.phase += 0.02;
                p.x += p.vx + Math.sin(p.phase) * 0.18;
                p.y += p.vy;

                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 0 && dist < 95) {
                    const force = (1 - dist / 95) * 1.1;
                    p.x += (dx / dist) * force;
                    p.y += (dy / dist) * force;
                }

                if (p.y < -12) {
                    p.y = height + 10;
                    p.x = Math.random() * width;
                }
                if (p.x < -12) p.x = width + 10;
                if (p.x > width + 12) p.x = -10;

                const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.5 + time * 0.001));
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.gold
                    ? `rgba(237, 199, 123, ${twinkle.toFixed(3)})`
                    : `rgba(195, 65, 68, ${(twinkle * 0.85).toFixed(3)})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = p.gold ? "rgba(213, 166, 78, 0.7)" : "rgba(167, 42, 45, 0.65)";
                ctx.fill();
            }

            rafId = requestAnimationFrame(draw);
        };

        const observer = new IntersectionObserver(entries => {
            visible = entries[0]?.isIntersecting ?? true;
            if (visible && !rafId) {
                rafId = requestAnimationFrame(draw);
            }
        }, { threshold: 0.01 });

        resize();
        observer.observe(hero);
        window.addEventListener("resize", resize);
        rafId = requestAnimationFrame(draw);

        // Indicador sutil de scroll en el hero principal
        if (hero.classList.contains("hero-home") && !hero.querySelector(".hero-scroll-cue")) {
            const cue = document.createElement("a");
            cue.className = "hero-scroll-cue";
            cue.href = "#comunidad";
            cue.setAttribute("aria-label", "Desplazarse hacia abajo");
            cue.innerHTML = "<span></span>";
            hero.appendChild(cue);
        }
    }


    // SISTEMA DE REVELADO AL HACER SCROLL
    function initScrollReveals() {
        const assignReveal = (selector, type = "up", staggerMs = 90) => {
            document.querySelectorAll(selector).forEach((el, idx) => {
                if (el.hasAttribute("data-reveal")) return;
                el.setAttribute("data-reveal", type);
                if (staggerMs > 0) {
                    el.style.setProperty("--reveal-delay", `${Math.min(idx * staggerMs, 360)}ms`);
                }
            });
        };

        assignReveal(".benefit", "up", 100);
        assignReveal(".section-heading", "up", 0);
        assignReveal(".category-card", "scale", 85);
        assignReveal(".arena-poster", "left", 0);
        assignReveal(".event-list-wrap", "right", 0);
        assignReveal(".community-inner", "up", 0);
        assignReveal(".ygo-intro-grid > *", "up", 110);
        assignReveal(".rules-grid > div:first-child", "left", 0);
        assignReveal(".rules-list article", "right", 90);
        assignReveal(".registration-copy", "left", 0);
        assignReveal(".registration-form", "right", 80);
        assignReveal(".shop-toolbar", "up", 0);
        assignReveal(".filter-panel", "left", 0);
        assignReveal(".footer-grid > div", "up", 70);

        const targets = document.querySelectorAll("[data-reveal]");
        if (!targets.length) return;

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            targets.forEach(el => el.classList.add("is-visible"));
            return;
        }

        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.06,
            rootMargin: "0px 0px -36px 0px"
        });

        targets.forEach(el => io.observe(el));

        // Respaldo de seguridad para elementos visibles en el primer viewport
        setTimeout(() => {
            targets.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.96) {
                    el.classList.add("is-visible");
                }
            });
        }, 450);
    }


    // BARRA DE PROGRESO, HEADER DINÁMICO, PARALLAX Y BOTÓN VOLVER ARRIBA
    function initScrollChrome() {
        const progress = document.createElement("div");
        progress.className = "scroll-progress";
        progress.setAttribute("aria-hidden", "true");
        document.body.appendChild(progress);

        const backTop = document.createElement("button");
        backTop.type = "button";
        backTop.className = "back-to-top";
        backTop.setAttribute("aria-label", "Volver arriba");
        const radius = 20;
        const circumference = 2 * Math.PI * radius;
        backTop.innerHTML = `
            <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle class="ring-bg" cx="22" cy="22" r="${radius}"></circle>
                <circle class="ring-fg" cx="22" cy="22" r="${radius}"
                    stroke-dasharray="${circumference.toFixed(2)}"
                    stroke-dashoffset="${circumference.toFixed(2)}"></circle>
            </svg>
            <span>↑</span>
        `;
        document.body.appendChild(backTop);

        const ringFg = backTop.querySelector(".ring-fg");
        const header = document.querySelector(".site-header");
        const hero = document.querySelector(".hero, .page-hero");

        backTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });

        let ticking = false;

        const update = () => {
            ticking = false;
            const scrollY = window.scrollY || window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

            progress.style.transform = `scaleX(${ratio.toFixed(4)})`;

            if (ringFg) {
                ringFg.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
            }

            if (header) {
                header.classList.toggle("scrolled", scrollY > 24);
            }

            backTop.classList.toggle("show", scrollY > 340);

            if (hero && !prefersReducedMotion && scrollY < 700) {
                hero.style.setProperty("--parallax-y", `${(scrollY * 0.16).toFixed(1)}px`);
            }
        };

        window.addEventListener("scroll", () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });

        update();
    }


    // TRANSICIÓN SUAVE ENTRE PÁGINAS INTERNAS
    function initPageTransitions() {
        window.addEventListener("pageshow", () => {
            document.body.classList.remove("page-leaving");
        });

        if (prefersReducedMotion) return;

        document.addEventListener("click", e => {
            const link = e.target.closest("a[href]");
            if (!link) return;
            if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (link.target === "_blank" || link.hasAttribute("download")) return;

            const rawHref = link.getAttribute("href");
            if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
                return;
            }

            let targetUrl;
            try {
                targetUrl = new URL(link.href, window.location.href);
            } catch {
                return;
            }

            if (targetUrl.origin !== window.location.origin) return;
            if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
                return;
            }

            e.preventDefault();
            document.body.classList.add("page-leaving");
            setTimeout(() => {
                window.location.href = targetUrl.href;
            }, 220);
        });
    }


    // SINCRONIZAR RANGO DE PRECIO CON BARRA DORADA
    function syncPriceRangeTrack() {
        const range = document.querySelector("#price-range");
        if (!range) return;
        const min = Number(range.min || 0);
        const max = Number(range.max || 600);
        const val = Number(range.value || max);
        const pct = ((val - min) / Math.max(max - min, 1)) * 100;
        range.style.setProperty("--range-pct", `${pct.toFixed(1)}%`);
    }


    // RESALTAR TORNEO SELECCIONADO EN EL FORMULARIO
    function selectTournamentByIndex(idx, shouldScroll = false) {
        const select = document.querySelector("#tournament-select");
        if (!select) return;

        select.selectedIndex = Number(idx) + 1;
        select.classList.remove("select-flash");
        void select.offsetWidth;
        select.classList.add("select-flash");

        if (shouldScroll) {
            const target = document.querySelector("#inscripcion");
            if (target) {
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            }
        }
    }


    // INTERACCIONES GENERALES
    document.addEventListener("click", e => {

        // AÑADIR PRODUCTOS
        const add = e.target.closest("[data-add]");

        if (add) {
            e.stopPropagation();
            const added = addProductToCart(add.dataset.add, 1, add);
            if (added) {
                const originalText = add.dataset.label || add.textContent.trim();
                add.dataset.label = originalText;
                add.textContent = "✓ Añadido";
                add.classList.add("added");
                clearTimeout(add._resetTimer);
                add._resetTimer = setTimeout(() => {
                    add.textContent = originalText;
                    add.classList.remove("added");
                }, 1150);
            }
            return;
        }


        // ABRIR VISTA RÁPIDA DE PRODUCTO
        const qvTrigger = e.target.closest("[data-quick-view]");

        if (qvTrigger && !e.target.closest("[data-add]")) {
            openQuickView(qvTrigger.dataset.quickView);
            return;
        }


        // CONTROLES DENTRO DE VISTA RÁPIDA
        const qvStep = e.target.closest("[data-qv-step]");

        if (qvStep) {
            quickViewQty = Math.max(1, Math.min(20, quickViewQty + Number(qvStep.dataset.qvStep)));
            const valEl = document.querySelector(".qv-qty-val");
            if (valEl) valEl.textContent = String(quickViewQty);
            return;
        }

        const qvAdd = e.target.closest("[data-qv-add]");

        if (qvAdd && quickViewProduct) {
            addProductToCart(quickViewProduct.id, quickViewQty, qvAdd);
            closeQuickView();
            return;
        }

        if (e.target.closest(".qv-close") || e.target.classList.contains("qv-modal")) {
            closeQuickView();
            return;
        }


        // MODIFICAR CANTIDAD
        const qty = e.target.closest("[data-qty]");

        if (qty) {

            const item = cart.find(
                p => p.id === Number(qty.dataset.qty)
            );

            if (item) {

                item.qty += Number(qty.dataset.change);

                if (item.qty <= 0) {

                    cart = cart.filter(
                        p => p.id !== item.id
                    );
                }

                saveCart();
            }
        }


        // ABRIR CARRITO
        if (e.target.closest("[data-open-cart]")) {
            openCart(true);
        }


        // CERRAR CARRITO
        if (
            e.target.closest(".cart-close") ||
            e.target.classList.contains("cart-drawer")
        ) {
            openCart(false);
        }


        // FINALIZAR PEDIDO
        if (e.target.closest(".checkout-btn")) {

            if (!cart.length) {

                toast("Tu carrito todavía está vacío.");

            } else {

                toast(
                    "¡Pedido de demostración preparado! No se realizó ningún cobro."
                );

                cart = [];

                saveCart();

                openCart(false);
            }
        }


        // SELECCIONAR TORNEO
        const eventLink = e.target.closest("[data-event-link]");

        if (eventLink) {
            const idx = eventLink.dataset.eventLink;
            const select = document.querySelector("#tournament-select");

            if (select) {
                e.preventDefault();
                selectTournamentByIndex(idx, true);
            } else {
                try {
                    sessionStorage.setItem("dragonStoneSelectedEvent", idx);
                } catch (err) { }
            }
        }

    });


    // CERRAR MODALES CON ESCAPE
    document.addEventListener("keydown", e => {
        if (e.key !== "Escape") return;
        closeQuickView();
        openCart(false);

        const nav = document.querySelector(".main-nav");
        const menuToggle = document.querySelector(".menu-toggle");
        if (nav && nav.classList.contains("open")) {
            nav.classList.remove("open");
            if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        }
    });


    // MENÚ RESPONSIVE
    const menuToggle = document.querySelector(".menu-toggle");

    if (menuToggle) {

        menuToggle.addEventListener("click", () => {

            const nav = document.querySelector(".main-nav");

            const isOpen = nav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.querySelectorAll(".main-nav a").forEach(link => {
            link.addEventListener("click", () => {
                const nav = document.querySelector(".main-nav");
                if (nav && nav.classList.contains("open")) {
                    nav.classList.remove("open");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });
        });
    }


    // BUSCADOR
    const search = document.querySelector("#product-search");

    if (search) {
        search.addEventListener("input", renderProducts);
    }


    // ORDENAR PRODUCTOS
    const sort = document.querySelector("#sort-products");

    if (sort) {
        sort.addEventListener("change", renderProducts);
    }


    // FILTRAR POR CATEGORÍA
    document.querySelectorAll('input[name="category"]').forEach(el => {

        el.addEventListener("change", renderProducts);
    });


    // FILTRAR POR PRECIO
    const range = document.querySelector("#price-range");

    if (range) {

        range.addEventListener("input", () => {

            const priceValue = document.querySelector("#price-value");

            if (priceValue) {
                priceValue.textContent = money(range.value);
            }

            syncPriceRangeTrack();
            renderProducts();
        });
    }


    // LIMPIAR FILTROS
    const clear = document.querySelector("#clear-filters");

    if (clear) {

        clear.addEventListener("click", () => {

            if (search) {
                search.value = "";
            }

            const allCategory =
                document.querySelector(
                    'input[name="category"][value="all"]'
                );

            if (allCategory) {
                allCategory.checked = true;
            }

            if (range) {

                range.value = 600;

                const priceValue =
                    document.querySelector("#price-value");

                if (priceValue) {
                    priceValue.textContent = money(600);
                }

                syncPriceRangeTrack();
            }

            if (sort) {
                sort.value = "featured";
            }

            renderProducts();
            toast("Filtros restablecidos.");
        });
    }


    // LEER CATEGORÍA DESDE URL
    const params = new URLSearchParams(location.search);

    const categoryParam = params.get("categoria");

    if (categoryParam) {

        const categoryInput = document.querySelector(
            `input[name="category"][value="${categoryParam}"]`
        );

        if (categoryInput) {
            categoryInput.checked = true;
        }
    }


    // FORMULARIO DE INSCRIPCIÓN POR WHATSAPP
    const form = document.querySelector("#registration-form");

    if (form) {

        form.addEventListener("submit", e => {

            e.preventDefault();

            if (!form.reportValidity()) {
                return;
            }

            const data = new FormData(form);

            // NÚMERO DE WHATSAPP DE DRAGON STONE
            const whatsappNumber = "59162568686";

            // DATOS DEL PARTICIPANTE
            const nombre = data.get("nombre");
            const edad = data.get("edad");
            const email = data.get("email");
            const telefono = data.get("telefono");
            const torneo = data.get("torneo");

            // MENSAJE AUTOMÁTICO
            const message = `
¡Hola, Dragon Stone! 👋

Soy ${nombre} y quiero inscribirme a un torneo.

🎮 DATOS DEL PARTICIPANTE

👤 Nombre: ${nombre}
🎂 Edad: ${edad} años
📧 Correo: ${email}
📱 Celular: ${telefono}

🏆 TORNEO SELECCIONADO:
${torneo}

¡Quisiera confirmar mi inscripción!

Gracias. ✨
            `.trim();

            // CREAR ENLACE DE WHATSAPP
            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            // ABRIR WHATSAPP
            window.open(whatsappURL, "_blank", "noopener,noreferrer");

            // MENSAJE DE CONFIRMACIÓN EN LA PÁGINA
            const feedback = form.querySelector(".form-feedback");

            if (feedback) {

                feedback.classList.remove("error");

                feedback.textContent =
                    "¡Formulario preparado! Envía el mensaje desde WhatsApp para completar tu solicitud.";
            }

            toast("¡Solicitud lista para enviar por WhatsApp!");
        });

    }


    // INICIALIZACIÓN GLOBAL
    renderProducts();
    renderEvents();
    renderCart();
    syncPriceRangeTrack();
    initArenaSlideshow();
    initHeroParticles();
    initScrollChrome();
    initScrollReveals();
    initPageTransitions();

    // Preseleccionar torneo si viene desde Inicio
    try {
        const pendingEvent = sessionStorage.getItem("dragonStoneSelectedEvent");
        if (pendingEvent !== null && document.querySelector("#tournament-select")) {
            sessionStorage.removeItem("dragonStoneSelectedEvent");
            setTimeout(() => selectTournamentByIndex(pendingEvent, false), 350);
        }
    } catch (err) { }

})();
