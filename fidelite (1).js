// Programme de fidélité CHEF IVANA
class ProgrammeFidelite {
    constructor() {
        this.points = this.getPoints();
        this.niveau = this.calculateLevel();
    }
    
    getPoints() {
        return parseInt(localStorage.getItem('fidelitePoints') || '0');
    }
    
    calculateLevel() {
        if (this.points >= 5000) return { nom: 'Or', reduction: 20, icon: '🥇' };
        if (this.points >= 2000) return { nom: 'Argent', reduction: 15, icon: '🥈' };
        if (this.points >= 500) return { nom: 'Bronze', reduction: 10, icon: '🥉' };
        return { nom: 'Standard', reduction: 0, icon: '⭐' };
    }
    
    ajouterPoints(montant) {
        const nouveauxPoints = Math.floor(montant / 100);
        this.points += nouveauxPoints;
        localStorage.setItem('fidelitePoints', this.points);
        this.niveau = this.calculateLevel();
        return nouveauxPoints;
    }
    
    utiliserPoints(points) {
        if (points <= this.points) {
            this.points -= points;
            localStorage.setItem('fidelitePoints', this.points);
            return true;
        }
        return false;
    }
    
    getReduction(montant) {
        return montant * (this.niveau.reduction / 100);
    }
}

// Système de paiement Mobile Money
class PaiementMobileMoney {
    static async initierPaiement(montant, numero, operateur) {
        return new Promise((resolve) => {
            console.log(`Paiement de ${montant} FCFA via ${operateur} au ${numero}`);
            setTimeout(() => {
                resolve({
                    success: true,
                    transactionId: 'TRX-' + Date.now(),
                    message: 'Paiement réussi'
                });
            }, 2000);
        });
    }
}

// Système de notification
class SystemeNotification {
    static async envoyerSMS(numero, message) {
        console.log(`SMS envoyé à ${numero}: ${message}`);
        return true;
    }
    
    static async envoyerEmail(email, sujet, message) {
        console.log(`Email envoyé à ${email}: ${sujet}`);
        return true;
    }
    
    static notifierCommande(commande) {
        const message = `Votre commande ${commande.numero_commande} a été confirmée. Préparation estimée: 30-45 min`;
        this.envoyerSMS(commande.client.telephone, message);
        if (commande.client.email) {
            this.envoyerEmail(commande.client.email, 'Commande confirmée', message);
        }
    }
}

// Export pour utilisation globale
window.ProgrammeFidelite = ProgrammeFidelite;
window.PaiementMobileMoney = PaiementMobileMoney;
window.SystemeNotification = SystemeNotification;
