-- Base de données pour CHEF IVANA
-- Restaurant de cuisine camerounaise

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS chef_ivana CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE chef_ivana;

-- Table des catégories de plats
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    ordre_affichage INT DEFAULT 0,
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des plats/produits
CREATE TABLE plats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    categorie_id INT NOT NULL,
    description TEXT,
    prix DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500),
    ingredients TEXT,
    allergenes VARCHAR(500),
    vegetarien BOOLEAN DEFAULT FALSE,
    epice_niveau ENUM('doux', 'moyen', 'piquant') DEFAULT 'moyen',
    disponible BOOLEAN DEFAULT TRUE,
    populaire BOOLEAN DEFAULT FALSE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categorie_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Table des clients
CREATE TABLE clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    telephone VARCHAR(20),
    adresse TEXT,
    ville VARCHAR(100),
    code_postal VARCHAR(20),
    date_naissance DATE,
    mot_de_passe_hash VARCHAR(255),
    newsletter BOOLEAN DEFAULT FALSE,
    actif BOOLEAN DEFAULT TRUE,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    derniere_connexion TIMESTAMP NULL
);

-- Table des commandes
CREATE TABLE commandes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    numero_commande VARCHAR(50) UNIQUE NOT NULL,
    montant_total DECIMAL(10, 2) NOT NULL,
    statut ENUM('en_attente', 'confirmee', 'en_preparation', 'prete', 'livree', 'annulee') DEFAULT 'en_attente',
    type_commande ENUM('sur_place', 'emporter', 'livraison') NOT NULL,
    adresse_livraison TEXT,
    instructions_speciales TEXT,
    mode_paiement ENUM('especes', 'carte', 'mobile_money', 'virement') NOT NULL,
    statut_paiement ENUM('en_attente', 'paye', 'rembourse') DEFAULT 'en_attente',
    date_commande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_livraison_prevue TIMESTAMP NULL,
    date_livraison_effective TIMESTAMP NULL,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
);

-- Table des détails de commande
CREATE TABLE details_commande (
    id INT AUTO_INCREMENT PRIMARY KEY,
    commande_id INT NOT NULL,
    plat_id INT NOT NULL,
    quantite INT NOT NULL DEFAULT 1,
    prix_unitaire DECIMAL(10, 2) NOT NULL,
    prix_total DECIMAL(10, 2) NOT NULL,
    notes TEXT,
    FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
    FOREIGN KEY (plat_id) REFERENCES plats(id) ON DELETE CASCADE
);

-- Table des réservations (pour tables au restaurant)
CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    numero_reservation VARCHAR(50) UNIQUE NOT NULL,
    date_reservation DATETIME NOT NULL,
    nombre_personnes INT NOT NULL,
    statut ENUM('confirmee', 'en_attente', 'annulee', 'terminee') DEFAULT 'en_attente',
    table_numero VARCHAR(20),
    notes TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
);

-- Table des avis/commentaires
CREATE TABLE avis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    commande_id INT,
    plat_id INT,
    note INT CHECK (note BETWEEN 1 AND 5),
    commentaire TEXT,
    approuve BOOLEAN DEFAULT FALSE,
    date_avis TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE SET NULL,
    FOREIGN KEY (plat_id) REFERENCES plats(id) ON DELETE SET NULL
);

-- Table des messages de contact
CREATE TABLE messages_contact (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(200) NOT NULL,
    telephone VARCHAR(20),
    sujet VARCHAR(200),
    message TEXT NOT NULL,
    statut ENUM('nouveau', 'lu', 'traite', 'archive') DEFAULT 'nouveau',
    reponse TEXT,
    date_message TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_traitement TIMESTAMP NULL
);

-- Table de la newsletter
CREATE TABLE newsletter_abonnes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(200) UNIQUE NOT NULL,
    nom VARCHAR(100),
    actif BOOLEAN DEFAULT TRUE,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_desinscription TIMESTAMP NULL
);

-- Table des promotions
CREATE TABLE promotions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    code_promo VARCHAR(50) UNIQUE,
    type_reduction ENUM('pourcentage', 'montant_fixe') NOT NULL,
    valeur_reduction DECIMAL(10, 2) NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des réseaux sociaux
CREATE TABLE reseaux_sociaux (
    id INT AUTO_INCREMENT PRIMARY KEY,
    plateforme VARCHAR(50) NOT NULL,
    url VARCHAR(500) NOT NULL,
    nom_compte VARCHAR(100),
    actif BOOLEAN DEFAULT TRUE,
    ordre_affichage INT DEFAULT 0
);

-- Table des horaires d'ouverture
CREATE TABLE horaires (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jour_semaine ENUM('lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche') NOT NULL,
    heure_ouverture TIME NOT NULL,
    heure_fermeture TIME NOT NULL,
    ferme BOOLEAN DEFAULT FALSE
);

