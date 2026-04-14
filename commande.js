// Système de commande et panier pour CHEF IVANA

// Données étendues du menu avec desserts
const menuDataExtended = [
    {
        id: 1,
        nom: "Ndolé",
        categorie: "plats",
        prix: 3500,
        description: "Plat traditionnel à base de feuilles de ndolé, arachides et viande/poisson",
        image: "🥘",
        populaire: true,
        disponible: true
    },
    {
        id: 2,
        nom: "Poulet DG",
        categorie: "plats",
        prix: 4500,
        description: "Poulet sauté aux légumes et plantains, spécialité du Directeur Général",
        image: "🍗",
        populaire: true,
        disponible: true
    },
    {
        id: 3,
        nom: "Koki de Haricots",
        categorie: "plats",
        prix: 2500,
        description: "Gâteau de haricots enveloppé dans des feuilles de bananier",
        image: "🫘",
        disponible: true
    },
    {
        id: 4,
        nom: "Eru",
        categorie: "plats",
        prix: 3000,
        description: "Légumes eru mijotés avec du poisson fumé et de l'huile de palme",
        image: "🥬",
        populaire: true,
        disponible: true
    },
    {
        id: 5,
        nom: "Poisson Braisé",
        categorie: "plats",
        prix: 3500,
        description: "Poisson grillé mariné aux épices camerounaises",
        image: "🐟",
        populaire: true,
        disponible: true
    },
    {
        id: 6,
        nom: "Sauce Gombo",
        categorie: "plats",
        prix: 2800,
        description: "Sauce visqueuse au gombo avec viande et crevettes",
        image: "🥗",
        disponible: true
    },
    {
        id: 7,
        nom: "Kondre (Boeuf)",
        categorie: "plats",
        prix: 4000,
        description: "Ragoût de boeuf mijoté dans une sauce riche",
        image: "🍖",
        disponible: true
    },
    {
        id: 8,
        nom: "Fufu de Manioc",
        categorie: "accompagnements",
        prix: 800,
        description: "Pâte de manioc pilée, accompagnement traditionnel",
        image: "🍚",
        disponible: true
    },
    {
        id: 9,
        nom: "Plantains Frits",
        categorie: "accompagnements",
        prix: 1000,
        description: "Plantains mûrs frits dorés et croustillants",
        image: "🍌",
        populaire: true,
        disponible: true
    },
    {
        id: 10,
        nom: "Miondo",
        categorie: "accompagnements",
        prix: 1200,
        description: "Bâtons de manioc fermenté enveloppés dans des feuilles",
        image: "🌯",
        disponible: true
    },
    {
        id: 11,
        nom: "Riz Jollof",
        categorie: "accompagnements",
        prix: 1500,
        description: "Riz parfumé aux tomates et épices",
        image: "🍛",
        populaire: true,
        disponible: true
    },
    {
        id: 12,
        nom: "Bobolo",
        categorie: "accompagnements",
        prix: 900,
        description: "Bâtons de manioc fermenté",
        image: "🥖",
        disponible: true
    },
    {
        id: 13,
        nom: "Jus de Bissap",
        categorie: "boissons",
        prix: 500,
        description: "Boisson rafraîchissante à base de fleurs d'hibiscus",
        image: "🧃",
        populaire: true,
        disponible: true
    },
    {
        id: 14,
        nom: "Jus de Gingembre",
        categorie: "boissons",
        prix: 600,
        description: "Boisson épicée au gingembre frais",
        image: "🥤",
        disponible: true
    },
    {
        id: 15,
        nom: "Jus de Mangue",
        categorie: "boissons",
        prix: 700,
        description: "Jus de mangue fraîche 100% naturel",
        image: "🥭",
        populaire: true,
        disponible: true
    },
    {
        id: 16,
        nom: "Vin de Palme",
        categorie: "boissons",
        prix: 1000,
        description: "Boisson traditionnelle fermentée",
        image: "🍶",
        disponible: true
    },
    {
        id: 17,
        nom: "Jus de Tamarin",
        categorie: "boissons",
        prix: 550,
        description: "Boisson acidulée au tamarin",
        image: "🥤",
        disponible: true
    },
    {
        id: 18,
        nom: "Beignets Haricots",
        categorie: "desserts",
        prix: 1200,
        description: "Beignets croustillants aux haricots (Accara/Kossam)",
        image: "🍩",
        populaire: true,
        disponible: true
    },
    {
        id: 19,
        nom: "Beignets Banane",
        categorie: "desserts",
        prix: 1000,
        description: "Beignets moelleux à la banane plantain",
        image: "🍪",
        disponible: true
    },
    {
        id: 20,
        nom: "Coconut Candy",
        categorie: "desserts",
        prix: 800,
        description: "Bonbons traditionnels à la noix de coco",
        image: "🍬",
        disponible: true
    }
];

