document.addEventListener('DOMContentLoaded', () => {
    initReservation();
});

function initReservation() {
    const dateInput = document.getElementById('reservationDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    generateTimeSlots();
    
    const form = document.getElementById('reservationForm');
    form.addEventListener('submit', handleReservation);
}

function generateTimeSlots() {
    const timeSelect = document.getElementById('reservationTime');
    const slots = [];
    
    for (let hour = 11; hour <= 22; hour++) {
        for (let min = 0; min < 60; min += 30) {
            const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
            slots.push(`<option value="${time}">${time}</option>`);
        }
    }
    
    timeSelect.innerHTML += slots.join('');
}

function handleReservation(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reservation = {
        numero: 'RES-' + Date.now(),
        nom: formData.get('fullName'),
        telephone: formData.get('phone'),
        email: formData.get('email'),
        date: formData.get('date'),
        heure: formData.get('time'),
        personnes: formData.get('guests'),
        occasion: formData.get('occasion'),
        demandes: formData.get('specialRequests'),
        statut: 'confirmee',
        date_creation: new Date().toISOString()
    };
    
    localStorage.setItem('lastReservation', JSON.stringify(reservation));
    
    const detailsDiv = document.getElementById('reservationDetails');
    detailsDiv.innerHTML = `
        <p><strong>Numéro:</strong> ${reservation.numero}</p>
        <p><strong>Date:</strong> ${new Date(reservation.date).toLocaleDateString('fr-FR')} à ${reservation.heure}</p>
        <p><strong>Personnes:</strong> ${reservation.personnes}</p>
        <p><strong>Nom:</strong> ${reservation.nom}</p>
    `;
    
    document.getElementById('confirmationModal').classList.add('active');
    e.target.reset();
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}
