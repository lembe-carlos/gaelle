// Base de données des plats (simulation - à remplacer par une vraie base de données)
const menuData = [
    {
        id: 1,
        nom: "Ndolé",
        categorie: "plats",
        prix: "3500 FCFA",
        description: "Plat traditionnel à base de feuilles de ndolé, arachides et viande/poisson",
        image: "🥘"
    },
    {
        id: 2,
        nom: "Poulet DG",
        categorie: "plats",
        prix: "4500 FCFA",
        description: "Poulet sauté aux légumes et plantains, spécialité du Directeur Général",
        image: "🍗"
    },
    {
        id: 3,
        nom: "Koki de Haricots",
        categorie: "plats",
        prix: "2500 FCFA",
        description: "Gâteau de haricots enveloppé dans des feuilles de bananier",
        image: "🫘"
    },
    {
        id: 4,
        nom: "Eru",
        categorie: "plats",
        prix: "3000 FCFA",
        description: "Légumes eru mijotés avec du poisson fumé et de l'huile de palme",
        image: "🥬"
    },
    {
        id: 5,
        nom: "Poisson Braisé",
        categorie: "plats",
        prix: "3500 FCFA",
        description: "Poisson grillé mariné aux épices camerounaises",
        image: "🐟"
    },
    {
        id: 6,
        nom: "Sauce Gombo",
        categorie: "plats",
        prix: "2800 FCFA",
        description: "Sauce visqueuse au gombo avec viande et crevettes",
        image: "🥗"
    },
    {
        id: 7,
        nom: "Fufu de Manioc",
        categorie: "accompagnements",
        prix: "800 FCFA",
        description: "Pâte de manioc pilée, accompagnement traditionnel",
        image: "🍚"
    },
    {
        id: 8,
        nom: "Plantains Frits",
        categorie: "accompagnements",
        prix: "1000 FCFA",
        description: "Plantains mûrs frits dorés et croustillants",
        image: "🍌"
    },
    {
        id: 9,
        nom: "Miondo",
        categorie: "accompagnements",
        prix: "1200 FCFA",
        description: "Bâtons de manioc fermenté enveloppés dans des feuilles",
        image: "🌯"
    },
    {
        id: 10,
        nom: "Riz Jollof",
        categorie: "accompagnements",
        prix: "1500 FCFA",
        description: "Riz parfumé aux tomates et épices",
        image: "🍛"
    },
    {
        id: 11,
        nom: "Jus de Bissap",
        categorie: "boissons",
        prix: "500 FCFA",
        description: "Boisson rafraîchissante à base de fleurs d'hibiscus",
        image: "🧃"
    },
    {
        id: 12,
        nom: "Jus de Gingembre",
        categorie: "boissons",
        prix: "600 FCFA",
        description: "Boisson épicée au gingembre frais",
        image: "🥤"
    },
    {
        id: 13,
        nom: "Jus de Mangue",
        categorie: "boissons",
        prix: "700 FCFA",
        description: "Jus de mangue fraîche 100% naturel",
        image: "🥭"
    },
    {
        id: 14,
        nom: "Vin de Palme",
        categorie: "boissons",
        prix: "1000 FCFA",
        description: "Boisson traditionnelle fermentée",
        image: "🍶"
    }
];

// Menu hamburger
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Afficher le menu
function afficherMenu(categorie = 'tous') {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const platsFiltres = categorie === 'tous' 
        ? menuData 
        : menuData.filter(plat => plat.categorie === categorie);
    
    platsFiltres.forEach(plat => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-image">
                <span style="font-size: 4rem;">${plat.image}</span>
            </div>
            <div class="menu-item-content">
                <h3>${plat.nom}</h3>
                <p class="price">${plat.prix}</p>
                <p>${plat.description}</p>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Filtrer le menu par catégorie
const categoryBtns = document.querySelectorAll('.category-btn');
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const categorie = btn.getAttribute('data-category');
        afficherMenu(categorie);
    });
});

// Initialiser le menu au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    afficherMenu();
});

// Gestion du formulaire de contact
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            nom: document.getElementById('nom').value,
            email: document.getElementById('email').value,
            telephone: document.getElementById('telephone').value,
            message: document.getElementById('message').value,
            date: new Date().toISOString()
        };
        
        // Simuler l'envoi (à remplacer par un vrai appel API)
        console.log('Données du formulaire:', formData);
        
        // Afficher un message de confirmation
        alert('Merci pour votre message! Nous vous répondrons dans les plus brefs délais.');
        
        // Réinitialiser le formulaire
        contactForm.reset();
        
        // Dans un vrai projet, vous enverriez les données à votre backend:
        /*
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                alert('Message envoyé avec succès!');
                contactForm.reset();
            } else {
                alert('Erreur lors de l\'envoi du message.');
            }
        } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur de connexion.');
        }
        */
    });
}

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments de menu et galerie
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.menu-item, .gallery-item, .info-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Fonctions pour la gestion de la base de données (pour usage futur avec backend)
const API_BASE_URL = '/api'; // À configurer avec votre URL d'API

// Fonction pour récupérer tous les plats depuis l'API
async function getPlatsFromAPI() {
    try {
        const response = await fetch(`${API_BASE_URL}/plats`);
        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des plats:', error);
        return menuData; // Retourner les données locales en cas d'erreur
    }
}

// Fonction pour ajouter un plat (admin)
async function ajouterPlat(platData) {
    try {
        const response = await fetch(`${API_BASE_URL}/plats`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(platData)
        });
        return await response.json();
    } catch (error) {
        console.error('Erreur lors de l\'ajout du plat:', error);
    }
}

// Fonction pour soumettre une commande
async function soumettreCommande(commandeData) {
    try {
        const response = await fetch(`${API_BASE_URL}/commandes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(commandeData)
        });
        return await response.json();
    } catch (error) {
        console.error('Erreur lors de la soumission de la commande:', error);
    }
}

// Fonction pour s'abonner à la newsletter
async function inscriptionNewsletter(email) {
    try {
        const response = await fetch(`${API_BASE_URL}/newsletter`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, date: new Date().toISOString() })
        });
        return await response.json();
    } catch (error) {
        console.error('Erreur lors de l\'inscription à la newsletter:', error);
    }
}