// État du panier
let cart = JSON.parse(localStorage.getItem('chefIvanaCart')) || [];
let currentCategory = 'tous';
let promoCodes = {
    'BIENVENUE10': { type: 'pourcentage', value: 10 },
    'FIDELE20': { type: 'pourcentage', value: 20 },
    'CHEF2024': { type: 'montant_fixe', value: 1000 }
};
let appliedPromo = null;

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initializeOrderPage();
    updateCartDisplay();
    setupEventListeners();
});

function initializeOrderPage() {
    displayMenuItems(currentCategory);
    updateCartCount();
}

function setupEventListeners() {
    // Filtres de catégorie
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            displayMenuItems(currentCategory);
        });
    });

    // Recherche
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchMenuItems(e.target.value);
        });
    }

    // Vider le panier
    const clearCartBtn = document.getElementById('clearCart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    // Passer la commande
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }

    // Code promo
    const applyPromoBtn = document.getElementById('applyPromo');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', applyPromoCode);
    }

    // Type de commande
    const orderTypeInputs = document.querySelectorAll('input[name="orderType"]');
    orderTypeInputs.forEach(input => {
        input.addEventListener('change', updateDeliveryInfo);
    });

    // Méthode de paiement
    const paymentInputs = document.querySelectorAll('input[name="paymentMethod"]');
    paymentInputs.forEach(input => {
        input.addEventListener('change', updatePaymentDetails);
    });

    // Navigation des étapes
    document.querySelectorAll('.btn-next-step').forEach(btn => {
        btn.addEventListener('click', nextCheckoutStep);
    });

    document.querySelectorAll('.btn-prev-step').forEach(btn => {
        btn.addEventListener('click', prevCheckoutStep);
    });

    // Formulaire de commande
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', submitOrder);
    }

    // Fermer modal
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });

    // Menu hamburger
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Afficher les plats du menu
function displayMenuItems(category = 'tous') {
    const grid = document.getElementById('menuItemsGrid');
    if (!grid) return;

    const filteredItems = category === 'tous' 
        ? menuDataExtended 
        : menuDataExtended.filter(item => item.categorie === category);

    grid.innerHTML = filteredItems.map(item => `
        <div class="menu-item-card" data-id="${item.id}">
            <div class="item-image">
                <span>${item.image}</span>
                ${item.populaire ? '<span class="item-badge">Populaire</span>' : ''}
                ${!item.disponible ? '<span class="item-badge" style="background-color: #999;">Indisponible</span>' : ''}
            </div>
            <div class="item-details">
                <div class="item-name">${item.nom}</div>
                <div class="item-description">${item.description}</div>
                <div class="item-footer">
                    <div class="item-price">${item.prix} FCFA</div>
                    ${item.disponible ? `
                        <button class="btn-add-to-cart" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i> Ajouter
                        </button>
                    ` : '<span style="color: #999;">Indisponible</span>'}
                </div>
            </div>
        </div>
    `).join('');
}

// Rechercher dans le menu
function searchMenuItems(query) {
    const grid = document.getElementById('menuItemsGrid');
    if (!grid) return;

    const searchResults = menuDataExtended.filter(item => 
        item.nom.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
    );

    if (searchResults.length === 0) {
        grid.innerHTML = '<p style="text-align: center; padding: 2rem; color: #999;">Aucun plat trouvé</p>';
    } else {
        grid.innerHTML = searchResults.map(item => `
            <div class="menu-item-card" data-id="${item.id}">
                <div class="item-image">
                    <span>${item.image}</span>
                    ${item.populaire ? '<span class="item-badge">Populaire</span>' : ''}
                </div>
                <div class="item-details">
                    <div class="item-name">${item.nom}</div>
                    <div class="item-description">${item.description}</div>
                    <div class="item-footer">
                        <div class="item-price">${item.prix} FCFA</div>
                        <button class="btn-add-to-cart" onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i> Ajouter
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Ajouter au panier
function addToCart(itemId) {
    const item = menuDataExtended.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantite++;
    } else {
        cart.push({
            ...item,
            quantite: 1
        });
    }

    saveCart();
    updateCartDisplay();
    updateCartCount();
    
    // Animation
    showNotification(`${item.nom} ajouté au panier`);
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Votre panier est vide</p>
                <small>Ajoutez des plats pour commencer</small>
            </div>
        `;
        document.getElementById('checkoutBtn').disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <span>${item.image}</span>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.nom}</div>
                    <div class="cart-item-price">${item.prix} FCFA</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="quantity-display">${item.quantite}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                </div>
                <button class="btn-remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
        document.getElementById('checkoutBtn').disabled = false;
    }

    updateCartSummary();
}

