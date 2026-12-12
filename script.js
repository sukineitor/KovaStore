    window.tailwind = window.tailwind || {};
    window.tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
          },
          colors: {
            ios: {
              bg: '#000000',
              card: '#1C1C1E',
              elevated: '#2C2C2E',
              border: 'rgba(255, 255, 255, 0.12)',
              gold: '#D4AF37',
              goldHover: '#E5C158',
              whatsapp: '#25D366',
              danger: '#FF453A',
              warning: '#FF9F0A'
            }
          }
        }
      }
    }

    if (localStorage.getItem('se_theme') === 'dark') {
      document.documentElement.classList.replace('light', 'dark');
    }

    // NÚMERO DE WHATSAPP DEL VENDEDOR (PERÚ)
    const WHATSAPP_NUMBER = "51900543725";

    // BASE DE DATOS DE PRODUCTOS
    const PRODUCTS = [
      // --- PARLANTES ---
      {
        id: "spk-1",
        category: "parlantes",
        tier: "Go 4 Pro",
        name: "Go 4 Pro",
        price: 149.90,
        oldPrice: 200.00,
        stock: 2,
        urgencyText: "¡Última unidad disponible!",
        image: "https://i.pinimg.com/736x/ed/28/19/ed2819d54d87fb152fdf1926b8db7567.jpg"
        
        },
      {
          id: "spk-3",
        category: "parlantes",
        tier: "Flip 6",
        name: "Flip 6",
        price: 199.90,
        oldPrice: 280.00,
        stock: 4,
        urgencyText: "¡Pocas unidades!",
        image: "https://i.pinimg.com/736x/d6/65/4c/d6654c3194eb66d44d7c5b660b7a1b7d.jpg"
        },
      { 
        id: "spk-2",
        category: "parlantes",
        tier: "Xtreem 3 Mini Led",
        name: "Xtreem 3 Mini Led",
        price: 249.90,
        oldPrice: 350.00,
        stock: 3,
        urgencyText: "¡Queda 1 unidad en stock!",
        image: "https://i.pinimg.com/736x/3d/6f/6e/3d6f6e0a8826b31ee840722ae2c72d01.jpg"

        },
      {
        id: "spk-4",
        category: "parlantes",
        tier: "Boomsbox 6 Mini",
        name: "Boomsbox 6 Mini",
        price: 299.90,
        oldPrice: 400.00,
        stock: 1,
        urgencyText: "¡ÚLTIMA UNIDAD EN ALMACÉN!",
        image: "https://i.pinimg.com/736x/e1/2c/4b/e12c4b60d070ccdaf8f26ac18722c3eb.jpg"
        },
      {
        id: "spk-5",
        category: "parlantes",
        tier: "Xtreem 5",
        name: "Xtreem 5",
        price: 499.90,
        oldPrice: 750.00,
        stock: 2,
        urgencyText: "Precio oferta",
        image: "https://i.pinimg.com/736x/4b/24/a4/4b24a4e43aca71571c1fb4716470939a.jpg" 
        },

      // --- PERFUMES ---
      {
        id: "prf-1",
        category: "perfumes",
        tier: "Sauvage Dior Elixir",
        name: "Sauvage Dior Elixir (100ml)",
        price: 99.90,
        oldPrice: 150.00,
        stock: 3,
        urgencyText: "Muy pedido",
        image: "https://i.pinimg.com/736x/c4/6b/cb/c46bcb6288a971a556233bf87a9fbbee.jpg",
        description: "Aroma elegante, de 100ml"
      },
      {
        id: "prf-2",
        category: "perfumes",
        tier: "Valentino",
        name: "Valentino (100ml)",
        price: 99.90,
        oldPrice: 150.00,
        stock: 2,
        urgencyText: "¡Últimas unidades!",
        image: "https://i.pinimg.com/736x/63/84/1e/63841eb114e31d0751d0a2549d4d6f71.jpg",
        description: "Dura todo el día y la noche."
      },
      {
        id: "prf-3",
        category: "perfumes",
        tier: "Cloud",
        name: "Cloud(100ml)",
        price: 99.90,
        oldPrice: 150.00,
        stock: 4,
        urgencyText: "¡Agotado!",
        image: "https://i.pinimg.com/736x/ea/64/f0/ea64f004a1d72c174ad817377577ad56.jpg",
        description: "Fresco, ideal para uso diario o citas."
      },
      {
        id: "prf-collage-1",
        category: "perfumes",
        tier: "Colección #1",
        name: "Colección de perfumes #1",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/1.png",
        description: "Selección especial de perfumes y ofertas exclusivas."
      },
      {
        id: "prf-collage-2",
        category: "perfumes",
        tier: "Colección #2",
        name: "Colección de perfumes #2",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/2.png",
        description: "Variedad de fragancias premium en presentación collage."
      },
      {
        id: "prf-collage-3",
        category: "perfumes",
        tier: "Colección #3",
        name: "Colección de perfumes #3",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/3.png",
        description: "Fragancias elegantes para dama y caballero."
      },
      {
        id: "prf-collage-4",
        category: "perfumes",
        tier: "Colección #4",
        name: "Colección de perfumes #4",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/4.png",
        description: "Selección exclusiva de perfumes y aromas modernos."
      },
      {
        id: "prf-collage-5",
        category: "perfumes",
        tier: "Colección #5",
        name: "Colección de perfumes #5",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/5.png",
        description: "Nuevas opciones de perfumes para toda ocasión."
      },
      {
        id: "prf-collage-6",
        category: "perfumes",
        tier: "Colección #6",
        name: "Colección de perfumes #6",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/6.png",
        description: "Fragancias variadas con presentación especial."
      },
      {
        id: "prf-collage-7",
        category: "perfumes",
        tier: "Colección #7",
        name: "Colección de perfumes #7",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/7.png",
        description: "Colección de perfumes con promociones especiales."
      },
      {
        id: "prf-collage-8",
        category: "perfumes",
        tier: "Colección #8",
        name: "Colección de perfumes #8",
        price: 99.90,
        oldPrice: 150.00,
        stock: 5,
        urgencyText: "Colección disponible",
        image: "assets/images/8.png",
        description: "Selección final de perfumes premium y elegantes."
      }
    ];

    // Completar datos descriptivos y mantener el stock como fuente de disponibilidad.
    const PRODUCT_DETAILS = {
      "spk-1": ["Parlante compacto y portátil, ideal para acompañarte en casa, paseos y reuniones.", "Audio portátil · Conectividad Bluetooth · Diseño compacto"],
      "spk-3": ["Parlante Bluetooth resistente y versátil, pensado para disfrutar música con un sonido potente.", "Audio Bluetooth · Diseño portátil · Ideal para interiores y exteriores"],
      "spk-2": ["Parlante portátil con iluminación LED para darle ambiente a tus reuniones y disfrutar tu música.", "Bluetooth · Iluminación LED · Formato portátil"],
      "spk-4": ["Sonido de gran presencia en un formato práctico para reuniones y espacios amplios.", "Audio potente · Conectividad inalámbrica · Diseño portátil"],
      "spk-5": ["Parlante de gran tamaño para quienes buscan potencia y presencia en sus momentos musicales.", "Audio de alta potencia · Bluetooth · Para reuniones"],
      "prf-1": ["Fragancia intensa y elegante, con carácter especiado y cálido. Ideal para destacar en ocasiones especiales.", "Presentación 100 ml · Perfil intenso y sofisticado"],
      "prf-2": ["Fragancia de estilo moderno y elegante, ideal para acompañarte durante el día y la noche.", "Presentación 100 ml · Aroma elegante"],
      "prf-3": ["Fragancia dulce, cremosa y envolvente, con un perfil suave y moderno para el uso diario.", "Presentación 100 ml · Perfil dulce y envolvente"]
    };
    PRODUCTS.forEach(product => {
      const details = PRODUCT_DETAILS[product.id] || ["Producto seleccionado de nuestro catálogo.", "Consulta más detalles con uno de nuestros asesores."];
      if (!product.description) product.description = details[0];
      if (!product.specs) product.specs = details[1];
      if (product.urgencyText === "¡Agotado!") product.stock = 0;
      product.urgencyText = product.stock <= 0 ? "Agotado" : product.stock === 1 ? "¡Última unidad disponible!" : product.stock <= 3 ? `¡Quedan ${product.stock} unidades!` : "Disponible";
      if (product.id.startsWith("prf-collage-")) {
        product.tier = "Unidad · S/99.90";
        product.description = "Cada perfume de esta colección cuesta S/99.90 por unidad.";
      }
    });

    // ESTADO DE LA APLICACIÓN
    let state = {
      mainCategory: 'all',
      searchQuery: '',
      cart: JSON.parse(localStorage.getItem('se_cart')) || [],
      wishlist: JSON.parse(localStorage.getItem('se_wishlist')) || []
    };

    const PROMOTIONS = [
      {
        id: "promo-149",
        name: "2 perfumes por S/149",
        price: "S/ 149",
        image: "assets/images/2 Promoción de perfumes 149.png",
        description: "Elige dos perfumes de nuestra colección y aprovecha esta promoción especial.",
        benefit: "Ahorra hasta S/50",
        items: "2 perfumes a elegir"
      },
      {
        id: "promo-219",
        name: "3 perfumes por S/219",
        price: "S/ 219",
        image: "assets/images/3 Promoción de Perfumes 219.png",
        description: "Lleva tres aromas favoritos y disfruta de una combinación a mejor precio.",
        benefit: "Ahorra hasta S/80",
        items: "3 perfumes a elegir"
      }
    ];

    // INICIALIZACIÓN
    document.addEventListener('DOMContentLoaded', () => {
      lucide.createIcons();
      updateThemeToggle();
      renderPromotions();
      renderProducts();
      updateCartUI();
      updateWishlistBadge();
    });

    function toggleTheme() {
      const root = document.documentElement;
      const isDark = root.classList.contains('dark');
      root.classList.toggle('dark', !isDark);
      root.classList.toggle('light', isDark);
      localStorage.setItem('se_theme', isDark ? 'light' : 'dark');
      updateThemeToggle();
    }

    function updateThemeToggle() {
      const button = document.getElementById('themeToggle');
      const icon = document.getElementById('themeIcon');
      const isDark = document.documentElement.classList.contains('dark');
      const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(isDark));
      icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      lucide.createIcons();
    }

    // FORMATEO DE MONEDA (SOLES PERUANOS)
    function formatPEN(amount) {
      return `S/ ${amount.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    // CAMBIO DE CATEGORÍA PRINCIPAL
    function setMainCategory(cat) {
      state.mainCategory = cat;

      // Actualizar estilo de pestañas
      ['all', 'parlantes', 'perfumes'].forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        if (t === cat) {
          btn.className = "flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition bg-[#D4AF37] text-black shadow";
        } else {
          btn.className = "flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition text-gray-300 hover:text-white";
        }
      });

      renderProducts();
    }

    function handleSearch(val) {
      state.searchQuery = val.toLowerCase().trim();
      document.getElementById('searchInputDesktop').value = val;
      document.getElementById('searchInputMobile').value = val;
      renderProducts();
    }

    function resetFilters() {
      state.mainCategory = 'all';
      state.searchQuery = '';
      document.getElementById('searchInputDesktop').value = '';
      document.getElementById('searchInputMobile').value = '';
      setMainCategory('all');
    }

    function renderPromotions() {
      const grid = document.getElementById('promotionsGrid');
      if (!grid) return;

      grid.innerHTML = PROMOTIONS.map(promotion => `
        <article class="ios-card rounded-3xl overflow-hidden group">
          <button type="button" onclick="askPromotionWhatsApp('${promotion.id}')" class="block w-full text-left">
            <div class="relative aspect-[4/3] bg-[#121214] overflow-hidden">
              <img src="${promotion.image}" alt="${promotion.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37] text-black">
                Promoción
              </span>
            </div>
            <div class="p-5">
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-bold text-base text-white leading-snug">${promotion.name}</h3>
                <span class="shrink-0 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-bold">${promotion.benefit}</span>
              </div>
              <p class="text-xs text-gray-400 mt-2 leading-relaxed">${promotion.description}</p>
              <div class="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p class="text-[10px] uppercase tracking-wider text-gray-500 font-bold">${promotion.items}</p>
                  <span class="text-xl font-extrabold text-[#D4AF37]">${promotion.price}</span>
                </div>
                <span class="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366] text-black text-xs font-extrabold">
                  <i data-lucide="message-circle" class="w-4 h-4 fill-black"></i>
                  Elegir asesor
                </span>
              </div>
            </div>
          </button>
        </article>
      `).join('');
      lucide.createIcons();
    }

    function askPromotionWhatsApp(promotionId) {
      const promotion = PROMOTIONS.find(item => item.id === promotionId);
      if (!promotion) return;
      const subtotal = promotion.id === "promo-149" ? 149 : 219;
      const itemsList = `🔹 *PROMOCIÓN:* ${promotion.name}\n📦 ${promotion.items}\n✨ ${promotion.description}`;
      prepareWhatsAppOrder(itemsList, subtotal);
    }

    // RENDERIZAR PRODUCTOS
    function renderProducts() {
      const grid = document.getElementById('productsGrid');
      const emptyState = document.getElementById('emptyState');
      const countLabel = document.getElementById('resultsCount');
      const sortVal = document.getElementById('sortSelect').value;

      let filtered = PRODUCTS.filter(p => {
        const matchCat = state.mainCategory === 'all' || p.category === state.mainCategory;
        const matchSearch = !state.searchQuery || 
          p.name.toLowerCase().includes(state.searchQuery) || 
          p.description.toLowerCase().includes(state.searchQuery) ||
          p.tier.toLowerCase().includes(state.searchQuery);
        return matchCat && matchSearch;
      });

      // Ordenamiento
      if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      if (sortVal === 'low-stock') filtered.sort((a, b) => a.stock - b.stock);

      countLabel.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'producto' : 'productos'}`;

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');

      grid.innerHTML = filtered.map(product => {
        const isFav = state.wishlist.includes(product.id);
        const discountPct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

        return `
          <article class="ios-card rounded-3xl overflow-hidden flex flex-col justify-between group">
            <div>
              <!-- Imagen + Badges -->
              <div class="relative aspect-[4/3] bg-[#121214] overflow-hidden cursor-pointer" onclick="openProductModal('${product.id}')">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                ${product.stock <= 0 ? '<span class="stock-watermark" aria-hidden="true">AGOTADO</span>' : ''}
                
                <!-- Badge Superior Izquierdo (Categoría / Tier) -->
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30">
                  ${product.tier}
                </span>

                <!-- Badge Descuento -->
                <span class="absolute bottom-3 left-3 px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-[#25D366] text-black">
                  -${discountPct}%
                </span>

                <!-- Botón Favorito -->
                <button 
                  onclick="event.stopPropagation(); toggleWishlist('${product.id}')" 
                  class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition">
                  <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'text-red-500 fill-red-500' : 'text-gray-200'}"></i>
                </button>
              </div>

              <!-- Contenido -->
              <div class="p-5">
                <!-- Alerta de Urgencia / Últimas Unidades -->
                <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${product.stock <= 0 ? 'bg-gray-500/15 border-gray-500/30 text-gray-400' : 'bg-[#FF453A]/15 border-[#FF453A]/30 text-[#FF6961]'} border text-[11px] font-semibold mb-2.5 ${product.stock > 0 ? 'animate-urgent' : ''}">
                  <i data-lucide="flame" class="w-3.5 h-3.5"></i>
                  <span>${product.urgencyText}</span>
                </div>

                <h3 onclick="openProductModal('${product.id}')" class="font-bold text-base text-white leading-snug cursor-pointer hover:text-[#D4AF37] transition">
                  ${product.name}
                </h3>
                
                <p class="text-xs text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
                  ${product.description}
                </p>

                <!-- Precios -->
                <div class="mt-4 flex items-baseline gap-2">
                  <span class="text-xl font-extrabold text-white">${formatPEN(product.price)}</span>
                  <span class="text-xs text-gray-500 line-through">${formatPEN(product.oldPrice)}</span>
                </div>
              </div>
            </div>

            <!-- Botones de Acción -->
            <div class="px-5 pb-5 pt-1 flex gap-2">
              <button 
                onclick="addToCart('${product.id}')" ${product.stock <= 0 ? 'disabled' : ''}
                class="flex-1 py-2.5 px-3 rounded-xl bg-[#2C2C2E] hover:bg-[#3A3A3C] text-white font-semibold text-xs flex items-center justify-center gap-1.5 border border-white/10 transition ios-btn-active">
                <i data-lucide="plus" class="w-4 h-4 text-[#D4AF37]"></i>
                <span>${product.stock <= 0 ? 'Agotado' : 'Agregar'}</span>
              </button>

              <button 
                onclick="buySingleProductWhatsApp('${product.id}')" ${product.stock <= 0 ? 'disabled' : ''}
                class="flex-1 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-[#25D366]/15 transition ios-btn-active">
                <i data-lucide="message-circle" class="w-4 h-4 fill-black"></i>
                <span>${product.stock <= 0 ? 'No disponible' : 'Pedir Ya'}</span>
              </button>
            </div>
          </article>
        `;
      }).join('');

      lucide.createIcons();
    }

    // MODAL DETALLES DE PRODUCTO
    function openProductModal(id) {
      const p = PRODUCTS.find(item => item.id === id);
      if (!p) return;

      document.getElementById('modalBadge').textContent = p.tier;
      document.getElementById('modalBody').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <img src="${p.image}" alt="${p.name}" class="w-full rounded-2xl object-cover aspect-square border border-white/10" />
          
          <div class="space-y-4">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FF453A]/15 border border-[#FF453A]/30 text-[#FF6961] text-xs font-bold">
              <i data-lucide="alert-circle" class="w-4 h-4"></i>
              <span>${p.urgencyText}</span>
            </div>

            <h3 class="text-xl sm:text-2xl font-extrabold text-white leading-tight">${p.name}</h3>
            
            <div class="flex items-baseline gap-3">
              <span class="text-2xl font-extrabold text-[#D4AF37]">${formatPEN(p.price)}</span>
              <span class="text-sm text-gray-500 line-through">${formatPEN(p.oldPrice)}</span>
            </div>

            <p class="text-sm text-gray-300 leading-relaxed">${p.description}</p>

            <div class="p-3.5 rounded-2xl bg-[#2C2C2E]/70 border border-white/10">
              <p class="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-1">Especificaciones clave</p>
              <p class="text-xs text-gray-200">${p.specs}</p>
            </div>

            <div class="pt-2 flex flex-col gap-2.5">
              <button onclick="buySingleProductWhatsApp('${p.id}')" ${p.stock <= 0 ? 'disabled' : ''} class="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-sm flex items-center justify-center gap-2 transition ios-btn-active">
                <i data-lucide="message-circle" class="w-4 h-4 fill-black"></i>
                <span>Comprar Directo por WhatsApp</span>
              </button>
              <button onclick="addToCart('${p.id}'); closeProductModal();" ${p.stock <= 0 ? 'disabled' : ''} class="w-full py-3 rounded-xl bg-[#2C2C2E] hover:bg-[#3A3A3C] text-white font-semibold text-sm border border-white/10 transition ios-btn-active">
                Añadir al Carrito
              </button>
            </div>
          </div>
        </div>
      `;

      const modal = document.getElementById('productModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function closeProductModal() {
      const modal = document.getElementById('productModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // GESTIÓN DE CARRITO
    function addToCart(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      if (product.stock <= 0) { showToast("Este producto está agotado"); return; }

      const existing = state.cart.find(item => item.id === productId);
      if (existing) {
        if (existing.qty < product.stock) {
          existing.qty += 1;
          existing.selected = true;
          showToast(`Se sumó otra unidad de ${product.name}`);
        } else {
          showToast(`⚠️ Stock máximo alcanzado (${product.stock} disponibles)`);
          return;
        }
      } else {
        state.cart.push({ id: productId, qty: 1, selected: true });
        showToast(`✅ Agregado: ${product.name}`);
      }

      saveCart();
      updateCartUI();
    }

    function updateQty(productId, delta) {
      const itemIndex = state.cart.findIndex(i => i.id === productId);
      if (itemIndex === -1) return;

      const product = PRODUCTS.find(p => p.id === productId);
      const newQty = state.cart[itemIndex].qty + delta;

      if (newQty <= 0) {
        state.cart.splice(itemIndex, 1);
      } else if (newQty <= product.stock) {
        state.cart[itemIndex].qty = newQty;
      } else {
        showToast(`⚠️ Solo quedan ${product.stock} unidades en stock`);
        return;
      }

      saveCart();
      updateCartUI();
    }

    function toggleCartSelection(productId, selected) {
      const item = state.cart.find(cartItem => cartItem.id === productId);
      if (!item) return;

      item.selected = selected;
      saveCart();
      updateCartUI();
    }

    function saveCart() {
      localStorage.setItem('se_cart', JSON.stringify(state.cart));
    }

    function updateCartUI() {
      const totalItems = state.cart.reduce((acc, item) => acc + item.qty, 0);
      document.getElementById('cartBadge').textContent = totalItems;
      document.getElementById('drawerCount').textContent = `${totalItems} ${totalItems === 1 ? 'ítem' : 'ítems'}`;

      const container = document.getElementById('cartItemsContainer');
      const footer = document.getElementById('cartFooter');

      if (state.cart.length === 0) {
        container.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12">
            <div class="w-16 h-16 rounded-full bg-[#2C2C2E] flex items-center justify-center text-gray-500 mb-4">
              <i data-lucide="shopping-bag" class="w-8 h-8"></i>
            </div>
            <h4 class="font-bold text-white">Tu carrito está vacío</h4>
            <p class="text-xs text-gray-400 mt-1 max-w-xs">Explora nuestros parlantes de alta potencia y perfumes exclusivos antes que se agoten.</p>
          </div>
        `;
        footer.classList.add('hidden');
        lucide.createIcons();
        return;
      }

      footer.classList.remove('hidden');

      let subtotal = 0;
      container.innerHTML = state.cart.map(item => {
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (!p) return '';
        const itemTotal = p.price * item.qty;
        if (item.selected !== false) subtotal += itemTotal;

        return `
          <div class="flex gap-3.5 bg-[#1C1C1E] p-3.5 rounded-2xl border border-white/10">
            <img src="${p.image}" alt="${p.name}" class="w-20 h-20 rounded-xl object-cover bg-black" />
            <div class="flex-1 flex flex-col justify-between">
              <div>
                <div class="flex justify-between items-start gap-2">
                  <label class="flex items-start gap-2">
                    <input
                      type="checkbox"
                      class="mt-0.5 accent-[#D4AF37]"
                      aria-label="Incluir ${p.name} en el pedido de WhatsApp"
                      ${item.selected !== false ? 'checked' : ''}
                      onchange="toggleCartSelection('${p.id}', this.checked)" />
                    <h4 class="text-xs sm:text-sm font-bold text-white leading-snug">${p.name}</h4>
                  </label>
                  <button onclick="updateQty('${p.id}', -${item.qty})" class="text-gray-500 hover:text-red-400">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
                <p class="text-[11px] text-[#FF6961] font-medium mt-0.5">Quedan ${p.stock} disp.</p>
              </div>

              <div class="flex items-center justify-between mt-2">
                <span class="text-sm font-extrabold text-[#D4AF37]">${formatPEN(itemTotal)}</span>
                
                <div class="flex items-center gap-2 bg-[#2C2C2E] rounded-lg px-2 py-1 border border-white/10">
                  <button onclick="updateQty('${p.id}', -1)" class="text-gray-300 hover:text-white font-bold px-1">-</button>
                  <span class="text-xs font-bold text-white min-w-[16px] text-center">${item.qty}</span>
                  <button onclick="updateQty('${p.id}', 1)" class="text-gray-300 hover:text-white font-bold px-1">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      document.getElementById('cartSubtotal').textContent = formatPEN(subtotal);
      document.getElementById('cartTotal').textContent = formatPEN(subtotal);
      lucide.createIcons();
    }

    function toggleCartDrawer() {
      const drawer = document.getElementById('cartDrawer');
      const overlay = document.getElementById('cartOverlay');
      const isOpen = !drawer.classList.contains('translate-x-full');

      if (isOpen) {
        drawer.classList.add('translate-x-full');
        overlay.classList.add('hidden');
      } else {
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
      }
    }

    // FAVORITOS (WISHLIST)
    function toggleWishlist(id) {
      const idx = state.wishlist.indexOf(id);
      if (idx === -1) {
        state.wishlist.push(id);
        showToast("❤️ Guardado en tus favoritos");
      } else {
        state.wishlist.splice(idx, 1);
        showToast("Eliminado de favoritos");
      }
      localStorage.setItem('se_wishlist', JSON.stringify(state.wishlist));
      updateWishlistBadge();
      renderProducts();
    }

    function updateWishlistBadge() {
      const badge = document.getElementById('wishlistBadge');
      if (state.wishlist.length > 0) {
        badge.textContent = state.wishlist.length;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    function toggleWishlistModal() {
      const modal = document.getElementById('wishlistModal');
      const isHidden = modal.classList.contains('hidden');

      if (isHidden) {
        renderWishlistModal();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function renderWishlistModal() {
      const body = document.getElementById('wishlistBody');
      if (state.wishlist.length === 0) {
        body.innerHTML = `<p class="text-center text-sm text-gray-400 py-8">Aún no tienes productos guardados en favoritos.</p>`;
        return;
      }

      body.innerHTML = state.wishlist.map(id => {
        const p = PRODUCTS.find(item => item.id === id);
        if (!p) return '';
        return `
          <div class="flex items-center justify-between gap-3 bg-[#2C2C2E]/60 p-3 rounded-2xl border border-white/10">
            <div class="flex items-center gap-3">
              <img src="${p.image}" class="w-14 h-14 rounded-xl object-cover" />
              <div>
                <h4 class="text-sm font-bold text-white">${p.name}</h4>
                <p class="text-xs font-extrabold text-[#D4AF37]">${formatPEN(p.price)}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="addToCart('${p.id}'); toggleWishlistModal(); toggleCartDrawer();" class="px-3 py-1.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold">
                Agregar
              </button>
              <button onclick="toggleWishlist('${p.id}'); renderWishlistModal();" class="p-1.5 text-gray-400 hover:text-red-400">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');
      lucide.createIcons();
    }

    // =========================================================================
    // INTEGRACIÓN DIRECTA CON WHATSAPP (SIN PASARELAS, CÁLCULO AUTOMÁTICO + DATOS)
    // =========================================================================

    // Pedido pendiente: se conserva hasta que el cliente elija a su asesor.
    let pendingWhatsAppOrder = null;
    const ADVISORS = {
      "Yuly Huaman": "51921664649",
      "Carmen Ramirez": "51931115218",
      "Yaceli Guerrero": "51910296387",
      "Diana del Rocio": "51948561093",
      "Samy Garcia": "51928847013",
      "Helen Huaman": "51917121375"
    };

    // Comprar un solo producto: primero se solicita elegir asesor.
    function buySingleProductWhatsApp(productId) {
      const p = PRODUCTS.find(item => item.id === productId);
      if (!p || p.stock <= 0) {
        showToast("Este producto está agotado");
        return;
      }
      const itemsList = `🔹 *1x* ${p.name} — *${formatPEN(p.price)}*`;
      prepareWhatsAppOrder(itemsList, p.price);
    }

    // Checkout del carrito: solo se incluyen los productos seleccionados y disponibles.
    function checkoutToWhatsApp() {
      if (state.cart.length === 0) return;
      let subtotal = 0;
      const lines = state.cart.map(item => {
        if (item.selected === false) return null;
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (!p || p.stock <= 0) return null;
        const qty = Math.min(item.qty, p.stock);
        const lineTotal = p.price * qty;
        subtotal += lineTotal;
        return `🔹 *${qty}x* ${p.name} — *${formatPEN(lineTotal)}*`;
      }).filter(Boolean);

      if (lines.length === 0) {
        showToast("Selecciona al menos un producto disponible");
        return;
      }
      prepareWhatsAppOrder(lines.join('\\n'), subtotal);
    }

    function prepareWhatsAppOrder(itemsFormatted, subtotal) {
      pendingWhatsAppOrder = { itemsFormatted, subtotal };
      const modal = document.getElementById('advisorModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('advisorOptions').scrollTop = 0;
      lucide.createIcons();
    }

    function closeAdvisorModal() {
      const modal = document.getElementById('advisorModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function confirmAdvisor(advisorName) {
      const phone = ADVISORS[advisorName];
      if (!phone || !pendingWhatsAppOrder) return;
      const { itemsFormatted, subtotal } = pendingWhatsAppOrder;

      const message =
`🛍️ *¡HOLA! QUIERO REALIZAR UN PEDIDO* 🛍️
━━━━━━━━━━━━━━━━━━━━━━

👤 *Asesor elegido:* ${advisorName}

📦 *DETALLE DE MI PEDIDO:*
${itemsFormatted}
━━━━━━━━━━━━━━━━━━━━━━

💵 *Subtotal:* ${formatPEN(subtotal)}
💰 *TOTAL A PAGAR:* *${formatPEN(subtotal)}*

💳 *MÉTODO DE PAGO:* Yape / Plin / Transferencia BCP
🚚 *ENTREGA:* Envío a provincia o entrega presencial local
━━━━━━━━━━━━━━━━━━━━━━

📋 *MIS DATOS PARA EL ENVÍO / ENTREGA:*
▫️ *Nombre Completo:*
▫️ *DNI:*
▫️ *Dirección Exacta:*
▫️ *Ciudad / Provincia / Lugar:*

📸 Enseguida envío la captura de mi pago por este medio para confirmar el despacho. ¡Muchas gracias! 🙏`;

      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      closeAdvisorModal();
      pendingWhatsAppOrder = null;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }

    // TOAST NOTIFICATION
    let toastTimeout;
    function showToast(text) {
      const toast = document.getElementById('iosToast');
      document.getElementById('toastText').textContent = text;
      toast.classList.remove('opacity-0', 'translate-y-4');
      
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
      }, 2600);
    }
