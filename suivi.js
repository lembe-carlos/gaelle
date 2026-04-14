function trackOrder() {
    const orderNum = document.getElementById('orderNumber').value;
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    
    if (lastOrder && lastOrder.numero_commande === orderNum) {
        displayOrderTracking(lastOrder);
    } else {
        alert('Commande non trouvée');
    }
}

function displayOrderTracking(order) {
    document.getElementById('trackingResult').style.display = 'block';
    const statuses = ['confirmee', 'preparation', 'prete'];
    statuses.forEach(status => {
        document.querySelector(`[data-status="${status}"]`).classList.add('completed');
    });
    
    document.getElementById('orderDetails').innerHTML = `
        <h3>Détails de la commande</h3>
        <p><strong>Numéro:</strong> ${order.numero_commande}</p>
        <p><strong>Date:</strong> ${new Date(order.date_commande).toLocaleString('fr-FR')}</p>
        <p><strong>Articles:</strong> ${order.items.length} plat(s)</p>
        <p><strong>Type:</strong> ${order.type_commande}</p>
    `;
}