// Augmenter la quantité
function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantite++;
        saveCart();
        updateCartDisplay();
        updateCartCount();
    }
}

// Diminuer la quantité
function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        if (item.quantite > 1) {
            item.quantite--;
        } else {
            removeFromCart(itemId);
            return;
        }
        saveCart();
        updateCartDisplay();
        updateCartCount();
    }
}

// Retirer du panier
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    updateCartCount();
    showNotification('Article retiré du panier');
}

// Vider le panier
function clearCart() {
    if (confirm('Voulez-vous vraiment vider votre panier ?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
        updateCartCount();
        showNotification('Panier vidé');
    }
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const countElement = document.getElementById('cartCount');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantite, 0);
        countElement.textContent = totalItems;
    }
}

// Mettre à jour le résumé du panier
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'livraison';
    const deliveryFee = orderType === 'livraison' ? 1000 : 0;
    
    let discount = 0;
    if (appliedPromo) {
        if (appliedPromo.type === 'pourcentage') {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
        }
    }
    
    const total = subtotal + deliveryFee - discount;

    document.getElementById('subtotal').textContent = `${subtotal} FCFA`;
    document.getElementById('deliveryFee').textContent = `${deliveryFee} FCFA`;
    document.getElementById('total').textContent = `${total} FCFA`;
    
    if (discount > 0) {
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('discount').textContent = `-${discount} FCFA`;
    }
}

// Appliquer un code promo
function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    const code = promoInput.value.trim().toUpperCase();
    
    if (promoCodes[code]) {
        appliedPromo = promoCodes[code];
        showNotification('Code promo appliqué !', 'success');
        promoInput.disabled = true;
        document.getElementById('applyPromo').disabled = true;
        updateCartSummary();
    } else {
        showNotification('Code promo invalide', 'error');
    }
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('chefIvanaCart', JSON.stringify(cart));
}

// Ouvrir le modal de paiement
function openCheckoutModal() {
    if (cart.length === 0) return;
    
    const modal = document.getElementById('checkoutModal');
    modal.classList.add('active');
    resetCheckoutSteps();
}

// Fermer les modals
function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Réinitialiser les étapes
function resetCheckoutSteps() {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    document.querySelectorAll('.checkout-step-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelector('[data-step="1"]').classList.add('active');
    document.querySelector('[data-step-content="1"]').classList.add('active');
}

// Étape suivante
function nextCheckoutStep() {
    const currentStep = document.querySelector('.step.active');
    const currentStepNumber = parseInt(currentStep.dataset.step);
    
    // Validation basique
    if (currentStepNumber === 1) {
        const orderType = document.querySelector('input[name="orderType"]:checked').value;
        if (orderType === 'livraison') {
            const fullName = document.querySelector('input[name="fullName"]').value;
            const phone = document.querySelector('input[name="phone"]').value;
            const address = document.querySelector('textarea[name="address"]').value;
            
            if (!fullName || !phone || !address) {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }
        }
    }
    
    if (currentStepNumber < 3) {
        // Marquer l'étape actuelle comme complétée
        currentStep.classList.remove('active');
        currentStep.classList.add('completed');
        
        // Activer l'étape suivante
        const nextStep = document.querySelector(`[data-step="${currentStepNumber + 1}"]`);
        nextStep.classList.add('active');
        
        // Changer le contenu
        document.querySelector(`[data-step-content="${currentStepNumber}"]`).classList.remove('active');
        document.querySelector(`[data-step-content="${currentStepNumber + 1}"]`).classList.add('active');
        
        // Si c'est l'étape de confirmation, afficher le récapitulatif
        if (currentStepNumber === 2) {
            displayOrderSummary();
        }
    }
}

// Étape précédente
function prevCheckoutStep() {
    const currentStep = document.querySelector('.step.active');
    const currentStepNumber = parseInt(currentStep.dataset.step);
    
    if (currentStepNumber > 1) {
        currentStep.classList.remove('active');
        
        const prevStep = document.querySelector(`[data-step="${currentStepNumber - 1}"]`);
        prevStep.classList.remove('completed');
        prevStep.classList.add('active');
        
        document.querySelector(`[data-step-content="${currentStepNumber}"]`).classList.remove('active');
        document.querySelector(`[data-step-content="${currentStepNumber - 1}"]`).classList.add('active');
    }
}

// Mettre à jour les infos de livraison
function updateDeliveryInfo() {
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const deliveryInfo = document.getElementById('deliveryInfo');
    
    if (orderType === 'livraison') {
        deliveryInfo.style.display = 'block';
    } else {
        deliveryInfo.style.display = 'none';
    }
    
    updateCartSummary();
}

// Mettre à jour les détails de paiement
function updatePaymentDetails() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    document.getElementById('mobileMoneyDetails').style.display = 'none';
    document.getElementById('cardDetails').style.display = 'none';
    
    if (paymentMethod === 'mobile_money') {
        document.getElementById('mobileMoneyDetails').style.display = 'block';
    } else if (paymentMethod === 'carte') {
        document.getElementById('cardDetails').style.display = 'block';
    }
}

