document.addEventListener('DOMContentLoaded', () => {
    initAdmin();
});

function initAdmin() {
    setupNavigation();
    loadDashboard();
}

function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const tabId = item.dataset.tab;
            document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
            
            if (tabId === 'commandes') loadOrders();
            if (tabId === 'menu') loadMenuManagement();
        });
    });
}

function loadDashboard() {
    const orders = [
        { numero: 'CMD-001', client: 'Jean Dupont', montant: 8500, statut: 'confirmee' },
        { numero: 'CMD-002', client: 'Marie Claire', montant: 12000, statut: 'en_preparation' }
    ];
    
    const tbody = document.getElementById('recentOrdersTable');
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${order.numero}</td>
            <td>${order.client}</td>
            <td>${order.montant} FCFA</td>
            <td><span class="status-badge status-${order.statut}">${order.statut}</span></td>
            <td><button class="btn-primary">Voir</button></td>
        </tr>
    `).join('');
}

function loadOrders() {
    const tbody = document.getElementById('ordersTable');
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Aucune commande récente</td></tr>';
}

function loadMenuManagement() {
    const menuGrid = document.getElementById('menuManagement');
    menuGrid.innerHTML = '<p>Menu management coming soon...</p>';
}

function showAddItemModal() {
    alert('Fonctionnalité en développement');
}