-- Table du personnel (pour gestion interne)
CREATE TABLE personnel (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    role ENUM('chef', 'sous_chef', 'serveur', 'caissier', 'livreur', 'manager', 'admin') NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    telephone VARCHAR(20),
    mot_de_passe_hash VARCHAR(255) NOT NULL,
    actif BOOLEAN DEFAULT TRUE,
    date_embauche DATE NOT NULL,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertion des données de base

-- Catégories
INSERT INTO categories (nom, description, ordre_affichage) VALUES
('Plats Principaux', 'Nos délicieux plats traditionnels camerounais', 1),
('Accompagnements', 'Pour compléter votre repas', 2),
('Boissons', 'Boissons traditionnelles et modernes', 3),
('Desserts', 'Douceurs camerounaises', 4);

-- Plats
INSERT INTO plats (nom, categorie_id, description, prix, epice_niveau, populaire) VALUES
('Ndolé', 1, 'Plat traditionnel à base de feuilles de ndolé, arachides et viande/poisson', 3500.00, 'moyen', TRUE),
('Poulet DG', 1, 'Poulet sauté aux légumes et plantains, spécialité du Directeur Général', 4500.00, 'doux', TRUE),
('Koki de Haricots', 1, 'Gâteau de haricots enveloppé dans des feuilles de bananier', 2500.00, 'doux', FALSE),
('Eru', 1, 'Légumes eru mijotés avec du poisson fumé et de l\'huile de palme', 3000.00, 'moyen', TRUE),
('Poisson Braisé', 1, 'Poisson grillé mariné aux épices camerounaises', 3500.00, 'piquant', TRUE),
('Sauce Gombo', 1, 'Sauce visqueuse au gombo avec viande et crevettes', 2800.00, 'moyen', FALSE),
('Fufu de Manioc', 2, 'Pâte de manioc pilée, accompagnement traditionnel', 800.00, 'doux', FALSE),
('Plantains Frits', 2, 'Plantains mûrs frits dorés et croustillants', 1000.00, 'doux', TRUE),
('Miondo', 2, 'Bâtons de manioc fermenté enveloppés dans des feuilles', 1200.00, 'doux', FALSE),
('Riz Jollof', 2, 'Riz parfumé aux tomates et épices', 1500.00, 'moyen', TRUE),
('Jus de Bissap', 3, 'Boisson rafraîchissante à base de fleurs d\'hibiscus', 500.00, 'doux', TRUE),
('Jus de Gingembre', 3, 'Boisson épicée au gingembre frais', 600.00, 'piquant', FALSE),
('Jus de Mangue', 3, 'Jus de mangue fraîche 100% naturel', 700.00, 'doux', TRUE),
('Vin de Palme', 3, 'Boisson traditionnelle fermentée', 1000.00, 'doux', FALSE);

-- Réseaux sociaux
INSERT INTO reseaux_sociaux (plateforme, url, nom_compte, ordre_affichage) VALUES
('Facebook', 'https://facebook.com/chefivana', '@chefivana', 1),
('Instagram', 'https://instagram.com/chefivana', '@chefivana', 2),
('Twitter', 'https://twitter.com/chefivana', '@chefivana', 3),
('WhatsApp', 'https://wa.me/237XXXXXXXXX', '+237 XXX XX XX XX', 4),
('TikTok', 'https://tiktok.com/@chefivana', '@chefivana', 5);

-- Horaires d'ouverture
INSERT INTO horaires (jour_semaine, heure_ouverture, heure_fermeture) VALUES
('lundi', '11:00:00', '22:00:00'),
('mardi', '11:00:00', '22:00:00'),
('mercredi', '11:00:00', '22:00:00'),
('jeudi', '11:00:00', '22:00:00'),
('vendredi', '11:00:00', '22:00:00'),
('samedi', '11:00:00', '22:00:00'),
('dimanche', '12:00:00', '20:00:00');

-- Index pour améliorer les performances
CREATE INDEX idx_plats_categorie ON plats(categorie_id);
CREATE INDEX idx_commandes_client ON commandes(client_id);
CREATE INDEX idx_commandes_statut ON commandes(statut);
CREATE INDEX idx_details_commande ON details_commande(commande_id);
CREATE INDEX idx_avis_plat ON avis(plat_id);
CREATE INDEX idx_clients_email ON clients(email);
CREATE INDEX idx_messages_statut ON messages_contact(statut);

-- Vues utiles

-- Vue pour les statistiques des plats les plus vendus
CREATE VIEW plats_plus_vendus AS
SELECT 
    p.id,
    p.nom,
    c.nom as categorie,
    COUNT(dc.id) as nombre_ventes,
    SUM(dc.quantite) as quantite_totale,
    SUM(dc.prix_total) as revenu_total
FROM plats p
JOIN categories c ON p.categorie_id = c.id
LEFT JOIN details_commande dc ON p.id = dc.plat_id
GROUP BY p.id, p.nom, c.nom
ORDER BY quantite_totale DESC;

-- Vue pour les commandes du jour
CREATE VIEW commandes_jour AS
SELECT 
    c.id,
    c.numero_commande,
    CONCAT(cl.prenom, ' ', cl.nom) as client,
    c.montant_total,
    c.statut,
    c.type_commande,
    c.date_commande
FROM commandes c
JOIN clients cl ON c.client_id = cl.id
WHERE DATE(c.date_commande) = CURDATE()
ORDER BY c.date_commande DESC;

-- Vue pour les statistiques clients
CREATE VIEW statistiques_clients AS
SELECT 
    cl.id,
    CONCAT(cl.prenom, ' ', cl.nom) as nom_complet,
    cl.email,
    COUNT(c.id) as nombre_commandes,
    SUM(c.montant_total) as total_depense,
    AVG(c.montant_total) as panier_moyen,
    MAX(c.date_commande) as derniere_commande
FROM clients cl
LEFT JOIN commandes c ON cl.id = c.client_id
GROUP BY cl.id, cl.prenom, cl.nom, cl.email;