// Afficher le récapitulatif de commande
function displayOrderSummary() {
    // Articles
    const itemsSummary = document.getElementById('orderItemsSummary');
    itemsSummary.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>${item.nom} x${item.quantite}</span>
            <span>${item.prix * item.quantite} FCFA</span>
        </div>
    `).join('');
    
    // Livraison
    const deliverySummary = document.getElementById('deliverySummary');
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const fullName = document.querySelector('input[name="fullName"]').value;
    const phone = document.querySelector('input[name="phone"]').value;
    const address = document.querySelector('textarea[name="address"]').value;
    
    if (orderType === 'livraison') {
        deliverySummary.innerHTML = `
            <p><strong>${fullName}</strong></p>
            <p>${phone}</p>
            <p>${address}</p>
        `;
    } else {
        deliverySummary.innerHTML = `<p>À ${orderType === 'emporter' ? 'emporter' : 'consommer sur place'}</p>`;
    }
    
    // Paiement
    const paymentSummary = document.getElementById('paymentSummary');
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    let paymentText = '';
    
    switch(paymentMethod) {
        case 'mobile_money':
            const operator = document.querySelector('select[name="mobileOperator"]').value;
            paymentText = `Mobile Money (${operator.toUpperCase()})`;
            break;
        case 'especes':
            paymentText = 'Espèces à la livraison';
            break;
        case 'carte':
            paymentText = 'Carte bancaire';
            break;
    }
    
    paymentSummary.innerHTML = `<p>${paymentText}</p>`;
    
    // Total
    const subtotal = cart.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    const deliveryFee = orderType === 'livraison' ? 1000 : 0;
    let discount = 0;
    if (appliedPromo) {
        if (appliedPromo.type === 'pourcentage') {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
        }
    }
    const total = subtotal + deliveryFee - discount;
    
    document.getElementById('finalTotal').textContent = `${total} FCFA`;
}

// Soumettre la commande
function submitOrder(e) {
    e.preventDefault();
    
    const orderData = {
        numero_commande: 'CMD-' + Date.now(),
        items: cart,
        type_commande: document.querySelector('input[name="orderType"]:checked').value,
        client: {
            nom: document.querySelector('input[name="fullName"]').value,
            telephone: document.querySelector('input[name="phone"]').value,
            email: document.querySelector('input[name="email"]').value,
            adresse: document.querySelector('textarea[name="address"]').value,
            ville: document.querySelector('input[name="city"]').value,
            quartier: document.querySelector('input[name="neighborhood"]').value
        },
        instructions: document.querySelector('textarea[name="instructions"]').value,
        mode_paiement: document.querySelector('input[name="paymentMethod"]:checked').value,
        promo_code: appliedPromo ? document.getElementById('promoCode').value : null,
        date_commande: new Date().toISOString()
    };
    
    // Sauvegarder la commande (en production, envoyer à l'API)
    localStorage.setItem('lastOrder', JSON.stringify(orderData));
    
    // Vider le panier
    cart = [];
    saveCart();
    updateCartCount();
    
    // Fermer le modal de checkout
    closeModals();
    
    // Afficher le modal de succès
    document.getElementById('orderNumber').textContent = orderData.numero_commande;
    document.getElementById('successModal').classList.add('active');
}

// Afficher une notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Styles pour les animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
