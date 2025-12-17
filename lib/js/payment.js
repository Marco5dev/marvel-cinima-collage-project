// Minimal JS for Payment
// Get data from localStorage
var movie = localStorage.getItem('cinema_movie') || 'Unknown Movie';
var seats = JSON.parse(localStorage.getItem('cinema_seats') || '[]');
var ticketsTotal = parseInt(localStorage.getItem('cinema_tickets_total')) || 0;
var cafeteriaTotal = parseInt(localStorage.getItem('cinema_cafeteria_total')) || 0;
var grandTotal = ticketsTotal + cafeteriaTotal;

// Display summary
document.getElementById('summary-movie').textContent = movie;
document.getElementById('summary-seats').textContent = seats.join(', ') || 'None';
document.getElementById('summary-tickets').textContent = '$' + ticketsTotal;
document.getElementById('summary-cafeteria').textContent = '$' + cafeteriaTotal;
document.getElementById('summary-total').textContent = '$' + grandTotal;

// Selected payment method
var selectedPayment = null;

// Select payment method
function selectPayment(method) {
    selectedPayment = method;
    
    // Update UI
    var options = document.querySelectorAll('.payment-option');
    options.forEach(function(opt) {
        opt.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');
    
    document.getElementById('confirm-btn').disabled = false;
}

// Confirm payment
function confirmPayment() {
    if (!selectedPayment) return;
    
    // Generate ticket number
    var ticketNumber = 'MRV-' + Date.now().toString(36).toUpperCase();
    
    // Get today's date
    var today = new Date();
    var dateStr = today.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    // Update ticket display
    document.getElementById('ticket-movie').textContent = movie;
    document.getElementById('ticket-seats').textContent = seats.join(', ');
    document.getElementById('ticket-date').textContent = dateStr;
    document.getElementById('ticket-payment').textContent = selectedPayment.toUpperCase();
    document.getElementById('ticket-total').textContent = '$' + grandTotal;
    document.getElementById('ticket-number').textContent = ticketNumber;
    
    // Show ticket, hide payment
    document.getElementById('payment-section').classList.add('hidden');
    document.getElementById('ticket-section').classList.remove('hidden');
    
    // Clear localStorage
    localStorage.removeItem('cinema_movie');
    localStorage.removeItem('cinema_seats');
    localStorage.removeItem('cinema_tickets_total');
    localStorage.removeItem('cinema_cafeteria_total');
    localStorage.removeItem('cinema_cafeteria_items');
}
